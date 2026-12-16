#!/usr/bin/env python3
"""
Multi-Key Gemini API Failover Pool.
Collects keys from:
  - GEMINI_API_KEYS (comma, semicolon, or newline separated)
  - GEMINI, GEMINI_API_KEY, GEMINI_2 .. GEMINI_10
Persists exhausted keys for the current CI run in /tmp/hmk_gemini_exhausted.json
so subprocesses skip already-exhausted keys immediately.
"""
import hashlib
import json
import os
import re
import tempfile
from pathlib import Path

STATE_FILE = Path(os.environ.get("GEMINI_POOL_STATE_FILE", Path(tempfile.gettempdir()) / "hmk_gemini_exhausted.json"))


def _key_hash(k: str) -> str:
    return hashlib.sha256(k.encode("utf-8")).hexdigest()[:12]


def load_key_pool() -> list[str]:
    raw_candidates: list[str] = []
    multi = os.environ.get("GEMINI_API_KEYS", "")
    if multi:
        raw_candidates.extend(re.split(r"[,;\n\r\s]+", multi))
    for env_name in ["GEMINI", "GEMINI_API_KEY"] + [f"GEMINI_{i}" for i in range(2, 11)]:
        val = os.environ.get(env_name, "").strip()
        if val:
            raw_candidates.append(val)

    seen = set()
    keys = []
    for c in raw_candidates:
        c = c.strip()
        if c and c not in seen:
            seen.add(c)
            keys.append(c)
    return keys


def get_exhausted_hashes() -> set[str]:
    if not STATE_FILE.exists():
        return set()
    try:
        data = json.loads(STATE_FILE.read_text(encoding="utf-8"))
        return set(data.get("exhausted", []))
    except Exception:
        return set()


def mark_key_exhausted(key: str, reason: str = ""):
    ex = get_exhausted_hashes()
    kh = _key_hash(key)
    ex.add(kh)
    STATE_FILE.write_text(json.dumps({"exhausted": sorted(ex), "last_reason": reason[:200]}), encoding="utf-8")
    print(f"Failover Pool: marked key #{kh} exhausted ({reason[:80]}). Switching to next available key...", flush=True)


def get_active_keys() -> list[str]:
    all_keys = load_key_pool()
    ex = get_exhausted_hashes()
    active = [k for k in all_keys if _key_hash(k) not in ex]
    return active if active else []

#!/usr/bin/env python3
"""
Free-tier Gemini TTS (Charon) client using Google AI Studio GEMINI_API_KEY.
Replaces paid Google Cloud TTS so GitHub Actions runs with zero billing/card required.
"""
import argparse
import base64
import json
import os
import re
import subprocess
import sys
import tempfile
import urllib.error
import urllib.request
import wave
from pathlib import Path

from gemini_key_pool import get_active_keys, load_key_pool, mark_key_exhausted


HARAKAT_RE = re.compile(r"[\u064B-\u065F\u0670]")
DEFAULT_PRONUNCIATION_MAP = Path(__file__).with_name("pronunciation_map.json")


def normalize_persian_tts_text(text: str, map_path: Path | None, keep_raw_diacritics: bool = False) -> tuple[str, int]:
    cleaned = text if keep_raw_diacritics else HARAKAT_RE.sub("", text)
    if not map_path or not map_path.exists():
        return cleaned, 0
    pmap = json.loads(map_path.read_text(encoding="utf-8"))
    count = 0
    # Longer keys first to avoid partial overlap
    for raw_word in sorted(pmap.keys(), key=len, reverse=True):
        target = pmap[raw_word]
        pattern = re.compile(rf"(?<![\u0600-\u06FF\u200c]){re.escape(raw_word)}(?![\u0600-\u06FF\u200c])")
        cleaned, n = pattern.subn(target, cleaned)
        count += n
    return cleaned, count

API_URL = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}"


def main():
    p = argparse.ArgumentParser(description="Generate Persian TTS WAV via free Gemini API (Charon)")
    p.add_argument("--text", default="", help="Text to synthesize")
    p.add_argument("--text-file", default="", help="Optional UTF-8 text file to synthesize")
    p.add_argument("--output-wav", required=True, help="Output 44.1kHz mono WAV path")
    p.add_argument("--voice", default="Charon", help="Gemini prebuilt voice name (default: Charon)")
    p.add_argument("--model", default="gemini-2.5-flash-preview-tts", help="Gemini TTS model ID")
    p.add_argument("--pronunciation-map", default=str(DEFAULT_PRONUNCIATION_MAP), help="JSON map of ambiguous Persian words to verified vocalized forms")
    p.add_argument("--no-pronunciation-map", action="store_true", help="Disable pronunciation_map.json normalization")
    p.add_argument("--keep-raw-diacritics", action="store_true", help="Keep manual harakat in input text instead of stripping them")
    p.add_argument(
        "--tempo",
        type=float,
        default=1.10,
        help="Pitch-preserving playback speed multiplier via ffmpeg atempo (default: 1.10)",
    )
    p.add_argument(
        "--style-prompt",
        default=(
            "با فارسی محاوره‌ای تهرانی، طبیعی، گرم، بسیار روان و صمیمی و با فراز و فرود احساسی بخوان. "
            "ریتم گفتار روان، پیوسته و کمی پرانرژی‌تر و سریع‌تر باشد (اصلاً کُند یا کش‌دار نباشد)، "
            "اما مکث‌های واضح بین عبارت‌ها و جمله‌ها را کاملاً حفظ کن و بدون لهجه کتابی ادا کن:\n"
        ),
        help="Optional delivery instruction prefix",
    )
    args = p.parse_args()

    keys = get_active_keys()
    if not keys:
        all_k = load_key_pool()
        if not all_k:
            sys.exit("ERROR: No Gemini API keys found (set GEMINI_API_KEYS or GEMINI / GEMINI_2..GEMINI_10).")
        sys.exit(f"ERROR: All {len(all_k)} Gemini API key(s) in failover pool are exhausted for today.")

    text = args.text.strip()
    if args.text_file:
        text = Path(args.text_file).read_text(encoding="utf-8").strip()
    if not text:
        sys.exit("ERROR: Provide --text or --text-file.")

    map_path = None if args.no_pronunciation_map else Path(args.pronunciation_map)
    text, n_rep = normalize_persian_tts_text(text, map_path, keep_raw_diacritics=args.keep_raw_diacritics)
    print(f"TTS text normalized: {n_rep} pronunciation_map replacements applied (raw_diacritics_kept={args.keep_raw_diacritics})")

    payload = {
        "contents": [{"parts": [{"text": f"{args.style_prompt}{text}"}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {
                    "prebuiltVoiceConfig": {"voiceName": args.voice}
                }
            },
        },
    }

    data = None
    for k_idx, api_key in enumerate(keys):
        url = API_URL.format(model=args.model, key=api_key)
        req = urllib.request.Request(
            url,
            data=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        backoff_secs = [12, 25]
        for attempt in range(len(backoff_secs) + 1):
            try:
                with urllib.request.urlopen(req, timeout=120) as resp:
                    data = json.loads(resp.read().decode("utf-8"))
                    break
            except urllib.error.HTTPError as e:
                body = e.read().decode("utf-8", errors="replace")
                is_daily = e.code == 429 and ("free_tier_requests" in body or "PerDay" in body or "limit: 10" in body)
                if is_daily or e.code in (400, 403):
                    mark_key_exhausted(api_key, f"HTTP {e.code}")
                    break
                if e.code in (429, 503):
                    if attempt < len(backoff_secs):
                        import time as _t
                        wait_s = backoff_secs[attempt]
                        print(f"Gemini TTS HTTP {e.code} on key #{k_idx + 1}; sleeping {wait_s}s...", flush=True)
                        _t.sleep(wait_s)
                        continue
                    mark_key_exhausted(api_key, f"HTTP {e.code} after retries")
                    break
                sys.exit(f"ERROR: Gemini TTS HTTP {e.code}: {body}")
            except (TimeoutError, urllib.error.URLError) as e:
                if attempt < len(backoff_secs):
                    import time as _t
                    wait_s = backoff_secs[attempt]
                    print(f"Gemini TTS network timeout on key #{k_idx + 1}; retrying in {wait_s}s...", flush=True)
                    _t.sleep(wait_s)
                    continue
                print(f"Gemini TTS network failure on key #{k_idx + 1}: {e}", flush=True)
                break
        if data is not None:
            break

    if data is None:
        sys.exit(f"ERROR: All {len(keys)} active Gemini API key(s) failed or hit daily quota.")

    parts = data.get("candidates", [{}])[0].get("content", {}).get("parts", [])
    inline = next((pt.get("inlineData") for pt in parts if pt.get("inlineData")), None)
    if not inline or not inline.get("data"):
        sys.exit(f"ERROR: No audio returned by Gemini TTS: {json.dumps(data)[:500]}")

    raw_bytes = base64.b64decode(inline["data"])
    mime = inline.get("mimeType", "audio/L16;rate=24000")

    out_wav = Path(args.output_wav).resolve()
    out_wav.parent.mkdir(parents=True, exist_ok=True)

    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tf:
        tmp_path = Path(tf.name)

    try:
        if "wav" in mime.lower():
            tmp_path.write_bytes(raw_bytes)
        else:
            # Gemini returns raw signed 16-bit little-endian PCM @ 24kHz mono
            with wave.open(str(tmp_path), "wb") as wf:
                wf.setnchannels(1)
                wf.setsampwidth(2)
                wf.setframerate(24000)
                wf.writeframes(raw_bytes)

        cmd = ["ffmpeg", "-y", "-i", str(tmp_path)]
        if abs(args.tempo - 1.0) > 1e-3:
            cmd.extend(["-af", f"atempo={args.tempo:.3f}"])
        cmd.extend(["-ar", "44100", "-ac", "1", str(out_wav)])

        subprocess.run(
            cmd,
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.PIPE,
        )
    finally:
        tmp_path.unlink(missing_ok=True)

    print(f"DONE: Gemini TTS ({args.voice}, tempo={args.tempo}) -> {out_wav}")


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Offline validation for the additive HMK style registry."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REGISTRY = ROOT / "styles" / "HMK_STYLE_REGISTRY.json"

def main() -> int:
    data = json.loads(REGISTRY.read_text(encoding="utf-8"))
    assert data["schema_version"] == "1.0.0"
    assert data["registry_status"] == "beta"
    assert data["default_style"] == "adamak"
    styles = {item["id"]: item for item in data["styles"]}
    assert set(styles) == {"adamak", "bartarmotion"}
    assert styles["adamak"]["status"] == "beta_isolated"
    assert styles["adamak"]["source"]["branch"] == "feat/hmk-v3-plus-v4"
    bart = styles["bartarmotion"]
    assert bart["status"] == "beta_family_with_two_profiles"
    profiles = {item["id"]: item for item in bart["profiles"]}
    assert set(profiles) == {"obsidian", "studio"}
    assert profiles["obsidian"]["source"]["branch"] == "v4-obsidian-cinematic"
    assert profiles["studio"]["source"]["branch"] == "feat/hmk-v4-studio-pipeline"
    assert data["shared_pipeline"]["voice_policy"].find("never silently substitute") >= 0
    gates = data["integration_gates"]
    assert gates["current"] == "registry_and_routing_contract_only"
    assert "No merge to main" in gates["merge_policy"]
    print("STYLE_REGISTRY_PASS: 2 families, 3 profiles, isolated sources, owner-voice gate, no-merge policy")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())

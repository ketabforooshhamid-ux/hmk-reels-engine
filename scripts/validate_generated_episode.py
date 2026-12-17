#!/usr/bin/env python3
"""Fail-closed contract validator for feat/hmk-v3-plus-v4."""
import argparse
import json
import re
from pathlib import Path

IDENTITY_HOOK_MARKERS = ("نیست", "فقط", "دروغ", "پنهان", "تله", "واقعاً", "میدونی")


def fail(message: str) -> None:
    raise SystemExit(f"BLOCKED: {message}")


def is_valid_hook(text: str) -> bool:
    t = (text or "").strip()
    if not t:
        return False
    # Accept both question hooks AND identity-redefinition / negative aggressive hooks
    if "؟" in t or "?" in t:
        return True
    return any(marker in t for marker in IDENTITY_HOOK_MARKERS)


def validate_lock_and_cast() -> None:
    lock = json.loads(Path("src/v4/pipelineLock.json").read_text(encoding="utf-8"))
    vp = lock["voicePipeline"]
    if vp.get("baseTtsVoice") != "Iapetus":
        fail(f"pipelineLock baseTtsVoice must be Iapetus, got {vp.get('baseTtsVoice')}")
    if vp.get("targetLufs") != -13.0:
        fail(f"pipelineLock targetLufs must be -13.0, got {vp.get('targetLufs')}")

    cast = json.loads(Path("content/VOICE_CAST.json").read_text(encoding="utf-8"))["cast"]
    narrator = cast["narrator"]
    if narrator.get("gemini_voice") != "Iapetus":
        fail(f"VOICE_CAST narrator must be Iapetus, got {narrator.get('gemini_voice')}")
    if narrator.get("use_rvc") is not True or narrator.get("rvc_model") != "HMK_v3":
        fail("VOICE_CAST narrator must use RVC HMK_v3.")
    if narrator.get("tempo") != 1.04 or narrator.get("target_lufs") != -13.0:
        fail("VOICE_CAST narrator must use tempo=1.04 and target_lufs=-13.0.")
    for key, member in cast.items():
        if key != "narrator" and member.get("use_rvc") is not False:
            fail(f"Character {key} must stay native Gemini TTS (use_rvc=false).")



def validate_ssot_components() -> None:
    targets = [
        Path("src/templates/SoloClayV4Template.tsx"),
        Path("src/templates/V4StudioTemplate.tsx"),
        Path("src/v4/components/V4CaptionTrack.tsx"),
        Path("src/v4/components/V4MotionCallout.tsx"),
    ]
    for path in targets:
        if not path.is_file():
            continue
        txt = path.read_text(encoding="utf-8")
        if "VazirmatnLocal" in txt:
            fail(f"{path}: hardcoded font stack found; import HMK_FONT_FAMILY from shared/brandTokens instead.")
        if path.name == "SoloClayV4Template.tsx" and "LOCKED_FONT_CSS" in txt:
            fail(f"{path}: duplicate inline @font-face CSS found; use shared <HmkFonts />.")

def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--manifest", default="content/build_manifest.json")
    args = parser.parse_args()

    validate_lock_and_cast()
    validate_ssot_components()

    manifest_path = Path(args.manifest)
    if not manifest_path.is_file():
        print("PASS: lock and VOICE_CAST verified (no build_manifest.json present).")
        return

    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    jobs = manifest.get("jobs", [])
    if not jobs:
        print("PASS: lock and VOICE_CAST verified (no pending jobs).")
        return

    for job in jobs:
        eid = job.get("id", "<missing>")
        hook = job.get("hookText") or job.get("hookHeadline") or ""
        if hook and not is_valid_hook(hook):
            fail(f"{eid}: hook must be either a question hook or an identity-redefinition/negative hook.")
        if job.get("ai_video_generated"):
            fail(f"{eid}: AI video generation is disabled; use Remotion motion graphics on static clay stills.")

    print(f"PASS: {len(jobs)} jobs validated against Iapetus/HMK_v3 lock, hook rules, and zero-AI-video policy.")


if __name__ == "__main__":
    main()

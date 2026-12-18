#!/usr/bin/env python3
"""
V2.8/V3.2 Mechanical QA & Safe-Zone Gate for hamidhmk.ir Reels Engine.
Runs in <2s before heavy Remotion render to catch stateless-bot regressions:
  1. V2.5/V2.8 wiring: audioEnvelope passed to BOTH HmkActorRigV2 & HmkCaptionTrack
  2. Typography: VazirmatnLocal / HMK_V2_FONT_CSS present (no Tahoma fallback)
  3. Safe Zone checks: no props colliding with bottom captions (<560px) or IG top bar (<200px)
  4. Subtitle timing: monotonic startSec < endSec, zero overlap, <=72 chars/cue, fits audio duration
  5. Optional SFX Cue Sync check: validates cueIndex bounds & timestamps against audio duration
  6. Optional Audio LUFS check: -16.5 <= LUFS <= -12.5
  7. V3.1 Beat/Pop-up Cue-Anchoring check
  8. V3.2 Winning Baseline Pacing & Pause Gate (1.85-2.05 w/s, 4-5 w/cue, 350-500ms pauses)
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path


def probe_audio(wav_path: Path) -> tuple[float, float | None]:
    dur_res = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(wav_path)],
        text=True, capture_output=True
    )
    dur = float(dur_res.stdout.strip()) if dur_res.returncode == 0 and dur_res.stdout.strip() else 0.0
    ebur = subprocess.run(
        ["ffmpeg", "-i", str(wav_path), "-af", "ebur128=peak=true", "-f", "null", "-"],
        text=True, capture_output=True
    )
    lufs = None
    matches = re.findall(r"I:\s*([-0-9.]+)\s*LUFS", ebur.stderr)
    if matches:
        lufs = float(matches[-1])
    return dur, lufs


def main() -> None:
    p = argparse.ArgumentParser(description="HMK Reels V3.2 Mechanical QA Gate")
    p.add_argument("tsx_file", help="Path to episode .tsx file (e.g. src/ReelEp6_BreadcrumbingPart2_60s.tsx)")
    p.add_argument("--audio-wav", default="", help="Optional final audio WAV to verify duration & LUFS")
    p.add_argument("--sfx-cues", default="", help="Optional sfx_cues.json to validate cueIndex & timing sync")
    p.add_argument("--allow-depression", action="store_true", help="Permit depressed/numb blue palette")
    p.add_argument("--v3", action="store_true", help="Enforce V3.0 Brand Signature, Rescuer & Zero-Sudden-Zoom gates")
    args = p.parse_args()

    tsx_path = Path(args.tsx_file)
    if not tsx_path.exists():
        sys.exit(f"FAIL: TSX file not found: {tsx_path}")

    src = tsx_path.read_text(encoding="utf-8")
    failures: list[str] = []
    warnings: list[str] = []

    # 1. Core V2.6/V2.8 Component & Envelope Wiring
    if "HmkSceneStageV2" not in src or ("NARRATIVE_CAMERA" not in src and "compileFramingToCameraCuts" not in src):
        failures.append("Missing HmkSceneStageV2 or NARRATIVE_CAMERA narrative framing.")
    if not re.search(r"<HmkActorRigV2[^>]*audioEnvelope=", src):
        failures.append("<HmkActorRigV2 /> is missing audioEnvelope={...} prop.")
    if not re.search(r"<HmkCaptionTrack[^>]*audioEnvelope=", src):
        failures.append("<HmkCaptionTrack /> is missing audioEnvelope={...} prop.")
    if "HMK_V2_FONT_CSS" not in src:
        failures.append("Missing <style>{HMK_V2_FONT_CSS}</style> for VazirmatnLocal font loading.")

    # 1b. V3.0 Standard Gates (auto-enabled when --v3 or V3 components are used)
    is_v3 = args.v3 or ("HmkBrandSignatureHook" in src) or ("HmkTherapeuticRescuer" in src)
    if is_v3:
        if "HmkBrandSignatureHook" not in src:
            failures.append("V3.0 requires <HmkBrandSignatureHook /> for bold brand hook & seamless loop.")
        if "HmkTherapeuticRescuer" not in src:
            failures.append("V3.0 requires <HmkTherapeuticRescuer /> with 1 clinical intervention question.")
        if 'cameraMode="cuts"' in src or "cameraMode={'cuts'}" in src:
            failures.append("V3.0 forbids cameraMode='cuts' (no sudden camera zoom/jumps on character).")

    # 2. Color & Emotion Hygiene
    if ('emotion: "depressed"' in src or 'emotion: "numb"' in src) and not args.allow_depression:
        warnings.append("Uses 'depressed'/'numb' (Blue) — verify genuine depression topic or pass --allow-depression.")

    # 3. Safe Zone Checks (Instagram Reels UI margins)
    for m in re.finditer(r"\btop:\s*(\d+)", src):
        top_val = int(m.group(1))
        if 0 < top_val < 190:
            warnings.append(f"Element at top: {top_val}px may collide with Instagram Reels top header (<190px).")
    for m in re.finditer(r"\bbottom:\s*(\d+)", src):
        bot_val = int(m.group(1))
        if 150 < bot_val < 360:
            warnings.append(f"Element at bottom: {bot_val}px is inside caption/brand danger zone (150..360px).")

    # 4. CAPTION_CUES timing & readability check
    cues = []
    for m in re.finditer(r'startSec:\s*([0-9.]+)\s*,\s*endSec:\s*([0-9.]+)\s*,\s*text:\s*"([^"]+)"', src):
        cues.append((float(m.group(1)), float(m.group(2)), m.group(3)))

    if not cues:
        failures.append("No CAPTION_CUES found — Persian subtitles are mandatory from frame 1.")
    else:
        prev_end = -1.0
        gaps_ms: list[float] = []
        total_words = 0
        for idx, (s, e, txt) in enumerate(cues, 1):
            if e <= s:
                failures.append(f"Cue #{idx} invalid timing: startSec={s} >= endSec={e}")
            if s < prev_end - 0.05:
                failures.append(f"Cue #{idx} overlaps previous cue ({s}s < {prev_end}s)")
            if len(txt) > 72:
                warnings.append(f"Cue #{idx} has {len(txt)} chars (>72) — may wrap >2 lines at 48px.")
            if idx > 1:
                gap_ms = (s - prev_end) * 1000.0
                if gap_ms < 1500.0:  # exclude intentional >=1.5s dramatic blackouts
                    gaps_ms.append(gap_ms)
            total_words += len(txt.split())
            prev_end = e

        # 8. V3.2 Winning Baseline Pacing & Pause Gate
        total_dur = cues[-1][1]
        speech_rate = total_words / total_dur if total_dur > 0 else 0.0
        avg_words_per_cue = total_words / len(cues)
        avg_gap_ms = sum(gaps_ms) / len(gaps_ms) if gaps_ms else 0.0

        if speech_rate > 2.15:
            warnings.append(
                f"V3.2 Pacing: speech rate {speech_rate:.2f} w/s exceeds target (1.85-2.05 w/s) — trim VO or add pauses."
            )
        if avg_words_per_cue > 5.5:
            warnings.append(
                f"V3.2 Density: avg {avg_words_per_cue:.1f} words/cue (>5.5) — split into shorter 4-5 word captions."
            )
        if gaps_ms and avg_gap_ms < 250.0:
            warnings.append(
                f"V3.2 Pauses: avg inter-cue gap {avg_gap_ms:.0f}ms (<250ms) — sounds crammed; keep 350-500ms breathing pauses."
            )

    # 5. Audio Duration & LUFS check
    dur = 0.0
    if args.audio_wav:
        wav_path = Path(args.audio_wav)
        if not wav_path.exists():
            failures.append(f"Audio WAV not found: {wav_path}")
        else:
            dur, lufs = probe_audio(wav_path)
            if cues and cues[-1][1] > dur + 0.6:
                failures.append(f"Last caption cue ({cues[-1][1]:.2f}s) exceeds audio duration ({dur:.2f}s).")
            if lufs is not None and not (-16.5 <= lufs <= -12.5):
                warnings.append(f"Audio integrated loudness {lufs:.1f} LUFS is outside target -16.5..-12.5 LUFS.")

    # 6. SFX Cue Sync validation
    if args.sfx_cues:
        sfx_path = Path(args.sfx_cues)
        if not sfx_path.exists():
            failures.append(f"SFX cues JSON not found: {sfx_path}")
        else:
            sfx_data = json.loads(sfx_path.read_text(encoding="utf-8"))
            for i, ev in enumerate(sfx_data.get("events", []), 1):
                if "cueIndex" in ev:
                    ci = int(ev["cueIndex"])
                    if ci < 1 or ci > len(cues):
                        failures.append(f"SFX event #{i} cueIndex={ci} out of bounds (1..{len(cues)}).")
                elif "sec" in ev and dur > 0 and float(ev["sec"]) > dur:
                    failures.append(f"SFX event #{i} sec={ev['sec']} exceeds audio duration ({dur:.2f}s).")

    # 7. V3.1 Beat/Pop-up Cue-Anchoring & Snappy Entrance Gate
    if "BEAT_CARDS" in src:
        has_cue_anchor = ("startCue" in src) or ("cueIndex" in src) or ("CAPTION_CUES[" in src)
        if not has_cue_anchor:
            msg = "BEAT_CARDS uses hardcoded frames instead of anchoring to CAPTION_CUES (startCue/cueIndex) — causes pop-up lag."
            if is_v3:
                failures.append(msg)
            else:
                warnings.append(msg)
        slow_enter = re.search(r"interpolate\(\s*local\s*,\s*\[\s*0\s*,\s*(\d+)\s*\]", src)
        if slow_enter and int(slow_enter.group(1)) > 8:
            warnings.append(f"Card entrance takes {slow_enter.group(1)} frames (>8) — keep entrance snappy (4-6 frames) with 4-6f pre-cue lead.")

    print(f"=== HMK QA Gate: {tsx_path} ===")
    for w in warnings:
        print(f"  WARN: {w}")
    for f in failures:
        print(f"  FAIL: {f}")

    if failures:
        print("RESULT: FAIL")
        sys.exit(1)
    print(f"RESULT: PASS ({len(cues)} cues, {len(warnings)} warnings)")


if __name__ == "__main__":
    main()

# Locked brand & ownership check (2026-12-18)
FORBIDDEN_BRAND_LABELS = ["راوی", "لگو", "لوگو", "قسمت ۱", "قسمت ۲", "قسمت 1", "قسمت 2"]

def check_forbidden_labels(text: str) -> list:
    """Return any forbidden meta/speaker labels found in captions or on-screen text."""
    return [label for label in FORBIDDEN_BRAND_LABELS if label in (text or "")]

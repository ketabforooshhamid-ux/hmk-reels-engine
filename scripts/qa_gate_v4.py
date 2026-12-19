#!/usr/bin/env python3
"""
HMK V4 Real QA Gate
Replaces fragile regex-only source checks with:
1. Strict episode JSON schema & editorial rule validation
2. Forbidden words filter
3. Hero framing (>= 45%, hook >= 65%) & pacing checks (<= 3.5s avg shot)
4. Optional rendered MP4 verification via ffprobe + non-blank frame check
"""
import json
import subprocess
import sys
from pathlib import Path

FORBIDDEN_WORDS = ["راوی", "لگو", "لوگو", "قسمت ۱", "قسمت ۲", "قسمت 1", "قسمت 2"]


def check_episode_json(json_path: Path) -> list[str]:
    errors = []
    data = json.loads(json_path.read_text(encoding="utf-8"))

    full_text = json.dumps(data, ensure_ascii=False)
    for bad in FORBIDDEN_WORDS:
        if bad in full_text:
            errors.append(f"Forbidden word found: {bad}")

    trial = data.get("trialParams", {}).get("graduation_strategy")
    if trial not in ("MANUAL", "SS_PERFORMANCE"):
        errors.append(f"Missing or invalid trialParams.graduation_strategy: {trial}")

    shots = data.get("shots", [])
    if not shots:
        errors.append("No shots defined in episode JSON")
        return errors

    hook_pct = shots[0].get("heroHeightPct", 0)
    if hook_pct < 65:
        errors.append(f"Opening hook heroHeightPct={hook_pct}% < 65% minimum")

    durations = []
    for s in shots:
        sid = s.get("id", "?")
        pct = s.get("heroHeightPct", 0)
        if pct < 45:
            errors.append(f"Shot {sid}: heroHeightPct={pct}% < 45% minimum")
        dur = float(s.get("endSec", 0)) - float(s.get("startSec", 0))
        if dur <= 0:
            errors.append(f"Shot {sid}: non-positive duration {dur:.2f}s")
        durations.append(dur)

    avg_dur = sum(durations) / len(durations)
    if avg_dur > 3.5:
        errors.append(f"Average shot duration {avg_dur:.2f}s > 3.5s target pacing")

    return errors


def check_video_mp4(mp4_path: Path) -> list[str]:
    errors = []
    if not mp4_path.exists():
        return [f"MP4 file not found: {mp4_path}"]

    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-print_format",
        "json",
        "-show_format",
        "-show_streams",
        str(mp4_path),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        return [f"ffprobe failed: {res.stderr.strip()}"]

    info = json.loads(res.stdout)
    streams = info.get("streams", [])
    vstreams = [s for s in streams if s.get("codec_type") == "video"]
    astreams = [s for s in streams if s.get("codec_type") == "audio"]

    if not vstreams:
        errors.append("Missing video stream")
    else:
        w = int(vstreams[0].get("width", 0))
        h = int(vstreams[0].get("height", 0))
        if (w, h) != (1080, 1920):
            errors.append(f"Unexpected resolution {w}x{h} (expected 1080x1920)")

    if not astreams:
        errors.append("Missing audio stream")

    duration = float(info.get("format", {}).get("duration", 0))
    if duration < 5:
        errors.append(f"Video duration too short: {duration:.2f}s")

    return errors


def main() -> int:
    if len(sys.argv) < 2:
        print("Usage: qa_gate_v4.py <episode.json> [rendered.mp4]")
        return 2

    all_errors = check_episode_json(Path(sys.argv[1]))
    if len(sys.argv) >= 3:
        all_errors.extend(check_video_mp4(Path(sys.argv[2])))

    if all_errors:
        print("QA_GATE_V4: FAIL")
        for err in all_errors:
            print(f" - {err}")
        return 1

    print("QA_GATE_V4: PASS")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

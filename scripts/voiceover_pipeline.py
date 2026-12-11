#!/usr/bin/env python3
"""
Mandatory Voiceover Pipeline for hamidhmk.ir Reels Engine.
Enforces: Google TTS (Charon) -> -38dB Gate -> RVC HMK_v2 -> -15 LUFS -> silencedetect JSON.
Never use raw gTTS / edge-tts / un-converted TTS.
"""
import argparse
import json
import os
import re
import subprocess
import sys
from pathlib import Path


def run(cmd, cwd=None):
    print("+", " ".join(str(c) for c in cmd))
    res = subprocess.run(cmd, cwd=cwd, text=True, capture_output=True)
    if res.returncode != 0:
        print(res.stdout)
        print(res.stderr, file=sys.stderr)
        sys.exit(res.returncode)
    return res


def main():
    p = argparse.ArgumentParser(description="HMK_v2 RVC + -15 LUFS Voiceover Pipeline")
    p.add_argument("--input-tts", required=True, help="Path to raw Google TTS (Charon) WAV")
    p.add_argument("--output-wav", required=True, help="Path to final mastered -15 LUFS WAV")
    p.add_argument("--rvc-repo", default=os.environ.get("HMK_RVC_REPO", "./rvc_repo"))
    p.add_argument("--rvc-python", default=os.environ.get("HMK_RVC_PYTHON", "./rvc_infer_env/bin/python"))
    p.add_argument("--model-pth", default=os.environ.get("HMK_MODEL_PTH", "./downloads/rvc_model/HMK_v2.pth"))
    p.add_argument("--index-file", default=os.environ.get("HMK_INDEX_FILE", "./downloads/rvc_model/HMK_v2.index"))
    p.add_argument("--cues-json", default="", help="Optional path to save silencedetect timestamps JSON")
    args = p.parse_args()

    in_wav = Path(args.input_tts).resolve()
    out_wav = Path(args.output_wav).resolve()
    rvc_repo = Path(args.rvc_repo).resolve()
    rvc_py = Path(os.path.abspath(args.rvc_python))
    model_pth = Path(args.model_pth).resolve()
    index_file = Path(args.index_file).resolve()

    if not in_wav.exists():
        sys.exit(f"ERROR: Input TTS WAV not found: {in_wav}")
    if not model_pth.exists():
        sys.exit(
            f"ERROR: HMK_v2 model not found at {model_pth}. "
            "Download Drive ID 15JYDWCg-K73GltOugozpHOgfhC-XuPNB first!"
        )

    out_wav.parent.mkdir(parents=True, exist_ok=True)
    gated_wav = out_wav.with_name(out_wav.stem + "_gated.wav")
    rvc_raw = out_wav.with_name(out_wav.stem + "_rvc_raw.wav")

    # 1. Pre-gate to prevent RMVPE silence glitches
    run([
        "ffmpeg", "-y", "-i", str(in_wav),
        "-af", "agate=threshold=-38dB:ratio=6:attack=5:release=50,volume=-6dB",
        "-ar", "44100", "-ac", "1", str(gated_wav),
    ])

    # 2. Mandatory RVC HMK_v2 inference
    env = os.environ.copy()
    env["PYTHONPATH"] = str(rvc_repo)
    cmd = [
        str(rvc_py), "infer/cli.py",
        "--model", str(model_pth),
        "--input", str(gated_wav),
        "--output", str(rvc_raw),
        "--f0-method", "rmvpe",
        "--index-rate", "0.75",
        "--protect", "0.33",
        "--format", "wav",
        "--overwrite",
    ]
    if index_file.exists():
        cmd.extend(["--index", str(index_file)])

    print("+", " ".join(cmd))
    res = subprocess.run(cmd, cwd=str(rvc_repo), env=env, text=True, capture_output=True)
    if res.returncode != 0:
        print(res.stdout)
        print(res.stderr, file=sys.stderr)
        sys.exit(res.returncode)

    # 3. Master to -15 LUFS (Instagram broadcast standard)
    run([
        "ffmpeg", "-y", "-i", str(rvc_raw),
        "-af", "loudnorm=I=-15:TP=-1.5:LRA=11",
        "-ar", "44100", "-ac", "1", str(out_wav),
    ])

    # 4. Extract silencedetect timestamps for caption syncing
    sd = subprocess.run(
        ["ffmpeg", "-i", str(out_wav), "-af", "silencedetect=noise=-32dB:d=0.25", "-f", "null", "-"],
        text=True, capture_output=True
    )
    silences = []
    for line in sd.stderr.splitlines():
        m = re.search(r"silence_(start|end):\s*([0-9.]+)", line)
        if m:
            silences.append({m.group(1): float(m.group(2))})
    if args.cues_json:
        Path(args.cues_json).write_text(json.dumps(silences, indent=2), encoding="utf-8")
    print(f"DONE: Mastered HMK_v2 voiceover saved to {out_wav}")


if __name__ == "__main__":
    main()

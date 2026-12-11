#!/usr/bin/env python3
"""
Mandatory Voiceover Pipeline for hamidhmk.ir Reels Engine (V2.5).
Enforces: Google TTS (Charon) -> -38dB Gate -> RVC HMK_v2 -> -15 LUFS
          -> silencedetect JSON + 30fps vocal amplitude envelope JSON.
Never use raw gTTS / edge-tts / un-converted TTS.
"""
import argparse
import json
import math
import os
import re
import struct
import subprocess
import sys
import wave
from pathlib import Path


def run(cmd, cwd=None):
    print("+", " ".join(str(c) for c in cmd))
    res = subprocess.run(cmd, cwd=cwd, text=True, capture_output=True)
    if res.returncode != 0:
        print(res.stdout)
        print(res.stderr, file=sys.stderr)
        sys.exit(res.returncode)
    return res


def extract_silences(wav_path: Path) -> list:
    sd = subprocess.run(
        ["ffmpeg", "-i", str(wav_path), "-af", "silencedetect=noise=-35dB:d=0.12", "-f", "null", "-"],
        text=True, capture_output=True
    )
    silences = []
    for line in sd.stderr.splitlines():
        m = re.search(r"silence_(start|end):\s*([0-9.]+)", line)
        if m:
            silences.append({m.group(1): float(m.group(2))})
    return silences


def extract_audio_envelope(wav_path: Path, fps: int = 30) -> list:
    """Extract normalized, smoothed 0.0..1.0 RMS energy per video frame."""
    with wave.open(str(wav_path), "rb") as wf:
        n_channels = wf.getnchannels()
        sampwidth = wf.getsampwidth()
        framerate = wf.getframerate()
        n_frames = wf.getnframes()
        raw = wf.readframes(n_frames)

    if sampwidth != 2:
        tmp_pcm = wav_path.with_name(wav_path.stem + "_pcm16.wav")
        run(["ffmpeg", "-y", "-i", str(wav_path), "-ar", "44100", "-ac", "1", "-sample_fmt", "s16", str(tmp_pcm)])
        return extract_audio_envelope(tmp_pcm, fps=fps)

    samples = struct.unpack(f"<{len(raw) // 2}h", raw)
    if n_channels > 1:
        samples = samples[::n_channels]

    samples_per_video_frame = max(1, int(framerate / fps))
    rms_values = []
    for i in range(0, len(samples), samples_per_video_frame):
        chunk = samples[i : i + samples_per_video_frame]
        if not chunk:
            break
        mean_sq = sum(s * s for s in chunk) / len(chunk)
        rms_values.append(math.sqrt(mean_sq))

    if not rms_values:
        return []

    sorted_rms = sorted(rms_values)
    p95 = sorted_rms[min(len(sorted_rms) - 1, int(len(sorted_rms) * 0.95))]
    norm_div = max(1.0, p95)

    normalized = [min(1.0, v / norm_div) for v in rms_values]
    smoothed = []
    prev = 0.0
    for val in normalized:
        alpha = 0.55 if val > prev else 0.28
        prev = prev + alpha * (val - prev)
        smoothed.append(round(prev, 3))
    return smoothed


def main():
    p = argparse.ArgumentParser(description="HMK_v2 RVC + -15 LUFS Voiceover Pipeline (V2.5)")
    p.add_argument("--input-tts", help="Path to raw Google TTS (Charon) WAV")
    p.add_argument("--output-wav", required=True, help="Path to final mastered -15 LUFS WAV")
    p.add_argument("--rvc-repo", default=os.environ.get("HMK_RVC_REPO", "./rvc_repo"))
    p.add_argument("--rvc-python", default=os.environ.get("HMK_RVC_PYTHON", "./rvc_infer_env/bin/python"))
    p.add_argument("--model-pth", default=os.environ.get("HMK_MODEL_PTH", "./downloads/rvc_model/HMK_v2.pth"))
    p.add_argument("--index-file", default=os.environ.get("HMK_INDEX_FILE", "./downloads/rvc_model/HMK_v2.index"))
    p.add_argument("--cues-json", default="", help="Optional path to save silencedetect timestamps JSON")
    p.add_argument("--envelope-json", default="", help="Optional path to save 30fps vocal amplitude envelope JSON")
    p.add_argument("--fps", type=int, default=30, help="Video FPS for amplitude envelope (default: 30)")
    p.add_argument("--analyze-only", action="store_true", help="Skip RVC/mastering and only extract cues + envelope from --output-wav")
    args = p.parse_args()

    out_wav = Path(args.output_wav).resolve()

    if not args.analyze_only:
        if not args.input_tts:
            sys.exit("ERROR: --input-tts is required unless --analyze-only is set")
        in_wav = Path(args.input_tts).resolve()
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

        run([
            "ffmpeg", "-y", "-i", str(in_wav),
            "-af", "agate=threshold=-38dB:ratio=6:attack=5:release=50,volume=-6dB",
            "-ar", "44100", "-ac", "1", str(gated_wav),
        ])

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

        run([
            "ffmpeg", "-y", "-i", str(rvc_raw),
            "-af", "loudnorm=I=-15:TP=-1.5:LRA=11",
            "-ar", "44100", "-ac", "1", str(out_wav),
        ])

    if not out_wav.exists():
        sys.exit(f"ERROR: Mastered WAV not found: {out_wav}")

    if args.cues_json:
        silences = extract_silences(out_wav)
        Path(args.cues_json).write_text(json.dumps(silences, indent=2), encoding="utf-8")
        print(f"SAVED cues JSON ({len(silences)} events) -> {args.cues_json}")

    env_path = Path(args.envelope_json) if args.envelope_json else out_wav.with_name(out_wav.stem + "_env.json")
    envelope = extract_audio_envelope(out_wav, fps=args.fps)
    env_path.write_text(json.dumps(envelope), encoding="utf-8")
    print(f"DONE: HMK_v2 voiceover ({len(envelope)} frames @ {args.fps}fps) -> {out_wav} & {env_path}")


if __name__ == "__main__":
    main()

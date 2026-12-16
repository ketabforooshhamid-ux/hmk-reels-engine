#!/usr/bin/env python3
"""
Mandatory Voiceover Pipeline for hamidhmk.ir Reels Engine (V2.8).
Enforces: Google TTS (Charon) -> -38dB Pre-Gate -> RVC HMK_v3
          -> Post-Gate (-40dB) + Highpass (85Hz) + Lowpass (12kHz) + -13 LUFS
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

POST_MASTER_AF = (
    "agate=threshold=-40dB:ratio=8:attack=5:release=60,"
    "highpass=f=75,lowpass=f=14500,"
    "equalizer=f=180:width_type=o:width=1.2:g=2.5,"
    "equalizer=f=420:width_type=o:width=1.0:g=-1.5,"
    "equalizer=f=3200:width_type=o:width=1.2:g=2.0,"
    "acompressor=threshold=-18dB:ratio=3:attack=8:release=80:makeup=3,"
    "loudnorm=I=-13:TP=-1.0:LRA=9"
)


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



def _wav_duration(wav_path: Path) -> float:
    with wave.open(str(wav_path), "rb") as wf:
        return wf.getnframes() / float(wf.getframerate())


def _compute_split_points(gated_wav: Path, target_chunk_sec: float = 18.0) -> list[float]:
    dur = _wav_duration(gated_wav)
    if dur <= 22.0:
        return [0.0, dur]
    raw_silences = extract_silences(gated_wav)
    midpoints = []
    cur_start = None
    for item in raw_silences:
        if "start" in item:
            cur_start = item["start"]
        elif "end" in item and cur_start is not None:
            midpoints.append((cur_start + item["end"]) / 2.0)
            cur_start = None
    cuts = [0.0]
    t = 0.0
    while dur - t > 22.0:
        ideal = t + target_chunk_sec
        candidates = [m for m in midpoints if t + 10.0 <= m <= t + 22.0]
        if candidates:
            nxt = min(candidates, key=lambda m: abs(m - ideal))
        else:
            nxt = ideal
        cuts.append(round(nxt, 3))
        t = nxt
    cuts.append(round(dur, 3))
    return cuts


def main():
    p = argparse.ArgumentParser(description="HMK_v3 RVC + Post-Gate/EQ/-13 LUFS Voiceover Pipeline (V2.8)")
    p.add_argument("--input-tts", help="Path to raw Google TTS (Charon) WAV")
    p.add_argument("--from-rvc-raw", default="", help="Optional existing *_rvc_raw.wav to master without re-running RVC")
    p.add_argument("--output-wav", required=True, help="Path to final mastered -13 LUFS WAV")
    p.add_argument("--rvc-repo", default=os.environ.get("HMK_RVC_REPO", "./rvc_repo"))
    p.add_argument("--rvc-python", default=os.environ.get("HMK_RVC_PYTHON", "./rvc_infer_env/bin/python"))
    p.add_argument("--model-pth", default=os.environ.get("HMK_MODEL_PTH", "./downloads/rvc_model/HMK_v3.pth"))
    p.add_argument("--index-file", default=os.environ.get("HMK_INDEX_FILE", "./downloads/rvc_model/HMK_v3.index"))
    p.add_argument("--index-rate", default=os.environ.get("HMK_INDEX_RATE", "0.58"))
    p.add_argument("--rms-mix-rate", default=os.environ.get("HMK_RMS_MIX_RATE", "0.68"))
    p.add_argument("--protect", default=os.environ.get("HMK_PROTECT", "0.46"))
    p.add_argument("--cues-json", default="", help="Optional path to save silencedetect timestamps JSON")
    p.add_argument("--envelope-json", default="", help="Optional path to save 30fps vocal amplitude envelope JSON")
    p.add_argument("--fps", type=int, default=30, help="Video FPS for amplitude envelope (default: 30)")
    p.add_argument("--analyze-only", action="store_true", help="Skip RVC/mastering and only extract cues + envelope from --output-wav")
    p.add_argument("--sfx-cues", default="", help="Optional sfx_cues.json to mix ambient bed, heartbeat & foley with smart ducking")
    args = p.parse_args()

    out_wav = Path(args.output_wav).resolve()

    if not args.analyze_only:
        out_wav.parent.mkdir(parents=True, exist_ok=True)
        if args.from_rvc_raw:
            rvc_raw = Path(args.from_rvc_raw).resolve()
            if not rvc_raw.exists():
                sys.exit(f"ERROR: RVC raw WAV not found: {rvc_raw}")
        else:
            if not args.input_tts:
                sys.exit("ERROR: --input-tts is required unless --analyze-only or --from-rvc-raw is set")
            in_wav = Path(args.input_tts).resolve()
            rvc_repo = Path(args.rvc_repo).resolve()
            rvc_py = Path(os.path.abspath(args.rvc_python))
            model_pth = Path(args.model_pth).resolve()
            index_file = Path(args.index_file).resolve()

            if not in_wav.exists():
                sys.exit(f"ERROR: Input TTS WAV not found: {in_wav}")
            if not model_pth.is_file() or model_pth.stat().st_size < 10_000_000:
                sys.exit("ERROR: HMK_v3 model is missing or suspiciously small: {}".format(model_pth))
            if not index_file.is_file() or index_file.stat().st_size < 1_000_000:
                sys.exit("ERROR: HMK_v3 retrieval index is required and missing/invalid: {}".format(index_file))
            if not rvc_py.exists() or not (rvc_repo / "infer/cli.py").exists():
                sys.exit(
                    f"ERROR: RVC runtime missing (python={rvc_py}, repo={rvc_repo}). "
                    "Run scripts/preflight_check.sh or set HMK_RVC_REPO / HMK_RVC_PYTHON."
                )

            gated_wav = out_wav.with_name(out_wav.stem + "_gated.wav")
            rvc_raw = out_wav.with_name(out_wav.stem + "_rvc_raw.wav")

            # 1. Pre-gate to prevent RMVPE silence glitches
            run([
                "ffmpeg", "-y", "-i", str(in_wav),
                "-af", "agate=threshold=-38dB:ratio=6:attack=5:release=50,volume=-6dB",
                "-ar", "44100", "-ac", "1", str(gated_wav),
            ])

            # 2. Mandatory RVC HMK_v3 inference (chunked at silences if >22s to avoid runner OOM)
            env = os.environ.copy()
            env["PYTHONPATH"] = str(rvc_repo)
            cuts = _compute_split_points(gated_wav, target_chunk_sec=18.0)
            if len(cuts) <= 2:
                chunk_pairs = [(gated_wav, rvc_raw)]
            else:
                print(f"Chunking {cuts[-1]:.2f}s audio into {len(cuts) - 1} segments for RVC HMK_v3: {cuts}")
                chunk_pairs = []
                for idx in range(len(cuts) - 1):
                    c_in = out_wav.with_name(f"{out_wav.stem}_chunk_{idx:02d}.wav")
                    c_out = out_wav.with_name(f"{out_wav.stem}_rvc_chunk_{idx:02d}.wav")
                    run([
                        "ffmpeg", "-y", "-i", str(gated_wav),
                        "-ss", str(cuts[idx]), "-to", str(cuts[idx + 1]),
                        "-ar", "44100", "-ac", "1", str(c_in),
                    ])
                    chunk_pairs.append((c_in, c_out))

            for c_in, c_out in chunk_pairs:
                cmd = [
                    str(rvc_py), "infer/cli.py",
                    "--model", str(model_pth),
                    "--input", str(c_in),
                    "--output", str(c_out),
                    "--pitch", "0",
                    "--f0-method", "rmvpe",
                    "--index-rate", str(args.index_rate),
                    "--rms-mix-rate", str(args.rms_mix_rate),
                    "--protect", str(args.protect),
                    "--format", "wav",
                    "--overwrite",
                ]
                cmd.extend(["--index", str(index_file)])

                print("+", " ".join(cmd))
                res = subprocess.run(cmd, cwd=str(rvc_repo), env=env, text=True, capture_output=True)
                if res.returncode != 0:
                    print(res.stdout)
                    print(res.stderr, file=sys.stderr)
                    sys.exit(res.returncode)
                if not c_out.is_file() or c_out.stat().st_size < 100_000:
                    sys.exit("ERROR: RVC HMK_v3 did not produce a valid output file: {}".format(c_out))

            if len(chunk_pairs) > 1:
                concat_txt = out_wav.with_name(f"{out_wav.stem}_rvc_concat.txt")
                concat_txt.write_text(
                    "".join(f"file '{c_out.resolve()}'\n" for _, c_out in chunk_pairs),
                    encoding="utf-8",
                )
                run([
                    "ffmpeg", "-y", "-f", "concat", "-safe", "0",
                    "-i", str(concat_txt), "-ar", "44100", "-ac", "1", str(rvc_raw),
                ])

        if not rvc_raw.is_file() or rvc_raw.stat().st_size < 100_000:
            sys.exit("ERROR: RVC conversion output is missing or invalid: {}".format(rvc_raw))

        # 3. Post-gate (-40dB) + Spectral Cleanup (85Hz-12kHz) + Master to -13 LUFS
        run([
            "ffmpeg", "-y", "-i", str(rvc_raw),
            "-af", POST_MASTER_AF,
            "-ar", "44100", "-ac", "1", str(out_wav),
        ])

    if not out_wav.exists():
        sys.exit(f"ERROR: Mastered WAV not found: {out_wav}")

    # 4. Extract silencedetect timestamps + 30fps vocal amplitude envelope
    if args.cues_json:
        silences = extract_silences(out_wav)
        Path(args.cues_json).write_text(json.dumps(silences, indent=2), encoding="utf-8")
        print(f"SAVED cues JSON ({len(silences)} events) -> {args.cues_json}")

    env_path = Path(args.envelope_json) if args.envelope_json else out_wav.with_name(out_wav.stem + "_env.json")
    envelope = extract_audio_envelope(out_wav, fps=args.fps)
    env_path.write_text(json.dumps(envelope), encoding="utf-8")
    print(f"DONE: HMK_v3 voiceover ({len(envelope)} frames @ {args.fps}fps) -> {out_wav} & {env_path}")
    if args.sfx_cues:
        sfx_script = Path(__file__).with_name("sfx_engine.py")
        sfx_out = out_wav.with_name(out_wav.stem + "_sfx.wav")
        run([
            sys.executable, str(sfx_script),
            "--voice-wav", str(out_wav),
            "--envelope-json", str(env_path),
            "--sfx-cues", args.sfx_cues,
            "--fps", str(args.fps),
            "--output-wav", str(sfx_out),
        ])


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""
HMK V4 Phase 1 — Audio-First Timeline & 30fps Lip-Sync Envelope Generator.

1. Trims leading/trailing silence from per-line WAV clips.
2. Places clips sequentially with natural breathing pauses (0.35s-0.45s) without heavy atempo.
3. Mixes onto a stereo 44100 Hz track with studio EQ + -12.5 LUFS loudnorm.
4. Extracts a 30fps normalized RMS amplitude envelope (audio_envelope.json) for real lip-sync.
5. Emits audio_timeline.json with exact startSec/endSec for V4 config.ts.
"""

import argparse
import json
import math
import os
import struct
import subprocess
import wave


def run_ffmpeg(args: list[str]) -> None:
    subprocess.run(
        ["ffmpeg", "-y", *args],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        check=True,
    )


def get_duration(path: str) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            path,
        ]
    )
    return float(out.decode().strip())


def extract_30fps_envelope(wav_path: str, fps: int = 30) -> list[float]:
    with wave.open(wav_path, "rb") as wf:
        n_channels = wf.getnchannels()
        sampwidth = wf.getsampwidth()
        framerate = wf.getframerate()
        n_frames = wf.getnframes()
        raw = wf.readframes(n_frames)

    if sampwidth != 2:
        raise ValueError(f"Expected 16-bit PCM WAV, got sampwidth={sampwidth}")

    total_samples = len(raw) // 2
    samples = struct.unpack(f"<{total_samples}h", raw)
    if n_channels == 2:
        mono = [
            0.5 * (samples[i] + samples[i + 1]) / 32768.0
            for i in range(0, total_samples, 2)
        ]
    else:
        mono = [s / 32768.0 for s in samples]

    samples_per_video_frame = framerate / fps
    total_video_frames = int(round(len(mono) / samples_per_video_frame))
    rms_values: list[float] = []

    for vf in range(total_video_frames):
        s_idx = int(vf * samples_per_video_frame)
        e_idx = min(len(mono), int((vf + 1) * samples_per_video_frame))
        if e_idx <= s_idx:
            rms_values.append(0.0)
            continue
        sq_sum = sum(mono[k] * mono[k] for k in range(s_idx, e_idx))
        rms = math.sqrt(sq_sum / (e_idx - s_idx))
        rms_values.append(rms)

    peak = max(rms_values) if rms_values else 1.0
    if peak < 1e-6:
        peak = 1.0
    return [round(min(1.0, (v / peak) ** 0.75), 3) for v in rms_values]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--manifest", required=True, help="JSON list of {id, speakerId, wavPath, textFa}")
    parser.add_argument("--out-dir", required=True)
    parser.add_argument("--fps", type=int, default=30)
    parser.add_argument("--pause-sec", type=float, default=0.38)
    parser.add_argument("--lead-sec", type=float, default=0.6)
    args = parser.parse_args()

    os.makedirs(args.out_dir, exist_ok=True)
    trim_dir = os.path.join(args.out_dir, "trimmed")
    os.makedirs(trim_dir, exist_ok=True)

    with open(args.manifest, "r", encoding="utf-8") as f:
        lines = json.load(f)

    cursor = args.lead_sec
    timeline = []
    inputs = []
    filter_parts = []
    mix_labels = ["[0:a]"]

    for idx, item in enumerate(lines, start=1):
        trm_path = os.path.join(trim_dir, f"{item['id']}.wav")
        run_ffmpeg([
            "-i", item["wavPath"],
            "-af", "silenceremove=start_periods=1:start_duration=0.05:start_threshold=-38dB,areverse,silenceremove=start_periods=1:start_duration=0.05:start_threshold=-38dB,areverse",
            trm_path,
        ])
        dur = get_duration(trm_path)
        start_sec = round(cursor, 2)
        end_sec = round(cursor + dur, 2)
        timeline.append({
            "id": item["id"],
            "speakerId": item["speakerId"],
            "startSec": start_sec,
            "endSec": end_sec,
            "durationSec": round(dur, 2),
            "textFa": item["textFa"],
        })
        delay_ms = int(round(start_sec * 1000))
        inputs.extend(["-i", trm_path])
        filter_parts.append(
            f"[{idx}:a]aresample=44100,aformat=channel_layouts=stereo,adelay={delay_ms}|{delay_ms}[a{idx}]"
        )
        mix_labels.append(f"[a{idx}]")
        cursor = end_sec + args.pause_sec

    total_sec = round(cursor + 0.6, 2)
    base_inputs = ["-f", "lavfi", "-t", str(total_sec), "-i", "anullsrc=r=44100:cl=stereo"] + inputs
    amix_in = "".join(mix_labels)
    studio_chain = (
        f"{amix_in}amix=inputs={len(mix_labels)}:duration=first:normalize=0,"
        "highpass=f=75,lowpass=f=14500,"
        "equalizer=f=180:width_type=o:width=1.2:g=2.5,"
        "equalizer=f=420:width_type=o:width=1.0:g=-1.5,"
        "equalizer=f=3200:width_type=o:width=1.2:g=2.0,"
        "acompressor=threshold=-18dB:ratio=3:attack=8:release=80:makeup=3,"
        "loudnorm=I=-12.5:TP=-1.5:LRA=7[aout]"
    )
    filter_complex = ";".join(filter_parts) + ";" + studio_chain

    master_wav = os.path.join(args.out_dir, "master_audio.wav")
    run_ffmpeg(base_inputs + [
        "-filter_complex", filter_complex,
        "-map", "[aout]",
        "-t", str(total_sec),
        "-ar", "44100",
        "-ac", "2",
        "-sample_fmt", "s16",
        master_wav,
    ])

    envelope = extract_30fps_envelope(master_wav, fps=args.fps)

    with open(os.path.join(args.out_dir, "audio_timeline.json"), "w", encoding="utf-8") as f:
        json.dump({"totalSec": total_sec, "fps": args.fps, "lines": timeline}, f, ensure_ascii=False, indent=2)

    with open(os.path.join(args.out_dir, "audio_envelope.json"), "w", encoding="utf-8") as f:
        json.dump({"fps": args.fps, "totalFrames": len(envelope), "envelope": envelope}, f)

    print(f"Phase 1 Sync Complete: totalSec={total_sec}s, frames={len(envelope)}, master={master_wav}")


if __name__ == "__main__":
    main()

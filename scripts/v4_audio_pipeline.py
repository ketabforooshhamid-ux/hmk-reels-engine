#!/usr/bin/env python3
"""
HMK V4 Multi-Track Audio Pipeline
- Keeps Owner Narration and per-character Gemini TTS Dialogue on SEPARATE tracks until final mixing.
- Never substitutes Owner Narration with generic TTS.
- Uses verified Gemini TTS models (gemini-3.8-flash-tts / gemini-2.5-flash-preview-tts) & prebuilt voices.
"""
import argparse
import json
import os
import subprocess
import sys
import wave
from pathlib import Path
import numpy as np

SR = 44100


def write_wav_mono(path: Path, samples: np.ndarray, sr: int = SR) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    clipped = np.clip(samples, -0.99, 0.99)
    pcm = (clipped * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())


def read_wav_mono(path: Path) -> np.ndarray:
    with wave.open(str(path), "rb") as wf:
        ch = wf.getnchannels()
        sr = wf.getframerate()
        raw = wf.readframes(wf.getnframes())
    if sr != SR:
        tmp = path.with_name(path.stem + "_44k.wav")
        subprocess.run(
            ["ffmpeg", "-y", "-i", str(path), "-ar", str(SR), "-ac", "1", str(tmp)],
            check=True,
            capture_output=True,
        )
        return read_wav_mono(tmp)
    data = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    if ch > 1:
        data = data.reshape(-1, ch).mean(axis=1)
    return data


def synth_warm_studio_bed(duration_sec: float, transitions: list[float]) -> np.ndarray:
    n = int(duration_sec * SR)
    t = np.arange(n, dtype=np.float32) / SR
    # Warm sunlit harmonic pad (A2=110Hz, E3=165Hz, C#4=277.18Hz) - gentle & inviting
    pad = (
        0.45 * np.sin(2 * np.pi * 110.0 * t)
        + 0.28 * np.sin(2 * np.pi * 165.0 * t + 0.4)
        + 0.14 * np.sin(2 * np.pi * 277.18 * t + 1.1)
    )
    lfo = 0.72 + 0.28 * np.sin(2 * np.pi * 0.09 * t)
    bed = pad * lfo * (10.0 ** (-26.0 / 20.0))

    # Subtle warm chime at scene transitions
    for ts in transitions:
        idx = int(ts * SR)
        chime_len = int(0.8 * SR)
        if idx + chime_len < n:
            ct = np.arange(chime_len, dtype=np.float32) / SR
            env = np.exp(-ct * 4.5) * (1.0 - np.exp(-ct * 40.0))
            chime = (
                0.6 * np.sin(2 * np.pi * 554.37 * ct)
                + 0.4 * np.sin(2 * np.pi * 830.61 * ct)
            ) * env * (10.0 ** (-20.0 / 20.0))
            bed[idx : idx + chime_len] += chime

    fade = int(0.6 * SR)
    bed[:fade] *= np.linspace(0.0, 1.0, fade, dtype=np.float32)
    bed[-fade:] *= np.linspace(1.0, 0.0, fade, dtype=np.float32)
    return bed.astype(np.float32)


def main() -> None:
    p = argparse.ArgumentParser(description="HMK V4 Multi-Track Audio Pipeline")
    p.add_argument("--manifest", required=True, help="Path to audio_manifest.json")
    p.add_argument("--out-dir", required=True, help="Output directory for stems and mix")
    p.add_argument("--owner-narration", default="", help="Optional path to owner-provided narration WAV")
    args = p.parse_args()

    manifest = json.loads(Path(args.manifest).read_text(encoding="utf-8"))
    out_dir = Path(args.out_dir).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)

    ep_id = manifest["episode_id"]
    dur = float(manifest["duration_sec"])
    n_samples = int(dur * SR)

    report = {
        "episode_id": ep_id,
        "duration_sec": dur,
        "tracks": {},
        "blockers": [],
    }

    # 1. Track 1: Owner Narration (NEVER substitute with TTS)
    owner_wav = args.owner_narration or manifest["narrator"].get("required_file", "")
    narr_path = out_dir / f"{ep_id}_track_01_narration.wav"
    if owner_wav and Path(owner_wav).exists():
        narr_samples = read_wav_mono(Path(owner_wav))
        padded = np.zeros(n_samples, dtype=np.float32)
        copy_n = min(n_samples, len(narr_samples))
        padded[:copy_n] = narr_samples[:copy_n]
        write_wav_mono(narr_path, padded)
        report["tracks"]["narration"] = {"path": str(narr_path), "status": "READY_OWNER_RECORDING"}
    else:
        write_wav_mono(narr_path, np.zeros(n_samples, dtype=np.float32))
        report["tracks"]["narration"] = {
            "path": str(narr_path),
            "status": "PENDING_OWNER_RECORDING",
        }
        report["blockers"].append(
            "Owner-provided narration recording not found; emitted silent stem without TTS substitution."
        )

    # 2. Track 2+: Separate Character Dialogue Tracks via Gemini TTS
    gemini_key = os.environ.get("GEMINI_API_KEY", "").strip()
    tts_script = Path(__file__).with_name("tts_gemini.py")
    char_tracks: dict[str, np.ndarray] = {
        cid: np.zeros(n_samples, dtype=np.float32) for cid in manifest["characters"]
    }

    if not gemini_key:
        report["blockers"].append(
            "GEMINI_API_KEY not set in environment; character dialogue stems emitted as silent placeholders."
        )

    for idx, (cid, ccfg) in enumerate(manifest["characters"].items(), start=2):
        c_path = out_dir / f"{ep_id}_track_{idx:02d}_char_{cid}.wav"
        lines = [l for l in manifest["dialogue_lines"] if l["speaker_id"] == cid]
        if gemini_key:
            for line in lines:
                line_wav = out_dir / f"tmp_{line['id']}.wav"
                subprocess.run(
                    [
                        sys.executable,
                        str(tts_script),
                        "--text",
                        line["text_fa"],
                        "--output-wav",
                        str(line_wav),
                        "--voice",
                        ccfg["gemini_voice"],
                        "--model",
                        ccfg["gemini_model"],
                        "--style-prompt",
                        ccfg["style_prompt"],
                    ],
                    check=True,
                )
                lsamp = read_wav_mono(line_wav)
                s_idx = int(float(line["start_sec"]) * SR)
                e_idx = min(n_samples, s_idx + len(lsamp))
                char_tracks[cid][s_idx:e_idx] += lsamp[: e_idx - s_idx]
                line_wav.unlink(missing_ok=True)
            status = f"READY_GEMINI_TTS ({ccfg['gemini_model']}:{ccfg['gemini_voice']})"
        else:
            status = f"PENDING_GEMINI_API_KEY ({ccfg['gemini_model']}:{ccfg['gemini_voice']})"

        write_wav_mono(c_path, char_tracks[cid])
        report["tracks"][f"char_{cid}"] = {
            "path": str(c_path),
            "voice": ccfg["gemini_voice"],
            "model": ccfg["gemini_model"],
            "status": status,
        }

    # 3. Track N: Warm Studio Bed & Transition Foley
    bed_samples = synth_warm_studio_bed(dur, manifest.get("scene_transitions_sec", []))
    bed_path = out_dir / f"{ep_id}_track_99_sfx_bed.wav"
    write_wav_mono(bed_path, bed_samples)
    report["tracks"]["sfx_bed"] = {"path": str(bed_path), "status": "READY_PROCEDURAL_BED"}

    # 4. Final Mix (-14 LUFS loudnorm)
    mix_raw = out_dir / f"{ep_id}_mix_raw.wav"
    mix_final = out_dir / f"{ep_id}_mix.wav"
    mixed = read_wav_mono(narr_path) + bed_samples
    for cid in char_tracks:
        mixed += char_tracks[cid]
    write_wav_mono(mix_raw, mixed)

    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(mix_raw),
            "-af",
            "loudnorm=I=-14:TP=-1.0:LRA=9",
            "-ar",
            str(SR),
            "-ac",
            "1",
            str(mix_final),
        ],
        check=True,
        capture_output=True,
    )
    mix_raw.unlink(missing_ok=True)
    report["final_mix"] = str(mix_final)

    report_path = out_dir / f"{ep_id}_audio_report.json"
    report_path.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    print(json.dumps(report, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()

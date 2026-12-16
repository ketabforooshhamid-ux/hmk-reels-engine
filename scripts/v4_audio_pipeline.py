#!/usr/bin/env python3
"""
HMK V4 Multi-Track Audio Pipeline
- Keeps Owner Narration (or HMK_v3 RVC cloned narration) and per-character Gemini TTS Dialogue on SEPARATE tracks until final mixing.
- Never substitutes Owner Narration with raw, unconverted generic TTS.
- Uses verified Gemini TTS models (gemini-2.5-flash-preview-tts / gemini-3.8-flash-tts) & prebuilt voices.
- Narrator RVC path: Gemini TTS Iapetus (unvocalized Tehrani Persian, NO diacritics) -> -38dB Pre-Gate -> RVC HMK_v3 (rmvpe) -> Studio EQ & -12.5 LUFS Mastering.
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

STUDIO_EQ_AF = (
    "agate=threshold=-40dB:ratio=8:attack=5:release=60,"
    "highpass=f=75,lowpass=f=14500,"
    "equalizer=f=180:width_type=o:width=1.2:g=2.5,"
    "equalizer=f=420:width_type=o:width=1.0:g=-1.5,"
    "equalizer=f=3200:width_type=o:width=1.2:g=2.0,"
    "acompressor=threshold=-18dB:ratio=3:attack=8:release=80:makeup=3"
)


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
    pad = (
        0.45 * np.sin(2 * np.pi * 110.0 * t)
        + 0.28 * np.sin(2 * np.pi * 165.0 * t + 0.4)
        + 0.14 * np.sin(2 * np.pi * 277.18 * t + 1.1)
    )
    lfo = 0.72 + 0.28 * np.sin(2 * np.pi * 0.09 * t)
    bed = pad * lfo * (10.0 ** (-26.0 / 20.0))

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


def convert_line_to_hmk_rvc(
    raw_tts_wav: Path,
    out_wav: Path,
    rvc_repo: Path,
    rvc_python: Path,
    model_pth: Path,
    model_index: Path,
    atempo: float = 1.04,
) -> None:
    """Apply -38dB pre-gate -> RVC HMK_v3 (rmvpe) -> Studio EQ."""
    gated = raw_tts_wav.with_name(raw_tts_wav.stem + "_gated.wav")
    rvc_raw = raw_tts_wav.with_name(raw_tts_wav.stem + "_rvc.wav")

    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(raw_tts_wav),
            "-af",
            "agate=threshold=-38dB:ratio=6:attack=5:release=50,volume=-6dB",
            str(gated),
        ],
        check=True,
        capture_output=True,
    )

    cmd = [
        str(rvc_python),
        str(rvc_repo / "infer" / "cli.py"),
        "--f0up_key",
        "0",
        "--input_path",
        str(gated),
        "--index_path",
        str(model_index) if model_index.exists() else "",
        "--f0method",
        "rmvpe",
        "--opt_path",
        str(rvc_raw),
        "--model_name",
        str(model_pth),
        "--index_rate",
        "0.55",
        "--device",
        "cpu",
        "--is_half",
        "False",
        "--filter_radius",
        "3",
        "--resample_sr",
        "0",
        "--rms_mix_rate",
        "0.72",
        "--protect",
        "0.50",
    ]
    subprocess.run(cmd, check=True, cwd=str(rvc_repo))

    af_chain = STUDIO_EQ_AF
    if abs(atempo - 1.0) > 0.005:
        af_chain = f"{af_chain},atempo={atempo:.3f}"

    subprocess.run(
        ["ffmpeg", "-y", "-i", str(rvc_raw), "-af", af_chain, "-ar", str(SR), "-ac", "1", str(out_wav)],
        check=True,
        capture_output=True,
    )
    gated.unlink(missing_ok=True)
    rvc_raw.unlink(missing_ok=True)


def main() -> None:
    p = argparse.ArgumentParser(description="HMK V4 Multi-Track Audio Pipeline")
    p.add_argument("--manifest", required=True, help="Path to audio_manifest.json")
    p.add_argument("--out-dir", required=True, help="Output directory for stems and mix")
    p.add_argument("--owner-narration", default="", help="Optional path to owner-provided narration WAV")
    p.add_argument(
        "--narrator-mode",
        choices=["auto", "owner", "rvc"],
        default="auto",
        help="Narrator source: owner recording or Gemini Iapetus + HMK_v3 RVC clone (default: auto)",
    )
    p.add_argument("--rvc-repo", default="./rvc_repo", help="Path to RVC repository")
    p.add_argument("--rvc-python", default="./rvc_infer_env/bin/python", help="Path to RVC Python binary")
    p.add_argument("--rvc-model-dir", default="./downloads/rvc_model", help="Directory containing HMK_v3.pth & .index")
    p.add_argument("--narrator-atempo", type=float, default=1.04, help="Fluidity tempo factor for RVC narrator")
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

    gemini_key = os.environ.get("GEMINI_API_KEY", "").strip()
    tts_script = Path(__file__).with_name("tts_gemini.py")

    # 1. Track 1: Owner Narration OR Mandatory HMK_v3 RVC Cloned Narration (NEVER raw generic TTS)
    owner_wav = args.owner_narration or manifest.get("narrator", {}).get("required_file", "")
    narr_path = out_dir / f"{ep_id}_track_01_narration.wav"
    rvc_repo = Path(args.rvc_repo).resolve()
    rvc_python = Path(args.rvc_python).resolve()
    rvc_model_dir = Path(args.rvc_model_dir).resolve()
    model_pth = rvc_model_dir / "HMK_v3.pth"
    model_index = rvc_model_dir / "HMK_v3.index"

    if args.narrator_mode != "rvc" and owner_wav and Path(owner_wav).exists():
        narr_samples = read_wav_mono(Path(owner_wav))
        padded = np.zeros(n_samples, dtype=np.float32)
        copy_n = min(n_samples, len(narr_samples))
        padded[:copy_n] = narr_samples[:copy_n]
        write_wav_mono(narr_path, padded)
        report["tracks"]["narration"] = {"path": str(narr_path), "status": "READY_OWNER_RECORDING"}
    else:
        narr_lines = [l for l in manifest["dialogue_lines"] if l["speaker_id"] == "narrator"]
        if gemini_key and model_pth.exists() and (rvc_repo / "infer" / "cli.py").exists() and rvc_python.exists():
            narr_buf = np.zeros(n_samples, dtype=np.float32)
            narr_cfg = manifest.get("narrator", {})
            narr_model = narr_cfg.get("gemini_model", "gemini-2.5-flash-preview-tts")
            narr_voice = narr_cfg.get("gemini_voice", "Iapetus")
            narr_style = narr_cfg.get(
                "style_prompt",
                "با لحن صمیمی، گرم، مطمئن و ریتم طبیعی تهرانی روایت کن:",
            )
            for line in narr_lines:
                raw_wav = out_dir / f"tmp_{line['id']}_raw.wav"
                rvc_out = out_dir / f"tmp_{line['id']}_hmk_v3.wav"
                subprocess.run(
                    [
                        sys.executable,
                        str(tts_script),
                        "--text",
                        line["text_fa"],
                        "--output-wav",
                        str(raw_wav),
                        "--voice",
                        narr_voice,
                        "--model",
                        narr_model,
                        "--style-prompt",
                        narr_style,
                    ],
                    check=True,
                )
                convert_line_to_hmk_rvc(
                    raw_tts_wav=raw_wav,
                    out_wav=rvc_out,
                    rvc_repo=rvc_repo,
                    rvc_python=rvc_python,
                    model_pth=model_pth,
                    model_index=model_index,
                    atempo=args.narrator_atempo,
                )
                lsamp = read_wav_mono(rvc_out)
                s_idx = int(float(line["start_sec"]) * SR)
                e_idx = min(n_samples, s_idx + len(lsamp))
                narr_buf[s_idx:e_idx] += lsamp[: e_idx - s_idx]
                raw_wav.unlink(missing_ok=True)
                rvc_out.unlink(missing_ok=True)
            write_wav_mono(narr_path, narr_buf)
            report["tracks"]["narration"] = {
                "path": str(narr_path),
                "status": f"READY_RVC_HMK_V3 ({narr_model}:{narr_voice} -> HMK_v3)",
            }
        else:
            write_wav_mono(narr_path, np.zeros(n_samples, dtype=np.float32))
            report["tracks"]["narration"] = {
                "path": str(narr_path),
                "status": "PENDING_RVC_BOOTSTRAP_OR_OWNER_RECORDING",
            }
            report["blockers"].append(
                "Owner narration not found and RVC HMK_v3 / GEMINI_API_KEY not bootstrapped; run scripts/bootstrap_rvc.sh. Raw TTS substitution is forbidden."
            )

    # 2. Track 2+: Separate Character Dialogue Tracks via Gemini TTS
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

    # 4. Final Mix (-12.5 LUFS loudnorm)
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
            "loudnorm=I=-12.5:TP=-1.0:LRA=9",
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

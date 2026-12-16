#!/usr/bin/env python3
"""
HMK V4 Multi-Track Audio Pipeline
- Keeps Owner Narration (or HMK_v3 RVC cloned narration) and per-character Gemini TTS Dialogue on SEPARATE tracks until final mixing.
- Never substitutes Owner Narration with raw, unconverted generic TTS.
- Uses verified Gemini TTS models (gemini-2.5-flash-preview-tts / gemini-3.8-flash-tts) & prebuilt voices.
- Narrator RVC path: Gemini TTS Iapetus (unvocalized Tehrani Persian, NO diacritics) -> -38dB Pre-Gate -> RVC HMK_v3 (rmvpe) -> Studio EQ & -12.5 LUFS Mastering.
- Optional --lock-timeline mode: trims per-line silence, packs lines sequentially, runs ffmpeg silencedetect on final mix, writes 30fps audio_envelope.json, and locks config.ts.
"""
import argparse
import json
import os
import re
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


def trim_silence_wav(in_wav: Path, out_wav: Path) -> np.ndarray:
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(in_wav),
            "-af",
            "silenceremove=start_periods=1:start_duration=0.04:start_threshold=-38dB,areverse,silenceremove=start_periods=1:start_duration=0.04:start_threshold=-38dB,areverse",
            "-ar",
            str(SR),
            "-ac",
            "1",
            str(out_wav),
        ],
        check=True,
        capture_output=True,
    )
    trimmed = read_wav_mono(out_wav)
    if len(trimmed) < int(0.2 * SR):
        return read_wav_mono(in_wav)
    return trimmed


def extract_30fps_envelope(samples: np.ndarray, fps: int = 30) -> list[float]:
    samples_per_frame = SR / fps
    total_frames = int(round(len(samples) / samples_per_frame))
    rms_values: list[float] = []
    for vf in range(total_frames):
        s_idx = int(vf * samples_per_frame)
        e_idx = min(len(samples), int((vf + 1) * samples_per_frame))
        if e_idx <= s_idx:
            rms_values.append(0.0)
            continue
        seg = samples[s_idx:e_idx]
        rms = float(np.sqrt(np.mean(seg * seg)))
        rms_values.append(rms)
    peak = max(rms_values) if rms_values else 1.0
    if peak < 1e-6:
        peak = 1.0
    return [round(min(1.0, (v / peak) ** 0.75), 3) for v in rms_values]


def run_silencedetect(wav_path: Path) -> list[dict[str, float]]:
    res = subprocess.run(
        [
            "ffmpeg",
            "-i",
            str(wav_path),
            "-af",
            "silencedetect=noise=-36dB:d=0.25",
            "-f",
            "null",
            "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    events: list[dict[str, float]] = []
    cur_start: float | None = None
    for line in res.stderr.splitlines():
        m_start = re.search(r"silence_start:\s*([0-9.]+)", line)
        if m_start:
            cur_start = float(m_start.group(1))
        m_end = re.search(r"silence_end:\s*([0-9.]+)\s*\|\s*silence_duration:\s*([0-9.]+)", line)
        if m_end:
            events.append({
                "silence_start": cur_start if cur_start is not None else 0.0,
                "silence_end": float(m_end.group(1)),
                "silence_duration": float(m_end.group(2)),
            })
            cur_start = None
    return events


def lock_config_ts(
    config_path: Path,
    total_frames: int,
    scene_bounds: list[tuple[int, int]],
    line_timings: list[dict],
) -> None:
    src = config_path.read_text(encoding="utf-8")
    src = re.sub(
        r"(export const V4_EP\d+_TOTAL_FRAMES\s*=\s*)\d+;",
        rf"\g<1>{total_frames};",
        src,
    )
    for idx, (sf, ef) in enumerate(scene_bounds):
        pattern = re.compile(
            rf"(index:\s*{idx}\b.*?startFrame:\s*)\d+(,\s*endFrame:\s*)\d+",
            re.DOTALL,
        )
        src = pattern.sub(rf"\g<1>{sf}\g<2>{ef}", src, count=1)
    for lt in line_timings:
        lid = re.escape(lt["id"])
        pattern = re.compile(
            rf'(id:\s*"{lid}".*?startSec:\s*)[0-9.]+(,\s*endSec:\s*)[0-9.]+',
            re.DOTALL,
        )
        src = pattern.sub(rf"\g<1>{lt['start_sec']}\g<2>{lt['end_sec']}", src, count=1)
    config_path.write_text(src, encoding="utf-8")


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
    if n > 2 * fade:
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
        "--model",
        str(model_pth),
        "--input",
        str(gated),
        "--output",
        str(rvc_raw),
        "--pitch",
        "0",
        "--f0-method",
        "rmvpe",
        "--index-rate",
        "0.55",
        "--resample-sr",
        "0",
        "--rms-mix-rate",
        "0.72",
        "--protect",
        "0.50",
        "--format",
        "wav",
        "--overwrite",
    ]
    if model_index.exists():
        cmd.extend(["--index", str(model_index)])
    rvc_env = {**os.environ, "PYTHONPATH": str(rvc_repo)}
    subprocess.run(cmd, check=True, cwd=str(rvc_repo), env=rvc_env)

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
    p.add_argument("--lock-timeline", action="store_true", help="Pack lines sequentially and lock config.ts + audio_envelope.json")
    p.add_argument("--config-ts", default="", help="Path to episode config.ts to lock")
    p.add_argument("--envelope-out", default="", help="Path to write 30fps audio_envelope.json")
    args = p.parse_args()

    manifest_path = Path(args.manifest).resolve()
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    out_dir = Path(args.out_dir).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)

    ep_id = manifest["episode_id"]
    dur = float(manifest["duration_sec"])
    gemini_key = os.environ.get("GEMINI_API_KEY", "").strip()
    tts_script = Path(__file__).with_name("tts_gemini.py")

    rvc_repo = Path(args.rvc_repo).resolve()
    rvc_python = Path(os.path.abspath(args.rvc_python))
    rvc_model_dir = Path(args.rvc_model_dir).resolve()
    model_pth = rvc_model_dir / "HMK_v3.pth"
    model_index = rvc_model_dir / "HMK_v3.index"

    report: dict = {
        "episode_id": ep_id,
        "duration_sec": dur,
        "tracks": {},
        "blockers": [],
    }

    owner_wav = args.owner_narration or manifest.get("narrator", {}).get("required_file", "")
    narr_path = out_dir / f"{ep_id}_track_01_narration.wav"

    line_samples: dict[str, np.ndarray] = {}
    raw_tts_dir = manifest_path.parent / "raw_tts"
    rvc_ready = bool((gemini_key or raw_tts_dir.exists()) and model_pth.exists() and (rvc_repo / "infer" / "cli.py").exists() and rvc_python.exists())

    if args.narrator_mode != "rvc" and owner_wav and Path(owner_wav).exists():
        narr_mode_used = "owner"
    elif rvc_ready:
        narr_mode_used = "rvc"
        narr_cfg = manifest.get("narrator", {})
        narr_model = narr_cfg.get("gemini_model", "gemini-2.5-flash-preview-tts")
        narr_voice = narr_cfg.get("gemini_voice", "Iapetus")
        narr_style = narr_cfg.get(
            "style_prompt",
            "با لحن صمیمی، گرم، مطمئن و ریتم طبیعی تهرانی روایت کن:",
        )
        for line in manifest["dialogue_lines"]:
            if line["speaker_id"] != "narrator":
                continue
            raw_wav = out_dir / f"tmp_{line['id']}_raw.wav"
            rvc_out = out_dir / f"tmp_{line['id']}_hmk_v3.wav"
            trm_wav = out_dir / f"tmp_{line['id']}_trm.wav"
            prebuilt_wav = raw_tts_dir / f"{line['id']}.wav"
            if prebuilt_wav.exists():
                subprocess.run(
                    ["ffmpeg", "-y", "-i", str(prebuilt_wav), "-ar", str(SR), "-ac", "1", str(raw_wav)],
                    check=True,
                    capture_output=True,
                )
            else:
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
            line_samples[line["id"]] = trim_silence_wav(rvc_out, trm_wav) if args.lock_timeline else read_wav_mono(rvc_out)
            raw_wav.unlink(missing_ok=True)
            rvc_out.unlink(missing_ok=True)
            trm_wav.unlink(missing_ok=True)
    else:
        narr_mode_used = "pending"
        report["blockers"].append(
            "Owner narration not found and RVC HMK_v3 / GEMINI_API_KEY not bootstrapped; run scripts/bootstrap_rvc.sh. Raw TTS substitution is forbidden."
        )

    if not gemini_key and not raw_tts_dir.exists():
        report["blockers"].append(
            "GEMINI_API_KEY not set in environment; character dialogue stems emitted as silent placeholders."
        )
    else:
        for cid, ccfg in manifest["characters"].items():
            for line in manifest["dialogue_lines"]:
                if line["speaker_id"] != cid:
                    continue
                line_wav = out_dir / f"tmp_{line['id']}.wav"
                trm_wav = out_dir / f"tmp_{line['id']}_trm.wav"
                prebuilt_wav = raw_tts_dir / f"{line['id']}.wav"
                if prebuilt_wav.exists():
                    subprocess.run(
                        ["ffmpeg", "-y", "-i", str(prebuilt_wav), "-ar", str(SR), "-ac", "1", str(line_wav)],
                        check=True,
                        capture_output=True,
                    )
                else:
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
                line_samples[line["id"]] = trim_silence_wav(line_wav, trm_wav) if args.lock_timeline else read_wav_mono(line_wav)
                line_wav.unlink(missing_ok=True)
                trm_wav.unlink(missing_ok=True)

    if args.lock_timeline and line_samples:
        cursor = 0.45
        prev_scene = manifest["dialogue_lines"][0].get("scene_index", 0)
        transitions: list[float] = []

        for line in manifest["dialogue_lines"]:
            sc_idx = line.get("scene_index", 0)
            if sc_idx != prev_scene:
                cursor += 0.22
                transitions.append(round(cursor - 0.12, 2))
                prev_scene = sc_idx
            samp = line_samples.get(line["id"])
            line_dur = len(samp) / SR if samp is not None else (float(line["end_sec"]) - float(line["start_sec"]))
            line["start_sec"] = round(cursor, 2)
            line["end_sec"] = round(cursor + line_dur, 2)
            cursor = line["end_sec"] + 0.36

        dur = round(cursor + 0.65, 2)
        manifest["duration_sec"] = dur
        if transitions:
            manifest["scene_transitions_sec"] = transitions
        manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
        report["duration_sec"] = dur

    n_samples = int(dur * SR)

    if narr_mode_used == "owner":
        narr_samples = read_wav_mono(Path(owner_wav))
        padded = np.zeros(n_samples, dtype=np.float32)
        copy_n = min(n_samples, len(narr_samples))
        padded[:copy_n] = narr_samples[:copy_n]
        write_wav_mono(narr_path, padded)
        report["tracks"]["narration"] = {"path": str(narr_path), "status": "READY_OWNER_RECORDING"}
    elif narr_mode_used == "rvc":
        narr_buf = np.zeros(n_samples, dtype=np.float32)
        for line in manifest["dialogue_lines"]:
            if line["speaker_id"] != "narrator":
                continue
            lsamp = line_samples[line["id"]]
            s_idx = int(float(line["start_sec"]) * SR)
            e_idx = min(n_samples, s_idx + len(lsamp))
            if e_idx > s_idx:
                narr_buf[s_idx:e_idx] += lsamp[: e_idx - s_idx]
        write_wav_mono(narr_path, narr_buf)
        narr_cfg = manifest.get("narrator", {})
        report["tracks"]["narration"] = {
            "path": str(narr_path),
            "status": f"READY_RVC_HMK_V3 ({narr_cfg.get('gemini_model')}:{narr_cfg.get('gemini_voice')} -> HMK_v3)",
        }
    else:
        write_wav_mono(narr_path, np.zeros(n_samples, dtype=np.float32))
        report["tracks"]["narration"] = {
            "path": str(narr_path),
            "status": "PENDING_RVC_BOOTSTRAP_OR_OWNER_RECORDING",
        }

    char_tracks: dict[str, np.ndarray] = {
        cid: np.zeros(n_samples, dtype=np.float32) for cid in manifest["characters"]
    }
    for idx, (cid, ccfg) in enumerate(manifest["characters"].items(), start=2):
        c_path = out_dir / f"{ep_id}_track_{idx:02d}_char_{cid}.wav"
        if gemini_key:
            for line in manifest["dialogue_lines"]:
                if line["speaker_id"] != cid:
                    continue
                lsamp = line_samples[line["id"]]
                s_idx = int(float(line["start_sec"]) * SR)
                e_idx = min(n_samples, s_idx + len(lsamp))
                if e_idx > s_idx:
                    char_tracks[cid][s_idx:e_idx] += lsamp[: e_idx - s_idx]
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

    bed_samples = synth_warm_studio_bed(dur, manifest.get("scene_transitions_sec", []))
    bed_path = out_dir / f"{ep_id}_track_99_sfx_bed.wav"
    write_wav_mono(bed_path, bed_samples)
    report["tracks"]["sfx_bed"] = {"path": str(bed_path), "status": "READY_PROCEDURAL_BED"}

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

    if args.lock_timeline and line_samples:
        report["silencedetect"] = run_silencedetect(mix_final)
        if args.envelope_out:
            speech_only = read_wav_mono(narr_path)
            for cid in char_tracks:
                speech_only += char_tracks[cid]
            env = extract_30fps_envelope(speech_only, fps=30)
            env_path = Path(args.envelope_out).resolve()
            env_path.write_text(
                json.dumps({"fps": 30, "totalFrames": len(env), "envelope": env}),
                encoding="utf-8",
            )
            report["envelope_out"] = str(env_path)
        if args.config_ts:
            total_frames = int(round(dur * 30))
            trans = manifest.get("scene_transitions_sec", [])
            scene_starts = [0] + [int(round(t * 30)) for t in trans]
            scene_ends = [int(round(t * 30)) for t in trans] + [total_frames]
            bounds = list(zip(scene_starts, scene_ends))
            lock_config_ts(Path(args.config_ts).resolve(), total_frames, bounds, manifest["dialogue_lines"])
            report["config_ts_locked"] = args.config_ts

    report_path = out_dir / f"{ep_id}_audio_report.json"
    report_path.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    print(json.dumps(report, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()

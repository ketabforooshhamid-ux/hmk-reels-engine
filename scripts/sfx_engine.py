#!/usr/bin/env python3
"""
V2.8 Procedural Sound Design & Smart Ducking Engine for hamidhmk.ir Reels.
Supports both exact `sec` timestamps and `cueIndex`-anchored events locked to CAPTION_CUES!
Generates & mixes:
  1. Sub-bass dark void ambient bed (-29 dB) with dramatic silence drops
  2. Mood-driven lub-dub heartbeat (55-85 Hz, 48-115 BPM)
  3. Frame-accurate procedural Foley & transition SFX (ui_tick, typing_dots, whoosh, lock_click, clarity_chime)
  4. Vocal-envelope-driven smart ducking (-5 dB when speaking) + vocal-band EQ carve
  5. Final Instagram broadcast master (-14 LUFS, -1.0 dBTP)
"""
import argparse
import json
import re
import subprocess
import sys
import wave
from pathlib import Path
import numpy as np

SR = 44100


def db_to_amp(db: float) -> float:
    return 10.0 ** (db / 20.0)


def parse_caption_cues_from_tsx(tsx_path: Path) -> list[dict]:
    src = tsx_path.read_text(encoding="utf-8")
    cues = []
    for m in re.finditer(
        r'startSec:\s*([0-9.]+)\s*,\s*endSec:\s*([0-9.]+)\s*,\s*text:\s*"([^"]+)"',
        src,
    ):
        cues.append({
            "startSec": float(m.group(1)),
            "endSec": float(m.group(2)),
            "text": m.group(3),
        })
    return cues


def resolve_event_sec(ev: dict, caption_cues: list[dict]) -> float:
    """Resolve event timestamp from cueIndex (1-based) + anchor + offsetSec, or fallback to sec."""
    if "cueIndex" in ev and caption_cues:
        idx = int(ev["cueIndex"]) - 1
        if idx < 0 or idx >= len(caption_cues):
            raise ValueError(f"cueIndex {ev['cueIndex']} out of range (1..{len(caption_cues)})")
        cue = caption_cues[idx]
        anchor = str(ev.get("anchor", "start"))
        offset = float(ev.get("offsetSec", 0.0))
        if anchor == "start":
            base = cue["startSec"]
        elif anchor == "end":
            base = cue["endSec"]
        elif anchor == "mid":
            base = (cue["startSec"] + cue["endSec"]) / 2.0
        else:
            base = cue["startSec"]
        return max(0.0, round(base + offset, 3))
    return float(ev.get("sec", 0.0))


def read_wav_mono(path: Path) -> tuple[np.ndarray, int]:
    with wave.open(str(path), "rb") as wf:
        ch = wf.getnchannels()
        sw = wf.getsampwidth()
        sr = wf.getframerate()
        raw = wf.readframes(wf.getnframes())
    if sw != 2 or sr != SR:
        tmp = path.with_name(path.stem + "_44k16.wav")
        subprocess.run(
            ["ffmpeg", "-y", "-i", str(path), "-ar", str(SR), "-ac", "1", "-sample_fmt", "s16", str(tmp)],
            check=True,
            capture_output=True,
        )
        return read_wav_mono(tmp)
    data = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    if ch > 1:
        data = data.reshape(-1, ch).mean(axis=1)
    return data, sr


def write_wav_mono(path: Path, samples: np.ndarray, sr: int = SR) -> None:
    clipped = np.clip(samples, -0.99, 0.99)
    pcm = (clipped * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())


def synth_ambient_bed(n_samples: int, seed: int = 42) -> np.ndarray:
    """Subtle dark cosmic void bed (52 Hz + 104 Hz drone + ultra-soft brownian air)."""
    rng = np.random.default_rng(seed)
    t = np.arange(n_samples, dtype=np.float32) / SR
    drone = (
        0.55 * np.sin(2 * np.pi * 52.0 * t)
        + 0.25 * np.sin(2 * np.pi * 104.0 * t + 0.7)
        + 0.15 * np.sin(2 * np.pi * 78.0 * t + 1.9)
    )
    lfo = 0.75 + 0.25 * np.sin(2 * np.pi * 0.12 * t)
    white = rng.normal(0, 0.08, n_samples).astype(np.float32)
    brown = np.cumsum(white)
    brown = brown - np.convolve(brown, np.ones(400, dtype=np.float32) / 400.0, mode="same")
    max_b = np.max(np.abs(brown)) + 1e-6
    brown = (brown / max_b) * 0.22
    bed = (drone * lfo + brown) * db_to_amp(-29.0)
    fade = min(int(0.5 * SR), n_samples // 4)
    if fade > 0:
        bed[:fade] *= np.linspace(0.0, 1.0, fade, dtype=np.float32)
        bed[-fade:] *= np.linspace(1.0, 0.0, fade, dtype=np.float32)
    return bed.astype(np.float32)


def synth_lub_dub(bpm: float, intensity: float = 1.0) -> np.ndarray:
    """Single realistic lub-dub heartbeat impulse (55-85 Hz)."""
    def thump(dur_s: float, f_start: float, f_end: float, amp: float) -> np.ndarray:
        n = int(dur_s * SR)
        t = np.arange(n, dtype=np.float32) / SR
        freq = np.linspace(f_start, f_end, n, dtype=np.float32)
        phase = 2 * np.pi * np.cumsum(freq) / SR
        env = np.exp(-t * 22.0) * np.minimum(1.0, t / 0.008)
        return (np.sin(phase) * env * amp).astype(np.float32)

    lub = thump(0.16, 82.0, 46.0, 0.95 * intensity)
    dub = thump(0.14, 72.0, 42.0, 0.65 * intensity)
    gap = int(min(0.22, 16.0 / max(40.0, bpm)) * SR)
    total = np.zeros(len(lub) + gap + len(dub), dtype=np.float32)
    total[: len(lub)] += lub
    total[len(lub) + gap :] += dub
    return total * db_to_amp(-12.5)


def synth_sfx(kind: str, gain_db: float = -16.0) -> np.ndarray:
    """Procedural Foley & transition SFX library."""
    amp = db_to_amp(gain_db)
    if kind == "ui_tick":
        n = int(0.045 * SR)
        t = np.arange(n, dtype=np.float32) / SR
        sig = np.sin(2 * np.pi * np.linspace(1650, 720, n) * t) * np.exp(-t * 95.0)
        return (sig * amp).astype(np.float32)

    if kind == "typing_dots":
        one = synth_sfx("ui_tick", gain_db=gain_db - 2.0)
        step = int(0.24 * SR)
        out = np.zeros(step * 2 + len(one), dtype=np.float32)
        for i in range(3):
            pos = i * step
            out[pos : pos + len(one)] += one * (0.85 + 0.1 * i)
        return out

    if kind == "lock_click":
        n = int(0.08 * SR)
        t = np.arange(n, dtype=np.float32) / SR
        sig = (0.7 * np.sin(2 * np.pi * 680 * t) + 0.4 * np.sin(2 * np.pi * 1360 * t)) * np.exp(-t * 55.0)
        return (sig * amp).astype(np.float32)

    if kind == "whoosh":
        n = int(0.36 * SR)
        t = np.arange(n, dtype=np.float32) / SR
        rng = np.random.default_rng(7)
        noise = rng.normal(0, 1.0, n).astype(np.float32)
        sweep = np.sin(np.pi * t / 0.36) ** 1.6
        low_air = np.convolve(noise, np.ones(48, dtype=np.float32) / 48.0, mode="same")
        tone = np.sin(2 * np.pi * (140.0 + 260.0 * sweep) * t) * 0.25
        return ((low_air * 1.4 + tone) * sweep * amp).astype(np.float32)

    if kind == "notif_ping":
        # Crisp two-tone smartphone notification bell (E6 -> A6) + subtle tactile tap
        n = int(0.42 * SR)
        t = np.arange(n, dtype=np.float32) / SR
        p1 = (
            np.sin(2 * np.pi * 1318.5 * t)
            + 0.35 * np.sin(2 * np.pi * 2637.0 * t)
        ) * np.exp(-t * 16.0) * np.minimum(1.0, t / 0.004)
        delay = int(0.085 * SR)
        p2 = np.zeros(n, dtype=np.float32)
        t2 = np.arange(max(0, n - delay), dtype=np.float32) / SR
        p2[delay:] = (
            np.sin(2 * np.pi * 1760.0 * t2)
            + 0.30 * np.sin(2 * np.pi * 3520.0 * t2)
        ) * np.exp(-t2 * 11.0) * np.minimum(1.0, t2 / 0.004)
        return ((p1 * 0.65 + p2 * 0.85) * amp).astype(np.float32)

    if kind == "heart_shock":
        # Deep sub-bass palpitation impact drop (110 Hz -> 34 Hz)
        n = int(0.55 * SR)
        t = np.arange(n, dtype=np.float32) / SR
        freq = 34.0 + 76.0 * np.exp(-t * 14.0)
        phase = 2 * np.pi * np.cumsum(freq) / SR
        env = np.minimum(1.0, t / 0.006) * np.exp(-t * 5.8)
        click = np.sin(2 * np.pi * 180.0 * t) * np.exp(-t * 48.0) * 0.35
        return ((np.sin(phase) * env + click) * amp).astype(np.float32)

    if kind == "tether_snap":
        # Elastic snap + crystalline release transient
        n = int(0.32 * SR)
        t = np.arange(n, dtype=np.float32) / SR
        rng = np.random.default_rng(19)
        burst = rng.normal(0, 1.0, n).astype(np.float32) * np.exp(-t * 42.0)
        twang = np.sin(2 * np.pi * np.linspace(920.0, 260.0, n) * t) * np.exp(-t * 18.0)
        return ((burst * 0.55 + twang * 0.85) * amp).astype(np.float32)

    if kind == "tremor_riser":
        # Tension-building low-mid shimmer riser
        n = int(0.85 * SR)
        t = np.arange(n, dtype=np.float32) / SR
        swell = (t / 0.85) ** 1.8 * np.exp(-np.maximum(0.0, t - 0.72) * 18.0)
        sig = np.sin(2 * np.pi * np.linspace(110.0, 240.0, n) * t) * 0.6 + np.sin(2 * np.pi * np.linspace(220.0, 480.0, n) * t) * 0.3
        return (sig * swell * amp).astype(np.float32)

    if kind == "clarity_chime":
        n = int(1.1 * SR)
        t = np.arange(n, dtype=np.float32) / SR
        env = np.minimum(1.0, t / 0.08) * np.exp(-t * 2.4)
        pad = (
            0.5 * np.sin(2 * np.pi * 220.0 * t)
            + 0.32 * np.sin(2 * np.pi * 330.0 * t)
            + 0.18 * np.sin(2 * np.pi * 440.0 * t)
        )
        return (pad * env * amp).astype(np.float32)

    return np.zeros(1, dtype=np.float32)


def build_ducking_curve(envelope: list[float], fps: int, n_samples: int) -> np.ndarray:
    """Convert 30fps vocal envelope to sample-level ducking gain (1.0 in silence, 0.55 when speaking)."""
    if not envelope:
        return np.ones(n_samples, dtype=np.float32)
    env_arr = np.array(envelope, dtype=np.float32)
    frame_times = np.arange(len(env_arr), dtype=np.float32) / float(fps)
    sample_times = np.arange(n_samples, dtype=np.float32) / float(SR)
    interp_env = np.interp(sample_times, frame_times, env_arr)
    active = np.clip((interp_env - 0.10) / 0.35, 0.0, 1.0)
    return (1.0 - 0.45 * active).astype(np.float32)


def place_audio(target: np.ndarray, clip: np.ndarray, start_sample: int) -> None:
    if start_sample >= len(target) or start_sample + len(clip) <= 0:
        return
    src_start = max(0, -start_sample)
    dst_start = max(0, start_sample)
    count = min(len(clip) - src_start, len(target) - dst_start)
    if count > 0:
        target[dst_start : dst_start + count] += clip[src_start : src_start + count]


def main() -> None:
    p = argparse.ArgumentParser(description="HMK Reels V2.8 SFX & Smart Ducking Mixer")
    p.add_argument("--voice-wav", required=True, help="Input mastered voiceover WAV")
    p.add_argument("--output-wav", required=True, help="Output mixed & mastered WAV (-14 LUFS)")
    p.add_argument("--envelope-json", default="", help="Optional 30fps vocal envelope JSON for smart ducking")
    p.add_argument("--sfx-cues", default="", help="Optional sfx_cues.json defining beats, drops & foley events")
    p.add_argument("--tsx-file", default="", help="Optional episode TSX to resolve cueIndex-anchored SFX events")
    p.add_argument("--fps", type=int, default=30, help="Envelope FPS (default: 30)")
    args = p.parse_args()

    voice_path = Path(args.voice_wav).resolve()
    out_path = Path(args.output_wav).resolve()
    voice, sr = read_wav_mono(voice_path)
    n_samples = len(voice)
    duration_sec = n_samples / float(SR)

    envelope = []
    if args.envelope_json and Path(args.envelope_json).exists():
        envelope = json.loads(Path(args.envelope_json).read_text(encoding="utf-8"))

    cues_data = {}
    if args.sfx_cues and Path(args.sfx_cues).exists():
        cues_data = json.loads(Path(args.sfx_cues).read_text(encoding="utf-8"))

    caption_cues = []
    if args.tsx_file and Path(args.tsx_file).exists():
        caption_cues = parse_caption_cues_from_tsx(Path(args.tsx_file))

    bed = synth_ambient_bed(n_samples)

    hb_track = np.zeros(n_samples, dtype=np.float32)
    heart_segments = cues_data.get(
        "heartbeat_segments",
        [{"startSec": 0.0, "endSec": duration_sec, "bpm": 58, "intensity": 0.65}],
    )
    for seg in heart_segments:
        s_sec = float(seg.get("startSec", 0.0))
        e_sec = min(duration_sec, float(seg.get("endSec", duration_sec)))
        bpm = float(seg.get("bpm", 60.0))
        intensity = float(seg.get("intensity", 0.7))
        if bpm <= 0 or e_sec <= s_sec:
            continue
        beat_period = 60.0 / bpm
        pulse = synth_lub_dub(bpm, intensity=intensity)
        cur = s_sec
        while cur < e_sec:
            place_audio(hb_track, pulse, int(cur * SR))
            cur += beat_period

    sfx_track = np.zeros(n_samples, dtype=np.float32)
    drop_mask = np.ones(n_samples, dtype=np.float32)
    for ev in cues_data.get("events", []):
        sec = resolve_event_sec(ev, caption_cues)
        kind = str(ev.get("type", ""))
        gain_db = float(ev.get("gain_db", -16.0))
        if kind == "silence_drop":
            dur = float(ev.get("duration", 0.35))
            s0 = max(0, int(sec * SR))
            s1 = min(n_samples, int((sec + dur) * SR))
            if s1 > s0:
                drop_mask[s0:s1] = 0.04
                edge = min(int(0.03 * SR), (s1 - s0) // 2)
                if edge > 0:
                    drop_mask[s0 : s0 + edge] = np.linspace(1.0, 0.04, edge, dtype=np.float32)
                    drop_mask[s1 - edge : s1] = np.linspace(0.04, 1.0, edge, dtype=np.float32)
        else:
            clip = synth_sfx(kind, gain_db=gain_db)
            place_audio(sfx_track, clip, int(sec * SR))

    duck = build_ducking_curve(envelope, args.fps, n_samples)
    bed_hb = (bed + hb_track) * drop_mask * duck
    sfx_bus = bed_hb + sfx_track * (0.35 + 0.65 * duck)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    tmp_sfx = out_path.with_name(out_path.stem + "_sfx_bus.wav")
    write_wav_mono(tmp_sfx, sfx_bus)

    cmd = [
        "ffmpeg", "-y",
        "-i", str(voice_path),
        "-i", str(tmp_sfx),
        "-filter_complex",
        "[1:a]equalizer=f=1200:t=q:w=1.1:g=-5,lowpass=f=3600[sfx_eq];"
        "[0:a][sfx_eq]amix=inputs=2:duration=first:normalize=0,"
        "loudnorm=I=-14:TP=-1.0:LRA=11[out]",
        "-map", "[out]",
        "-ar", "48000", "-ac", "1",
        str(out_path),
    ]
    res = subprocess.run(cmd, text=True, capture_output=True)
    if res.returncode != 0:
        print(res.stderr, file=sys.stderr)
        sys.exit(res.returncode)
    tmp_sfx.unlink(missing_ok=True)
    print(f"DONE: V2.8 SFX & Smart-Ducked Mix (-14 LUFS) -> {out_path}")


if __name__ == "__main__":
    main()

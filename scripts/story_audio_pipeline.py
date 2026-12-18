#!/usr/bin/env python3
"""
Multi-Voice Story Audio Pipeline for HMK Dual-Track Engine (Track B: Story-World).
- Narrator ("narrator") -> Gemini TTS (Iapetus) -> RVC (HMK_v3) via voiceover_pipeline.py
- Other Characters -> Pure Google Gemini TTS voices (NO RVC) + broadcast loudnorm (-13 LUFS)
- Outputs:
    1) Mastered combined WAV (44.1kHz mono)
    2) 30fps amplitude envelope JSON
    3) Exact per-line timeline JSON (startSec, endSec, startFrame, endFrame, speaker, text)
"""
import argparse
import hashlib
import shutil
import json
import subprocess
import sys
import tempfile
import time
import wave
from pathlib import Path

from voiceover_pipeline import extract_audio_envelope, extract_silences

CHAR_BROADCAST_AF = (
    "highpass=f=85,lowpass=f=14500,"
    "acompressor=threshold=-19dB:ratio=2.8:attack=10:release=85:makeup=2.5,"
    "loudnorm=I=-13:TP=-1.0:LRA=9"
)


def run(cmd):
    print("+", " ".join(str(c) for c in cmd))
    res = subprocess.run(cmd, text=True, capture_output=True)
    if res.returncode != 0:
        print(res.stdout)
        print(res.stderr, file=sys.stderr)
        sys.exit(res.returncode)
    return res


def wav_duration(wav_path: Path) -> float:
    with wave.open(str(wav_path), "rb") as wf:
        return wf.getnframes() / float(wf.getframerate())


def make_silence_wav(out_path: Path, duration_ms: int):
    sec = max(0.05, duration_ms / 1000.0)
    run([
        "ffmpeg", "-y", "-f", "lavfi",
        "-i", "anullsrc=r=44100:cl=mono",
        "-t", f"{sec:.3f}",
        "-ar", "44100", "-ac", "1",
        str(out_path),
    ])


def main():
    p = argparse.ArgumentParser(description="Build multi-voice Story audio + timeline + envelope")
    p.add_argument("--dialogue-json", required=True, help="Path to Story dialogue JSON list")
    p.add_argument("--cast-json", default="content/VOICE_CAST.json", help="Path to VOICE_CAST.json")
    p.add_argument("--output-wav", required=True, help="Output combined 44.1kHz mono WAV")
    p.add_argument("--envelope-json", required=True, help="Output 30fps env JSON")
    p.add_argument("--timeline-json", required=True, help="Output speaker timeline JSON")
    p.add_argument("--fps", type=int, default=30)
    args = p.parse_args()

    dialogue = json.loads(Path(args.dialogue_json).read_text(encoding="utf-8"))
    if isinstance(dialogue, dict):
        dialogue = dialogue.get("lines", [])
    cast = json.loads(Path(args.cast_json).read_text(encoding="utf-8")).get("cast", {})

    tts_script = Path(__file__).with_name("tts_gemini.py")
    vp_script = Path(__file__).with_name("voiceover_pipeline.py")

    out_wav = Path(args.output_wav).resolve()
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    timeline = []
    concat_parts = []
    cursor_sec = 0.0

    with tempfile.TemporaryDirectory() as tmp_dir_str:
        tmp_dir = Path(tmp_dir_str)
        for idx, line in enumerate(dialogue):
            speaker = line.get("speaker", "narrator")
            text = line.get("text", "").strip()
            emotion = line.get("emotion", "neutral")
            pause_ms = int(line.get("pause_after_ms", 240))
            if not text:
                continue

            member = cast.get(speaker, cast.get("partner", {}))
            g_voice = member.get("gemini_voice", "Puck")
            use_rvc = bool(member.get("use_rvc", False))
            tempo = float(member.get("tempo", 1.06))
            style_prompt = member.get("style_prompt", "")

            raw_line_wav = tmp_dir / f"line_{idx:03d}_raw.wav"
            final_line_wav = tmp_dir / f"line_{idx:03d}_final.wav"

            cmd_tts = [
                sys.executable, str(tts_script),
                "--voice", g_voice,
                "--tempo", f"{tempo:.2f}",
                "--text", text,
                "--output-wav", str(raw_line_wav),
            ]
            if style_prompt:
                cmd_tts.extend(["--style-prompt", style_prompt])
            cache_dir = Path("public/audio/cache")
            cache_dir.mkdir(parents=True, exist_ok=True)
            cache_key = hashlib.sha256(f"{g_voice}|{tempo:.2f}|{style_prompt}|{text}".encode("utf-8")).hexdigest()[:16]
            cached_wav = cache_dir / f"{cache_key}.wav"
            if cached_wav.exists() and cached_wav.stat().st_size > 1000:
                print(f"Cache hit for line {idx} ({speaker}): {cached_wav}")
                shutil.copy2(cached_wav, raw_line_wav)
            else:
                if idx > 0:
                    time.sleep(3)
                run(cmd_tts)
                shutil.copy2(raw_line_wav, cached_wav)

            if use_rvc:
                # Narrator uses Hamid's RVC HMK_v3 model
                env_tmp = tmp_dir / f"line_{idx:03d}_env.json"
                cues_tmp = tmp_dir / f"line_{idx:03d}_cues.json"
                run([
                    sys.executable, str(vp_script),
                    "--input-tts", str(raw_line_wav),
                    "--output-wav", str(final_line_wav),
                    "--cues-json", str(cues_tmp),
                    "--envelope-json", str(env_tmp),
                ])
            else:
                # Character uses pure Google Gemini voice normalized to match narrator loudness
                run([
                    "ffmpeg", "-y", "-i", str(raw_line_wav),
                    "-af", CHAR_BROADCAST_AF,
                    "-ar", "44100", "-ac", "1",
                    str(final_line_wav),
                ])

            dur = wav_duration(final_line_wav)
            start_sec = round(cursor_sec, 3)
            end_sec = round(cursor_sec + dur, 3)
            timeline.append({
                "index": idx,
                "speaker": speaker,
                "display_fa": member.get("display_fa", speaker),
                "gemini_voice": g_voice,
                "use_rvc": use_rvc,
                "emotion": emotion,
                "text": text,
                "startSec": start_sec,
                "endSec": end_sec,
                "startFrame": int(round(start_sec * args.fps)),
                "endFrame": int(round(end_sec * args.fps)),
            })
            concat_parts.append(final_line_wav)
            cursor_sec += dur

            if pause_ms > 0 and idx < len(dialogue) - 1:
                sil_wav = tmp_dir / f"sil_{idx:03d}.wav"
                make_silence_wav(sil_wav, pause_ms)
                concat_parts.append(sil_wav)
                cursor_sec += wav_duration(sil_wav)

        list_file = tmp_dir / "concat.txt"
        list_file.write_text(
            "\n".join(f"file '{p.as_posix()}'" for p in concat_parts),
            encoding="utf-8",
        )
        run([
            "ffmpeg", "-y", "-f", "concat", "-safe", "0",
            "-i", str(list_file),
            "-ar", "44100", "-ac", "1",
            str(out_wav),
        ])

    env = extract_audio_envelope(out_wav, fps=args.fps)
    Path(args.envelope_json).parent.mkdir(parents=True, exist_ok=True)
    Path(args.envelope_json).write_text(json.dumps(env), encoding="utf-8")

    tl_out = {
        "totalDurationSec": round(wav_duration(out_wav), 3),
        "totalFrames": max(30, int(round(wav_duration(out_wav) * args.fps))),
        "silences": extract_silences(out_wav),
        "lines": timeline,
    }
    Path(args.timeline_json).parent.mkdir(parents=True, exist_ok=True)
    Path(args.timeline_json).write_text(json.dumps(tl_out, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"DONE: Story multi-voice WAV ({tl_out['totalDurationSec']}s, {len(timeline)} lines) -> {out_wav}")


if __name__ == "__main__":
    main()

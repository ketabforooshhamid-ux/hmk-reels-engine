#!/usr/bin/env python3
"""Generate Persian narration with the free Microsoft Edge neural speech endpoint."""
import argparse
import asyncio
from pathlib import Path
import edge_tts

PREFERRED_VOICES = ("fa-IR-FaridNeural", "fa-IR-DilaraNeural")

async def generate(text_file: str, output_mp3: str) -> None:
    text = Path(text_file).read_text(encoding="utf-8").strip()
    if not text:
        raise SystemExit("TTS source text is empty")
    available = await edge_tts.list_voices()
    names = {v.get("ShortName") for v in available}
    voice = next((v for v in PREFERRED_VOICES if v in names), None)
    if voice is None:
        fa_voices = sorted(v for v in names if isinstance(v, str) and v.startswith("fa-IR-"))
        raise SystemExit(f"No supported Persian Edge voice found. Available fa-IR voices: {fa_voices}")
    communicate = edge_tts.Communicate(text, voice, rate="+0%", pitch="-1Hz", volume="+0%")
    await communicate.save(output_mp3)
    print(f"Generated Persian narration with {voice}: {output_mp3}")

def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--text-file", required=True)
    parser.add_argument("--output-mp3", required=True)
    args = parser.parse_args()
    Path(args.output_mp3).parent.mkdir(parents=True, exist_ok=True)
    asyncio.run(generate(args.text_file, args.output_mp3))

if __name__ == "__main__":
    main()

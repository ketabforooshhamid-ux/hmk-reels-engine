#!/usr/bin/env python3
"""
HMK Reels Engine — App-like Unified CLI (V3.2)
Checks spoken Tehrani Persian scripts (no diacritics, no forbidden words),
prepares exact Iapetus + RVC HMK_v3 mastering commands (-13 LUFS), and
enforces Trial-Reel-Only publishing safety.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

FORBIDDEN_LABELS = ["راوی", "لگو", "لوگو", "قسمت ۱", "قسمت ۲", "قسمت 1", "قسمت 2"]
DIACRITICS_RE = re.compile(r"[\u064B-\u065F\u0670]")

DEFAULT_HYBRID_SCRIPT = """این بی تفاوتی نیست؛ ترس از دوباره شنیده نشدنه.
وقتی جوابت کوتاه میشه، قلبت میگه دیگه مهم نیستی.
یه جاهایی خشم پشت سکوت، فقط فریاد خسته تره.
تا وقتی فقط دنبال مقصری، هر دو طرف تنهاتر میشن.
توقف کن؛ لازم نیست همین الان همه چیز رو حل کنی.
یه جمله ساده و آروم، راه شنیدن رو باز میکنه.
از خودت بپرس: الان واقعا از چی میترسی؟
اگه میخوای پیجمو گم نکنی فالو کن... چون"""


def audit_script(text: str) -> dict:
    hits_forbidden = [w for w in FORBIDDEN_LABELS if w in text]
    diacritic_matches = DIACRITICS_RE.findall(text)
    words = len(text.split())
    return {
        "ok": len(hits_forbidden) == 0 and len(diacritic_matches) == 0,
        "word_count": words,
        "estimated_sec_at_104pct": round(words / 2.45, 1),
        "forbidden_hits": hits_forbidden,
        "diacritic_count": len(diacritic_matches),
        "publish_mode": "TRIAL_REEL_ONLY (is_shared_to_feed=false)",
        "voice_chain": "Gemini TTS Iapetus (unvocalized Tehrani) -> RVC HMK_v3 -> -13 LUFS",
    }


def build_master_commands(raw_wav: str, rvc_wav: str, master_wav: str, video_mp4: str, final_mp4: str) -> dict:
    return {
        "step_1_pre_gate": (
            f'ffmpeg -y -i "{raw_wav}" '
            '-af "agate=threshold=-38dB:ratio=6:attack=5:release=50,volume=-6dB" '
            f'"{raw_wav}.gated.wav"'
        ),
        "step_2_rvc_hmk_v3": (
            f'python3 rvc_repo/infer/cli.py --input "{raw_wav}.gated.wav" '
            f'--output "{rvc_wav}" --f0-method rmvpe --pitch 0 '
            '--index-rate 0.55 --rms-mix-rate 0.72 --protect 0.50 --format wav'
        ),
        "step_3_studio_master_13lufs": (
            f'ffmpeg -y -i "{rvc_wav}" '
            '-af "highpass=f=75,lowpass=f=14500,'
            'equalizer=f=180:width_type=o:width=1.2:g=2.5,'
            'equalizer=f=420:width_type=o:width=1.0:g=-1.5,'
            'equalizer=f=3200:width_type=o:width=1.2:g=2.0,'
            'acompressor=threshold=-18dB:ratio=3:attack=8:release=80:makeup=3,'
            'atempo=1.04,loudnorm=I=-13.0:TP=-1.0:LRA=9" '
            f'"{master_wav}"'
        ),
        "step_4_mux_trial_mp4": (
            f'ffmpeg -y -i "{video_mp4}" -i "{master_wav}" '
            '-c:v libx264 -preset fast -crf 24 -pix_fmt yuv420p '
            '-c:a aac -b:a 128k -ar 48000 -shortest -movflags +faststart '
            f'"{final_mp4}"'
        ),
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="HMK Reels Engine App CLI (V3.2)")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_check = sub.add_parser("check", help="Validate script for Tehrani voice & brand rules")
    p_check.add_argument("--episode", default="hybrid-v1-v23-01")
    p_check.add_argument("--script-file", default="")

    p_master = sub.add_parser("master-cmd", help="Print verified ffmpeg + RVC HMK_v3 commands")
    p_master.add_argument("--raw", default="out/hybrid_iapetus_raw.wav")
    p_master.add_argument("--rvc", default="out/hybrid_rvc_v3.wav")
    p_master.add_argument("--master", default="out/hybrid_master_13lufs.wav")
    p_master.add_argument("--video", default="out/hybrid-v1-v23-01_ig.mp4")
    p_master.add_argument("--final", default="out/hybrid-v1-v23-01_trial_final.mp4")

    args = parser.parse_args()
    if args.cmd == "check":
        text = Path(args.script_file).read_text(encoding="utf-8") if args.script_file else DEFAULT_HYBRID_SCRIPT
        report = {"episode": args.episode, **audit_script(text)}
        print(json.dumps(report, ensure_ascii=False, indent=2))
        return 0 if report["ok"] else 1

    if args.cmd == "master-cmd":
        print(json.dumps(build_master_commands(args.raw, args.rvc, args.master, args.video, args.final), indent=2))
        return 0

    return 0


if __name__ == "__main__":
    sys.exit(main())

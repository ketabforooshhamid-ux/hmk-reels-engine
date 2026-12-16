#!/usr/bin/env python3
"""Fail-closed validation of generated episode assets before Remotion rendering."""
import argparse
import json
import re
import subprocess
import sys
import wave
from pathlib import Path


def fail(message):
    raise SystemExit("BLOCKED: " + message)


def wav_info(path):
    if not path.is_file() or path.stat().st_size < 100_000:
        fail("Audio file missing or too small: {}".format(path))
    with wave.open(str(path), "rb") as wav:
        info = {
            "duration": wav.getnframes() / float(wav.getframerate()),
            "rate": wav.getframerate(),
            "channels": wav.getnchannels(),
            "sample_width": wav.getsampwidth(),
        }
    measured = subprocess.run(
        ["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-filter_complex", "ebur128=peak=true", "-f", "null", "-"],
        text=True, capture_output=True, check=True
    ).stderr
    integrated = re.findall(r"I:\s*(-?\d+(?:\.\d+)?)\s*LUFS", measured)
    peaks = re.findall(r"Peak:\s*(-?\d+(?:\.\d+)?)\s*dBFS", measured)
    if not integrated or not peaks:
        fail("Could not read actual ebur128 loudness/true-peak measurements for {}".format(path))
    info["integrated_lufs"] = float(integrated[-1])
    info["true_peak_dbfs"] = float(peaks[-1])
    if abs(info["integrated_lufs"] - (-13.0)) > 1.5:
        fail("{} integrated loudness is outside -13 LUFS ±1.5: {}".format(path, info["integrated_lufs"]))
    if info["true_peak_dbfs"] > -0.3:
        fail("{} true peak exceeds -0.3 dBFS: {}".format(path, info["true_peak_dbfs"]))
    return info


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--manifest", default="content/build_manifest.json")
    args = parser.parse_args()

    root = Path(".")
    manifest = json.loads(Path(args.manifest).read_text(encoding="utf-8"))
    jobs = manifest.get("jobs", [])
    if not jobs:
        print("PASS: no pending jobs; nothing to validate.")
        return

    model = Path("downloads/rvc_model/HMK_v3.pth")
    index = Path("downloads/rvc_model/HMK_v3.index")
    runtime = Path("rvc_infer_env/bin/python")
    rvc_cli = Path("rvc_repo/infer/cli.py")
    for required in (model, index, runtime, rvc_cli):
        if not required.exists() or (required.is_file() and required.stat().st_size == 0):
            fail("Required RVC boot asset is missing: {}".format(required))

    for font in ("Vazirmatn-Regular.woff2", "Vazirmatn-Bold.woff2", "Vazirmatn-ExtraBold.woff2"):
        path = Path("public/fonts") / font
        if not path.is_file() or path.stat().st_size < 1000:
            fail("Required local Persian font is missing: {}".format(path))

    cast = json.loads(Path("content/VOICE_CAST.json").read_text(encoding="utf-8"))["cast"]
    narrator = cast["narrator"]
    if narrator.get("tts_provider") != "gemini" or narrator.get("gemini_voice") != "Charon":
        fail("Narrator source voice must be Gemini Charon.")
    if narrator.get("use_rvc") is not True or narrator.get("rvc_model") != "HMK_v3":
        fail("Narrator conversion must be RVC HMK_v3.")
    for key, member in cast.items():
        if key != "narrator" and member.get("use_rvc") is not False:
            fail("Story character {} must use native Gemini voice, not RVC.".format(key))

    solo_template = Path("src/templates/SoloV34Template.tsx").read_text(encoding="utf-8")
    if "HmkActorRigV2" not in solo_template or "HmkStageV34" not in solo_template:
        fail("Adamak V3+V4 must combine the original V3 actor rig with V4 Studio stage.")
    if "HmkStylizedActorV34" in solo_template:
        fail("Adamak must not substitute the V4 illustrated actor for the V3 silhouette.")
    if "HMK_V2_FONT_CSS" not in solo_template:
        fail("Adamak template does not load the local Persian font.")
    story_template = Path("src/templates/StoryV4Template.tsx").read_text(encoding="utf-8")
    if "HMK_V2_FONT_CSS" not in story_template:
        fail("BarterMotion template does not load the local Persian font.")

    allowed_emotions = {"neutral", "depressed", "numb", "anxious", "angry", "explaining", "clarity"}
    seen_ids = set()
    queue_groups = {}
    for job in jobs:
        episode_id = job.get("id", "")
        if not episode_id or episode_id in seen_ids:
            fail("Missing or duplicate job id: {}".format(episode_id))
        seen_ids.add(episode_id)
        if job.get("trial_reel") is not True:
            fail("{} is not explicitly marked Trial Reel only.".format(episode_id))
        spec_path = Path("content/episodes/{}.json".format(episode_id))
        if not spec_path.is_file():
            fail("Generated episode spec is missing: {}".format(spec_path))
        spec = json.loads(spec_path.read_text(encoding="utf-8"))
        audio_path = Path(job.get("audio_file", ""))
        if not audio_path.is_file():
            fail("Manifest audio file is missing: {}".format(audio_path))
        info = wav_info(audio_path)
        if info["rate"] != 44100 or info["channels"] != 1 or info["sample_width"] != 2:
            fail("{} audio must be 44.1kHz mono PCM16; got {}.".format(episode_id, info))
        print("PASS_AUDIO_EBUR128:", episode_id, "I={:.1f} LUFS".format(info["integrated_lufs"]), "TP={:.1f} dBFS".format(info["true_peak_dbfs"]))
        if abs(info["duration"] - float(spec.get("durationSec", 0))) > 0.15:
            fail("{} spec/audio duration mismatch: {} vs {}".format(episode_id, spec.get("durationSec"), info["duration"]))
        envelope = spec.get("audioEnvelope", [])
        expected_frames = round(info["duration"] * 30)
        if abs(len(envelope) - expected_frames) > 1:
            fail("{} audio envelope is not aligned to 30fps: {} frames vs expected {}".format(episode_id, len(envelope), expected_frames))

        queue_id = job.get("queue_item_id")
        style_mode = job.get("style_mode")
        if not queue_id or style_mode not in ("adamak", "bartermotion", "both"):
            fail("{} lacks queue_item_id or valid style_mode.".format(episode_id))
        group = queue_groups.setdefault(queue_id, {"mode": style_mode, "adamak": 0, "bartermotion": 0, "story_signs": [], "story_parts": [], "topic": spec.get("topicKey"), "knowledge": job.get("knowledge_file")})
        if group["mode"] != style_mode or group["topic"] != spec.get("topicKey") or group["knowledge"] != job.get("knowledge_file"):
            fail("Outputs from queue item {} do not share one style, topic and scientific brief.".format(queue_id))
        track = job.get("track")
        if track == "adamak_v3_plus_v4":
            group["adamak"] += 1
            if spec.get("voiceIdentityStatus") != "OWNER_VOICE":
                fail("{} is not marked as verified OWNER_VOICE after RVC conversion.".format(episode_id))
            if spec.get("track") != "solo" or spec.get("styleVersion") != "adamak_v3_plus_v4" or len(spec.get("signs", [])) != 3:
                fail("{} must be one Solo Adamak episode with exactly three signs.".format(episode_id))
            cues = spec.get("cues", [])
            if not 10 <= len(cues) <= 16:
                fail("{} must have 10-16 caption cues.".format(episode_id))
            previous_end = 0.0
            sign_cue_counts = {0: 0, 1: 0, 2: 0}
            first_sign_positions = {}
            sign_index_sequence = []
            for cue_index, cue in enumerate(cues):
                if cue.get("emotion", "explaining") not in allowed_emotions:
                    fail("{} contains unsupported actor emotion: {}".format(episode_id, cue.get("emotion")))
                sign_index = cue.get("signIndex")
                if sign_index is not None:
                    if sign_index not in sign_cue_counts:
                        fail("{} has invalid signIndex {}.".format(episode_id, sign_index))
                    sign_cue_counts[sign_index] += 1
                    sign_index_sequence.append(sign_index)
                    first_sign_positions.setdefault(sign_index, cue_index)
                start = float(cue.get("startSec", -1))
                end = float(cue.get("endSec", -1))
                if abs(start - previous_end) > 0.03 or end <= start or end > info["duration"] + 0.03 or not str(cue.get("text", "")).strip():
                    fail("{} has invalid, gapped, or overlapping caption timing.".format(episode_id))
                previous_end = end
            if abs(previous_end - info["duration"]) > 0.15:
                fail("{} captions do not cover the full narrator WAV.".format(episode_id))
            if any(count < 2 for count in sign_cue_counts.values()):
                fail("{} must link each of the three signs to at least two spoken cues.".format(episode_id))
            for sign_index in range(3):
                linked = [cue for cue in cues if cue.get("signIndex") == sign_index]
                if max(float(cue["endSec"]) for cue in linked) - min(float(cue["startSec"]) for cue in linked) < 1.0:
                    fail("{} sign {} has less than one second of spoken visual focus.".format(episode_id, sign_index))
            sign_positions = [first_sign_positions.get(index, -1) for index in range(3)]
            if sign_positions != sorted(sign_positions) or sign_index_sequence != sorted(sign_index_sequence):
                fail("{} sign cue order must be sequential 0, then 1, then 2, without interleaving.".format(episode_id))
            tts_text = Path("docs/scripts/{}_tts.txt".format(episode_id))
            if not tts_text.is_file():
                fail("{} narrator script is missing.".format(episode_id))
            script = tts_text.read_text(encoding="utf-8").strip()
            if not script.startswith("اون دروغ اینه که") or "پیجمو فالو کن که گم نکنی" not in script or "بزرگ‌ترین دروغی که بهت گفتن چیه؟" not in script:
                fail("{} does not satisfy the opening/closing narrative loop.".format(episode_id))
            if spec.get("lines") or spec.get("speakers"):
                fail("{} Solo Adamak must not contain multi-speaker dialogue.".format(episode_id))
            public_text = [spec.get("titleFa", ""), spec.get("hookHeadline", ""), spec.get("rescuerQuestion", "")]
            public_text.extend(sign.get("title", "") + " " + sign.get("detail", "") for sign in spec.get("signs", []))
            forbidden_labels = ("prompt", "schema", "speaker", "narrator", "charon", "rvc", "gemini", "صدای راوی", "متن پرامپت", "برچسب داخلی")
            if any(label in str(value).lower() for value in public_text for label in forbidden_labels):
                fail("{} contains internal production labels in visible Adamak text.".format(episode_id))
        elif track == "bartermotion_v4":
            group["bartermotion"] += 1
            if spec.get("voiceIdentityStatus") != "OWNER_VOICE":
                fail("{} narrator is not marked as verified OWNER_VOICE after RVC conversion.".format(episode_id))
            if spec.get("track") != "story" or spec.get("styleVersion") != "bartermotion_v4":
                fail("{} must be a BarterMotion story episode.".format(episode_id))
            lines = spec.get("lines", [])
            sign_index = spec.get("signIndex")
            if sign_index not in (0, 1, 2):
                fail("{} must reference a valid Adamak sign index.".format(episode_id))
            group["story_signs"].append(sign_index)
            group["story_parts"].append(int(spec.get("partNumber", 0)))
            public_text = [spec.get("titleFa", ""), spec.get("sceneSettingFa", ""), spec.get("bridgeBackFa", "")]
            public_text.extend(line.get("text", "") for line in lines)
            forbidden_labels = ("bridgebackfa", "prompt", "schema", "speaker", "narrator", "charon", "rvc", "gemini", "صدای راوی", "متن پرامپت", "برچسب داخلی")
            if any(label in str(value).lower() for value in public_text for label in forbidden_labels):
                fail("{} contains internal prompt or production labels in visible story text.".format(episode_id))
            if not 4 <= len(lines) <= 8:
                fail("{} must have 4-8 dialogue lines.".format(episode_id))
            if lines[0].get("speaker") != "narrator" or lines[-1].get("speaker") != "narrator":
                fail("{} must open and close with narrator voiceover.".format(episode_id))
            if "؟" not in str(lines[0].get("text", "")):
                fail("{} must open with a question hook.".format(episode_id))
            if "پیجمو فالو کن که گم نکنی" not in str(lines[-1].get("text", "")) or "؟" not in str(lines[-1].get("text", "")):
                fail("{} must close with the locked follow CTA and an open-loop question.".format(episode_id))
            character_speakers = {line.get("speaker") for line in lines if line.get("speaker") != "narrator"}
            if len(character_speakers) != 2:
                fail("{} must contain exactly two distinct acting characters.".format(episode_id))
            for line in lines:
                if line.get("emotion", "explaining") not in allowed_emotions:
                    fail("{} contains unsupported BarterMotion actor emotion: {}".format(episode_id, line.get("emotion")))
                if line.get("speaker") == "narrator" and line.get("use_rvc") is not True:
                    fail("{} narrator line is not marked for RVC HMK_v3.".format(episode_id))
                if line.get("speaker") != "narrator" and line.get("use_rvc") is not False:
                    fail("{} character line must remain native Gemini voice.".format(episode_id))
            ordered_lines = sorted(lines, key=lambda line: float(line.get("startSec", -1)))
            if abs(float(ordered_lines[0].get("startSec", -1))) > 0.05 or abs(float(ordered_lines[-1].get("endSec", -1)) - info["duration"]) > 0.15:
                fail("{} dialogue timeline does not cover the combined WAV.".format(episode_id))
        else:
            fail("Unknown production track {}.".format(track))

    for queue_id, group in queue_groups.items():
        expected_adamak = 1 if group["mode"] in ("adamak", "both") else 0
        expected_barter = 2 if group["mode"] in ("bartermotion", "both") else 0
        if group["bartermotion"] == 2 and len(set(group["story_signs"])) != 2:
            fail("Queue item {} BarterMotion videos must cover two different Adamak signs.".format(queue_id))
        if group["bartermotion"] == 2 and sorted(group["story_parts"]) != [1, 2]:
            fail("Queue item {} BarterMotion parts must be numbered 1 and 2.".format(queue_id))
        if group["adamak"] != expected_adamak or group["bartermotion"] != expected_barter:
            fail("Queue item {} expected {} Adamak + {} BarterMotion; got {} + {}.".format(
                queue_id, expected_adamak, expected_barter, group["adamak"], group["bartermotion"]
            ))
    expected = sum(group["adamak"] for group in queue_groups.values())
    story_count = sum(group["bartermotion"] for group in queue_groups.values())
    print("PASS: {} assets validated across {} queue items ({} Adamak, {} BarterMotion); RVC/voice/font/style/loop/audio gates passed.".format(
        len(jobs), len(queue_groups), expected, story_count
    ))


if __name__ == "__main__":
    main()

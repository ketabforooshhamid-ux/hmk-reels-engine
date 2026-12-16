#!/usr/bin/env python3
"""
Autonomous Dual-Track Producer for HMK Reels Engine.
Reads 'pending' items from content/QUEUE.json, uses Gemini (GEMINI_API_KEY)
to design:
  - 1 Track A Solo episode (V3+V4 style + classic compass/golden-heart rules)
  - N Track B Story episodes (Narrator = Hamid RVC, Characters = Google Gemini voices)
Generates all audio + timelines + envelopes, updates content/episodes_index.json
and memory/EPISODES_REGISTRY.json, and writes a manifest for CI rendering & Trial publishing.
"""
import argparse
import json
import os
import re
import subprocess
import sys
import urllib.error
import urllib.request
import wave
from pathlib import Path

from gemini_key_pool import get_active_keys, load_key_pool, mark_key_exhausted

GEMINI_PLAN_MODELS = [
    "gemini-3.5-flash-lite",
    "gemini-3.5-flash",
    "gemini-3-flash-preview",
    "gemini-3.0-flash",
    "gemini-2.5-flash",
]
GEMINI_PLAN_URL = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}"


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


def call_gemini_planner(api_key: str, item: dict, cast_keys: list) -> dict:
    prompt = f"""
تو کارگردان و نویسنده ارشد محتوای روان‌شناسی حمید کتابفروش (hamidhmk.ir) هستی.
موضوع ورودی: «{item['topic']}»
توضیحات تکمیلی: «{item.get('notes', '')}»
کلمه کلیدی CTA (در صورت نبود، یک کلمه فارسی تک‌کلمه‌ای بساز): «{item.get('cta_keyword', '')}»
تعداد قسمت استوری: «{item.get('story_parts', 'auto')}» (اگر auto بود، دقیقاً ۲ قسمت استوری بساز و هر قسمت استوری حداکثر ۴ خط دیالوگ کوتاه داشته باشد تا کل تولید در سقف سهمیه روزانه جا بگیرد).

قواعد اجباری:
1. خروجی باید دقیقاً یک JSON معتبر باشد (بدون مارک‌داون اضافی).
2. فارسی محاوره‌ای تهرانی، بدون اعراب (بدون فتحه/کسره/ضمه).
3. Track A (Solo): شامل قلاب ۰.۳ ثانیه‌ای، توضیح مکانیسم، دقیقاً ۳ نشانه کوتاه، ۱ سوال درمانی آخر (Therapeutic Rescuer)، و CTA-to-Hook Loop.
4. Track B (Stories): هر قسمت استوری یک صحنه واقعی کوتاه است که یکی از نشانه‌های سولو را با گفتگو زنده می‌کند.
   - در استوری‌ها، گوینده «narrator» همیشه حمید است (با صدای RVC حمید).
   - بقیه کاراکترها فقط از این شناسه‌ها انتخاب شوند: {[k for k in cast_keys if k != 'narrator']}.
   - فعلاً دیالوگ‌ها ساده، واقعی و تهرانی باشند (بدون تیکه‌کلام اغراق‌شده).

ساختار دقیق JSON خروجی:
{{
  "topic_key": "english_snake_case_slug",
  "cta_keyword": "کلمه_کلیدی",
  "solo": {{
    "title_fa": "عنوان کوتاه فارسی",
    "hook_headline": "تیتر قلاب بالای صفحه",
    "tts_text": "متن کامل گفتار محاوره‌ای تهرانی ۴۰ تا ۵۰ ثانیه",
    "signs": [
      {{"num": "۱", "title": "تیتر نشانه ۱", "detail": "توضیح کوتاه ۱ خطی"}},
      {{"num": "۲", "title": "تیتر نشانه ۲", "detail": "توضیح کوتاه ۱ خطی"}},
      {{"num": "۳", "title": "تیتر نشانه ۳", "detail": "توضیح کوتاه ۱ خطی"}}
    ],
    "cues": [
      {{"text": "جمله کوتاه زیرنویس ۱", "emotion": "anxious"}},
      {{"text": "جمله کوتاه زیرنویس ۲", "emotion": "explaining"}}
    ],
    "rescuer_question": "یک سوال درمانی عمیق و کوتاه؟",
    "ig_caption": "کپشن کامل اینستاگرام با دعوت به کلمه کلیدی"
  }},
  "stories": [
    {{
      "part_number": 1,
      "title_fa": "عنوان قسمت استوری",
      "scene_setting_fa": "مثلاً: ساعت ۱۱ شب، مکالمه در خانه",
      "bridge_back_fa": "ادامه تحلیل در ویدیوی سولو با کلمه ...",
      "ig_caption": "کپشن اینستاگرام قسمت استوری",
      "lines": [
        {{"speaker": "narrator", "emotion": "explaining", "text": "خط راوی...", "pause_after_ms": 220}},
        {{"speaker": "mina", "emotion": "anxious", "text": "دیالوگ مینا...", "pause_after_ms": 220}},
        {{"speaker": "arash", "emotion": "neutral", "text": "دیالوگ آرش...", "pause_after_ms": 250}},
        {{"speaker": "narrator", "emotion": "clarity", "text": "جمع‌بندی راوی...", "pause_after_ms": 200}}
      ]
    }}
  ]
}}
"""
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"responseMimeType": "application/json"},
    }
    last_err = None
    data = None
    for model_id in GEMINI_PLAN_MODELS:
        url = GEMINI_PLAN_URL.format(model=model_id, key=api_key)
        req = urllib.request.Request(
            url,
            data=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=120) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                print(f"Planner succeeded with model: {model_id}")
                break
        except urllib.error.HTTPError as e:
            err_body = e.read().decode("utf-8", errors="replace")
            print(f"Planner model {model_id} HTTP {e.code}: {err_body[:300]}")
            last_err = e
    if data is None:
        raise last_err
    raw = data["candidates"][0]["content"]["parts"][0]["text"]
    return json.loads(raw)


def distribute_cues(cues: list, total_sec: float) -> list:
    n = max(1, len(cues))
    step = total_sec / n
    out = []
    for i, c in enumerate(cues):
        out.append({
            "startSec": round(i * step, 2),
            "endSec": round((i + 1) * step, 2),
            "text": c.get("text", ""),
            "emotion": c.get("emotion", "explaining"),
        })
    return out


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--queue-file", default="content/QUEUE.json")
    p.add_argument("--manifest-out", default="content/build_manifest.json")
    args = p.parse_args()

    keys = get_active_keys()
    if not keys:
        sys.exit("ERROR: No active Gemini API keys available (set GEMINI_API_KEYS or GEMINI / GEMINI_2..GEMINI_10).")
    api_key = keys[0]

    queue_path = Path(args.queue_file)
    queue_data = json.loads(queue_path.read_text(encoding="utf-8"))
    cast_data = json.loads(Path("content/VOICE_CAST.json").read_text(encoding="utf-8")).get("cast", {})
    index_path = Path("content/episodes_index.json")
    index_data = json.loads(index_path.read_text(encoding="utf-8"))
    reg_path = Path("memory/EPISODES_REGISTRY.json")
    reg_data = json.loads(reg_path.read_text(encoding="utf-8"))

    pending = [it for it in queue_data.get("items", []) if it.get("status") == "pending"]
    if not pending:
        print("NO_PENDING_QUEUE_ITEMS=true")
        Path(args.manifest_out).write_text(json.dumps({"jobs": []}), encoding="utf-8")
        return

    jobs = []
    scripts_dir = Path("scripts")
    Path("public/audio").mkdir(parents=True, exist_ok=True)
    Path("docs/scripts").mkdir(parents=True, exist_ok=True)
    Path("content/episodes").mkdir(parents=True, exist_ok=True)

    for item in pending:
        plan = call_gemini_planner(api_key, item, ["narrator", "mina", "arash"])
        topic_key = re.sub(r"[^a-z0-9_]+", "_", plan.get("topic_key", "topic").lower()).strip("_")
        comp_slug = topic_key.replace("_", "-")
        date_slug = item.get("date", "2026-12-16").replace("-", "")
        solo_id = f"solo_{date_slug}_{topic_key}"
        solo_comp = f"Solo-V34-{date_slug}-{comp_slug}"

        # 1. Solo TTS + RVC HMK_v3 (skipped when track_mode == v4_studio_only)
        if item.get("track_mode", "dual") == "v4_studio_only":
            solo_dur = 0.0
        else:
            pass
        solo_tts_txt = Path(f"docs/scripts/{solo_id}_tts.txt")
        solo_cap_txt = Path(f"docs/scripts/{solo_id}_caption.txt")
        solo_tts_txt.write_text(plan["solo"]["tts_text"], encoding="utf-8")
        solo_cap_txt.write_text(plan["solo"]["ig_caption"], encoding="utf-8")

        solo_raw_wav = Path(f"public/audio/{solo_id}_tts_raw.wav")
        solo_voice_wav = Path(f"public/audio/{solo_id}_voice.wav")
        solo_cues_json = Path(f"public/audio/{solo_id}_silences.json")
        solo_env_json = Path(f"public/audio/{solo_id}_env.json")

        run([
            sys.executable, str(scripts_dir / "tts_gemini.py"),
            "--voice", "Charon",
            "--text-file", str(solo_tts_txt),
            "--output-wav", str(solo_raw_wav),
        ])
        run([
            sys.executable, str(scripts_dir / "voiceover_pipeline.py"),
            "--input-tts", str(solo_raw_wav),
            "--output-wav", str(solo_voice_wav),
            "--cues-json", str(solo_cues_json),
            "--envelope-json", str(solo_env_json),
        ])
        solo_dur = wav_duration(solo_voice_wav)
        solo_env = json.loads(solo_env_json.read_text(encoding="utf-8"))

        solo_spec = {
            "id": solo_id,
            "track": "solo",
            "topicKey": topic_key,
            "titleFa": plan["solo"]["title_fa"],
            "compositionId": solo_comp,
            "audioFile": f"audio/{solo_id}_voice.wav",
            "durationSec": round(solo_dur, 2),
            "fps": 30,
            "hookHeadline": plan["solo"]["hook_headline"],
            "signs": plan["solo"]["signs"][:3],
            "rescuerQuestion": plan["solo"]["rescuer_question"],
            "ctaKeyword": plan.get("cta_keyword", item.get("cta_keyword", "شروع")),
            "cues": distribute_cues(plan["solo"]["cues"], solo_dur),
            "audioEnvelope": solo_env,
        }
        Path(f"content/episodes/{solo_id}.json").write_text(json.dumps(solo_spec, ensure_ascii=False, indent=2), encoding="utf-8")
        index_data["solo"] = [e for e in index_data.get("solo", []) if e.get("id") != solo_id] + [solo_spec]

        story_ids = []
        stories_list = plan.get("stories", [])[:int(item.get("v4_parts", 2))]
        total_stories = len(stories_list)
        for st in stories_list:
            pnum = int(st.get("part_number", 1))
            st_id = f"v4studio_{date_slug}_{topic_key}_p{pnum}"
            st_comp = f"V4Studio-{date_slug}-{comp_slug}-P{pnum}"
            story_ids.append(st_id)

            dlg_path = Path(f"docs/scripts/{st_id}_dialogue.json")
            st_cap_txt = Path(f"docs/scripts/{st_id}_caption.txt")
            dlg_path.write_text(json.dumps(st["lines"], ensure_ascii=False, indent=2), encoding="utf-8")
            st_cap_txt.write_text(st["ig_caption"], encoding="utf-8")

            st_wav = Path(f"public/audio/{st_id}_voice.wav")
            st_env_json = Path(f"public/audio/{st_id}_env.json")
            st_tl_json = Path(f"public/audio/{st_id}_timeline.json")

            run([
                sys.executable, str(scripts_dir / "story_audio_pipeline.py"),
                "--dialogue-json", str(dlg_path),
                "--output-wav", str(st_wav),
                "--envelope-json", str(st_env_json),
                "--timeline-json", str(st_tl_json),
            ])
            tl_data = json.loads(st_tl_json.read_text(encoding="utf-8"))
            st_env = json.loads(st_env_json.read_text(encoding="utf-8"))

            st_spec = {
                "id": st_id,
                "track": "v4_studio",
                "topicKey": topic_key,
                "companionSoloId": solo_id,
                "partNumber": pnum,
                "totalParts": total_stories,
                "titleFa": st["title_fa"],
                "compositionId": st_comp,
                "audioFile": f"audio/{st_id}_voice.wav",
                "durationSec": tl_data["totalDurationSec"],
                "fps": 30,
                "sceneSettingFa": st["scene_setting_fa"],
                "bridgeBackFa": st["bridge_back_fa"],
                "ctaKeyword": plan.get("cta_keyword", item.get("cta_keyword", "شروع")),
                "lines": tl_data["lines"],
                "audioEnvelope": st_env,
            }
            Path(f"content/episodes/{st_id}.json").write_text(json.dumps(st_spec, ensure_ascii=False, indent=2), encoding="utf-8")
            index_data["v4_studio"] = [e for e in index_data.get("v4_studio", []) if e.get("id") != st_id] + [st_spec]

            reg_data["episodes"].append({
                "id": st_id,
                "track": "v4_studio",
                "topic_key": topic_key,
                "companion_episode_id": solo_id,
                "title_fa": st["title_fa"],
                "composition_id": st_comp,
                "status": "planned_from_queue",
                "trial_reel": True,
                "caption_file": str(st_cap_txt),
            })
            jobs.append({"id": st_id, "track": "v4_studio", "composition_id": st_comp, "caption_file": str(st_cap_txt)})

        reg_data["episodes"].append({
            "id": solo_id,
            "track": "solo",
            "topic_key": topic_key,
            "companion_episode_ids": story_ids,
            "title_fa": plan["solo"]["title_fa"],
            "composition_id": solo_comp,
            "status": "planned_from_queue",
            "trial_reel": True,
            "caption_file": str(solo_cap_txt),
        })
        jobs.insert(0, {"id": solo_id, "track": "solo", "composition_id": solo_comp, "caption_file": str(solo_cap_txt)})
        item["status"] = "planned"

    queue_path.write_text(json.dumps(queue_data, ensure_ascii=False, indent=2), encoding="utf-8")
    index_path.write_text(json.dumps(index_data, ensure_ascii=False, indent=2), encoding="utf-8")
    reg_path.write_text(json.dumps(reg_data, ensure_ascii=False, indent=2), encoding="utf-8")
    Path(args.manifest_out).write_text(json.dumps({"jobs": jobs}, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"PLANNED {len(jobs)} jobs from queue -> {args.manifest_out}")


if __name__ == "__main__":
    main()

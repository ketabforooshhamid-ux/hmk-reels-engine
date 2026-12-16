#!/usr/bin/env python3
"""Fail-closed planner and producer for Adamak V3+V4 and BarterMotion V4."""
import argparse
import json
import re
import socket
import subprocess
import sys
import urllib.error
import urllib.request
import wave
from pathlib import Path

from gemini_key_pool import get_active_keys, mark_key_exhausted


GEMINI_PLAN_MODELS = [
    "gemini-3.5-flash",
    "gemini-3-flash-preview",
    "gemini-2.5-flash",
]
GEMINI_PLAN_URL = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}"


def run(cmd):
    print("+", " ".join(str(x) for x in cmd), flush=True)
    result = subprocess.run(cmd, text=True, capture_output=True)
    if result.returncode:
        print(result.stdout)
        print(result.stderr, file=sys.stderr)
        raise RuntimeError("Command failed with exit code {}".format(result.returncode))
    return result


def wav_duration(path):
    with wave.open(str(path), "rb") as wav:
        return wav.getnframes() / float(wav.getframerate())


def planner_prompt(item, cast_keys):
    mode = str(item.get("style_mode", "both")).lower()
    return """
تو کارگردان و نویسنده ارشد محتوای روان‌شناسی hamidhmk.ir هستی.
موضوع: «{topic}»
توضیحات: «{notes}»
حالت تولید: {mode}
کلمه کلیدی CTA: «{cta}»

قراردادهای غیرقابل نقض:
1) خروجی فقط یک JSON معتبر باشد.
2) فارسی محاوره‌ای طبیعی تهران، بدون اعراب و بدون متن مهندسی یا نام ابزار.
3) آدمک V3+V4 فقط یک راوی دارد. فقط یک متن گفتار واحد تولید کن؛ هیچ دیالوگ کاراکتری و هیچ صدای دوم برای آدمک مجاز نیست. صدا در خط لوله با Gemini Charon و سپس RVC مدل HMK_v3 تبدیل می‌شود.
4) گفتار آدمک دقیقاً با «اون دروغ اینه که» شروع شود و با CTA «پیجمو فالو کن که گم نکنی» و پرسش «بزرگ‌ترین دروغی که بهت گفتن چیه؟» تمام شود تا پایان به ابتدای ویدیو لوپ شود.
5) آدمک دقیقاً ۳ نشانه دارد و یک پرسش نجات‌بخش پایانی.
6) برای آدمک ۱۰ تا ۱۶ cue زیرنویس کوتاه بساز. هر cue حداکثر ۱۲ کلمه باشد، به ترتیب گفتار باشد و عبارت واقعی همان متن گفتار را بازتاب دهد.
7) برای هر cue، signIndex را برابر 0 یا 1 یا 2 قرار بده اگر گفتار درباره نشانه اول/دوم/سوم است؛ برای قلاب و CTA مقدار null بگذار. هر سه نشانه باید حداقل دو cue داشته باشند و اولین cueهای هر نشانه به ترتیب 0، 1، 2 باشند.
8) مقدار emotion در cueها فقط یکی از این گزینه‌ها باشد: neutral, depressed, numb, anxious, angry, explaining, clarity. هیچ برچسب هیجانی دیگری نساز.
9) برای حالت both یا bartermotion دقیقاً دو ویدیوی مکمل BarterMotion بساز و part_number آن‌ها به‌ترتیب 1 و 2 باشد. هر ویدیو فقط روی یکی از سه نشانه آدمک متمرکز باشد؛ برای هر story مقدار sign_index برابر 0، 1 یا 2 بده و دو story باید sign_index متفاوت داشته باشند. هر داستان ۴ تا ۸ خط دیالوگ و دقیقاً دو کاراکتر متمایز به‌علاوه راوی narrator داشته باشد؛ هر دو کاراکتر حداقل یک دیالوگ داشته باشند. خط اول راوی یک سوال قلاب‌دار باشد. خط آخر راوی باید عبارت «پیجمو فالو کن که گم نکنی» و یک سوال باز برای لوپ به شروع داشته باشد. مقدار emotion در تمام خطوط فقط یکی از این گزینه‌ها باشد: neutral, depressed, numb, anxious, angry, explaining, clarity. کاراکترها فقط از این شناسه‌ها انتخاب شوند: {cast}.
10) اگر mode=adamak است، stories را آرایه خالی بده. اگر mode=bartermotion است، دو story بساز و خروجی solo را هم برای ساختار JSON نگه دار اما آن ویدیو ساخته نمی‌شود.
11) هیچ مورد علمی قطعی، تشخیص بالینی یا ادعای درمان تضمینی نساز.

ساختار:
{{
 "topic_key":"english_snake_case",
 "cta_keyword":"کلمه",
 "solo":{{
  "title_fa":"عنوان",
  "hook_headline":"تیتر",
  "tts_text":"متن گفتار کامل با لوپ اجباری",
  "signs":[
   {{"num":"۱","title":"عنوان نشانه اول","detail":"شرح یک خطی"}},
   {{"num":"۲","title":"عنوان نشانه دوم","detail":"شرح یک خطی"}},
   {{"num":"۳","title":"عنوان نشانه سوم","detail":"شرح یک خطی"}}
  ],
  "cues":[
   {{"text":"بخش کوتاه اول از گفتار","emotion":"anxious","signIndex":0}}
  ],
  "rescuer_question":"یک پرسش عمیق و کوتاه؟",
  "ig_caption":"کپشن Trial Reel"
 }},
 "knowledge":{{
  "id":"concept_topic",
  "episodeRef":"episode_topic",
  "titleFa":"عنوان مفهوم",
  "titleEn":"Concept title",
  "domain":"Psychology domain",
  "clinicalStatus":{{"isFormalDiagnosis":false,"classificationNote":"توضیح روشن درباره تشخیصی نبودن یا وضعیت تشخیصی مفهوم."}},
  "summaryFa":"خلاصه علمی فارسی با زبان محتاط و بدون ادعای مطلق.",
  "summaryEn":"Evidence-calibrated English summary.",
  "sources":[
   {{"id":"source_a","citation":"Full verifiable academic citation","authors":"Author names","year":2020,"studyType":"systematic-review","evidenceStrength":"systematic-review","url":"https://doi.org/10.xxxx/example","notes":"What this source actually supports."}},
   {{"id":"source_b","citation":"Second full verifiable citation","authors":"Author names","year":2021,"studyType":"longitudinal","evidenceStrength":"longitudinal","url":"https://doi.org/10.xxxx/example2","notes":"What this source actually supports."}}
  ],
  "scientificClaims":[
   {{"id":"claim_a","statement":"A cautious, specific claim of at least fifteen characters.","evidenceStrength":"systematic-review","sourceIds":["source_a"],"uncertaintyNote":"حدود شواهد و تفاوت‌های فردی را توضیح بده."}},
   {{"id":"claim_b","statement":"A second cautious claim supported by a source.","evidenceStrength":"longitudinal","sourceIds":["source_b"],"uncertaintyNote":"همبستگی را با علیت یکی نگیر."}}
  ],
  "causalModel":{{
   "nodes":[
    {{"id":"trigger","label":"Trigger","labelFa":"محرک","kind":"trigger","description":"توضیح محرک در چرخه روان‌شناختی."}},
    {{"id":"appraisal","label":"Appraisal","labelFa":"ارزیابی ذهنی","kind":"appraisal","description":"توضیح ارزیابی یا تعبیر فرد از محرک."}},
    {{"id":"behavior","label":"Behavior","labelFa":"رفتار","kind":"behavior","description":"توضیح رفتار قابل مشاهده و پیامد آن."}}
   ],
   "edges":[
    {{"id":"edge_a","from":"trigger","to":"appraisal","mechanism":"توضیح سازوکار ارتباط محرک و ارزیابی.","polarity":"reinforcing","timescale":"immediate","sourceIds":["source_a"]}},
    {{"id":"edge_b","from":"appraisal","to":"behavior","mechanism":"توضیح سازوکار ارتباط ارزیابی و رفتار.","polarity":"reinforcing","timescale":"immediate","sourceIds":["source_b"]}}
   ]
  }},
  "visualMetaphors":[
   {{"id":"metaphor_a","metaphorName":"Metaphor","metaphorNameFa":"استعاره","targetConceptNodeId":"trigger","visualDescription":"توصیف روشن استعاره بصری و ارتباط آن با مفهوم.","hmkAssetMapping":{{"heartColorHex":"#FBBF24","actorEmotion":"explaining","actorHandPose":"open"}},"isMetaphorNotLiteralFact":true,"metaphorLimitation":"این تصویر استعاره است و بازنمایی literal سازوکار مغز نیست."}},
   {{"id":"metaphor_b","metaphorName":"Second metaphor","metaphorNameFa":"استعاره دوم","targetConceptNodeId":"behavior","visualDescription":"توصیف دوم استعاره بصری و ارتباط آن با مفهوم.","hmkAssetMapping":{{"heartColorHex":"#C86D51","actorEmotion":"anxious","actorHandPose":"reach"}},"isMetaphorNotLiteralFact":true,"metaphorLimitation":"این تصویر استعاره است و ادعای علمی مستقل محسوب نمی‌شود."}}
  ],
  "misconceptionGuards":[
   {{"id":"myth_a","commonMyth":"یک برداشت نادرست رایج درباره موضوع.","evidenceBasedCorrection":"اصلاح محتاطانه و مستند این برداشت.","sourceIds":["source_a"]}},
   {{"id":"myth_b","commonMyth":"برداشت نادرست دوم درباره موضوع.","evidenceBasedCorrection":"اصلاح مستند برداشت دوم.","sourceIds":["source_b"]}}
  ],
  "learningObjectives":[
   {{"id":"objective_a","audienceOutcomeFa":"مخاطب بتواند یک الگو را در تجربه خودش تشخیص دهد.","audienceOutcomeEn":"Audience recognizes one pattern in lived experience.","observableShift":"مخاطب از برچسب‌زنی به مشاهده دقیق‌تر برسد."}},
   {{"id":"objective_b","audienceOutcomeFa":"مخاطب بتواند یک سوال دقیق‌تر از خودش بپرسد.","audienceOutcomeEn":"Audience forms a more precise self-question.","observableShift":"مخاطب یک سوال باز و غیرقضاوتی بسازد."}}
  ],
  "narrativeOpportunities":{{"hookAngleFa":"قلاب کنجکاوی‌برانگیز فارسی.","hookAngleEn":"A curiosity-led hook.","openLoops":["یک حلقه سوال اول","یک حلقه سوال دوم"],"muteTestVisualBeat":"کنش بصری قابل فهم بدون صدا.","therapeuticRescuerQuestionFa":"یک سوال نجات‌بخش کوتاه؟","therapeuticRescuerQuestionEn":"One reflective question?"}}
 }},
 "stories":[
  {{
   "part_number":1,
   "sign_index":0,
   "title_fa":"عنوان داستان",
   "scene_setting_fa":"مکان و موقعیت",
   "bridge_back_fa":"پل کوتاه به تحلیل آدمک",
   "ig_caption":"کپشن Trial Reel",
   "lines":[
    {{"speaker":"narrator","emotion":"explaining","text":"خط کوتاه راوی","pause_after_ms":220}},
    {{"speaker":"mina","emotion":"anxious","text":"دیالوگ طبیعی کاراکتر اول","pause_after_ms":220}},
    {{"speaker":"arash","emotion":"neutral","text":"پاسخ طبیعی کاراکتر دوم","pause_after_ms":220}},
    {{"speaker":"narrator","emotion":"explaining","text":"پیجمو فالو کن که گم نکنی؛ راستی، چرا این اتفاق هنوز برات تکرار می‌شه؟","pause_after_ms":220}}
   ]
  }}
 ]
}}
""".format(
        topic=item["topic"],
        notes=item.get("notes", ""),
        mode=mode,
        cta=item.get("cta_keyword", ""),
        cast=", ".join(x for x in cast_keys if x != "narrator"),
    )


def call_gemini_planner(api_keys, item, cast_keys):
    prompt = planner_prompt(item, cast_keys)
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"responseMimeType": "application/json"},
    }
    last_error = None
    for key_index, api_key in enumerate(api_keys, start=1):
        key_exhausted = False
        for model_id in GEMINI_PLAN_MODELS:
            request = urllib.request.Request(
                GEMINI_PLAN_URL.format(model=model_id, key=api_key),
                data=json.dumps(payload).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            try:
                with urllib.request.urlopen(request, timeout=60) as response:
                    data = json.loads(response.read().decode("utf-8"))
                raw = data["candidates"][0]["content"]["parts"][0]["text"]
                print("Planner succeeded with model {} using active key slot {}.".format(model_id, key_index), flush=True)
                return json.loads(raw)
            except urllib.error.HTTPError as error:
                body = error.read().decode("utf-8", errors="replace")
                last_error = "HTTP {}: {}".format(error.code, body[:400])
                if error.code == 429 or "RESOURCE_EXHAUSTED" in body or "API_KEY_INVALID" in body or "PERMISSION_DENIED" in body:
                    mark_key_exhausted(api_key, last_error)
                    key_exhausted = True
                    break
                print("Planner model {} rejected: {}".format(model_id, last_error), flush=True)
            except (TimeoutError, socket.timeout, KeyError, IndexError, json.JSONDecodeError, urllib.error.URLError) as error:
                last_error = str(error)
                print("Planner model {} failed or timed out on key slot {}: {}".format(model_id, key_index, last_error[:300]), flush=True)
        if key_exhausted:
            continue
    raise RuntimeError("All Gemini planner models/keys failed: {}".format(last_error))


def validate_plan(plan, item, cast):
    mode = str(item.get("style_mode", "both")).lower()
    if mode not in ("adamak", "bartermotion", "both"):
        raise ValueError("style_mode must be adamak, bartermotion, or both.")
    solo = plan.get("solo") or {}
    narration = str(solo.get("tts_text", "")).strip()
    if not narration.startswith("اون دروغ اینه که"):
        raise ValueError("Adamak loop gate: narration must begin with «اون دروغ اینه که».")
    if "پیجمو فالو کن که گم نکنی" not in narration or "بزرگ‌ترین دروغی که بهت گفتن چیه؟" not in narration:
        raise ValueError("Adamak loop gate: closing CTA/question is missing.")
    if len(solo.get("signs", [])) != 3:
        raise ValueError("Adamak gate: exactly three signs are required.")
    solo_public_text = [solo.get("title_fa", ""), solo.get("hook_headline", ""), solo.get("rescuer_question", ""), solo.get("ig_caption", ""), narration]
    solo_public_text.extend(sign.get("title", "") + " " + sign.get("detail", "") for sign in solo.get("signs", []))
    forbidden_labels = ("prompt", "schema", "speaker", "narrator", "charon", "rvc", "gemini", "صدای راوی", "متن پرامپت", "برچسب داخلی")
    if any(label in str(value).lower() for value in solo_public_text for label in forbidden_labels):
        raise ValueError("Adamak contains internal prompt or production labels in public-facing text.")
    cues = solo.get("cues", [])
    if not 10 <= len(cues) <= 16:
        raise ValueError("Adamak gate: 10-16 caption cues are required.")
    def normalize_fa(value):
        value = str(value).replace("\u200c", " ").replace("\u200f", " ").lower()
        value = re.sub(r"[^\w\s]", " ", value)
        return " ".join(value.split())

    normalized_narration = normalize_fa(narration)
    last_position = -1
    sign_cue_counts = {0: 0, 1: 0, 2: 0}
    first_sign_positions = {}
    sign_index_sequence = []
    for index, cue in enumerate(cues):
        sign_index = cue.get("signIndex")
        if sign_index is not None:
            if sign_index not in sign_cue_counts:
                raise ValueError("Cue {} has invalid signIndex; only 0, 1, 2 or null are allowed.".format(index + 1))
            sign_cue_counts[sign_index] += 1
            sign_index_sequence.append(sign_index)
            first_sign_positions.setdefault(sign_index, index)
        words = str(cue.get("text", "")).split()
        normalized_cue = normalize_fa(cue.get("text", ""))
        if not words or len(words) > 12:
            raise ValueError("Caption cue {} is empty or exceeds 12 words.".format(index + 1))
        allowed_emotions = {"neutral", "depressed", "numb", "anxious", "angry", "explaining", "clarity"}
        if cue.get("emotion", "explaining") not in allowed_emotions:
            raise ValueError("Caption cue {} has unsupported V3 actor emotion: {}".format(index + 1, cue.get("emotion")))
        position = normalized_narration.find(normalized_cue)
        if position < 0 or position <= last_position:
            raise ValueError("Caption cue {} is not an exact ordered phrase from the narrator script.".format(index + 1))
        last_position = position
    stories = plan.get("stories", [])
    if mode in ("both", "bartermotion") and len(stories) != 2:
        raise ValueError("BarterMotion gate: exactly two story videos are required.")
    valid_speakers = set(cast.keys())
    story_sign_indices = []
    for story in (stories if mode in ("both", "bartermotion") else []):
        lines = story.get("lines", [])
        if not 4 <= len(lines) <= 8:
            raise ValueError("Each BarterMotion story must have 4-8 dialogue lines.")
        if lines[0].get("speaker") != "narrator" or lines[-1].get("speaker") != "narrator":
            raise ValueError("BarterMotion story must open and close with narrator voiceover.")
        if "؟" not in str(lines[0].get("text", "")):
            raise ValueError("BarterMotion story must open with a question hook.")
        if "پیجمو فالو کن که گم نکنی" not in str(lines[-1].get("text", "")) or "؟" not in str(lines[-1].get("text", "")):
            raise ValueError("BarterMotion story must close with the locked follow CTA and an open loop question.")
        sign_index = story.get("sign_index")
        if sign_index not in (0, 1, 2):
            raise ValueError("BarterMotion story must reference one Adamak sign with sign_index 0, 1 or 2.")
        story_sign_indices.append(sign_index)
        character_speakers = {line.get("speaker") for line in lines if line.get("speaker") != "narrator"}
        if len(character_speakers) != 2:
            raise ValueError("Each BarterMotion story must have exactly two distinct acting characters.")
        public_fields = [story.get("title_fa", ""), story.get("scene_setting_fa", ""), story.get("bridge_back_fa", ""), story.get("ig_caption", "")]
        public_fields.extend(line.get("text", "") for line in lines)
        forbidden_labels = ("bridgebackfa", "prompt", "schema", "speaker", "narrator", "charon", "rvc", "gemini", "صدای راوی", "متن پرامپت", "برچسب داخلی")
        for value in public_fields:
            lowered = str(value).lower()
            if any(label in lowered for label in forbidden_labels):
                raise ValueError("BarterMotion contains internal production text or labels; refusing to render.")
        allowed_emotions = {"neutral", "depressed", "numb", "anxious", "angry", "explaining", "clarity"}
        for line in lines:
            if line.get("emotion", "explaining") not in allowed_emotions:
                raise ValueError("BarterMotion line has unsupported V3/V4 actor emotion: {}".format(line.get("emotion")))
            if line.get("speaker") not in valid_speakers:
                raise ValueError("Unknown speaker id: {}".format(line.get("speaker")))
            if not str(line.get("text", "")).strip():
                raise ValueError("Empty dialogue line in BarterMotion story.")
    if mode in ("both", "bartermotion") and len(set(story_sign_indices)) != 2:
        raise ValueError("The two BarterMotion videos must cover two different Adamak signs.")
    if mode in ("both", "bartermotion") and sorted(int(story.get("part_number", 0)) for story in stories) != [1, 2]:
        raise ValueError("BarterMotion story part_number values must be exactly 1 and 2.")
    return mode


def distribute_cues(cues, total_sec, silences):
    """Text-weight caption timing snapped to real detected pauses where available."""
    clean = []
    for index, cue in enumerate(cues):
        text = str(cue.get("text", "")).strip()
        if not text or len(text.split()) > 12:
            raise ValueError("Invalid caption cue {}".format(index + 1))
        clean.append({**cue, "text": text})

    pause_midpoints = []
    start = None
    for event in silences:
        if "start" in event:
            start = float(event["start"])
        elif "end" in event and start is not None:
            end = float(event["end"])
            if end - start >= 0.12:
                pause_midpoints.append((start + end) / 2.0)
            start = None

    weights = [max(1, len(cue["text"].split())) for cue in clean]
    total_weight = sum(weights)
    boundaries = [0.0]
    cumulative = 0
    previous = 0.0
    for index, weight in enumerate(weights[:-1]):
        cumulative += weight
        target = total_sec * cumulative / total_weight
        remaining = len(weights) - index - 1
        low = previous + 0.55
        high = total_sec - remaining * 0.55
        candidates = [point for point in pause_midpoints if low <= point <= high and abs(point - target) <= 1.8]
        point = min(candidates, key=lambda value: abs(value - target)) if candidates else min(max(target, low), high)
        point = round(point, 2)
        boundaries.append(point)
        previous = point
    boundaries.append(round(total_sec, 2))
    return [
        {
            "startSec": boundaries[index],
            "endSec": boundaries[index + 1],
            "text": cue["text"],
            "emotion": cue.get("emotion", "explaining"),
        }
        for index, cue in enumerate(clean)
    ]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--queue-file", default="content/QUEUE.json")
    parser.add_argument("--manifest-out", default="content/build_manifest.json")
    args = parser.parse_args()

    keys = get_active_keys()
    if not keys:
        raise RuntimeError("No active Gemini API keys are available.")

    queue_path = Path(args.queue_file)
    queue_data = json.loads(queue_path.read_text(encoding="utf-8"))
    cast = json.loads(Path("content/VOICE_CAST.json").read_text(encoding="utf-8")).get("cast", {})
    index_path = Path("content/episodes_index.json")
    index_data = json.loads(index_path.read_text(encoding="utf-8"))
    registry_path = Path("memory/EPISODES_REGISTRY.json")
    registry = json.loads(registry_path.read_text(encoding="utf-8"))
    pending = [item for item in queue_data.get("items", []) if item.get("status") == "pending"]
    if not pending:
        Path(args.manifest_out).write_text(json.dumps({"jobs": []}), encoding="utf-8")
        print("NO_PENDING_QUEUE_ITEMS=true")
        return

    jobs = []
    Path("public/audio").mkdir(parents=True, exist_ok=True)
    Path("docs/scripts").mkdir(parents=True, exist_ok=True)
    Path("content/episodes").mkdir(parents=True, exist_ok=True)
    Path("content/knowledge").mkdir(parents=True, exist_ok=True)

    for item in pending:
        plan = call_gemini_planner(keys, item, list(cast.keys()))
        mode = validate_plan(plan, item, cast)
        knowledge_path = Path("content/knowledge/{}_knowledge.json".format(re.sub(r"[^a-z0-9_]+", "_", plan.get("topic_key", "topic").lower()).strip("_")))
        knowledge = plan.get("knowledge")
        if not isinstance(knowledge, dict):
            raise ValueError("Scientific knowledge brief is missing; production is BLOCKED.")
        knowledge["episodeRef"] = knowledge.get("episodeRef") or item.get("id", "episode")
        knowledge_path.write_text(json.dumps(knowledge, ensure_ascii=False, indent=2), encoding="utf-8")
        topic_key = re.sub(r"[^a-z0-9_]+", "_", plan.get("topic_key", "topic").lower()).strip("_")
        date_slug = item.get("date", "2026-12-16").replace("-", "")
        comp_slug = topic_key.replace("_", "-")
        solo_id = "solo_{}_{}".format(date_slug, topic_key)
        solo_comp = "Solo-Adamak-V3PlusV4-{}-{}".format(date_slug, comp_slug)
        caption_path = Path("docs/scripts/{}_caption.txt".format(solo_id))
        caption_path.write_text(plan["solo"]["ig_caption"], encoding="utf-8")
        story_ids = []

        if mode in ("adamak", "both"):
            tts_path = Path("docs/scripts/{}_tts.txt".format(solo_id))
            tts_path.write_text(plan["solo"]["tts_text"], encoding="utf-8")
            raw_wav = Path("public/audio/{}_tts_raw.wav".format(solo_id))
            voice_wav = Path("public/audio/{}_voice.wav".format(solo_id))
            silences_path = Path("public/audio/{}_silences.json".format(solo_id))
            envelope_path = Path("public/audio/{}_env.json".format(solo_id))
            run([sys.executable, "scripts/tts_gemini.py", "--voice", "Charon", "--text-file", str(tts_path), "--output-wav", str(raw_wav)])
            run([
                sys.executable, "scripts/voiceover_pipeline.py",
                "--input-tts", str(raw_wav),
                "--output-wav", str(voice_wav),
                "--cues-json", str(silences_path),
                "--envelope-json", str(envelope_path),
            ])
            duration = wav_duration(voice_wav)
            silences = json.loads(silences_path.read_text(encoding="utf-8"))
            envelope = json.loads(envelope_path.read_text(encoding="utf-8"))
            solo_spec = {
                "id": solo_id,
                "track": "solo",
                "styleVersion": "adamak_v3_plus_v4",
                "voiceIdentityStatus": "OWNER_VOICE",
                "topicKey": topic_key,
                "titleFa": plan["solo"]["title_fa"],
                "compositionId": solo_comp,
                "audioFile": "audio/{}_voice.wav".format(solo_id),
                "durationSec": round(duration, 2),
                "fps": 30,
                "hookHeadline": plan["solo"]["hook_headline"],
                "signs": plan["solo"]["signs"],
                "rescuerQuestion": plan["solo"]["rescuer_question"],
                "ctaKeyword": plan.get("cta_keyword", item.get("cta_keyword", "شروع")),
                "cues": distribute_cues(plan["solo"]["cues"], duration, silences),
                "audioEnvelope": envelope,
            }
            Path("content/episodes/{}.json".format(solo_id)).write_text(json.dumps(solo_spec, ensure_ascii=False, indent=2), encoding="utf-8")
            index_data["solo"] = [x for x in index_data.get("solo", []) if x.get("id") != solo_id]
            index_data["solo"].append(solo_spec)
            registry["episodes"].append({
                "id": solo_id,
                "queue_item_id": item["id"],
                "style_mode": mode,
                "track": "adamak_v3_plus_v4",
                "topic_key": topic_key,
                "companion_episode_ids": [],
                "title_fa": plan["solo"]["title_fa"],
                "composition_id": solo_comp,
                "status": "planned_from_queue",
                "trial_reel": True,
                "caption_file": str(caption_path),
            })
            jobs.append({
                "id": solo_id,
                "queue_item_id": item["id"],
                "style_mode": mode,
                "track": "adamak_v3_plus_v4",
                "composition_id": solo_comp,
                "caption_file": str(caption_path),
                "audio_file": str(voice_wav),
                "knowledge_file": str(knowledge_path),
                "template": "src/templates/SoloV34Template.tsx",
                "trial_reel": True,
            })

        if mode in ("bartermotion", "both"):
            for story in plan["stories"]:
                part = int(story.get("part_number", len(story_ids) + 1))
                story_id = "story_{}_{}_p{}".format(date_slug, topic_key, part)
                composition = "BarterMotion-V4-{}-{}-P{}".format(date_slug, comp_slug, part)
                story_ids.append(story_id)
                dialogue_path = Path("docs/scripts/{}_dialogue.json".format(story_id))
                story_caption_path = Path("docs/scripts/{}_caption.txt".format(story_id))
                dialogue_path.write_text(json.dumps(story["lines"], ensure_ascii=False, indent=2), encoding="utf-8")
                story_caption_path.write_text(story["ig_caption"], encoding="utf-8")
                story_wav = Path("public/audio/{}_voice.wav".format(story_id))
                story_env = Path("public/audio/{}_env.json".format(story_id))
                story_timeline = Path("public/audio/{}_timeline.json".format(story_id))
                run([
                    sys.executable, "scripts/story_audio_pipeline.py",
                    "--dialogue-json", str(dialogue_path),
                    "--output-wav", str(story_wav),
                    "--envelope-json", str(story_env),
                    "--timeline-json", str(story_timeline),
                ])
                timeline = json.loads(story_timeline.read_text(encoding="utf-8"))
                envelope = json.loads(story_env.read_text(encoding="utf-8"))
                story_spec = {
                    "id": story_id,
                    "track": "story",
                    "styleVersion": "bartermotion_v4",
                    "voiceIdentityStatus": "OWNER_VOICE",
                    "topicKey": topic_key,
                    "companionSoloId": solo_id if mode == "both" else "",
                    "partNumber": part,
                    "totalParts": 2,
                    "titleFa": story["title_fa"],
                    "compositionId": composition,
                    "audioFile": "audio/{}_voice.wav".format(story_id),
                    "durationSec": timeline["totalDurationSec"],
                    "fps": 30,
                    "sceneSettingFa": story["scene_setting_fa"],
                    "bridgeBackFa": story["bridge_back_fa"],
                    "ctaKeyword": plan.get("cta_keyword", item.get("cta_keyword", "شروع")),
                    "lines": timeline["lines"],
                    "audioEnvelope": envelope,
                }
                Path("content/episodes/{}.json".format(story_id)).write_text(json.dumps(story_spec, ensure_ascii=False, indent=2), encoding="utf-8")
                index_data["story"] = [x for x in index_data.get("story", []) if x.get("id") != story_id]
                index_data["story"].append(story_spec)
                registry["episodes"].append({
                    "id": story_id,
                    "queue_item_id": item["id"],
                    "style_mode": mode,
                    "track": "bartermotion_v4",
                    "topic_key": topic_key,
                    "companion_episode_id": solo_id if mode == "both" else None,
                    "title_fa": story["title_fa"],
                    "composition_id": composition,
                    "status": "planned_from_queue",
                    "trial_reel": True,
                    "caption_file": str(story_caption_path),
                })
                jobs.append({
                    "id": story_id,
                    "queue_item_id": item["id"],
                    "style_mode": mode,
                    "track": "bartermotion_v4",
                    "composition_id": composition,
                    "caption_file": str(story_caption_path),
                    "audio_file": str(story_wav),
                    "knowledge_file": str(knowledge_path),
                    "template": "src/templates/StoryV4Template.tsx",
                    "trial_reel": True,
                })

        if mode == "both":
            for episode in registry["episodes"]:
                if episode.get("id") == solo_id:
                    episode["companion_episode_ids"] = story_ids
            for episode in registry["episodes"]:
                if episode.get("id") in story_ids:
                    episode["companion_episode_id"] = solo_id
        item["status"] = "planned"

    expected = sum(
        (1 if str(item.get("style_mode", "both")).lower() in ("adamak", "both") else 0)
        + (2 if str(item.get("style_mode", "both")).lower() in ("bartermotion", "both") else 0)
        for item in pending
    )
    if len(jobs) != expected:
        raise RuntimeError("Output count gate failed: expected {}, built {}.".format(expected, len(jobs)))

    queue_path.write_text(json.dumps(queue_data, ensure_ascii=False, indent=2), encoding="utf-8")
    index_path.write_text(json.dumps(index_data, ensure_ascii=False, indent=2), encoding="utf-8")
    registry_path.write_text(json.dumps(registry, ensure_ascii=False, indent=2), encoding="utf-8")
    Path(args.manifest_out).write_text(json.dumps({"jobs": jobs}, ensure_ascii=False, indent=2), encoding="utf-8")
    print("PLANNED {} jobs; fail-closed style contract PASS.".format(len(jobs)))


if __name__ == "__main__":
    main()

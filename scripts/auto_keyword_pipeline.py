import base64
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

FORBIDDEN = ["راوی", "لگو", "لوگو", "قسمت ۱", "قسمت ۲", "قسمت 1", "قسمت 2"]
DIACRITICS_RE = re.compile(r"[\u064B-\u0652]")
QUEUE_PATH = Path("queue/keywords.json")
SPEC_PATH = Path("out/episode_spec.json")
PCM_PATH = Path("out/voice_raw.pcm")


def post_json(url: str, payload: dict, timeout: int = 90) -> dict:
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    return json.loads(urllib.request.urlopen(req, timeout=timeout).read().decode("utf-8"))


def post_form(url: str, data: dict, timeout: int = 60) -> dict:
    req = urllib.request.Request(
        url,
        data=urllib.parse.urlencode(data).encode("utf-8"),
        method="POST",
    )
    return json.loads(urllib.request.urlopen(req, timeout=timeout).read().decode("utf-8"))


def cmd_prepare() -> None:
    Path("out").mkdir(exist_ok=True)
    api_key = os.environ["GEMINI_API_KEY"]
    override_kw = os.environ.get("OVERRIDE_KW", "").strip()
    queue = json.loads(QUEUE_PATH.read_text(encoding="utf-8"))

    if override_kw:
        selected = {"id": f"kw-{int(time.time())}", "keyword": override_kw}
    else:
        selected = next((x for x in queue if x.get("status") == "pending"), None)

    if not selected:
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as f:
            f.write("skip=true\n")
        print("No pending keywords left.")
        return

    ep_id = f"auto-{selected['id']}"
    kw = selected["keyword"]

    prompt = (
        f"برای کلیدواژه «{kw}» یک سناریوی ۳۲ ثانیه‌ایِ بی‌مقدمه، ضدِاسکیپ و تصویری "
        "برای پیج hamidhmk.ir (حمید کتابفروش) بنویس و فقط JSON خالص برگردان "
        "با کلیدهای: episode_id, keyword, hook, excuse_bubbles (آرایه ۵ تایی), calm_block, "
        "caption_beats (۶ تا ۷ مورد با startSec, endSec, text, accent از بین coral/gold/teal), "
        "rescuer_question, cta_question, cta_opt1, cta_opt2, voiceover_script, ig_caption. "
        "قوانین سخت: فارسی محاوره‌ای تهرانی بدون هیچ اعراب، خط آخر ig_caption فقط «حمید کتابفروش»، "
        "کلمات ممنوعه: راوی، لگو، لوگو، قسمت ۱، قسمت ۲."
    )

    resp = post_json(
        f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}",
        {
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseMimeType": "application/json", "temperature": 0.7},
        },
    )
    spec = json.loads(resp["candidates"][0]["content"]["parts"][0]["text"])
    spec["episode_id"] = ep_id
    spec["keyword"] = kw
    raw_dump = json.dumps(spec, ensure_ascii=False)
    hits = [w for w in FORBIDDEN if w in raw_dump]
    if hits:
        raise RuntimeError(f"Forbidden word(s) found in scenario: {hits}")

    spec["voiceover_script"] = DIACRITICS_RE.sub("", spec["voiceover_script"])
    SPEC_PATH.write_text(json.dumps(spec, ensure_ascii=False, indent=2), encoding="utf-8")

    # Clean Google/Gemini TTS (Iapetus) — NEVER synthetic noise
    tts = post_json(
        f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key={api_key}",
        {
            "contents": [{"parts": [{"text": spec["voiceover_script"]}]}],
            "generationConfig": {
                "responseModalities": ["AUDIO"],
                "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": "Iapetus"}}},
            },
        },
    )
    audio_b64 = tts["candidates"][0]["content"]["parts"][0]["inlineData"]["data"]
    PCM_PATH.write_bytes(base64.b64decode(audio_b64))

    with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as f:
        f.write("skip=false\n")
        f.write(f"episode_id={ep_id}\n")
        f.write(f"keyword_id={selected['id']}\n")
    print(f"Prepared {ep_id} with clean Google TTS (Iapetus).")


def cmd_publish(video_url: str) -> None:
    token = os.environ["IG_ACCESS_TOKEN"]
    ig_uid = os.environ["IG_USER_ID"]
    kw_id = os.environ["KEYWORD_ID"]
    spec = json.loads(SPEC_PATH.read_text(encoding="utf-8"))

    container = post_form(
        f"https://graph.instagram.com/v21.0/{ig_uid}/media",
        {
            "media_type": "REELS",
            "video_url": video_url,
            "caption": spec["ig_caption"],
            "share_to_feed": "false",
            "access_token": token,
        },
    )
    cid = container["id"]
    for _ in range(30):
        time.sleep(5)
        st = json.loads(
            urllib.request.urlopen(
                f"https://graph.instagram.com/v21.0/{cid}?fields=status_code&access_token={token}"
            ).read().decode("utf-8")
        )
        if st.get("status_code") == "FINISHED":
            break
        if st.get("status_code") == "ERROR":
            raise RuntimeError(f"Container failed: {st}")

    pub = post_form(
        f"https://graph.instagram.com/v21.0/{ig_uid}/media_publish",
        {"creation_id": cid, "access_token": token},
    )
    info = json.loads(
        urllib.request.urlopen(
            f"https://graph.instagram.com/v21.0/{pub['id']}?fields=permalink&access_token={token}"
        ).read().decode("utf-8")
    )
    permalink = info.get("permalink", "")
    print("Published Trial Reel:", permalink)

    queue = json.loads(QUEUE_PATH.read_text(encoding="utf-8"))
    for item in queue:
        if item.get("id") == kw_id:
            item["status"] = "published"
            item["permalink"] = permalink
    QUEUE_PATH.write_text(json.dumps(queue, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    if sys.argv[1] == "prepare":
        cmd_prepare()
    elif sys.argv[1] == "publish":
        cmd_publish(sys.argv[2])

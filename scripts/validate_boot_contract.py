#!/usr/bin/env python3
"""Stateless boot contract validation. Fails before any generation if the agent contract drifts."""
from pathlib import Path

required_files = [
    "AGENTS.md",
    ".github/copilot-instructions.md",
    "BOOT_AND_HANDOFF.md",
    "DIRECTOR_PROTOCOL.md",
    "docs/AUDIO_PROTOCOL.md",
    "content/VOICE_CAST.json",
    "src/shared/brandTokens.ts",
    "src/shared/characterDNA.ts",
    "src/templates/SoloV34Template.tsx",
    "src/templates/StoryV4Template.tsx",
    "scripts/bootstrap_rvc.sh",
    "scripts/voiceover_pipeline.py",
    "scripts/tts_gemini.py",
    "scripts/auto_produce.py",
]
for filename in required_files:
    path = Path(filename)
    if not path.is_file() or path.stat().st_size == 0:
        raise SystemExit("BLOCKED: boot contract file missing or empty: " + filename)

def read(filename):
    return Path(filename).read_text(encoding="utf-8")

agents = read("AGENTS.md")
boot = read("BOOT_AND_HANDOFF.md")
director = read("DIRECTOR_PROTOCOL.md")
audio = read("docs/AUDIO_PROTOCOL.md")
solo = read("src/templates/SoloV34Template.tsx")
story = read("src/templates/StoryV4Template.tsx")
voice = read("content/VOICE_CAST.json")
rvc = read("scripts/voiceover_pipeline.py")
tts = read("scripts/tts_gemini.py")
queue = read("scripts/auto_produce.py")
workflow = read(".github/workflows/auto-queue-produce.yml")

for label, text in (("AGENTS.md", agents), ("BOOT_AND_HANDOFF.md", boot), ("DIRECTOR_PROTOCOL.md", director)):
    for token in ("ادمک", "برتر", "adamak", "bartermotion", "trial"):
        if token not in text.lower():
            raise SystemExit("BLOCKED: {} is missing required routing token {}".format(label, token))

if "HmkActorRigV2" not in solo or "HmkStageV34" not in solo or "HmkStylizedActorV34" in solo:
    raise SystemExit("BLOCKED: Adamak style is not V3 silhouette + V4 Studio.")
if solo.count("<Audio") != 1:
    raise SystemExit("BLOCKED: Adamak must render exactly one narrator audio stream.")
if "HmkBrandSignatureHook" not in solo or "HMK_V2_FONT_CSS" not in solo:
    raise SystemExit("BLOCKED: Adamak brand signature or local font is not connected.")
if "signIndex" not in solo or "signWindows" not in solo or "spec.signs.map" not in solo:
    raise SystemExit("BLOCKED: Adamak dynamic enumeration is not linked to the spoken cue windows.")
if "HmkBrandSignatureHook" not in story or "HMK_V2_FONT_CSS" not in story:
    raise SystemExit("BLOCKED: BarterMotion brand signature or local font is not connected.")
if story.count("<HmkStylizedActorV34") != 2 or "HmkStageV34" not in story:
    raise SystemExit("BLOCKED: BarterMotion must render two actual Studio actors on the V4 stage.")

voice_cast = __import__("json").loads(voice)
narrator = voice_cast.get("cast", {}).get("narrator", {})
if narrator.get("gemini_voice") != "Charon" or narrator.get("use_rvc") is not True or narrator.get("rvc_model") != "HMK_v3":
    raise SystemExit("BLOCKED: narrator must be Gemini Charon -> RVC HMK_v3.")
if "--voice" not in tts or "Charon" not in tts or "responseModalities" not in tts:
    raise SystemExit("BLOCKED: Gemini Charon audio synthesis path is missing.")

for token in ("index_file.is_file()", "HMK_v3.pth", "HMK_v3.index", "--index", "0.58", "0.68", "0.46"):
    if token not in rvc:
        raise SystemExit("BLOCKED: RVC locked contract missing {}".format(token))
for token in ("adamak", "bartermotion", "both", "10", "16", "Charon", "knowledge"):
    if token not in queue:
        raise SystemExit("BLOCKED: production queue missing contract token {}".format(token))
if "trial_reel" not in workflow or 'scripts/ig_publish.py' not in workflow or "--trial" not in workflow:
    raise SystemExit("BLOCKED: workflow does not enforce Trial-only publishing.")
if "share_to_feed" in workflow:
    raise SystemExit("BLOCKED: normal feed publishing is not permitted in the autonomous workflow.")

print("PASS: stateless boot, style routing, Charon/RVC, V3+V4 composition, fonts, brand and Trial-only contracts.")

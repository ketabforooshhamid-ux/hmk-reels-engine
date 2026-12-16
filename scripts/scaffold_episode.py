#!/usr/bin/env python3
"""
Episode Scaffolder for hamidhmk.ir Reels Engine.
Supports --style v34 (default on feat/hmk-v3-plus-v4) and --style v29 (legacy).
Generates TSX composition, initial env JSON, sfx_cues.json, script/caption placeholders,
registers in src/Root.tsx, and adds an entry in memory/EPISODES_REGISTRY.json.
"""
import argparse
import json
import re
from pathlib import Path


V34_TSX_TEMPLATE = '''// AUTO_SYNC_CUES_TO_AUDIO
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ActorV2Keyframe } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT_CSS } from "./HmkKineticTypeV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import { HmkStageV34 } from "./v34/HmkStageV34";
import { HmkStylizedActorV34 } from "./v34/HmkStylizedActorV34";
import { V34BeatCardSpec, V34EditorialPropsStage } from "./v34/PropsV34";
import { V34_PALETTE } from "./v34/styleV34";
import envData from "./{env_filename}";

export const {prefix}_FPS = 30;
export const {prefix}_DURATION_SEC = {duration_sec};
export const {prefix}_TOTAL_FRAMES = {prefix}_DURATION_SEC * {prefix}_FPS;
const LEAD_FRAMES = 5;

const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.72 },
  { frame: 150, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 4, handPose: "open", heartGlow: 0.78 },
  { frame: 360, emotion: "{dominant_mood}", stageX: 0, stageY: 0, facingDeg: -5, handPose: "reach", heartGlow: 0.85 },
  { frame: 750, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.82 },
  { frame: 960, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.96 },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 3.0, text: "{title}", emphasis: true },
  { startSec: 3.1, endSec: 7.5, text: "شاید فکر کنی این فقط یه عادت ساده‌ست، ولی ریشه‌ش جای دیگه‌ست." },
  { startSec: 7.6, endSec: 12.0, text: "وقتی فشار بالا می‌ره، ذهن به‌جای گفتگو می‌ره سراغِ دفاع." },
  { startSec: 12.1, endSec: {cta_end}, text: "آخرین بار کی بدون دفاع بهش گوش دادی؟" },
  { startSec: {cta_end}, endSec: {duration_sec}.0, text: "کلمه‌ی «{keyword}» رو کامنت کن تا تمرینش برات بیاد.", emphasis: true },
];

const BEAT_CARDS: V34BeatCardSpec[] = [
  {
    startCue: 1,
    endCue: 2,
    badge: "نشانه‌ی اول",
    title: "{title}",
    exampleText: "اینجا الگوی رفتاری و مثال ملموسِ روزمره رو بنویس.",
    accent: V34_PALETTE.terracotta,
  },
];

export const {comp_name}: React.FC = () => {
  const frame = useCurrentFrame();
  const rescuerStart = Math.max(0, Math.round(CAPTION_CUES[Math.max(0, CAPTION_CUES.length - 2)].startSec * {prefix}_FPS) - LEAD_FRAMES);
  const rescuerEnd = Math.round(CAPTION_CUES[CAPTION_CUES.length - 1].endSec * {prefix}_FPS) + 2;

  return (
    <AbsoluteFill style={{ backgroundColor: V34_PALETTE.goldenCream }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkStageV34 actorKeyframes={ACTOR_KEYFRAMES}>
        <div
          style={{
            position: "absolute",
            left: 140,
            top: 233,
            width: 800,
            height: 1020,
            pointerEvents: "none",
          }}
        >
          <HmkStylizedActorV34
            keyframes={ACTOR_KEYFRAMES}
            audioEnvelope={envData as number[]}
            scale={0.78}
          />
        </div>
      </HmkStageV34>

      <HmkBrandSignatureHook
        brandText="HAMIDHMK.IR"
        accentChars={5}
        hookFrames={42}
        outroFrames={36}
        theme="v34_editorial"
      />

      <V34EditorialPropsStage
        cards={BEAT_CARDS}
        cues={CAPTION_CUES}
        fps={{prefix}_FPS}
        leadFrames={LEAD_FRAMES}
      />

      <HmkTherapeuticRescuer
        question="آخرین بار کی بدون دفاع بهش گوش دادی؟"
        startFrame={rescuerStart}
        endFrame={rescuerEnd}
        badgeLabel="سوال نجات"
        top={195}
        theme="v34_editorial"
      />

      <HmkCaptionTrack
        cues={CAPTION_CUES}
        audioEnvelope={envData as number[]}
        theme="v34_editorial"
      />

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 5,
          width: `${(frame / {prefix}_TOTAL_FRAMES) * 100}%`,
          background: V34_PALETTE.terracotta,
        }}
      />
    </AbsoluteFill>
  );
};
'''


V29_TSX_TEMPLATE = '''import React from "react";
import { AbsoluteFill } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import {
  CameraCut,
  HmkSceneStageV2,
  NARRATIVE_CAMERA,
} from "./HmkSceneStageV2";
import {
  HMK_V2_FONT_CSS,
  HmkBrandBadgeV2,
  HmkKineticCallout,
} from "./HmkKineticTypeV2";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import envData from "./{env_filename}";

export const {prefix}_FPS = 30;
export const {prefix}_DURATION_SEC = {duration_sec};
export const {prefix}_TOTAL_FRAMES = {prefix}_DURATION_SEC * {prefix}_FPS;

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 3.0, text: "قلابِ اولِ جمله (شعله‌یِ کوتاه)", emphasis: true },
  { startSec: 3.2, endSec: 7.5, text: "توضیحِ موقعیت با پاراگرافِ کوتاه و شفاف..." },
  { startSec: 48.0, endSec: {cta_end}, text: "عدد «{keyword}» رو کامنت کن.", emphasis: true },
];

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 120),
  NARRATIVE_CAMERA.overShoulderProp(120, 420, "right"),
  NARRATIVE_CAMERA.claustrophobicPressure(420, 900),
  NARRATIVE_CAMERA.explainingPan(900, 1320, 1),
  NARRATIVE_CAMERA.lowAngleRelease(1320, {prefix}_TOTAL_FRAMES),
];

const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 140, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0, heartGlow: 0.65 },
  { frame: 120, emotion: "neutral", stageX: -30, stageY: 142, facingDeg: 8, handPose: "reach", gazeX: 8, gazeY: -4, heartGlow: 0.58 },
  { frame: 420, emotion: "{dominant_mood}", stageX: 0, stageY: 148, facingDeg: 6, handPose: "fist", gazeX: 6, gazeY: -2, heartGlow: 0.92 },
  { frame: 900, emotion: "explaining", stageX: -24, stageY: 140, facingDeg: 8, handPose: "open", gazeX: 4, gazeY: -2, heartGlow: 0.94 },
  { frame: 1320, emotion: "clarity", stageX: 0, stageY: 134, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: -1, heartGlow: 1.0 },
];

export const {comp_name}: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>
      <HmkSceneStageV2 cameraCuts={CAMERA_CUTS} actorKeyframes={ACTOR_KEYFRAMES}>
        <div
          style={{
            position: "absolute",
            left: 140,
            top: 410,
            width: 800,
            height: 1020,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <HmkActorRigV2 keyframes={ACTOR_KEYFRAMES} audioEnvelope={envData as number[]} />
        </div>
      </HmkSceneStageV2>

      <HmkKineticCallout
        title="{title}"
        subtitle="فرایندِ مفهوم روان‌شناختی"
        startFrame={450}
        endFrame={870}
        accentColor="#EF4444"
        topPx={230}
      />

      <HmkCaptionTrack cues={CAPTION_CUES} audioEnvelope={envData as number[]} />
      <HmkBrandBadgeV2 handle="hamidhmk.ir" />
    </AbsoluteFill>
  );
};
'''


def main() -> None:
    p = argparse.ArgumentParser(description="Scaffold a new Reel episode (default: v34)")
    p.add_argument("--ep", type=int, required=True, help="Episode number (e.g. 29)")
    p.add_argument("--slug", required=True, help="ASCII PascalCase/slug name (e.g. EmotionalExhaustion)")
    p.add_argument("--title", required=True, help="Persian title for registry & callout")
    p.add_argument("--keyword", default="", help="CTA comment keyword (defaults to --ep)")
    p.add_argument("--mood", choices=["neutral", "anxious", "depressed"], default="anxious")
    p.add_argument("--duration-sec", type=int, default=42)
    p.add_argument("--style", choices=["v34", "v29"], default="v34", help="Target style pipeline (default: v34)")
    p.add_argument("--dry-run", action="store_true", help="Print actions without writing files")
    args = p.parse_args()

    slug_clean = re.sub(r"[^A-Za-z0-9]", "", args.slug)
    slug_pascal = slug_clean[0].upper() + slug_clean[1:] if slug_clean else f"Ep{args.ep}"
    slug_snake = re.sub(r"([a-z0-9])([A-Z])", r"\1_\2", slug_pascal).lower()
    keyword = args.keyword or str(args.ep)

    if args.style == "v34":
        comp_name = f"ReelV34_Ep{args.ep}_{slug_pascal}"
        comp_id = f"Reel-V34-Ep{args.ep}-{slug_pascal}"
        prefix = f"V34_EP{args.ep}"
        template = V34_TSX_TEMPLATE
    else:
        comp_name = f"ReelEp{args.ep}_{slug_pascal}_60s"
        comp_id = f"Reel-Ep{args.ep}-{slug_pascal}-60s"
        prefix = f"EP{args.ep}"
        template = V29_TSX_TEMPLATE

    env_filename = f"ep{args.ep}_{slug_snake}_env.json"
    tsx_rel = Path("src") / f"{comp_name}.tsx"
    env_rel = Path("src") / env_filename
    sfx_rel = Path("src") / f"ep{args.ep}_{slug_snake}_sfx_cues.json"
    tts_rel = Path("docs/scripts") / f"ep{args.ep}_{slug_snake}_tts.txt"
    cap_rel = Path("docs/scripts") / f"ep{args.ep}_{slug_snake}_caption.txt"
    root_path = Path("src/Root.tsx")
    reg_path = Path("memory/EPISODES_REGISTRY.json")

    tsx_code = template
    for k, v in {
        "{env_filename}": env_filename,
        "{prefix}": prefix,
        "{duration_sec}": str(args.duration_sec),
        "{cta_end}": str(max(15, args.duration_sec - 2)),
        "{keyword}": keyword,
        "{dominant_mood}": args.mood,
        "{comp_name}": comp_name,
        "{title}": args.title,
    }.items():
        tsx_code = tsx_code.replace(k, v)

    sfx_template = {
        "heartbeat": [
            {"start_sec": 0.0, "end_sec": float(args.duration_sec), "bpm": 62, "intensity": 0.45}
        ],
        "events": [
            {"cue_index": 1, "anchor": "start", "offset_sec": 0.0, "kind": "ui_tick", "gain_db": -16},
            {"cue_index": 2, "anchor": "start", "offset_sec": 0.0, "kind": "silence_drop", "duration_sec": 0.25},
            {"cue_index": 3, "anchor": "start", "offset_sec": -0.1, "kind": "clarity_chime", "gain_db": -18},
        ],
    }

    if args.dry_run:
        print(f"[DRY-RUN] Would create {tsx_rel}, {env_rel}, {sfx_rel}, {tts_rel}, {cap_rel}; register {comp_id} in Root.tsx & EPISODES_REGISTRY.json")
        return

    tsx_rel.parent.mkdir(parents=True, exist_ok=True)
    sfx_rel.parent.mkdir(parents=True, exist_ok=True)
    tts_rel.parent.mkdir(parents=True, exist_ok=True)

    tsx_rel.write_text(tsx_code, encoding="utf-8")
    env_rel.write_text("[]\n", encoding="utf-8")
    sfx_rel.write_text(json.dumps(sfx_template, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    tts_rel.write_text(f"{args.title}\n", encoding="utf-8")
    cap_rel.write_text(f"{args.title}\n\n#روانشناسی #روابط #hamidhmk\n", encoding="utf-8")

    if root_path.exists():
        root_src = root_path.read_text(encoding="utf-8")
        import_line = f'import {{ {comp_name}, {prefix}_FPS, {prefix}_TOTAL_FRAMES }} from "./{comp_name}";\n'
        if comp_name not in root_src:
            root_src = import_line + root_src
        comp_jsx = (
            f'      <Composition\n'
            f'        id="{comp_id}"\n'
            f'        component={{{comp_name}}}\n'
            f'        durationInFrames={{{prefix}_TOTAL_FRAMES}}\n'
            f'        fps={{{prefix}_FPS}}\n'
            f'        width={{1080}}\n'
            f'        height={{1920}}\n'
            f'      />\n'
        )
        if f'id="{comp_id}"' not in root_src:
            root_src = root_src.replace("    </>\n", comp_jsx + "    </>\n", 1)
        root_path.write_text(root_src, encoding="utf-8")

    if reg_path.exists():
        reg = json.loads(reg_path.read_text(encoding="utf-8"))
        ep_id = f"ep{args.ep:02d}"
        if not any(e.get("id") == ep_id for e in reg.get("episodes", [])):
            reg["episodes"].append({
                "id": ep_id,
                "episode_number": args.ep,
                "slug": slug_pascal,
                "style": args.style,
                "title_fa": args.title,
                "composition_id": comp_id,
                "keyword": keyword,
                "mood": args.mood,
                "duration_sec": float(args.duration_sec),
                "status": "ready_to_publish",
                "source_tsx": str(tsx_rel),
                "sfx_cues_json": str(sfx_rel),
                "tts_text_file": str(tts_rel),
                "caption_file": str(cap_rel),
                "trial_reel": True,
                "notes": f"Scaffolded with --style {args.style} (CTA keyword: {keyword})",
            })
            reg_path.write_text(json.dumps(reg, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    print(f"SCAFFOLDED ({args.style}): {comp_id} -> {tsx_rel}, {sfx_rel}")


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""
V2.7 Episode Scaffolder for hamidhmk.ir Reels Engine.
Generates a clean V2.6/V2.7 TSX composition, sfx_cues.json template,
registers the Composition in src/Root.tsx, and adds a draft entry in
memory/EPISODES_REGISTRY.json in <1 second.
"""
import argparse
import json
import re
from pathlib import Path


TSX_TEMPLATE = '''import React from "react";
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
// TODO: Extract real 30fps envelope via voiceover_pipeline.py before final render:
// import epEnvelope from "./{env_filename}";
const epEnvelope: number[] = [];

export const {prefix}_FPS = 30;
export const {prefix}_DURATION_SEC = {duration_sec};
export const {prefix}_TOTAL_FRAMES = {prefix}_DURATION_SEC * {prefix}_FPS;

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 3.0, text: "قلاب ۳ ثانیه اول (جمله کوتاه)", emphasis: true },
  { startSec: 3.2, endSec: 7.5, text: "توضیح موقعیت با پراپ گوشه صفحه..." },
  { startSec: 48.0, endSec: {cta_end}, text: "عدد «{keyword}» رو کامنت کن.", emphasis: true },
];

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 120),
  NARRATIVE_CAMERA.overShoulderProp(120, 420, "right"),
  NARRATIVE_CAMERA.claustrophobicPressure(420, 900),
  NARRATIVE_CAMERA.explainingPan(900, 1320, 1),
  NARRATIVE_CAMERA.lowAngleRelease(1320, {prefix}_TOTAL_FRAMES),
];

// V2.6: neutral uses warm candle-yellow heart; use "depressed" ONLY for genuine depression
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
          <HmkActorRigV2 keyframes={ACTOR_KEYFRAMES} audioEnvelope={epEnvelope} />
        </div>

        <HmkKineticCallout
          title="{title}"
          subtitle="زیرتیتر مفهوم روان‌شناختی"
          startFrame={450}
          endFrame={870}
          accentColor="#EF4444"
          topPx={230}
        />

        <HmkCaptionTrack cues={CAPTION_CUES} audioEnvelope={epEnvelope} />
        <HmkBrandBadgeV2 handle="hamidhmk.ir" />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};
'''


def main() -> None:
    p = argparse.ArgumentParser(description="Scaffold a new V2.6/V2.7 Reel episode")
    p.add_argument("--ep", type=int, required=True, help="Episode number (e.g. 5)")
    p.add_argument("--slug", required=True, help="ASCII PascalCase/slug name (e.g. Burnout)")
    p.add_argument("--title", required=True, help="Persian title for registry & callout")
    p.add_argument("--keyword", default="", help="CTA comment keyword (defaults to --ep)")
    p.add_argument("--mood", choices=["neutral", "anxious", "depressed"], default="anxious")
    p.add_argument("--duration-sec", type=int, default=58)
    p.add_argument("--dry-run", action="store_true", help="Print actions without writing files")
    args = p.parse_args()

    slug_clean = re.sub(r"[^A-Za-z0-9]", "", args.slug)
    slug_pascal = slug_clean[0].upper() + slug_clean[1:] if slug_clean else f"Ep{args.ep}"
    slug_snake = re.sub(r"([a-z0-9])([A-Z])", r"\1_\2", slug_pascal).lower()
    keyword = args.keyword or str(args.ep)

    comp_name = f"ReelEp{args.ep}_{slug_pascal}_60s"
    comp_id = f"Reel-Ep{args.ep}-{slug_pascal}-60s"
    prefix = f"EP{args.ep}"
    env_filename = f"ep{args.ep}_{slug_snake}_env.json"

    tsx_rel = Path("src") / f"{comp_name}.tsx"
    sfx_rel = Path("public") / "audio" / f"ep{args.ep}_{slug_snake}_sfx_cues.json"
    root_path = Path("src/Root.tsx")
    reg_path = Path("memory/EPISODES_REGISTRY.json")

    tsx_code = TSX_TEMPLATE
    for k, v in {
        "{env_filename}": env_filename,
        "{prefix}": prefix,
        "{duration_sec}": str(args.duration_sec),
        "{cta_end}": str(args.duration_sec - 1.5),
        "{keyword}": keyword,
        "{dominant_mood}": args.mood,
        "{comp_name}": comp_name,
        "{title}": args.title,
    }.items():
        tsx_code = tsx_code.replace(k, v)

    sfx_template = {
        "heartbeat_segments": [
            {"startSec": 0.0, "endSec": 14.0, "bpm": 58, "intensity": 0.65},
            {"startSec": 14.0, "endSec": 30.0, "bpm": 115, "intensity": 0.92},
            {"startSec": 30.0, "endSec": float(args.duration_sec), "bpm": 66, "intensity": 0.72},
        ],
        "events": [
            {"sec": 4.0, "type": "ui_tick", "gain_db": -16},
            {"sec": 13.7, "type": "silence_drop", "duration": 0.35},
            {"sec": 14.0, "type": "whoosh", "gain_db": -18},
            {"sec": 30.0, "type": "whoosh", "gain_db": -18},
            {"sec": 44.0, "type": "clarity_chime", "gain_db": -20},
        ],
    }

    if args.dry_run:
        print(f"[DRY-RUN] Would create {tsx_rel}, {sfx_rel}, register {comp_id} in Root.tsx & EPISODES_REGISTRY.json")
        return

    tsx_rel.parent.mkdir(parents=True, exist_ok=True)
    sfx_rel.parent.mkdir(parents=True, exist_ok=True)
    tsx_rel.write_text(tsx_code, encoding="utf-8")
    sfx_rel.write_text(json.dumps(sfx_template, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    # Register in src/Root.tsx idempotently
    if root_path.exists():
        root_src = root_path.read_text(encoding="utf-8")
        import_line = (
            f'import {{ {comp_name}, {prefix}_FPS, {prefix}_TOTAL_FRAMES }} from "./{comp_name}";\n'
        )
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

    # Register in memory/EPISODES_REGISTRY.json idempotently
    if reg_path.exists():
        reg = json.loads(reg_path.read_text(encoding="utf-8"))
        ep_id = f"ep{args.ep:02d}"
        if not any(e.get("id") == ep_id for e in reg.get("episodes", [])):
            reg["episodes"].append({
                "id": ep_id,
                "composition": comp_id,
                "file": str(tsx_rel),
                "title": args.title,
                "status": "draft",
                "audio_pipeline": "Charon + HMK_v2 + sfx_engine (-14 LUFS)",
                "qa_verified": False,
                "notes": f"Scaffolded V2.7 episode (CTA keyword: {keyword})",
            })
            reg_path.write_text(json.dumps(reg, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    print(f"SCAFFOLDED: {comp_id} -> {tsx_rel}, {sfx_rel}")


if __name__ == "__main__":
    main()

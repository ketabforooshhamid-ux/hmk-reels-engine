import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ActorEmotion, ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { DynamicEnumItem, HmkDynamicEnumeration } from "./HmkDynamicEnumeration";
import { HMK_V2_FONT_CSS, HmkBrandBadgeV2 } from "./HmkKineticTypeV2";
import { HmkSceneStageV2 } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import { compileStoryboardActingClips } from "./acting";
import {
  OverlayPlacementBox,
  compileCinematographyBundle,
  compileFramingToCameraCuts,
  compileSyncManifest,
} from "./cinematography";
import envData from "./ep21_future_faking_signs_env.json";
import { AnticipatedPopWrapper } from "./motion/MotionPrimitives";
import { ep21FutureFakingSignsStoryboardPlan } from "./storyboard/ep21FutureFakingSignsStoryboard";

export const EP21_FPS = ep21FutureFakingSignsStoryboardPlan.fps;
export const EP21_TOTAL_FRAMES = ep21FutureFakingSignsStoryboardPlan.totalFrames;

// Exact speech-onset timestamps extracted from ep21_vo_master.wav silencedetect
export const EP21_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 1.6, text: "اگه حرفاش قشنگه،", emphasis: true },
  { startSec: 1.84, endSec: 3.8, text: "امّا عملش هیچ‌وقت نمی‌رسه،", emphasis: true },
  { startSec: 3.8, endSec: 5.72, text: "این ۳ نشانه می‌گه وعده‌هاش فقط بازیه!", emphasis: true },
  { startSec: 5.82, endSec: 8.5, text: "نشانهٔ اوّل: کلّی‌گویی و بی‌پایانی." },
  { startSec: 8.5, endSec: 12.17, text: "همیشه می‌گه «به‌زودی» و «یه روزی»؛", emphasis: true },
  { startSec: 12.26, endSec: 15.87, text: "هیچ تاریخ و قدمِ واقعی‌ای توش نیست." },
  { startSec: 16.03, endSec: 19.1, text: "نشانهٔ دوّم: اوجِ وعده، وقتِ دعواست.", emphasis: true },
  { startSec: 19.1, endSec: 22.65, text: "تازه وقتی می‌خوای بری یا شک می‌کنی،" },
  { startSec: 22.73, endSec: 25.89, text: "یهو قولِ آیندهٔ رؤیایی می‌ده تا آرومت کنه!", emphasis: true },
  { startSec: 26.05, endSec: 28.3, text: "نشانهٔ سوّم: برنامه‌ریزیِ صفر، توقّعِ صد.", emphasis: true },
  { startSec: 28.3, endSec: 30.31, text: "برایِ فردا قدم برنمی‌داره، امّا توقع داره بمونی." },
  { startSec: 30.59, endSec: 32.3, text: "تو این سه نشانه رو،", emphasis: true },
  { startSec: 32.3, endSec: 34.61, text: "بیشتر تو کدوم رفتارش می‌بینی؟", emphasis: true },
  { startSec: 34.83, endSec: 39.24, text: "اگه می‌خوای پیجمو گم نکنی فالو کن؛" },
  { startSec: 39.51, endSec: 40.44, text: "راستی، تا حالا دیدی که...", emphasis: true },
];

const EP21_ACTING_CLIPS = compileStoryboardActingClips(ep21FutureFakingSignsStoryboardPlan);
const EP21_BUNDLE = compileCinematographyBundle(ep21FutureFakingSignsStoryboardPlan, EP21_CAPTION_CUES);
const EP21_CAMERA_CUTS = compileFramingToCameraCuts(EP21_BUNDLE.framingProfiles);

const f = (sec: number) => Math.round(sec * EP21_FPS);

// Cue-anchored pop-up ranges (5-frame visual anticipation)
const hookGapStart = Math.max(0, f(EP21_CAPTION_CUES[0].startSec));
const hookGapEnd = f(EP21_CAPTION_CUES[2].endSec);
const enumStart = Math.max(0, f(EP21_CAPTION_CUES[3].startSec) - 5);
const enumEnd = f(EP21_CAPTION_CUES[10].endSec);
const rescuerStart = Math.max(0, f(EP21_CAPTION_CUES[11].startSec) - 5);
const rescuerEnd = f(EP21_CAPTION_CUES[13].startSec) - 6;

const ENUM_ITEMS: DynamicEnumItem[] = [
  {
    id: "sign-1-vagueness",
    numberFa: "۱",
    title: "کلّی‌گویی و بی‌پایانی",
    detail: "«به‌زودی و یه روزی»؛ بدونِ هیچ تاریخِ واقعی.",
    startFrame: Math.max(0, f(EP21_CAPTION_CUES[3].startSec) - 5),
    endFrame: f(EP21_CAPTION_CUES[5].endSec),
  },
  {
    id: "sign-2-conflict-spike",
    numberFa: "۲",
    title: "اوجِ وعده، وقتِ دعوا",
    detail: "تا می‌خوای بری، قولِ رؤیایی می‌ده آرومت کنه.",
    startFrame: Math.max(0, f(EP21_CAPTION_CUES[6].startSec) - 5),
    endFrame: f(EP21_CAPTION_CUES[8].endSec),
  },
  {
    id: "sign-3-zero-plan",
    numberFa: "۳",
    title: "برنامه‌ریزیِ صفر، توقّعِ صد",
    detail: "قدم برنمی‌داره امّا از تو همه‌چی رو می‌خواد.",
    startFrame: Math.max(0, f(EP21_CAPTION_CUES[9].startSec) - 5),
    endFrame: f(EP21_CAPTION_CUES[10].endSec),
  },
];

export const EP21_PLACEMENTS: OverlayPlacementBox[] = [
  {
    id: "dynamic-enum-three-signs",
    label: "۳ نشانهٔ وعده‌فروشیِ آینده",
    layer: "enum_focus",
    x: 70,
    y: 200,
    width: 890,
    height: 460,
    startFrame: enumStart,
    endFrame: enumEnd,
  },
  {
    id: "therapeutic-rescuer",
    label: "سؤالِ درمانگر",
    layer: "rescuer",
    x: 84,
    y: 1060,
    width: 886,
    height: 290,
    startFrame: rescuerStart,
    endFrame: rescuerEnd,
  },
];

export const EP21_SYNC_MANIFEST = compileSyncManifest({
  storyboard: ep21FutureFakingSignsStoryboardPlan,
  cues: EP21_CAPTION_CUES,
  audioEnvelope: envData,
  placements: EP21_PLACEMENTS,
  preCueLeadFrames: 5,
});

function toActorEmotion(
  e: "neutral" | "anxious" | "explaining" | "clarity" | "sad"
): ActorEmotion {
  return e === "sad" ? "depressed" : e;
}

const EP21_ACTOR_KEYFRAMES: ActorV2Keyframe[] = ep21FutureFakingSignsStoryboardPlan.scenes.map(
  (scene) => ({
    frame: f(scene.startSec),
    emotion: toActorEmotion(scene.characterState.emotion),
    handPose: scene.characterState.handPose,
    stageX: scene.characterState.stageX,
    stageY: scene.characterState.stageY,
    facingDeg: scene.characterState.facingDeg,
    spineBendDeg: scene.characterState.spineBendDeg,
    heartGlow: scene.characterState.heartGlow,
  })
);

/** Visual metaphor: Golden promise beacon vs dashed crimson action void (0..5.72s) */
const PromiseActionGap: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < hookGapStart || frame > hookGapEnd) return null;
  const opacity = interpolate(
    frame,
    [hookGapStart, hookGapStart + 10, hookGapEnd - 8, hookGapEnd],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const actionDrop = frame >= f(EP21_CAPTION_CUES[1].startSec);
  const pulse = 1 + 0.08 * Math.sin(frame * 0.22);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <line
          x1={420}
          y1={255}
          x2={660}
          y2={255}
          stroke={actionDrop ? "rgba(239,68,68,0.48)" : "rgba(251,191,36,0.4)"}
          strokeWidth={2.5}
          strokeDasharray="8 8"
        />
        <g transform={`translate(660, 255) scale(${pulse})`}>
          <circle r={24} fill="rgba(251,191,36,0.22)" />
          <circle r={10} fill="#FBBF24" stroke="#FDE68A" strokeWidth={2} />
        </g>
        <g transform={`translate(420, 255) scale(${actionDrop ? 0.92 : 0.78})`}>
          <circle
            r={22}
            fill={actionDrop ? "rgba(239,68,68,0.20)" : "rgba(148,163,184,0.10)"}
          />
          <circle
            r={9}
            fill={actionDrop ? "#EF4444" : "rgba(148,163,184,0.35)"}
            stroke={actionDrop ? "#FCA5A5" : "#94A3B8"}
            strokeWidth={2}
            strokeDasharray={actionDrop ? "4 3" : undefined}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const Ep21_FutureFakingSigns: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#11151D" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={EP21_CAMERA_CUTS}
        actorKeyframes={EP21_ACTOR_KEYFRAMES}
        cameraMode="gentle_drift"
        stageTheme="charcoal_heart"
        showCompassBackdrop
      >
        <HmkBrandSignatureHook
          heartCenterX={540}
          heartCenterY={581}
          brandTopPx={152}
        />

        {/* Band 2: Centered Hero Character with unobstructed golden heart */}
        <div
          style={{
            position: "absolute",
            top: 130,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <HmkActorRigV2
            keyframes={EP21_ACTOR_KEYFRAMES}
            actingClips={EP21_ACTING_CLIPS}
            audioEnvelope={envData}
            scale={1.08}
          />
        </div>

        <PromiseActionGap frame={frame} />

        {/* Band 1 (grid) & Band 3 (spotlight): 3 Signs */}
        <HmkDynamicEnumeration
          headerTitle="۳ نشانهٔ وعده‌فروشیِ آینده"
          items={ENUM_ITEMS}
          gridStartFrame={enumStart}
          gridEndFrame={enumEnd}
          topPx={200}
          spotlightCenterY={1160}
        />

        {/* Band 3: 1-Question Therapeutic Rescuer below character */}
        <AnticipatedPopWrapper startFrame={rescuerStart} endFrame={rescuerEnd}>
          <HmkTherapeuticRescuer
            startFrame={rescuerStart}
            endFrame={rescuerEnd}
            top={1060}
            question="تو کدوم رفتارش بیشتر می‌بینی؟"
          />
        </AnticipatedPopWrapper>

        {/* Band 4: Short 3-6 word Captions + Brand Badge */}
        <HmkCaptionTrack
          cues={EP21_CAPTION_CUES}
          audioEnvelope={envData}
          bottomOffsetPx={370}
        />

        <HmkBrandBadgeV2
          position="bottom-center"
          glow={frame >= EP21_TOTAL_FRAMES - 100}
        />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

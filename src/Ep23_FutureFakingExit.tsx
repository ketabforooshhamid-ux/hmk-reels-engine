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
import envData from "./ep23_future_faking_exit_env.json";
import { AnticipatedPopWrapper } from "./motion/MotionPrimitives";
import { ep23FutureFakingExitStoryboardPlan } from "./storyboard/ep23FutureFakingExitStoryboard";

export const EP23_FPS = ep23FutureFakingExitStoryboardPlan.fps;
export const EP23_TOTAL_FRAMES = ep23FutureFakingExitStoryboardPlan.totalFrames;

// Exact speech-onset timestamps extracted from ep23_vo_master.wav silencedetect
export const EP23_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 1.79, text: "چون به جایِ واقعیت، به وعده دل بستی؛", emphasis: true },
  { startSec: 2.04, endSec: 4.92, text: "امّا با این ۳ قدم، از تلهٔ وعده‌فروشی میای بیرون:", emphasis: true },
  { startSec: 5.18, endSec: 9.78, text: "قدمِ اوّل: فقط به رفتارِ امروزش نگاه کن؛", emphasis: true },
  { startSec: 9.87, endSec: 14.54, text: "حرفِ قشنگِ فردا رو حساب نکن." },
  { startSec: 14.76, endSec: 19.16, text: "قدمِ دوّم: برایِ هر قول، تاریخِ روشن بخواه؛", emphasis: true },
  { startSec: 19.43, endSec: 21.25, text: "اگه طفره رفت، یعنی جوابتو گرفتی!" },
  { startSec: 21.43, endSec: 23.87, text: "قدمِ سوّم: دیگه با امیدِ الکی، زمان نخر؛", emphasis: true },
  { startSec: 23.97, endSec: 27.02, text: "کسی که بخواد بمونه، همه‌چیزش معلومه." },
  { startSec: 27.26, endSec: 31.08, text: "ببین، تو واقعاً منتظرِ تغییرِ اونی،", emphasis: true },
  { startSec: 31.66, endSec: 35.31, text: "یا داری از روبه‌رو شدن با حقیقت فرار می‌کنی؟", emphasis: true },
  { startSec: 35.45, endSec: 38.25, text: "اگه می‌خوای پیجمو گم نکنی فالو کن؛" },
  { startSec: 38.56, endSec: 41.18, text: "و این مجموعه رو برایِ کسی که تو این تله‌ست بفرست!" },
  { startSec: 41.31, endSec: 44.02, text: "راستی، تا حالا بهت گفتن...", emphasis: true },
];

const EP23_ACTING_CLIPS = compileStoryboardActingClips(ep23FutureFakingExitStoryboardPlan);
const EP23_BUNDLE = compileCinematographyBundle(ep23FutureFakingExitStoryboardPlan, EP23_CAPTION_CUES);
const EP23_CAMERA_CUTS = compileFramingToCameraCuts(EP23_BUNDLE.framingProfiles);

const f = (sec: number) => Math.round(sec * EP23_FPS);

// Cue-anchored pop-up ranges (5-frame visual anticipation)
const lensStart = Math.max(0, f(EP23_CAPTION_CUES[0].startSec));
const lensEnd = f(EP23_CAPTION_CUES[1].endSec);
const enumStart = Math.max(0, f(EP23_CAPTION_CUES[2].startSec) - 5);
const enumEnd = f(EP23_CAPTION_CUES[7].endSec);
const rescuerStart = Math.max(0, f(EP23_CAPTION_CUES[8].startSec) - 5);
const rescuerEnd = f(EP23_CAPTION_CUES[10].startSec) - 6;

const ENUM_ITEMS: DynamicEnumItem[] = [
  {
    id: "exit-step-1-today",
    numberFa: "۱",
    title: "فقط رفتارِ امروز",
    detail: "حرفِ قشنگِ فردا رو به حسابِ امروز نذار.",
    startFrame: Math.max(0, f(EP23_CAPTION_CUES[2].startSec) - 5),
    endFrame: f(EP23_CAPTION_CUES[3].endSec),
  },
  {
    id: "exit-step-2-deadline",
    numberFa: "۲",
    title: "تاریخِ روشن بخواه",
    detail: "اگه طفره رفت، یعنی جوابتو گرفتی.",
    startFrame: Math.max(0, f(EP23_CAPTION_CUES[4].startSec) - 5),
    endFrame: f(EP23_CAPTION_CUES[5].endSec),
  },
  {
    id: "exit-step-3-stop-buying-time",
    numberFa: "۳",
    title: "زمان نخر",
    detail: "کسی که بخواد بمونه، همه‌چیزش معلومه.",
    startFrame: Math.max(0, f(EP23_CAPTION_CUES[6].startSec) - 5),
    endFrame: f(EP23_CAPTION_CUES[7].endSec),
  },
];

export const EP23_PLACEMENTS: OverlayPlacementBox[] = [
  {
    id: "dynamic-enum-three-exit-steps",
    label: "۳ قدمِ رهایی از تله",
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

export const EP23_SYNC_MANIFEST = compileSyncManifest({
  storyboard: ep23FutureFakingExitStoryboardPlan,
  cues: EP23_CAPTION_CUES,
  audioEnvelope: envData,
  placements: EP23_PLACEMENTS,
  preCueLeadFrames: 5,
});

function toActorEmotion(
  e: "neutral" | "anxious" | "explaining" | "clarity" | "sad"
): ActorEmotion {
  return e === "sad" ? "depressed" : e;
}

const EP23_ACTOR_KEYFRAMES: ActorV2Keyframe[] = ep23FutureFakingExitStoryboardPlan.scenes.map(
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

/** Visual metaphor: Truth Filter Lens (dashed illusion fades, solid golden reality anchors) */
const TruthFilterLens: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < lensStart || frame > lensEnd) return null;
  const opacity = interpolate(
    frame,
    [lensStart, lensStart + 10, lensEnd - 8, lensEnd],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const shiftToExit = frame >= f(EP23_CAPTION_CUES[1].startSec);
  const pulse = 1 + 0.08 * Math.sin(frame * 0.22);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <line
          x1={420}
          y1={255}
          x2={660}
          y2={255}
          stroke={shiftToExit ? "rgba(251,191,36,0.55)" : "rgba(148,163,184,0.35)"}
          strokeWidth={2.5}
          strokeDasharray="6 6"
        />
        <g transform="translate(420, 255) scale(0.82)">
          <circle
            r={22}
            fill="rgba(239,68,68,0.16)"
            stroke="rgba(239,68,68,0.5)"
            strokeWidth={1.5}
            strokeDasharray="4 4"
          />
        </g>
        <g transform={`translate(660, 255) scale(${pulse})`}>
          <circle r={24} fill="rgba(251,191,36,0.24)" />
          <circle r={10} fill="#FBBF24" stroke="#FDE68A" strokeWidth={2} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const Ep23_FutureFakingExit: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#11151D" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={EP23_CAMERA_CUTS}
        actorKeyframes={EP23_ACTOR_KEYFRAMES}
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
            keyframes={EP23_ACTOR_KEYFRAMES}
            actingClips={EP23_ACTING_CLIPS}
            audioEnvelope={envData}
            scale={1.08}
          />
        </div>

        <TruthFilterLens frame={frame} />

        {/* Band 1 (grid) & Band 3 (spotlight): 3 Exit Steps */}
        <HmkDynamicEnumeration
          headerTitle="۳ قدمِ رهایی از تله"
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
            question="منتظرِ تغییرشی، یا از حقیقت فرار می‌کنی؟"
          />
        </AnticipatedPopWrapper>

        {/* Band 4: Short 3-6 word Captions + Brand Badge */}
        <HmkCaptionTrack
          cues={EP23_CAPTION_CUES}
          audioEnvelope={envData}
          bottomOffsetPx={370}
        />

        <HmkBrandBadgeV2
          position="bottom-center"
          glow={frame >= EP23_TOTAL_FRAMES - 100}
        />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

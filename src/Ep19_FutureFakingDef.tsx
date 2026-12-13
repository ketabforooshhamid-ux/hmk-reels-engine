import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ActorEmotion, ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { DynamicEnumItem, HmkDynamicEnumeration } from "./HmkDynamicEnumeration";
import { HMK_V2_FONT_CSS, HmkBrandBadgeV2, HmkKineticCallout } from "./HmkKineticTypeV2";
import { HmkSceneStageV2 } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import { compileStoryboardActingClips } from "./acting";
import {
  OverlayPlacementBox,
  compileCinematographyBundle,
  compileFramingToCameraCuts,
  compileSyncManifest,
} from "./cinematography";
import envData from "./ep19_future_faking_def_env.json";
import { AnticipatedPopWrapper } from "./motion/MotionPrimitives";
import { ep19FutureFakingDefStoryboardPlan } from "./storyboard/ep19FutureFakingDefStoryboard";

export const EP19_FPS = ep19FutureFakingDefStoryboardPlan.fps;
export const EP19_TOTAL_FRAMES = ep19FutureFakingDefStoryboardPlan.totalFrames;

// Exact speech-onset timestamps extracted from ep19_vo_master.wav silencedetect
export const EP19_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 1.55, text: "«تابستون می‌ریم سفر...", emphasis: true },
  { startSec: 1.93, endSec: 3.43, text: "سالِ دیگه خونه می‌گیریم...", emphasis: true },
  { startSec: 3.8, endSec: 5.65, text: "به‌زودی همه‌چی درست می‌شه!»", emphasis: true },
  { startSec: 6.19, endSec: 7.5, text: "امّا هیچ‌کدوم..." },
  { startSec: 7.75, endSec: 9.61, text: "هیچ‌وقت اتفاق نمی‌افته.", emphasis: true },
  { startSec: 10.05, endSec: 11.96, text: "تو روان‌شناسی بهش می‌گن" },
  { startSec: 12.16, endSec: 14.02, text: "«وعده‌فروشیِ آینده»،", emphasis: true },
  { startSec: 14.47, endSec: 16.32, text: "یا همون فیوچرفیکینگ.", emphasis: true },
  { startSec: 16.75, endSec: 19.91, text: "یعنی طرف با یه آیندهٔ قشنگ و ساختگی،" },
  { startSec: 20.09, endSec: 22.23, text: "تو رو تویِ حالِ خراب نگه می‌داره؛", emphasis: true },
  { startSec: 22.68, endSec: 24.07, text: "نه برایِ عمل کردن،" },
  { startSec: 24.4, endSec: 26.07, text: "فقط برایِ اینکه نری!", emphasis: true },
  { startSec: 26.53, endSec: 28.56, text: "تو آخرین باری که خواستی بری،", emphasis: true },
  { startSec: 28.87, endSec: 31.21, text: "دقیقاً با کدوم وعده موندگار شدی؟", emphasis: true },
  { startSec: 31.63, endSec: 34.44, text: "اگه می‌خوای پیجمو گم نکنی فالو کن؛" },
  { startSec: 34.79, endSec: 36.86, text: "راستی، هنوزم بهت می‌گه...", emphasis: true },
];

const EP19_ACTING_CLIPS = compileStoryboardActingClips(ep19FutureFakingDefStoryboardPlan);
const EP19_BUNDLE = compileCinematographyBundle(ep19FutureFakingDefStoryboardPlan, EP19_CAPTION_CUES);
const EP19_CAMERA_CUTS = compileFramingToCameraCuts(EP19_BUNDLE.framingProfiles);

const f = (sec: number) => Math.round(sec * EP19_FPS);

// Cue-anchored pop-up ranges (5-frame visual anticipation)
const hookBeaconStart = Math.max(0, f(EP19_CAPTION_CUES[0].startSec));
const hookBeaconEnd = f(EP19_CAPTION_CUES[4].endSec);
const defStart = Math.max(0, f(EP19_CAPTION_CUES[6].startSec) - 5);
const defEnd = f(EP19_CAPTION_CUES[7].endSec);
const enumStart = Math.max(0, f(EP19_CAPTION_CUES[8].startSec) - 5);
const enumEnd = f(EP19_CAPTION_CUES[11].endSec);
const rescuerStart = Math.max(0, f(EP19_CAPTION_CUES[12].startSec) - 5);
const rescuerEnd = f(EP19_CAPTION_CUES[14].startSec) - 6;

const ENUM_ITEMS: DynamicEnumItem[] = [
  {
    id: "fake-future",
    numberFa: "۱",
    title: "آیندهٔ ساختگی",
    detail: "وعده‌های شیرینِ بی‌عمل برای خریدِ زمان.",
    startFrame: Math.max(0, f(EP19_CAPTION_CUES[8].startSec) - 5),
    endFrame: f(EP19_CAPTION_CUES[9].endSec),
  },
  {
    id: "broken-present",
    numberFa: "۲",
    title: "قفل در حالِ خراب",
    detail: "تو رو تویِ همون رابطهٔ آسیب‌زا نگه می‌داره.",
    startFrame: Math.max(0, f(EP19_CAPTION_CUES[10].startSec) - 5),
    endFrame: f(EP19_CAPTION_CUES[10].endSec),
  },
  {
    id: "only-so-you-stay",
    numberFa: "۳",
    title: "فقط برایِ اینکه نری",
    detail: "قصدِ عمل نیست؛ هدف فقط جلوگیری از رفتنه.",
    startFrame: Math.max(0, f(EP19_CAPTION_CUES[11].startSec) - 5),
    endFrame: f(EP19_CAPTION_CUES[11].endSec),
  },
];

export const EP19_PLACEMENTS: OverlayPlacementBox[] = [
  {
    id: "callout-future-faking-def",
    label: "وعده‌فروشیِ آینده",
    layer: "callout",
    x: 64,
    y: 1085,
    width: 886,
    height: 150,
    startFrame: defStart,
    endFrame: defEnd,
  },
  {
    id: "dynamic-enum-future-faking",
    label: "مکانیزمِ وعده‌فروشیِ آینده",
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

export const EP19_SYNC_MANIFEST = compileSyncManifest({
  storyboard: ep19FutureFakingDefStoryboardPlan,
  cues: EP19_CAPTION_CUES,
  audioEnvelope: envData,
  placements: EP19_PLACEMENTS,
  preCueLeadFrames: 5,
});

function toActorEmotion(
  e: "neutral" | "anxious" | "explaining" | "clarity" | "sad"
): ActorEmotion {
  return e === "sad" ? "depressed" : e;
}

const EP19_ACTOR_KEYFRAMES: ActorV2Keyframe[] = ep19FutureFakingDefStoryboardPlan.scenes.map(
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

/** Visual metaphor 1: 3 golden future-promise nodes that fracture to crimson (0..9.61s) */
const FutureMirageArc: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < hookBeaconStart || frame > hookBeaconEnd) return null;
  const opacity = interpolate(
    frame,
    [hookBeaconStart, hookBeaconStart + 12, hookBeaconEnd - 10, hookBeaconEnd],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const broken = frame >= f(EP19_CAPTION_CUES[3].startSec);
  const nodes = [
    { cx: 700, cy: 265, start: f(EP19_CAPTION_CUES[0].startSec) },
    { cx: 540, cy: 235, start: f(EP19_CAPTION_CUES[1].startSec) },
    { cx: 380, cy: 265, start: f(EP19_CAPTION_CUES[2].startSec) },
  ];
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <path
          d="M 380 265 Q 540 205 700 265"
          fill="none"
          stroke={broken ? "rgba(239,68,68,0.46)" : "rgba(251,191,36,0.42)"}
          strokeWidth={2.5}
          strokeDasharray="8 8"
        />
        {nodes.map((n, i) => {
          const active = frame >= n.start;
          const pulse = active ? 1 + 0.1 * Math.sin((frame - n.start) * 0.22) : 0.72;
          const fillGlow = broken
            ? "rgba(239,68,68,0.22)"
            : active
            ? "rgba(251,191,36,0.22)"
            : "rgba(148,163,184,0.08)";
          const fillCore = broken
            ? "#EF4444"
            : active
            ? "#FBBF24"
            : "rgba(148,163,184,0.28)";
          const strokeCol = broken ? "#FCA5A5" : "#FDE68A";
          return (
            <g key={i} transform={`translate(${n.cx}, ${n.cy}) scale(${pulse})`}>
              <circle r={22} fill={fillGlow} />
              <circle r={9} fill={fillCore} stroke={strokeCol} strokeWidth={2} />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** Visual metaphor 2: Amber mirage ring around the golden heart during definition (12.16..16.32s) */
const FutureMirageRing: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < defStart || frame > defEnd) return null;
  const p = interpolate(frame, [defStart, defEnd - 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const radius = interpolate(p, [0, 1], [115, 58]);
  const opacity = interpolate(
    frame,
    [defStart, defStart + 10, defEnd - 10, defEnd],
    [0, 0.9, 0.9, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <circle
          cx={540}
          cy={581}
          r={radius}
          fill="rgba(245,158,11,0.10)"
          stroke="#F59E0B"
          strokeWidth={3.5}
          strokeDasharray="10 6"
        />
      </svg>
    </AbsoluteFill>
  );
};

export const Ep19_FutureFakingDef: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#11151D" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={EP19_CAMERA_CUTS}
        actorKeyframes={EP19_ACTOR_KEYFRAMES}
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
            keyframes={EP19_ACTOR_KEYFRAMES}
            actingClips={EP19_ACTING_CLIPS}
            audioEnvelope={envData}
            scale={1.08}
          />
        </div>

        <FutureMirageArc frame={frame} />
        <FutureMirageRing frame={frame} />

        {/* Band 1 (grid) & Band 3 (spotlight): 3-Part Mechanism */}
        <HmkDynamicEnumeration
          headerTitle="مکانیزمِ وعده‌فروشیِ آینده"
          items={ENUM_ITEMS}
          gridStartFrame={enumStart}
          gridEndFrame={enumEnd}
          topPx={200}
          spotlightCenterY={1160}
        />

        {/* Band 3: Concise Callout below character (single mention of Future Faking) */}
        <AnticipatedPopWrapper startFrame={defStart} endFrame={defEnd}>
          <HmkKineticCallout
            title="وعده‌فروشیِ آینده"
            subtitle="فریب با آیندهٔ ساختگی (Future Faking)"
            placement="top-center"
            accentColor="#F59E0B"
            startFrame={defStart}
            endFrame={defEnd}
            topPx={1085}
          />
        </AnticipatedPopWrapper>

        {/* Band 3: 1-Question Therapeutic Rescuer below character */}
        <AnticipatedPopWrapper startFrame={rescuerStart} endFrame={rescuerEnd}>
          <HmkTherapeuticRescuer
            startFrame={rescuerStart}
            endFrame={rescuerEnd}
            top={1060}
            question="با کدوم وعده موندگار شدی؟"
          />
        </AnticipatedPopWrapper>

        {/* Band 4: Short 3-6 word Captions + Brand Badge */}
        <HmkCaptionTrack
          cues={EP19_CAPTION_CUES}
          audioEnvelope={envData}
          bottomOffsetPx={370}
        />

        <HmkBrandBadgeV2
          position="bottom-center"
          glow={frame >= EP19_TOTAL_FRAMES - 100}
        />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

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
import envData from "./ep17_permission_violence_env.json";
import { AnticipatedPopWrapper } from "./motion/MotionPrimitives";
import { ep17PermissionViolenceStoryboardPlan } from "./storyboard/ep17PermissionViolenceStoryboard";

export const EP17_FPS = ep17PermissionViolenceStoryboardPlan.fps;
export const EP17_TOTAL_FRAMES = ep17PermissionViolenceStoryboardPlan.totalFrames;

// Exact speech-onset timestamps extracted from ep17_vo_master.wav silencedetect
export const EP17_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 3.15, text: "خشونت از یه لحنِ معمولی شروع می‌شه،", emphasis: true },
  { startSec: 3.47, endSec: 4.7, text: "نه از مشتِ آخر.", emphasis: true },
  { startSec: 5.5, endSec: 8.1, text: "هیچ‌کس یهو صبح بیدار نمی‌شه" },
  { startSec: 8.1, endSec: 10.67, text: "به نزدیک‌ترین آدمش آسیب بزنه؛" },
  { startSec: 11.49, endSec: 14.96, text: "مجوزِ خشونت آروم‌آروم صادر می‌شه.", emphasis: true },
  { startSec: 15.84, endSec: 18.26, text: "آدمِ خشن خودشو ظالم نمی‌بینه،" },
  { startSec: 18.74, endSec: 21.03, text: "خودشو طلبکار و قربانی می‌بینه.", emphasis: true },
  { startSec: 22.02, endSec: 24.59, text: "سه تا مجوزِ روانی این اجازه رو می‌سازن." },
  { startSec: 25.41, endSec: 27.57, text: "اولیش، تحقیرِ قربانیه؛", emphasis: true },
  { startSec: 28.13, endSec: 30.4, text: "وقتی طرف رو مقصر و ضعیف ببینه،" },
  { startSec: 30.7, endSec: 32.1, text: "وجدانش خاموش می‌شه." },
  { startSec: 33.01, endSec: 35.54, text: "دومیش، توهمِ حق‌به‌جانبیه؛", emphasis: true },
  { startSec: 36.02, endSec: 39.13, text: "برایِ حفظِ قدرتش حق داره بترسونه." },
  { startSec: 40.15, endSec: 42.28, text: "سومیش، بی‌هزینه‌بودنه؛", emphasis: true },
  { startSec: 42.76, endSec: 45.5, text: "هر بار مرز بشکنه و جوابی نبینه،" },
  { startSec: 45.76, endSec: 46.75, text: "جسورتر می‌شه." },
  { startSec: 47.59, endSec: 51.28, text: "خشونتِ پنهان وقتی قطع می‌شه که هزینه داشته باشه،", emphasis: true },
  { startSec: 51.67, endSec: 53.0, text: "نه وقتی التماس کنی." },
  { startSec: 54.01, endSec: 55.86, text: "تو کجا به‌جایِ مرز گذاشتن،", emphasis: true },
  { startSec: 56.07, endSec: 57.88, text: "با سکوتت بهش مجوز دادی؟", emphasis: true },
  { startSec: 59.05, endSec: 61.48, text: "اگه می‌خوای پیجمو گم نکنی فالو کن؛" },
  { startSec: 62.32, endSec: 65.93, text: "راستی، چرا یه نفر بیرون آروم و محترمه،" },
  { startSec: 66.27, endSec: 68.2, text: "ولی تو خونه یه آدمِ دیگه می‌شه؟", emphasis: true },
];

const EP17_ACTING_CLIPS = compileStoryboardActingClips(ep17PermissionViolenceStoryboardPlan);
const EP17_BUNDLE = compileCinematographyBundle(ep17PermissionViolenceStoryboardPlan, EP17_CAPTION_CUES);
const EP17_CAMERA_CUTS = compileFramingToCameraCuts(EP17_BUNDLE.framingProfiles);

const f = (sec: number) => Math.round(sec * EP17_FPS);

// Cue-anchored pop-up ranges (5-frame visual anticipation)
const hookBeaconStart = Math.max(0, f(EP17_CAPTION_CUES[0].startSec));
const hookBeaconEnd = f(EP17_CAPTION_CUES[4].endSec);
const reframeStart = Math.max(0, f(EP17_CAPTION_CUES[5].startSec) - 5);
const reframeEnd = f(EP17_CAPTION_CUES[6].endSec);
const enumStart = Math.max(0, f(EP17_CAPTION_CUES[8].startSec) - 5);
const enumEnd = f(EP17_CAPTION_CUES[15].endSec);
const rescuerStart = Math.max(0, f(EP17_CAPTION_CUES[18].startSec) - 5);
const rescuerEnd = f(EP17_CAPTION_CUES[20].startSec) - 6;

const ENUM_ITEMS: DynamicEnumItem[] = [
  {
    id: "victim-degradation",
    numberFa: "۱",
    title: "تحقیرِ قربانی",
    detail: "وقتی طرف رو ضعیف ببینه، وجدانش خاموش می‌شه.",
    startFrame: Math.max(0, f(EP17_CAPTION_CUES[8].startSec) - 5),
    endFrame: f(EP17_CAPTION_CUES[10].endSec),
  },
  {
    id: "entitlement-illusion",
    numberFa: "۲",
    title: "توهمِ حق‌به‌جانبی",
    detail: "برایِ حفظِ قدرتش حق داره بترسونه.",
    startFrame: Math.max(0, f(EP17_CAPTION_CUES[11].startSec) - 5),
    endFrame: f(EP17_CAPTION_CUES[12].endSec),
  },
  {
    id: "zero-cost",
    numberFa: "۳",
    title: "بی‌هزینه‌بودن",
    detail: "هر بار مرز بشکنه و جوابی نبینه، جسورتر می‌شه.",
    startFrame: Math.max(0, f(EP17_CAPTION_CUES[13].startSec) - 5),
    endFrame: f(EP17_CAPTION_CUES[15].endSec),
  },
];

export const EP17_PLACEMENTS: OverlayPlacementBox[] = [
  {
    id: "callout-creditor-mask",
    label: "توهمِ طلبکاری",
    layer: "callout",
    x: 64,
    y: 1085,
    width: 886,
    height: 150,
    startFrame: reframeStart,
    endFrame: reframeEnd,
  },
  {
    id: "dynamic-enum-licenses",
    label: "سه مجوزِ روانیِ خشونت",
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
    label: "سوال نجات",
    layer: "rescuer",
    x: 84,
    y: 1060,
    width: 886,
    height: 290,
    startFrame: rescuerStart,
    endFrame: rescuerEnd,
  },
];

export const EP17_SYNC_MANIFEST = compileSyncManifest({
  storyboard: ep17PermissionViolenceStoryboardPlan,
  cues: EP17_CAPTION_CUES,
  audioEnvelope: envData,
  placements: EP17_PLACEMENTS,
  preCueLeadFrames: 5,
});

function toActorEmotion(
  e: "neutral" | "anxious" | "explaining" | "clarity" | "sad"
): ActorEmotion {
  return e === "sad" ? "depressed" : e;
}

const EP17_ACTOR_KEYFRAMES: ActorV2Keyframe[] = ep17PermissionViolenceStoryboardPlan.scenes.map(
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

/** Visual metaphor 1: 3 escalating nodes in Band 1 above actor head (0..14.96s) */
const ToneToLicenseArc: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < hookBeaconStart || frame > hookBeaconEnd) return null;
  const opacity = interpolate(
    frame,
    [hookBeaconStart, hookBeaconStart + 14, hookBeaconEnd - 12, hookBeaconEnd],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const nodes = [
    { cx: 700, cy: 265, start: hookBeaconStart + 12 },
    { cx: 540, cy: 235, start: f(5.5) },
    { cx: 380, cy: 265, start: f(11.49) },
  ];
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <path
          d="M 380 265 Q 540 205 700 265"
          fill="none"
          stroke="rgba(239,68,68,0.42)"
          strokeWidth={2.5}
          strokeDasharray="8 8"
        />
        {nodes.map((n, i) => {
          const active = frame >= n.start;
          const pulse = active ? 1 + 0.12 * Math.sin((frame - n.start) * 0.22) : 0.72;
          return (
            <g key={i} transform={`translate(${n.cx}, ${n.cy}) scale(${pulse})`}>
              <circle r={22} fill={active ? "rgba(239,68,68,0.22)" : "rgba(148,163,184,0.08)"} />
              <circle
                r={9}
                fill={active ? "#EF4444" : "rgba(148,163,184,0.28)"}
                stroke="#FCA5A5"
                strokeWidth={2}
              />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** Visual metaphor 2: Creditor-victim distortion ring around the golden heart (15.84..21.03s) */
const CreditorMaskRing: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < reframeStart || frame > reframeEnd) return null;
  const p = interpolate(frame, [reframeStart, reframeEnd - 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const radius = interpolate(p, [0, 1], [118, 52]);
  const opacity = interpolate(
    frame,
    [reframeStart, reframeStart + 12, reframeEnd - 12, reframeEnd],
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
          fill="rgba(239,68,68,0.10)"
          stroke={p < 0.65 ? "#EF4444" : "#FBBF24"}
          strokeWidth={3.5}
        />
      </svg>
    </AbsoluteFill>
  );
};

export const Ep17_PermissionForViolence: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#11151D" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={EP17_CAMERA_CUTS}
        actorKeyframes={EP17_ACTOR_KEYFRAMES}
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
            keyframes={EP17_ACTOR_KEYFRAMES}
            actingClips={EP17_ACTING_CLIPS}
            audioEnvelope={envData}
            scale={1.08}
          />
        </div>

        <ToneToLicenseArc frame={frame} />
        <CreditorMaskRing frame={frame} />

        {/* Band 1 (grid) & Band 3 (spotlight): 3 Psychological Licenses */}
        <HmkDynamicEnumeration
          headerTitle="سه مجوزِ روانیِ خشونت"
          items={ENUM_ITEMS}
          gridStartFrame={enumStart}
          gridEndFrame={enumEnd}
          topPx={200}
          spotlightCenterY={1160}
        />

        {/* Band 3: Concise Callout below character */}
        <AnticipatedPopWrapper startFrame={reframeStart} endFrame={reframeEnd}>
          <HmkKineticCallout
            title="توهمِ طلبکاری"
            subtitle="ظالم خودشو قربانی می‌بینه"
            placement="top-center"
            accentColor="#EF4444"
            startFrame={reframeStart}
            endFrame={reframeEnd}
            topPx={1085}
          />
        </AnticipatedPopWrapper>

        {/* Band 3: 1-Question Therapeutic Rescuer below character */}
        <AnticipatedPopWrapper startFrame={rescuerStart} endFrame={rescuerEnd}>
          <HmkTherapeuticRescuer
            startFrame={rescuerStart}
            endFrame={rescuerEnd}
            top={1060}
            question="کجا با سکوتت مجوز دادی؟"
          />
        </AnticipatedPopWrapper>

        {/* Band 4: Short 3-6 word Captions + Brand Badge */}
        <HmkCaptionTrack
          cues={EP17_CAPTION_CUES}
          audioEnvelope={envData}
          bottomOffsetPx={370}
        />

        <HmkBrandBadgeV2
          position="bottom-center"
          glow={frame >= EP17_TOTAL_FRAMES - 120}
        />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

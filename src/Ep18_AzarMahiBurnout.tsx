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
import envData from "./ep18_azarmahi_env.json";
import { AnticipatedPopWrapper } from "./motion/MotionPrimitives";
import { ep18AzarMahiStoryboardPlan } from "./storyboard/ep18AzarMahiStoryboard";

export const EP18_FPS = ep18AzarMahiStoryboardPlan.fps;
export const EP18_TOTAL_FRAMES = ep18AzarMahiStoryboardPlan.totalFrames;

// Exact speech-onset timestamps extracted from ep18_azarmahi_iapetus.wav
export const EP18_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.26, endSec: 3.56, text: "آذرماهی‌ها به تنوع‌طلبی و بی‌قراری معروفن،", emphasis: true },
  { startSec: 3.8, endSec: 6.1, text: "اما یه رازِ تلخ دارن که نمی‌گن.", emphasis: true },
  { startSec: 6.78, endSec: 8.5, text: "اونا از ثبات فرار نمی‌کنن؛" },
  { startSec: 9.08, endSec: 11.24, text: "معتادِ دوپامینِ شروعِ تازه‌ان", emphasis: true },
  { startSec: 11.74, endSec: 13.7, text: "و به مغزِ خودِشون باج می‌دن.", emphasis: true },
  { startSec: 14.26, endSec: 18.74, text: "تا یه کار یا رابطه عادی می‌شه، مغزشون آلارمِ خفگی می‌زنه." },
  { startSec: 19.52, endSec: 22.58, text: "ولی این بی‌قراری ربطی به ماهِ تولد نداره؛" },
  { startSec: 23.06, endSec: 26.9, text: "اسمش تلاشِ آموخته‌شده و نشخوارِ ذهنیه.", emphasis: true },
  { startSec: 27.7, endSec: 32.78, text: "مغز یاد گرفته فقط وقتی تو هیجانه حسِ زنده بودن کنه،" },
  { startSec: 33.22, endSec: 35.0, text: "و تو سکوتِ شب می‌پاشه.", emphasis: true },
  { startSec: 35.72, endSec: 38.44, text: "سه تا نشونه‌ش رو همین الان تو خودت چک کن." },
  { startSec: 39.24, endSec: 41.68, text: "اولیش، تغییرِ مداومِ هدفه؛", emphasis: true },
  { startSec: 42.18, endSec: 45.94, text: "تا یه مسیر سخت می‌شه، یه ایدهٔ جدید جایگزینش می‌کنی." },
  { startSec: 46.54, endSec: 48.38, text: "دومیش، فرار از سکوته؛", emphasis: true },
  { startSec: 48.82, endSec: 54.02, text: "وقتی تنها می‌شی، سراغِ نشخوارِ شبانه می‌ره." },
  { startSec: 54.62, endSec: 58.06, text: "سومیش، خستگیِ بی‌صدایِ بعد از هیجانه؛", emphasis: true },
  { startSec: 58.66, endSec: 63.6, text: "بیرون پرانرژی، ولی تو خلوتت کاملاً خالی و فرسوده‌ای." },
  { startSec: 64.2, endSec: 67.0, text: "آزادیِ واقعی فرار از موندن نیست،", emphasis: true },
  { startSec: 67.42, endSec: 68.8, text: "موندنِ آگاهانه", emphasis: true },
  { startSec: 69.3, endSec: 71.4, text: "بدونِ باج دادن به هیجانه." },
  { startSec: 72.24, endSec: 75.26, text: "تو کدوم بخشِ زندگیت از ترسِ روزمرگی،", emphasis: true },
  { startSec: 75.48, endSec: 76.88, text: "وسطِ راه رها کردی؟", emphasis: true },
  { startSec: 77.62, endSec: 80.24, text: "اگر برات جالب بود یه سر به پیجم بزن" },
  { startSec: 80.6, endSec: 82.6, text: "یا اگر می‌خوای گمم نکنی فالو کن؛" },
  { startSec: 83.16, endSec: 84.17, text: "چون یادت نره...", emphasis: true },
];

const EP18_ACTING_CLIPS = compileStoryboardActingClips(ep18AzarMahiStoryboardPlan);
const EP18_BUNDLE = compileCinematographyBundle(ep18AzarMahiStoryboardPlan, EP18_CAPTION_CUES);
const EP18_NARRATIVE_CAMERA_CUTS = compileFramingToCameraCuts(EP18_BUNDLE.framingProfiles);

const f = (sec: number) => Math.round(sec * EP18_FPS);

// Cue-anchored pop-up ranges (5-frame visual anticipation)
const hookBeaconStart = Math.max(0, f(EP18_CAPTION_CUES[0].startSec));
const hookBeaconEnd = f(EP18_CAPTION_CUES[5].endSec);
const reframeStart = Math.max(0, f(EP18_CAPTION_CUES[6].startSec) - 5);
const reframeEnd = f(EP18_CAPTION_CUES[9].endSec);
const enumStart = Math.max(0, f(EP18_CAPTION_CUES[11].startSec) - 5);
const enumEnd = f(EP18_CAPTION_CUES[16].endSec);
const rescuerStart = Math.max(0, f(EP18_CAPTION_CUES[20].startSec) - 5);
const rescuerEnd = f(EP18_CAPTION_CUES[22].startSec) - 6;

const ENUM_ITEMS: DynamicEnumItem[] = [
  {
    id: "goal-switching",
    numberFa: "۱",
    title: "تغییرِ مداومِ هدف",
    detail: "تا یه مسیر سخت می‌شه، یه ایدهٔ جدید جایگزینش می‌کنی.",
    startFrame: Math.max(0, f(EP18_CAPTION_CUES[11].startSec) - 5),
    endFrame: f(EP18_CAPTION_CUES[12].endSec),
  },
  {
    id: "silence-escape",
    numberFa: "۲",
    title: "فرار از سکوت",
    detail: "وقتی تنها می‌شی، مغزت سراغِ نشخوارِ شبانه می‌ره.",
    startFrame: Math.max(0, f(EP18_CAPTION_CUES[13].startSec) - 5),
    endFrame: f(EP18_CAPTION_CUES[14].endSec),
  },
  {
    id: "silent-burnout",
    numberFa: "۳",
    title: "خستگیِ بعد از هیجان",
    detail: "بیرون پرانرژی، ولی تو خلوتت کاملاً خالی و فرسوده‌ای.",
    startFrame: Math.max(0, f(EP18_CAPTION_CUES[15].startSec) - 5),
    endFrame: f(EP18_CAPTION_CUES[16].endSec),
  },
];

export const EP18_PLACEMENTS: OverlayPlacementBox[] = [
  {
    id: "callout-learned-industriousness",
    label: "تلاشِ آموخته‌شده",
    layer: "callout",
    x: 64,
    y: 1085,
    width: 886,
    height: 150,
    startFrame: reframeStart,
    endFrame: reframeEnd,
  },
  {
    id: "dynamic-enum-signs",
    label: "سه نشونهٔ چرخهٔ دوپامین و نشخوار",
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

export const EP18_SYNC_MANIFEST = compileSyncManifest({
  storyboard: ep18AzarMahiStoryboardPlan,
  cues: EP18_CAPTION_CUES,
  audioEnvelope: envData,
  placements: EP18_PLACEMENTS,
  preCueLeadFrames: 5,
});

function toActorEmotion(
  e: "neutral" | "anxious" | "explaining" | "clarity" | "sad"
): ActorEmotion {
  return e === "sad" ? "depressed" : e;
}

const EP18_ACTOR_KEYFRAMES: ActorV2Keyframe[] = ep18AzarMahiStoryboardPlan.scenes.map(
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

/** Visual metaphor 1: 3 escalating dopamine-alarm nodes in Band 1 above actor head (0.26..18.74s) */
const DopamineEscalationArc: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < hookBeaconStart || frame > hookBeaconEnd) return null;
  const opacity = interpolate(
    frame,
    [hookBeaconStart, hookBeaconStart + 14, hookBeaconEnd - 12, hookBeaconEnd],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const nodes = [
    { cx: 700, cy: 265, start: hookBeaconStart + 10 },
    { cx: 540, cy: 235, start: f(9.08) },
    { cx: 380, cy: 265, start: f(14.26) },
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

/** Visual metaphor 2: Learned industriousness & rumination ring around the golden heart (19.52..35.0s) */
const LearnedIndustriousnessRing: React.FC<{ frame: number }> = ({ frame }) => {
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

export const Ep18_AzarMahiBurnout: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#11151D" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={EP18_NARRATIVE_CAMERA_CUTS}
        actorKeyframes={EP18_ACTOR_KEYFRAMES}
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
            keyframes={EP18_ACTOR_KEYFRAMES}
            actingClips={EP18_ACTING_CLIPS}
            audioEnvelope={envData}
            scale={1.08}
          />
        </div>

        <DopamineEscalationArc frame={frame} />
        <LearnedIndustriousnessRing frame={frame} />

        {/* Band 1 (grid) & Band 3 (spotlight): 3 Signs */}
        <HmkDynamicEnumeration
          headerTitle="سه نشونهٔ چرخهٔ دوپامین و نشخوار"
          items={ENUM_ITEMS}
          gridStartFrame={enumStart}
          gridEndFrame={enumEnd}
          topPx={200}
          spotlightCenterY={1160}
        />

        {/* Band 3: Concise Callout below character */}
        <AnticipatedPopWrapper startFrame={reframeStart} endFrame={reframeEnd}>
          <HmkKineticCallout
            title="تلاشِ آموخته‌شده"
            subtitle="مغز فقط تو بحران حسِ زنده بودن داره"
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
            question="کجا از ترسِ روزمرگی رها کردی؟"
          />
        </AnticipatedPopWrapper>

        {/* Band 4: Short 3-6 word Captions + Brand Badge */}
        <HmkCaptionTrack
          cues={EP18_CAPTION_CUES}
          audioEnvelope={envData}
          bottomOffsetPx={370}
        />

        <HmkBrandBadgeV2
          position="bottom-center"
          glow={frame >= EP18_TOTAL_FRAMES - 120}
        />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

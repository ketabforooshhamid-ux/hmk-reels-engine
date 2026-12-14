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
import envData from "./ep22_future_faking_addiction_env.json";
import { AnticipatedPopWrapper } from "./motion/MotionPrimitives";
import { ep22FutureFakingAddictionStoryboardPlan } from "./storyboard/ep22FutureFakingAddictionStoryboard";

export const EP22_FPS = ep22FutureFakingAddictionStoryboardPlan.fps;
export const EP22_TOTAL_FRAMES = ep22FutureFakingAddictionStoryboardPlan.totalFrames;

// Exact speech-onset timestamps extracted from ep22_vo_master.wav silencedetect & energy map
export const EP22_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 1.09, text: "عاشقش نیستی؛", emphasis: true },
  { startSec: 1.36, endSec: 3.6, text: "معتادِ انتظارِ وعده‌هاشی!", emphasis: true },
  { startSec: 3.7, endSec: 5.61, text: "وقتی بینِ سردی و بی‌مهری،" },
  { startSec: 5.77, endSec: 7.82, text: "یهو یه وعدهٔ قشنگ می‌ده،", emphasis: true },
  { startSec: 7.98, endSec: 11.11, text: "مغزت پر از دوپامینِ امید می‌شه؛", emphasis: true },
  { startSec: 11.19, endSec: 12.84, text: "درست مثلِ دستگاهِ شانس!", emphasis: true },
  { startSec: 12.93, endSec: 14.87, text: "سه تله‌ای که قفلت می‌کنن:", emphasis: true },
  { startSec: 14.95, endSec: 16.9, text: "۱. گرمایِ قطره‌چکانی بعد از قهر." },
  { startSec: 16.95, endSec: 20.2, text: "۲. حسِ برنده شدن با یه پیامِ ساده." },
  { startSec: 20.25, endSec: 23.84, text: "۳. ترس از اینکه «اگه فردا عوض بشه چی؟»", emphasis: true },
  { startSec: 23.9, endSec: 26.98, text: "الان دلت برایِ خودش تنگ می‌شه،", emphasis: true },
  { startSec: 27.05, endSec: 28.71, text: "یا برایِ اُمیدی که بهت فروخت؟", emphasis: true },
  { startSec: 28.78, endSec: 31.33, text: "اگه می‌خوای پیجمو گم نکنی فالو کن؛" },
  { startSec: 31.39, endSec: 32.48, text: "راستی، تا حالا از خودت پرسیدی چرا...", emphasis: true },
];

const EP22_ACTING_CLIPS = compileStoryboardActingClips(ep22FutureFakingAddictionStoryboardPlan);
const EP22_BUNDLE = compileCinematographyBundle(ep22FutureFakingAddictionStoryboardPlan, EP22_CAPTION_CUES);
const EP22_CAMERA_CUTS = compileFramingToCameraCuts(EP22_BUNDLE.framingProfiles);

const f = (sec: number) => Math.round(sec * EP22_FPS);

// Cue-anchored pop-up ranges (5-frame visual anticipation)
const slotArcStart = Math.max(0, f(EP22_CAPTION_CUES[0].startSec));
const slotArcEnd = f(EP22_CAPTION_CUES[5].endSec);
const enumStart = Math.max(0, f(EP22_CAPTION_CUES[6].startSec) - 5);
const enumEnd = f(EP22_CAPTION_CUES[9].endSec);
const rescuerStart = Math.max(0, f(EP22_CAPTION_CUES[10].startSec) - 5);
const rescuerEnd = f(EP22_CAPTION_CUES[12].startSec) - 6;

const ENUM_ITEMS: DynamicEnumItem[] = [
  {
    id: "trap-1-drip-warmth",
    numberFa: "۱",
    title: "گرمایِ قطره‌چکانی",
    detail: "درست بعد از قهر، یه ذرّه محبّت می‌ده برگردی.",
    startFrame: Math.max(0, f(EP22_CAPTION_CUES[7].startSec) - 5),
    endFrame: f(EP22_CAPTION_CUES[7].endSec),
  },
  {
    id: "trap-2-text-win",
    numberFa: "۲",
    title: "بردِ کاذبِ یه پیام",
    detail: "با یه پیامِ ساده حس می‌کنی جایزه بردی.",
    startFrame: Math.max(0, f(EP22_CAPTION_CUES[8].startSec) - 5),
    endFrame: f(EP22_CAPTION_CUES[8].endSec),
  },
  {
    id: "trap-3-fear-tomorrow",
    numberFa: "۳",
    title: "ترس از تغییرِ فردا",
    detail: "«نکنه برم و فردا همون آدمِ رؤیایی بشه؟»",
    startFrame: Math.max(0, f(EP22_CAPTION_CUES[9].startSec) - 5),
    endFrame: f(EP22_CAPTION_CUES[9].endSec),
  },
];

export const EP22_PLACEMENTS: OverlayPlacementBox[] = [
  {
    id: "dynamic-enum-three-traps",
    label: "۳ تلهٔ انتظارِ وعده",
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

export const EP22_SYNC_MANIFEST = compileSyncManifest({
  storyboard: ep22FutureFakingAddictionStoryboardPlan,
  cues: EP22_CAPTION_CUES,
  audioEnvelope: envData,
  placements: EP22_PLACEMENTS,
  preCueLeadFrames: 5,
});

function toActorEmotion(
  e: "neutral" | "anxious" | "explaining" | "clarity" | "sad"
): ActorEmotion {
  return e === "sad" ? "depressed" : e;
}

const EP22_ACTOR_KEYFRAMES: ActorV2Keyframe[] = ep22FutureFakingAddictionStoryboardPlan.scenes.map(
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

/** Visual metaphor: Intermittent dopamine slot arc (cold void -> sudden golden hope spark) */
const DopamineSlotArc: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < slotArcStart || frame > slotArcEnd) return null;
  const opacity = interpolate(
    frame,
    [slotArcStart, slotArcStart + 10, slotArcEnd - 8, slotArcEnd],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const promiseSpike = frame >= f(EP22_CAPTION_CUES[3].startSec);
  const slotCycle = Math.sin(frame * 0.25);
  const sparkX = interpolate(slotCycle, [-1, 1], [410, 670]);
  const pulse = promiseSpike ? 1.15 + 0.12 * Math.sin(frame * 0.35) : 0.92 + 0.06 * Math.sin(frame * 0.2);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <path
          d="M 410 260 Q 540 205 670 260"
          fill="none"
          stroke={promiseSpike ? "rgba(251,191,36,0.55)" : "rgba(148,163,184,0.32)"}
          strokeWidth={2.5}
          strokeDasharray="6 6"
        />
        <circle cx={410} cy={260} r={8} fill="rgba(148,163,184,0.45)" />
        <circle
          cx={670}
          cy={260}
          r={promiseSpike ? 11 : 8}
          fill={promiseSpike ? "#FBBF24" : "rgba(251,191,36,0.35)"}
        />
        <g transform={`translate(${sparkX}, 235) scale(${pulse})`}>
          <circle
            r={22}
            fill={promiseSpike ? "rgba(251,191,36,0.24)" : "rgba(239,68,68,0.16)"}
          />
          <circle
            r={9}
            fill={promiseSpike ? "#FBBF24" : "#EF4444"}
            stroke={promiseSpike ? "#FDE68A" : "#FCA5A5"}
            strokeWidth={2}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const Ep22_FutureFakingAddiction: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#11151D" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={EP22_CAMERA_CUTS}
        actorKeyframes={EP22_ACTOR_KEYFRAMES}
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
            keyframes={EP22_ACTOR_KEYFRAMES}
            actingClips={EP22_ACTING_CLIPS}
            audioEnvelope={envData}
            scale={1.08}
          />
        </div>

        <DopamineSlotArc frame={frame} />

        {/* Band 1 (grid) & Band 3 (spotlight): 3 Addiction Traps */}
        <HmkDynamicEnumeration
          headerTitle="۳ تلهٔ انتظارِ وعده"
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
            question="دلت برای خودش تنگ می‌شه، یا اُمیدی که فروخت؟"
          />
        </AnticipatedPopWrapper>

        {/* Band 4: Short 3-6 word Captions + Brand Badge */}
        <HmkCaptionTrack
          cues={EP22_CAPTION_CUES}
          audioEnvelope={envData}
          bottomOffsetPx={370}
        />

        <HmkBrandBadgeV2
          position="bottom-center"
          glow={frame >= EP22_TOTAL_FRAMES - 100}
        />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

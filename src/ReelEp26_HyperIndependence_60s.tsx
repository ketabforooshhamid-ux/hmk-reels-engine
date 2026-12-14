import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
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
import envData from "./ep26_hyper_independence_env.json";
import { ep26HyperIndependenceStoryboardPlan } from "./storyboard/ep26HyperIndependenceStoryboard";

export const EP26_FPS = ep26HyperIndependenceStoryboardPlan.fps;
export const EP26_TOTAL_FRAMES = ep26HyperIndependenceStoryboardPlan.totalFrames;

// Exact speech-onset timestamps extracted from Iapetus (unvocalized) + HMK_v3 ep26_vo_master.wav (44.67s)
export const EP26_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 2.06, text: "استقلالِ سالم نیست؛", emphasis: true },
  { startSec: 2.94, endSec: 5.24, text: "زرهِ ترس از ناامید شدنه.", emphasis: true },
  { startSec: 6.32, endSec: 8.6, text: "چرا هیچ‌وقت کمک نمی‌خوای،" },
  { startSec: 8.6, endSec: 11.01, text: "حتی وقتی زیر فشار له میشی؟", emphasis: true },
  { startSec: 12.04, endSec: 14.06, text: "چون ذهنت یاد گرفته" },
  { startSec: 14.24, endSec: 16.8, text: "اگه تکیه کنی، زمین می‌خوری.", emphasis: true },
  { startSec: 17.25, endSec: 19.63, text: "سه نشونه که تو این تله‌ای:", emphasis: true },
  { startSec: 20.33, endSec: 23.2, text: "یک: قبل اینکه کسی بیاد،" },
  { startSec: 23.49, endSec: 25.32, text: "خودت همه‌چیز رو حل می‌کنی." },
  { startSec: 26.33, endSec: 29.0, text: "دو: شنیدن «کمکت کنم؟»" },
  { startSec: 29.0, endSec: 31.0, text: "برات مثل ضعف و باخته.", emphasis: true },
  { startSec: 31.88, endSec: 34.1, text: "سه: وسط جمع هم،" },
  { startSec: 34.3, endSec: 35.92, text: "از تنهایی خسته‌ای.", emphasis: true },
  { startSec: 36.86, endSec: 39.44, text: "آخرین بار کی گفتی «کمکم می‌کنی»؟", emphasis: true },
  { startSec: 40.52, endSec: 42.06, text: "فالو کن گمم نکنی؛" },
  { startSec: 42.76, endSec: 44.67, text: "راستی می‌دونی اون زره چیه؟", emphasis: true },
];

const EP26_ACTING_CLIPS = compileStoryboardActingClips(ep26HyperIndependenceStoryboardPlan);
const EP26_BUNDLE = compileCinematographyBundle(ep26HyperIndependenceStoryboardPlan, EP26_CAPTION_CUES);
const EP26_CAMERA_CUTS = compileFramingToCameraCuts(EP26_BUNDLE.framingProfiles);

const f = (sec: number) => Math.round(sec * EP26_FPS);
const LEAD_FRAMES = 5;
const cueStart = (idx: number) => Math.max(0, f(EP26_CAPTION_CUES[idx].startSec) - LEAD_FRAMES);
const cueEnd = (idx: number, padFrames = 8) => f(EP26_CAPTION_CUES[idx].endSec) + padFrames;

const hookStart = 0;
const hookEnd = cueEnd(1, 10);
const diagnosisStart = cueStart(2);
const diagnosisEnd = cueEnd(5, 8);
const enumStart = cueStart(6);
const enumEnd = cueEnd(12, 8);
const rescuerStart = cueStart(13);
const rescuerEnd = cueEnd(13, 18);

export const EP26_PLACEMENTS: OverlayPlacementBox[] = [
  {
    id: "hyper-indep-hook-band1",
    label: "بازتعریفِ زره",
    layer: "callout",
    x: 80,
    y: 205,
    width: 920,
    height: 190,
    startFrame: hookStart,
    endFrame: hookEnd,
  },
  {
    id: "leaning-fear-band1",
    label: "ترس از تکیه‌کردن",
    layer: "callout",
    x: 80,
    y: 205,
    width: 920,
    height: 200,
    startFrame: diagnosisStart,
    endFrame: diagnosisEnd,
  },
  {
    id: "three-signs-band1",
    label: "۳ نشانهٔ بی‌نیازیِ دفاعی",
    layer: "enum_focus",
    x: 72,
    y: 205,
    width: 936,
    height: 210,
    startFrame: enumStart,
    endFrame: enumEnd,
  },
  {
    id: "therapeutic-rescuer",
    label: "سؤالِ نهایی",
    layer: "rescuer",
    x: 84,
    y: 1060,
    width: 886,
    height: 250,
    startFrame: rescuerStart,
    endFrame: rescuerEnd,
  },
];

export const EP26_SYNC_MANIFEST = compileSyncManifest({
  storyboard: ep26HyperIndependenceStoryboardPlan,
  cues: EP26_CAPTION_CUES,
  audioEnvelope: envData,
  placements: EP26_PLACEMENTS,
  preCueLeadFrames: LEAD_FRAMES,
});

function toActorEmotion(
  e: "neutral" | "anxious" | "explaining" | "clarity" | "sad"
): ActorEmotion {
  return e === "sad" ? "depressed" : e;
}

const EP26_ACTOR_KEYFRAMES: ActorV2Keyframe[] = ep26HyperIndependenceStoryboardPlan.scenes.map(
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

/** Beat 1: Identity-Reframing Hook Card (cue-anchored) */
const IdentityReframeCard: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();
  if (frame < hookStart || frame > hookEnd) return null;
  const enter = spring({ frame: frame - hookStart, fps, config: { damping: 14, stiffness: 240 } });
  const armorEnter = spring({ frame: Math.max(0, frame - cueStart(1)), fps, config: { damping: 13, stiffness: 240 } });
  const exit = interpolate(frame, [hookEnd - 5, hookEnd], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        top: 205,
        left: 84,
        right: 84,
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [-16, 0])}px)`,
        direction: "rtl",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: "rgba(15, 23, 42, 0.9)",
          border: "1.5px solid rgba(251, 191, 36, 0.48)",
          borderRadius: 22,
          padding: "18px 24px",
          textAlign: "center",
          boxShadow: "0 14px 36px rgba(0,0,0,0.48)",
        }}
      >
        <div
          style={{
            fontFamily: "Vazirmatn, sans-serif",
            fontSize: 27,
            fontWeight: 700,
            color: "#94A3B8",
            textDecoration: "line-through",
            marginBottom: 8,
          }}
        >
          استقلالِ سالم ✗
        </div>
        <div
          style={{
            fontFamily: "Vazirmatn, sans-serif",
            fontSize: 34,
            fontWeight: 900,
            color: "#FBBF24",
            opacity: armorEnter,
            transform: `scale(${interpolate(armorEnter, [0, 1], [0.9, 1])})`,
          }}
        >
          زرهِ ترس از ناامید شدنه!
        </div>
      </div>
    </div>
  );
};

/** Beat 2: Mirror Confession + Leaning Fear Equation (cue-anchored) */
const ArmorDiagnosisCard: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();
  if (frame < diagnosisStart || frame > diagnosisEnd) return null;
  const enter = spring({ frame: frame - diagnosisStart, fps, config: { damping: 14, stiffness: 240 } });
  const diagEnter = spring({ frame: Math.max(0, frame - cueStart(4)), fps, config: { damping: 13, stiffness: 240 } });
  const exit = interpolate(frame, [diagnosisEnd - 5, diagnosisEnd], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        top: 205,
        left: 84,
        right: 84,
        opacity: enter * exit,
        direction: "rtl",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: "rgba(15, 23, 42, 0.92)",
          border: "1.5px solid rgba(251, 191, 36, 0.5)",
          borderRadius: 22,
          padding: "18px 24px",
          textAlign: "center",
          boxShadow: "0 14px 36px rgba(0,0,0,0.48)",
        }}
      >
        <div
          style={{
            fontFamily: "Vazirmatn, sans-serif",
            fontSize: 28,
            fontWeight: 800,
            color: "#E2E8F0",
            marginBottom: 10,
          }}
        >
          زیر فشار له میشی، ولی کمک نمی‌خوای؟
        </div>
        <div
          style={{
            display: "inline-block",
            padding: "8px 22px",
            borderRadius: 14,
            background: "rgba(251, 191, 36, 0.16)",
            border: "1.5px solid #FBBF24",
            fontFamily: "Vazirmatn, sans-serif",
            fontSize: 29,
            fontWeight: 900,
            color: "#FBBF24",
            opacity: diagEnter,
            transform: `scale(${interpolate(diagEnter, [0, 1], [0.88, 1])})`,
          }}
        >
          تکیه‌کردن = زمین‌خوردن (حافظهٔ ناامیدی)
        </div>
      </div>
    </div>
  );
};

const THREE_SIGNS_ITEMS: DynamicEnumItem[] = [
  {
    id: "sign-1",
    numberFa: "۱",
    title: "حلِ پیش‌دستانهٔ همه‌چیز",
    detail: "قبل اینکه کسی بیاد، خودت بار رو برمی‌داری",
    startFrame: cueStart(7),
    endFrame: cueEnd(8, 6),
  },
  {
    id: "sign-2",
    numberFa: "۲",
    title: "ترس از «کمکت کنم؟»",
    detail: "پیشنهادِ کمک برات شبیه ضعف و باخته",
    startFrame: cueStart(9),
    endFrame: cueEnd(10, 6),
  },
  {
    id: "sign-3",
    numberFa: "۳",
    title: "خستگیِ تنهایی وسط جمع",
    detail: "دور و برت شلوغه، ولی تو قلبت تنهایی",
    startFrame: cueStart(11),
    endFrame: cueEnd(12, 8),
  },
];

export const ReelEp26_HyperIndependence_60s: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#11151D" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={EP26_CAMERA_CUTS}
        actorKeyframes={EP26_ACTOR_KEYFRAMES}
        cameraMode="gentle_drift"
        stageTheme="charcoal_heart"
        showCompassBackdrop
      >
        <HmkBrandSignatureHook
          heartCenterX={540}
          heartCenterY={660}
          brandTopPx={148}
        />

        {/* Band 2: Centered Hero Character with unobstructed golden heart */}
        <div
          style={{
            position: "absolute",
            top: 245,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <HmkActorRigV2
            keyframes={EP26_ACTOR_KEYFRAMES}
            actingClips={EP26_ACTING_CLIPS}
            audioEnvelope={envData}
            scale={0.96}
          />
        </div>

        {/* Band 1 Props */}
        <IdentityReframeCard frame={frame} />
        <ArmorDiagnosisCard frame={frame} />
        <HmkDynamicEnumeration
          items={THREE_SIGNS_ITEMS}
          headerTitle="۳ نشونهٔ زرهِ بی‌نیازی"
          gridStartFrame={enumStart}
          gridEndFrame={enumEnd}
          topPx={205}
          spotlightCenterY={275}
        />

        {/* Band 3 Prop: 1-Question Therapeutic Rescuer */}
        <HmkTherapeuticRescuer
          startFrame={rescuerStart}
          endFrame={rescuerEnd}
          top={1060}
          question="آخرین بار کی به جای «خودم حلش می‌کنم» گفتی «کمکم می‌کنی»؟"
        />

        {/* Band 4: Subtitles + Brand Badge */}
        <HmkCaptionTrack
          cues={EP26_CAPTION_CUES}
          audioEnvelope={envData}
          bottomOffsetPx={370}
        />
        <HmkBrandBadgeV2 position="bottom-center" />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

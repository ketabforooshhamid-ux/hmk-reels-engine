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
import envData from "./ep25_over_explaining_env.json";
import { ep25OverExplainingStoryboardPlan } from "./storyboard/ep25OverExplainingStoryboard";

export const EP25_FPS = ep25OverExplainingStoryboardPlan.fps;
export const EP25_TOTAL_FRAMES = ep25OverExplainingStoryboardPlan.totalFrames;

// Exact speech-onset timestamps extracted from ep25_vo_master.wav (45.31s, 1.70 w/s, ~535ms pauses)
export const EP25_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 2.52, text: "مهربونی و شفافیت نیست؛", emphasis: true },
  { startSec: 2.83, endSec: 5.42, text: "تلهٔ توضیح‌دادنِ بیش‌ازحدّه.", emphasis: true },
  { startSec: 6.2, endSec: 7.7, text: "چرا وقتی «نه» می‌گی،" },
  { startSec: 7.99, endSec: 9.28, text: "ده‌تا دلیل میاری؟", emphasis: true },
  { startSec: 10.0, endSec: 12.79, text: "چون ترسِ پنهانت از طردشدن،" },
  { startSec: 12.99, endSec: 15.07, text: "مجبورت می‌کنه مدافع باشی.", emphasis: true },
  { startSec: 15.61, endSec: 17.66, text: "سه نشونه که تو این تله‌ای:", emphasis: true },
  { startSec: 18.52, endSec: 21.19, text: "یک: قبل اینکه بپرسن،" },
  { startSec: 21.43, endSec: 23.09, text: "پشتِ هم عذرخواهی می‌کنی." },
  { startSec: 24.22, endSec: 27.0, text: "دو: برای مرزِ ساده‌ات هم،" },
  { startSec: 27.36, endSec: 28.95, text: "حکمِ دادگاه می‌نویسی." },
  { startSec: 29.98, endSec: 32.88, text: "سه: ترس داری اگه کوتاه بگی،" },
  { startSec: 33.15, endSec: 34.14, text: "از دستش بدی." },
  { startSec: 35.21, endSec: 37.2, text: "الان، جلوی کی برای «نه» گفتن", emphasis: true },
  { startSec: 37.25, endSec: 39.26, text: "ده‌تا دلیل میاری؟", emphasis: true },
  { startSec: 40.3, endSec: 41.72, text: "فالو کن گمم نکنی؛" },
  { startSec: 42.68, endSec: 45.31, text: "راستی می‌دونی اون حسِ پنهونش چیه؟", emphasis: true },
];

const EP25_ACTING_CLIPS = compileStoryboardActingClips(ep25OverExplainingStoryboardPlan);
const EP25_BUNDLE = compileCinematographyBundle(ep25OverExplainingStoryboardPlan, EP25_CAPTION_CUES);
const EP25_CAMERA_CUTS = compileFramingToCameraCuts(EP25_BUNDLE.framingProfiles);

const f = (sec: number) => Math.round(sec * EP25_FPS);

const hookStart = 0;
const hookEnd = f(5.8);
const diagnosisStart = Math.max(0, f(6.2) - 4);
const diagnosisEnd = f(15.3);
const enumStart = Math.max(0, f(15.61) - 4);
const enumEnd = f(34.6);
const rescuerStart = Math.max(0, f(35.21) - 4);
const rescuerEnd = f(40.1);

export const EP25_PLACEMENTS: OverlayPlacementBox[] = [
  {
    id: "over-explaining-hook-band1",
    label: "بازتعریفِ هویت",
    layer: "callout",
    x: 80,
    y: 205,
    width: 920,
    height: 190,
    startFrame: hookStart,
    endFrame: hookEnd,
  },
  {
    id: "rejection-defense-band1",
    label: "ترس از طردشدن",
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
    label: "۳ نشانهٔ تلهٔ توضیح‌دادن",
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

export const EP25_SYNC_MANIFEST = compileSyncManifest({
  storyboard: ep25OverExplainingStoryboardPlan,
  cues: EP25_CAPTION_CUES,
  audioEnvelope: envData,
  placements: EP25_PLACEMENTS,
  preCueLeadFrames: 4,
});

function toActorEmotion(
  e: "neutral" | "anxious" | "explaining" | "clarity" | "sad"
): ActorEmotion {
  return e === "sad" ? "depressed" : e;
}

const EP25_ACTOR_KEYFRAMES: ActorV2Keyframe[] = ep25OverExplainingStoryboardPlan.scenes.map(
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

/** Beat 1 (0–5.8s): Identity-Reframing Hook Card */
const IdentityReframeCard: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();
  if (frame < hookStart || frame > hookEnd) return null;
  const enter = spring({ frame: frame - hookStart, fps, config: { damping: 14, stiffness: 200 } });
  const trapEnter = spring({ frame: Math.max(0, frame - f(2.6)), fps, config: { damping: 13, stiffness: 220 } });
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
          مهربونی و شفافیت ✗
        </div>
        <div
          style={{
            fontFamily: "Vazirmatn, sans-serif",
            fontSize: 34,
            fontWeight: 900,
            color: "#FBBF24",
            opacity: trapEnter,
            transform: `scale(${interpolate(trapEnter, [0, 1], [0.9, 1])})`,
          }}
        >
          تلهٔ توضیح‌دادنِ بیش‌ازحدّه!
        </div>
      </div>
    </div>
  );
};

/** Beat 2 (6.2–15.3s): Mirror Confession + Hidden Rejection Fear Equation */
const DefenseDiagnosisCard: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();
  if (frame < diagnosisStart || frame > diagnosisEnd) return null;
  const enter = spring({ frame: frame - diagnosisStart, fps, config: { damping: 14, stiffness: 200 } });
  const diagEnter = spring({ frame: Math.max(0, frame - f(9.8)), fps, config: { damping: 13, stiffness: 220 } });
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
          یه «نه» ساده ← ده‌تا دلیل؟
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
          ترسِ پنهان از طردشدن = موضعِ دفاعی
        </div>
      </div>
    </div>
  );
};

const THREE_SIGNS_ITEMS: DynamicEnumItem[] = [
  {
    id: "sign-1",
    numberFa: "۱",
    title: "عذرخواهیِ پیش‌دستانه",
    detail: "قبل اینکه بپرسن، پشتِ هم توجیه میاری",
    startFrame: f(18.52) - 4,
    endFrame: f(23.5),
  },
  {
    id: "sign-2",
    numberFa: "۲",
    title: "حکمِ دادگاه برای یک مرز",
    detail: "برای یه مرزِ ساده، ده‌تا دلیل می‌نویسی",
    startFrame: f(24.22) - 4,
    endFrame: f(29.3),
  },
  {
    id: "sign-3",
    numberFa: "۳",
    title: "ترس از کوتاه‌گفتن",
    detail: "نگرانی اگه مختصر بگی، از دستش بدی",
    startFrame: f(29.98) - 4,
    endFrame: f(34.5),
  },
];

export const Ep25_OverExplaining: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#11151D" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={EP25_CAMERA_CUTS}
        actorKeyframes={EP25_ACTOR_KEYFRAMES}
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
            keyframes={EP25_ACTOR_KEYFRAMES}
            actingClips={EP25_ACTING_CLIPS}
            audioEnvelope={envData}
            scale={0.96}
          />
        </div>

        {/* Band 1 Props */}
        <IdentityReframeCard frame={frame} />
        <DefenseDiagnosisCard frame={frame} />
        <HmkDynamicEnumeration
          items={THREE_SIGNS_ITEMS}
          headerTitle="۳ نشونهٔ تلهٔ توضیح‌دادن"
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
          question="الان جلوی کی برای «نه» گفتن ده‌تا دلیل میاری؟"
        />

        {/* Band 4: Subtitles + Brand Badge */}
        <HmkCaptionTrack
          cues={EP25_CAPTION_CUES}
          audioEnvelope={envData}
          bottomOffsetPx={370}
        />
        <HmkBrandBadgeV2 position="bottom-center" />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

// AUTO_SYNC_CUES_TO_AUDIO
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT_CSS } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import { HmkStageV34 } from "./v34/HmkStageV34";
import { HmkStylizedActorV34 } from "./v34/HmkStylizedActorV34";
import { V34BeatCardSpec, V34EditorialPropsStage } from "./v34/PropsV34";
import { V34_PALETTE } from "./v34/styleV34";
import envData from "./ep12_deservingness_env.json";

const AUDIO_ENVELOPE: number[] = Array.isArray(envData)
  ? envData
  : ((envData as { rms?: number[] }).rms ?? []);

export const EP12_FPS = 30;
export const EP12_TOTAL_FRAMES = 1192;
const LEAD_FRAMES = 5;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, EP12_TOTAL_FRAMES),
];

const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.72 },
  { frame: 140, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 4, handPose: "open", heartGlow: 0.78 },
  { frame: 430, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: -5, handPose: "reach", heartGlow: 0.84 },
  { frame: 620, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 6, handPose: "temple", heartGlow: 0.62 },
  { frame: 765, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: -4, handPose: "open", heartGlow: 0.76 },
  { frame: 940, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.96 },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 1.0, text: "تو قانع نیستی؛" },
  { startSec: 1.4, endSec: 3.21, text: "یاد گرفتی به کم راضی بشی" },
  { startSec: 3.62, endSec: 4.3, text: "که جا بمونی." },
  { startSec: 4.72, endSec: 7.0, text: "فرق توقع اضافه با" },
  { startSec: 7.05, endSec: 9.31, text: "استحقاق سالم دقیقاً اینجاست." },
  { startSec: 9.73, endSec: 11.85, text: "وقتی می‌ترسی زیادی به نظر برسی،" },
  { startSec: 11.9, endSec: 13.96, text: "سقف خودتو میاری پایین." },
  { startSec: 14.37, endSec: 15.18, text: "نشونه اول:" },
  { startSec: 15.6, endSec: 16.95, text: "برای ساده‌ترین حقت هم" },
  { startSec: 17.0, endSec: 18.3, text: "عذرخواهی می‌کنی؛" },
  { startSec: 18.71, endSec: 20.35, text: "مثل ببخشید وقتتو گرفتم." },
  { startSec: 20.77, endSec: 21.47, text: "نشونه دوم:" },
  { startSec: 21.89, endSec: 23.6, text: "موقع شنیدن تعریف خجالت می‌کشی،" },
  { startSec: 23.81, endSec: 25.03, text: "سریع میگی نه بابا کاری نکردم." },
  { startSec: 25.44, endSec: 27.27, text: "نشونه سوم: توی رابطه‌های نیمه‌کاره" },
  { startSec: 27.68, endSec: 29.3, text: "می‌مونی، به‌جای اینکه" },
  { startSec: 29.35, endSec: 30.99, text: "تمام سهمتو بخوای." },
  { startSec: 31.4, endSec: 33.5, text: "کی یاد گرفتی اگه حقتو بخوای،" },
  { startSec: 33.91, endSec: 36.73, text: "زیادی هستی؟ کلمه استحقاق رو" },
  { startSec: 37.15, endSec: 38.54, text: "برام بنویس" },
  { startSec: 38.95, endSec: 39.73, text: "تا برات بفرستم." },
];

const BEAT_CARDS: V34BeatCardSpec[] = [
  {
    startCue: 3,
    endCue: 6,
    badge: "بازتعریف · سقف استحقاق",
    title: "ترس از زیادی به نظر رسیدن",
    exampleText: "از ترس طرد شدن، سقف استحقاق خودت رو پایین میاری و به کم قانع میشی",
    accent: V34_PALETTE.terracotta,
    leftPropLabel: "توقع اضافه",
    rightPropLabel: "استحقاق سالم",
  },
  {
    startCue: 7,
    endCue: 10,
    badge: "نشانه ۱ · کوچک‌سازی نیاز",
    title: "عذرخواهی بابت نیازهای معمولی",
    exampleText: "برای ساده‌ترین حق خودت هم میگی «ببخشید وقتتو گرفتم»",
    accent: V34_PALETTE.sageSlate,
    leftPropLabel: "نیاز ساده",
    rightPropLabel: "عذرخواهی",
  },
  {
    startCue: 11,
    endCue: 13,
    badge: "نشانه ۲ · پس‌زدن دریافت",
    title: "خجالت موقع دریافت محبت یا تعریف",
    exampleText: "به جای پذیرفتن لطف یا تعریف، سریع میگی «نه بابا کاری نکردم»",
    accent: V34_PALETTE.terracotta,
    leftPropLabel: "تعریف و محبت",
    rightPropLabel: "انکار ارزش",
  },
  {
    startCue: 14,
    endCue: 16,
    badge: "نشانه ۳ · سهم نصفه",
    title: "ماندن در شرایط نیمه‌کاره",
    exampleText: "به جای خواستن تمام سهمت، توی رابطه‌ها و موقعیت‌های نصفه می‌مونی",
    accent: "#B94834",
    leftPropLabel: "شرایط نیمه‌کاره",
    rightPropLabel: "تمام سهمت",
  },
];

export const ReelV34_Ep12_Deservingness: React.FC = () => {
  const frame = useCurrentFrame();
  const rescuerStart = Math.round(CAPTION_CUES[17].startSec * EP12_FPS) - LEAD_FRAMES;
  const rescuerEnd = Math.round(CAPTION_CUES[19].endSec * EP12_FPS) + 2;

  return (
    <AbsoluteFill style={{ backgroundColor: V34_PALETTE.goldenCream }}>
      <style>{HMK_V2_FONT_CSS}</style>

      {false && (
        <HmkSceneStageV2
          cameraMode="gentle_drift"
          cameraCuts={CAMERA_CUTS}
          actorKeyframes={ACTOR_KEYFRAMES}
          showCompassBackdrop={false}
        >
          <HmkActorRigV2 keyframes={ACTOR_KEYFRAMES} audioEnvelope={AUDIO_ENVELOPE} scale={0.1} />
        </HmkSceneStageV2>
      )}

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
            audioEnvelope={AUDIO_ENVELOPE}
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
        fps={EP12_FPS}
        leadFrames={LEAD_FRAMES}
      />

      <HmkTherapeuticRescuer
        question="کی یاد گرفتی اگه حقتو بخوای، زیادی هستی؟"
        startFrame={rescuerStart}
        endFrame={rescuerEnd}
        badgeLabel="سوال نجات"
        top={195}
        theme="v34_editorial"
      />

      <HmkCaptionTrack
        cues={CAPTION_CUES}
        audioEnvelope={AUDIO_ENVELOPE}
        theme="v34_editorial"
      />

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 5,
          width: `${(frame / EP12_TOTAL_FRAMES) * 100}%`,
          background: V34_PALETTE.terracotta,
        }}
      />
    </AbsoluteFill>
  );
};

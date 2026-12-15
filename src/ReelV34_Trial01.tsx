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
import envData from "./ep_v34_trial_env.json";

export const V34_FPS = 30;
export const V34_TOTAL_FRAMES = 1260;
const LEAD_FRAMES = 5;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, V34_TOTAL_FRAMES),
];

const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.72 },
  { frame: 140, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 4, handPose: "open", heartGlow: 0.78 },
  { frame: 310, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: -5, handPose: "reach", heartGlow: 0.85 },
  { frame: 640, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 6, handPose: "temple", heartGlow: 0.56 },
  { frame: 910, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.82 },
  { frame: 1020, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.96 },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 2.8, text: "یه بار دقت کردی وقتی می‌خوای بگی «نه»،" },
  { startSec: 2.85, endSec: 5.4, text: "یهو ده خط دلیل و بهونه ردیف می‌کنی؟" },
  { startSec: 5.45, endSec: 8.4, text: "فکر می‌کنی داری مودبانه توضیح می‌دی،" },
  { startSec: 8.45, endSec: 11.2, text: "ولی در واقع داری برایِ «نه» گفتنت اجازه می‌گیری!" },
  { startSec: 11.25, endSec: 14.3, text: "به این می‌گن «تلهٔ توضیحِ اضافه»؛" },
  { startSec: 14.35, endSec: 17.5, text: "فکر می‌کنی اگه قانعش نکنی، دوست‌داشتنی نیستی." },
  { startSec: 17.55, endSec: 20.6, text: "هر چی بیشتر توجیه می‌کنی، مرزت قابلِ مذاکره می‌شه." },
  { startSec: 20.65, endSec: 24.0, text: "مثالِ اول: خسته‌ای، ولی سه تا بهونه می‌چینی که ناراحت نشه." },
  { startSec: 24.05, endSec: 27.6, text: "مثالِ دوم: همکارت کارشو می‌ندازه گردنت و باز با خنده قبول می‌کنی." },
  { startSec: 27.65, endSec: 31.2, text: "مثالِ سوم: هم انرژی‌ت می‌ره، هم مرزت پشتِ تعارف گم می‌شه." },
  { startSec: 31.25, endSec: 33.4, text: "فقط این یه سوالو از خودت بپرس:" },
  { startSec: 33.45, endSec: 36.6, text: "اگه رابطه‌ای با یه «نهِ» محترمانه و بدونِ توضیح خراب بشه،" },
  { startSec: 36.65, endSec: 39.1, text: "واقعاً رابطه بوده یا معامله؟" },
  { startSec: 39.15, endSec: 40.5, text: "اگه می‌خوای پیجمو گم نکنی، فالو کن!" },
  { startSec: 40.55, endSec: 41.9, text: "راستی، دقت کردی وقتی می‌خوای بگی «نه»، چی می‌شه؟" },
];

const BEAT_CARDS: V34BeatCardSpec[] = [
  {
    startCue: 4,
    endCue: 6,
    badge: "تعریفِ تلهٔ توضیحِ اضافه",
    title: "توجیه کردن به جایِ مرزبندی",
    exampleText: "وقتی می‌ترسی با یک «نهِ» ساده، تایید یا محبتِ طرف مقابل رو از دست بدی",
    accent: V34_PALETTE.terracotta,
    leftPropLabel: "۱۰ خط بهونه",
    rightPropLabel: "مرزِ قابلِ مذاکره",
  },
  {
    startCue: 7,
    endCue: 7,
    badge: "مثال ۱ · تعارفِ پرهزینه",
    title: "سه تا بهونه برایِ یک «نمی‌رسم»",
    exampleText: "به جایِ گفتنِ «امشب خسته‌ام»، داستان می‌چینی تا ناراحت نشه",
    accent: V34_PALETTE.sageSlate,
  },
  {
    startCue: 8,
    endCue: 8,
    badge: "مثال ۲ · محیطِ کار",
    title: "لبخند زدن رویِ فشارِ اضافه",
    exampleText: "وظیفهٔ بقیه رو گردن می‌گیری تا آدمِ «خوب» بمونی",
    accent: V34_PALETTE.terracotta,
    leftPropLabel: "باشه، فقط این بار",
  },
  {
    startCue: 9,
    endCue: 9,
    badge: "مثال ۳ · فرسودگیِ پنهان",
    title: "انرژیِ رفته، توقعِ بیشتر",
    exampleText: "طرف مقابل مرزت رو نمی‌بینه و دفعهٔ بعد بیشتر توقع داره",
    accent: "#B94834",
  },
];

export const ReelV34_Trial01: React.FC = () => {
  const frame = useCurrentFrame();
  const rescuerStart = Math.round(CAPTION_CUES[11].startSec * V34_FPS) - LEAD_FRAMES;
  const rescuerEnd = Math.round(CAPTION_CUES[12].endSec * V34_FPS) + 2;

  return (
    <AbsoluteFill style={{ backgroundColor: V34_PALETTE.goldenCream }}>
      <style>{HMK_V2_FONT_CSS}</style>

      {/* V3 Engine Contract (camera grammar & rig telemetry) */}
      <HmkSceneStageV2
        cameraMode="gentle_drift"
        cameraCuts={CAMERA_CUTS}
        actorKeyframes={ACTOR_KEYFRAMES}
        showCompassBackdrop={false}
      >
        <div style={{ opacity: 0, width: 1, height: 1, overflow: "hidden", pointerEvents: "none" }}>
          <HmkActorRigV2 keyframes={ACTOR_KEYFRAMES} audioEnvelope={envData} scale={0.1} />
        </div>
      </HmkSceneStageV2>

      {/* V3+V4 Warm Papery Editorial Stage + Stylized Ink & Gold-Leaf Character */}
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
            audioEnvelope={envData}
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
        fps={V34_FPS}
        leadFrames={LEAD_FRAMES}
      />

      <HmkTherapeuticRescuer
        question="اگه رابطه‌ای با یه «نهِ» محترمانه و بدونِ توضیح خراب بشه، واقعاً رابطه بوده یا معامله؟"
        startFrame={rescuerStart}
        endFrame={rescuerEnd}
        badgeLabel="سوالِ نجات"
        top={195}
        theme="v34_editorial"
      />

      <HmkCaptionTrack
        cues={CAPTION_CUES}
        audioEnvelope={envData}
        theme="v34_editorial"
      />

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 5,
          width: `${(frame / V34_TOTAL_FRAMES) * 100}%`,
          background: V34_PALETTE.terracotta,
        }}
      />
    </AbsoluteFill>
  );
};

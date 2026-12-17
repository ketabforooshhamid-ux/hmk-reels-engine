// AUTO_SYNC_CUES_TO_AUDIO
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT_CSS } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep_v34_trial_env.json";

export const GPT6_FPS = 30;
export const GPT6_TOTAL_FRAMES = 1260;
const LEAD_FRAMES = 5;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, GPT6_TOTAL_FRAMES),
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

export const ReelGPT6HumanTensionTrial: React.FC = () => {
  const frame = useCurrentFrame();
  const rescuerStart = Math.round(CAPTION_CUES[11].startSec * GPT6_FPS) - LEAD_FRAMES;
  const rescuerEnd = Math.round(CAPTION_CUES[12].endSec * GPT6_FPS) + 2;

  return (
    <AbsoluteFill style={{ backgroundColor: "#060913", overflow: "hidden" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraMode="gentle_drift"
        cameraCuts={CAMERA_CUTS}
        actorKeyframes={ACTOR_KEYFRAMES}
        showCompassBackdrop={false}
      >
        <HmkActorRigV2
          keyframes={ACTOR_KEYFRAMES}
          audioEnvelope={envData}
          scale={0.86}
          showOrbitals={false}
        />
      </HmkSceneStageV2>

      {/* One tactile prop: the stack of reasons that slowly collapses. */}
      <div style={{
        position: "absolute", top: 300, left: 105, right: 105,
        padding: "24px 30px", borderRadius: 24,
        background: "rgba(15, 23, 42, 0.82)",
        border: "1px solid rgba(251, 113, 133, 0.42)",
        boxShadow: "0 18px 70px rgba(0,0,0,0.38)",
        color: "#F8FAFC", textAlign: "center",
        opacity: interpolate(frame, [560, 590, 820, 850], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        transform: `translateY(${interpolate(frame, [560, 610, 820, 850], [24, 0, 0, -12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
      }}>
        <div style={{ fontFamily: "'VazirmatnLocal', sans-serif", fontSize: 28, color: "#FDA4AF", fontWeight: 700 }}>۱۰ خط دلیل</div>
        <div style={{ height: 2, margin: "12px auto", width: 110, background: "#FB7185" }} />
        <div style={{ fontFamily: "'VazirmatnLocal', sans-serif", fontSize: 22, color: "#CBD5E1" }}>برای یک «نه» ساده</div>
      </div>

      <HmkBrandSignatureHook
        brandText="HAMIDHMK.IR"
        accentChars={5}
        hookFrames={42}
        outroFrames={36}
        theme="dark"
      />

      <HmkTherapeuticRescuer
        question="اگه رابطه‌ای با یه «نهِ» محترمانه و بدونِ توضیح خراب بشه، واقعاً رابطه بوده یا معامله؟"
        startFrame={rescuerStart}
        endFrame={rescuerEnd}
        badgeLabel="سوالِ نجات"
        top={195}
        theme="dark"
      />

      <HmkCaptionTrack
        cues={CAPTION_CUES}
        audioEnvelope={envData}
        theme="dark"
      />

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 5,
          width: `${(frame / GPT6_TOTAL_FRAMES) * 100}%`,
          background: "#FB7185",
        }}
      />
    </AbsoluteFill>
  );
};

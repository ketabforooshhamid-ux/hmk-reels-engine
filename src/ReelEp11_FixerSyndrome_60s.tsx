import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT_CSS } from "./HmkKineticTypeV2";
import {
  CameraCut,
  HmkSceneStageV2,
  NARRATIVE_CAMERA,
} from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep11_fixer_syndrome_env.json";

export const EP11_FPS = 30;
export const EP11_TOTAL_FRAMES = 1499;
const LEAD_FRAMES = 5;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, EP11_TOTAL_FRAMES),
];

// V3.1: Character stays centered on the floor ring (stageX: 0, stageY: 0), large (scale: 0.88)
const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.76 },
  { frame: 176, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 4, handPose: "open", heartGlow: 0.78 },
  { frame: 364, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: -6, handPose: "reach", heartGlow: 0.72 },
  { frame: 452, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 8, handPose: "reach", heartGlow: 0.85 },
  { frame: 853, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "temple", heartGlow: 0.42 },
  { frame: 1235, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.76 },
  { frame: 1318, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.94 },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 1.92, text: "اینه که تو عاشقِ خودِ اون آدم نشدی؛" },
  { startSec: 2.0, endSec: 5.49, text: "عاشقِ نسخهٔ خیالی‌ای شدی که تو ذهنت ازش ساختی!" },
  { startSec: 5.88, endSec: 10.22, text: "به خودت می‌گی: «الان زخم خورده، اگه من بیشتر محبت کنم، درست می‌شه.»" },
  { startSec: 10.27, endSec: 12.06, text: "ولی نمی‌فهمی داری با پتانسیلش زندگی می‌کنی، نه با خودش!" },
  { startSec: 12.12, endSec: 15.02, text: "به این تله می‌گن سندرمِ «من درستش می‌کنم»!" },
  { startSec: 15.07, endSec: 17.65, text: "مثالِ اوّل: جلویِ بقیه کوچیکت می‌کنه، بعد تو می‌گی:" },
  { startSec: 17.98, endSec: 21.38, text: "«تقصیرش نیست، تو بچگی محبت ندیده!»" },
  { startSec: 21.43, endSec: 24.11, text: "مثالِ دوّم: ماه‌هاست قول می‌ده تغییر کنه و هیچ قدمی برنمی‌داره،" },
  { startSec: 24.4, endSec: 28.1, text: "ولی تو هنوز منتظرِ اون آدمِ خوبِ تویِ ذهنتی." },
  { startSec: 28.45, endSec: 32.03, text: "مثالِ سوّم: همهٔ انرژیتو می‌ذاری حالشو خوب کنی،" },
  { startSec: 32.11, endSec: 36.25, text: "اما وقتی خودت می‌شکنی، اصلاً بلد نیست کنارت وایسه." },
  { startSec: 36.35, endSec: 39.52, text: "تهش یهو به خودت میای و می‌بینی اون هنوز همونه،" },
  { startSec: 39.92, endSec: 40.85, text: "ولی تو دیگه از خودت چیزی نمونده!" },
  { startSec: 41.18, endSec: 43.55, text: "فقط این یه سوالو از خودت بپرس:" },
  { startSec: 43.94, endSec: 46.78, text: "اگه همین آدم تا پنج سالِ دیگه ذره‌ای تغییر نکنه،" },
  { startSec: 46.83, endSec: 47.99, text: "بازم حاضری باهاش بمونی؟" },
  { startSec: 48.07, endSec: 48.89, text: "اگه می‌خوای پیجمو گم نکنی، فالو کن!" },
  { startSec: 48.93, endSec: 49.98, text: "راستی، می‌دونی خطرناک‌ترین توهمِ اولِ رابطه چیه؟" },
];

interface BeatCardSpec {
  startCue: number;
  endCue: number;
  badge: string;
  title: string;
  exampleText: string;
  accent: string;
  sideOrbitalLeft?: string;
  sideOrbitalRight?: string;
}

const BEAT_CARDS: BeatCardSpec[] = [
  {
    startCue: 4,
    endCue: 4,
    badge: "تعریفِ سندرمِ «من درستش می‌کنم»",
    title: "عاشقِ پتانسیل، نه واقعیت",
    exampleText: "فکر می‌کنی با محبتِ بیشتر، زخم‌هاشو درمان می‌کنی و تغییرش می‌دی",
    accent: "#FBBF24",
  },
  {
    startCue: 5,
    endCue: 6,
    badge: "مثال ۱ · توجیهِ بی‌احترامی",
    title: "کوچیک کردن و بهانه آوردن",
    exampleText: "جلویِ بقیه کوچیکت می‌کنه، ولی تو زخمِ بچگیشو بهونه می‌کنی",
    accent: "#F59E0B",
  },
  {
    startCue: 7,
    endCue: 8,
    badge: "مثال ۲ · وعده‌هایِ توخالی",
    title: "قولِ تغییر بدونِ اقدام",
    exampleText: "ماه‌هاست فقط قول می‌ده، ولی تو هنوز منتظرِ نسخهٔ خیالی‌اش هستی",
    accent: "#FB923C",
    sideOrbitalLeft: "وعدهٔ تغییر",
    sideOrbitalRight: "توقفِ در انتظار",
  },
  {
    startCue: 9,
    endCue: 10,
    badge: "مثال ۳ · رابطهٔ یک‌طرفه",
    title: "دادنِ همهٔ انرژی، گرفتنِ هیچ",
    exampleText: "تکیه‌گاهش می‌شی، اما وقتی خودت می‌شکنی اصلاً بلد نیست کنارت وایسه",
    accent: "#EF4444",
  },
];

const FixerSyndromeExampleStage: React.FC = () => {
  const frame = useCurrentFrame();

  const resolvedCards = BEAT_CARDS.map((card) => {
    const startFrame = Math.max(
      0,
      Math.round(CAPTION_CUES[card.startCue].startSec * EP11_FPS) - LEAD_FRAMES
    );
    const endFrame = Math.round(CAPTION_CUES[card.endCue].endSec * EP11_FPS) - 2;
    return { ...card, startFrame, endFrame };
  });

  const active = resolvedCards.find(
    (c) => frame >= c.startFrame && frame <= c.endFrame
  );
  if (!active) return null;

  const local = frame - active.startFrame;
  const span = active.endFrame - active.startFrame;
  const enter = interpolate(local, [0, 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const exit = interpolate(local, [span - 5, span], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(enter, exit);
  const slideY = interpolate(enter, [0, 1], [-14, 0]);

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity }}>
      {/* Top Safe-Zone Editorial Example Card (above actor head, zero overlap) */}
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: 192,
          left: 112,
          right: 112,
          transform: `translateY(${slideY}px)`,
          padding: "20px 26px",
          borderRadius: 22,
          background: "rgba(10, 16, 30, 0.86)",
          border: `1.5px solid ${active.accent}88`,
          boxShadow: `0 18px 44px rgba(0, 0, 0, 0.55), 0 0 28px ${active.accent}22`,
          fontFamily: "VazirmatnLocal, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "4px 14px",
            borderRadius: 999,
            background: `${active.accent}24`,
            border: `1px solid ${active.accent}66`,
            color: active.accent,
            fontSize: 22,
            fontWeight: 700,
            marginBottom: 10,
          }}
        >
          {active.badge}
        </div>
        <div
          style={{
            fontSize: 32,
            fontWeight: 800,
            color: "#F8FAFC",
            lineHeight: 1.35,
            marginBottom: 6,
          }}
        >
          {active.title}
        </div>
        <div
          style={{
            fontSize: 25,
            fontWeight: 500,
            color: "#CBD5E1",
            lineHeight: 1.45,
          }}
        >
          {active.exampleText}
        </div>
      </div>

      {/* Side Orbit Badges (strictly left/right of centered character, never overlapping) */}
      {active.sideOrbitalLeft && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 640,
            left: 48,
            padding: "10px 18px",
            borderRadius: 16,
            background: "rgba(251, 146, 60, 0.16)",
            border: "1px solid rgba(251, 146, 60, 0.55)",
            color: "#FED7AA",
            fontFamily: "VazirmatnLocal, system-ui, sans-serif",
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          {active.sideOrbitalLeft}
        </div>
      )}
      {active.sideOrbitalRight && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 710,
            right: 118,
            padding: "10px 18px",
            borderRadius: 16,
            background: "rgba(251, 146, 60, 0.16)",
            border: "1px solid rgba(251, 146, 60, 0.55)",
            color: "#FED7AA",
            fontFamily: "VazirmatnLocal, system-ui, sans-serif",
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          {active.sideOrbitalRight}
        </div>
      )}
    </div>
  );
};

export const ReelEp11_FixerSyndrome_60s: React.FC = () => {
  const frame = useCurrentFrame();
  const rescuerStart = Math.round(CAPTION_CUES[14].startSec * EP11_FPS) - LEAD_FRAMES;
  const rescuerEnd = Math.round(CAPTION_CUES[15].endSec * EP11_FPS) + 2;

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      {/* V3.1 Zero-Sudden-Zoom Stage with Centered Larger Character (scale: 0.88) */}
      <HmkSceneStageV2
        cameraMode="gentle_drift"
        cameraCuts={CAMERA_CUTS}
        actorKeyframes={ACTOR_KEYFRAMES}
      >
        <div
          style={{
            position: "absolute",
            left: 140,
            top: 177,
            width: 800,
            height: 1020,
            pointerEvents: "none",
          }}
        >
          <HmkActorRigV2
            keyframes={ACTOR_KEYFRAMES}
            audioEnvelope={envData}
            scale={0.88}
          />
        </div>
      </HmkSceneStageV2>

      {/* V3.1 Bold Brand Signature Hook (0-1.4s) & Seamless Loop Bookend (last 1.2s) */}
      <HmkBrandSignatureHook
        brandText="HAMIDHMK.IR"
        accentChars={5}
        hookFrames={42}
        outroFrames={36}
      />

      {/* Cue-Anchored Definition & 3 Real-World Example Cards (Zero Lag) */}
      <FixerSyndromeExampleStage />

      {/* V3.1 Therapeutic Anxiety-Rescuer: Strictly 1 Clinical Question above actor */}
      <HmkTherapeuticRescuer
        question="اگه همین آدم تا پنج سالِ دیگه ذره‌ای تغییر نکنه، بازم حاضری باهاش بمونی؟"
        startFrame={rescuerStart}
        endFrame={rescuerEnd}
        badgeLabel="سوالِ نجات"
        top={145}
      />

      {/* Mandatory Frame-1 Persian Subtitles */}
      <HmkCaptionTrack cues={CAPTION_CUES} audioEnvelope={envData} />

      {/* Subtle loop-ready progress hairline */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 4,
          width: `${(frame / EP11_TOTAL_FRAMES) * 100}%`,
          background: "rgba(251, 191, 36, 0.55)",
        }}
      />
    </AbsoluteFill>
  );
};

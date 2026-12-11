import React from "react";
import {
  AbsoluteFill,
  Composition,
  Easing,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import {
  CameraCut,
  HmkSceneStageV2,
  NARRATIVE_CAMERA,
  SceneLightSource,
} from "./HmkSceneStageV2";
import {
  DepthLayeredWord,
  HMK_V2_FONT,
  HMK_V2_FONT_CSS,
  HmkBrandBadgeV2,
  HmkHookBanner,
  HmkKineticCallout,
  MinimalLowerThird,
} from "./HmkKineticTypeV2";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import audioEnvelopeRaw from "./failure_shame_v2_audio_envelope.json";

const AUDIO_ENVELOPE: number[] = Array.isArray(audioEnvelopeRaw)
  ? (audioEnvelopeRaw as number[])
  : [];

const FPS = 30;
const DURATION_SEC = 57;
const TOTAL_FRAMES = DURATION_SEC * FPS; // 1710

const ACTOR_LEFT = 110;
const ACTOR_TOP = 390;

// Exact silencedetect timestamps of failure_shame_v2_tts_pre.wav (56.24s)
const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 1.83, text: "تو از شکست خوردن نترسیدی؛", emphasis: true },
  {
    startSec: 2.61,
    endSec: 5.29,
    text: "تو از آینه و شروعِ دوباره فرار می‌کنی.",
    emphasis: true,
  },
  {
    startSec: 6.34,
    endSec: 10.38,
    text: "یه لحظه از خودت بپرس: مگه اولین بارته یه نقشه جواب نمی‌ده؟",
    xOffsetPx: -18,
  },
  {
    startSec: 11.26,
    endSec: 12.47,
    text: "پس چرا این‌قدر بی‌حسی؟",
    emphasis: true,
    topPx: 295,
  },
  {
    startSec: 13.57,
    endSec: 17.79,
    text: "چون مغزت درست بعد از زمین خوردن، یه کلمه رو دزدکی عوض کرد.",
  },
  {
    startSec: 18.46,
    endSec: 20.79,
    text: "به‌جایِ اینکه بگه «این روش جواب نداد»،",
    emphasis: true,
  },
  {
    startSec: 21.02,
    endSec: 24.67,
    text: "توی گوشِت گفت: «من اصلاً آدمش نیستم؛ من بی‌عرضه‌ام».",
    emphasis: true,
  },
  {
    startSec: 25.91,
    endSec: 33.83,
    text: "وقتی نتیجهٔ یک آزمایش رو به هویتت گره می‌زنی، دوپامینِ شروع رو قطع می‌کنه؛",
  },
  {
    startSec: 34.65,
    endSec: 36.45,
    text: "بهت می‌گه قایم شو، دست نزن،",
    topPx: 275,
  },
  {
    startSec: 37.02,
    endSec: 38.36,
    text: "تا کسی نبینه بازم نشد.",
    topPx: 275,
  },
  {
    startSec: 39.35,
    endSec: 42.88,
    text: "اما صبر کن... کی گفته شکست یعنی تو کم باشی؟",
    emphasis: true,
    topPx: 260,
  },
  {
    startSec: 43.7,
    endSec: 47.64,
    text: "هیچ دانشمندی با خراب شدنِ یک آزمایش، اسمِ خودش رو خط نمی‌زنه.",
  },
  {
    startSec: 48.32,
    endSec: 51.44,
    text: "فقط روشِ این مرحله غلط بود، نه ریشهٔ تو.",
    emphasis: true,
  },
  {
    startSec: 52.39,
    endSec: 56.15,
    text: "برای شکستنِ این قفلِ ذهنی و شروعِ دوباره، عدد هفت رو کامنت کن.",
    emphasis: true,
  },
];

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 58),
  { ...NARRATIVE_CAMERA.overShoulderProp(58, 336, "right"), hardCut: true },
  { ...NARRATIVE_CAMERA.claustrophobicPressure(336, 765), hardCut: true },
  { ...NARRATIVE_CAMERA.explainingPan(765, 1040, -1), hardCut: true },
  { startFrame: 1040, endFrame: 1290, zoomFrom: 1.0, zoomTo: 1.0 },
  NARRATIVE_CAMERA.explainingPan(1290, 1450, 1),
  { ...NARRATIVE_CAMERA.lowAngleRelease(1450, TOTAL_FRAMES), hardCut: false },
];

// Blue ("numb") strictly reserved ONLY for rock-bottom numbness (frames 336..425)
const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  {
    frame: 0,
    emotion: "neutral",
    stageX: 0,
    stageY: 125,
    facingDeg: 0,
    handPose: "open",
    gazeX: 0,
    gazeY: 0,
  },
  {
    frame: 58,
    emotion: "anxious",
    stageX: -120,
    stageY: 132,
    facingDeg: 14,
    handPose: "temple",
    gazeX: 7,
    gazeY: 1,
  },
  {
    frame: 336,
    emotion: "numb",
    stageX: -105,
    stageY: 140,
    facingDeg: -8,
    handPose: "fist",
    gazeX: -4,
    gazeY: 4,
  },
  {
    frame: 425,
    emotion: "anxious",
    stageX: -125,
    stageY: 130,
    facingDeg: 16,
    handPose: "temple",
    gazeX: 8,
    gazeY: 2,
  },
  {
    frame: 765,
    emotion: "anxious",
    stageX: 115,
    stageY: 134,
    facingDeg: -14,
    handPose: "fist",
    gazeX: -7,
    gazeY: 2,
  },
  {
    frame: 1040,
    emotion: "explaining",
    stageX: 0,
    stageY: 130,
    facingDeg: 0,
    handPose: "open",
    gazeX: 0,
    gazeY: 0,
  },
  {
    frame: 1290,
    emotion: "explaining",
    stageX: -85,
    stageY: 128,
    facingDeg: 12,
    handPose: "reach",
    gazeX: 5,
    gazeY: -1,
  },
  {
    frame: 1450,
    emotion: "clarity",
    stageX: 0,
    stageY: 125,
    facingDeg: 0,
    handPose: "open",
    gazeX: 0,
    gazeY: -2,
  },
  {
    frame: TOTAL_FRAMES,
    emotion: "clarity",
    stageX: 0,
    stageY: 125,
    facingDeg: 0,
    handPose: "open",
    gazeX: 0,
    gazeY: 0,
  },
];

/** Pop-Out Kinetic Element Word synced to speech inside IG safe zone */
const PopOutWord: React.FC<{
  text: string;
  color: string;
  x: number;
  y: number;
  startFrame: number;
  endFrame: number;
}> = ({ text, color, x, y, startFrame, endFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < startFrame || frame >= endFrame) return null;

  const local = frame - startFrame;
  const dur = endFrame - startFrame;
  const pop = spring({
    frame: local,
    fps,
    config: { damping: 12, stiffness: 240, mass: 0.7 },
  });
  const fadeOut = interpolate(local, [Math.max(1, dur - 10), dur], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `scale(${0.65 + pop * 0.35}) translateY(${(1 - pop) * 18}px)`,
        opacity: pop * fadeOut,
        padding: "10px 22px",
        borderRadius: 16,
        background: "rgba(9, 13, 22, 0.86)",
        border: `2px solid ${color}`,
        boxShadow: `0 12px 28px rgba(0,0,0,0.72), 0 0 24px ${color}44`,
        fontFamily: HMK_V2_FONT,
        fontSize: 38,
        fontWeight: 900,
        color,
        zIndex: 32,
        pointerEvents: "none",
      }}
    >
      {text}
    </div>
  );
};

/** Visual Metaphor 1 (0-14s): Goal Progress Bar hitting 87% & Mirror Crack */
const GoalProgressCrackProp: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 18 || frame >= 405) return null;

  const op =
    interpolate(frame, [18, 36], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [385, 405], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const pct = interpolate(frame, [24, 58], [28, 87], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const cracked = frame >= 58;
  const shake = cracked && frame < 76 ? Math.sin(frame * 1.9) * 4 : 0;

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        left: 560 + shake,
        top: 340,
        width: 320,
        padding: "22px 24px",
        borderRadius: 22,
        background: "rgba(10, 15, 28, 0.84)",
        border: `2px solid ${cracked ? "rgba(239,68,68,0.75)" : "rgba(245,158,11,0.55)"}`,
        boxShadow: `0 16px 38px rgba(0,0,0,0.75), 0 0 32px ${cracked ? "rgba(239,68,68,0.28)" : "rgba(245,158,11,0.22)"}`,
        opacity: op,
        zIndex: 24,
        fontFamily: HMK_V2_FONT,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <span style={{ fontSize: 24, fontWeight: 700, color: "#E2E8F0" }}>مسیر هدف</span>
        <span style={{ fontSize: 28, fontWeight: 900, color: cracked ? "#EF4444" : "#FBBF24" }}>
          {Math.round(pct)}٪
        </span>
      </div>
      <div style={{ width: "100%", height: 16, borderRadius: 8, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            background: cracked ? "#EF4444" : "#F59E0B",
            borderRadius: 8,
          }}
        />
      </div>
      {cracked && (
        <div style={{ marginTop: 14, fontSize: 22, fontWeight: 700, color: "#FCA5A5", textAlign: "center" }}>
          توقفِ ناگهانی • ترکِ آینه
        </div>
      )}
    </div>
  );
};

/** Visual Metaphor 2 (13.5-25.5s): Brain swaps "Method Failed" -> "I'm Worthless" Stamp */
const WordSwapStampProp: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 405 || frame >= 765) return null;

  const op =
    interpolate(frame, [405, 422], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [745, 765], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const swapped = frame >= 560;
  const stampScale = swapped
    ? interpolate(frame, [560, 574], [1.28, 1.0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.8)),
      })
    : 1;

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        left: 530,
        top: 345,
        width: 355,
        padding: "24px",
        borderRadius: 22,
        background: "rgba(12, 16, 26, 0.88)",
        border: `2px solid ${swapped ? "rgba(239,68,68,0.82)" : "rgba(251,191,36,0.55)"}`,
        boxShadow: `0 18px 40px rgba(0,0,0,0.8), 0 0 36px ${swapped ? "rgba(239,68,68,0.34)" : "rgba(251,191,36,0.18)"}`,
        opacity: op,
        zIndex: 25,
        fontFamily: HMK_V2_FONT,
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      <div
        style={{
          fontSize: 26,
          fontWeight: 700,
          color: swapped ? "#64748B" : "#FDE68A",
          textDecoration: swapped ? "line-through" : "none",
          textAlign: "center",
        }}
      >
        «این روش جواب نداد»
      </div>
      {swapped && (
        <div
          style={{
            transform: `scale(${stampScale})`,
            padding: "12px 16px",
            borderRadius: 14,
            background: "rgba(127, 29, 29, 0.55)",
            border: "2px solid #EF4444",
            fontSize: 32,
            fontWeight: 900,
            color: "#FFFFFF",
            textAlign: "center",
          }}
        >
          «من بی‌عرضه‌ام!»
        </div>
      )}
    </div>
  );
};

/** Visual Metaphor 3 (25.5-34.6s): Dopamine Shutoff Gauge placed in LEFT open pocket */
const DopamineShutoffGaugeProp: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 765 || frame >= 1040) return null;

  const op =
    interpolate(frame, [765, 782], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [1020, 1040], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const level = interpolate(frame, [780, 930], [78, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        left: 70,
        top: 365,
        width: 310,
        padding: "22px",
        borderRadius: 22,
        background: "rgba(10, 15, 28, 0.86)",
        border: "2px solid rgba(239,68,68,0.68)",
        boxShadow: "0 18px 38px rgba(0,0,0,0.78), 0 0 30px rgba(239,68,68,0.24)",
        opacity: op,
        zIndex: 25,
        fontFamily: HMK_V2_FONT,
      }}
    >
      <div style={{ fontSize: 23, fontWeight: 700, color: "#FCA5A5", marginBottom: 10 }}>
        دوپامینِ شروع کردن
      </div>
      <div style={{ fontSize: 42, fontWeight: 900, color: "#FFFFFF", marginBottom: 12 }}>
        {Math.round(level)}٪
      </div>
      <div style={{ width: "100%", height: 18, borderRadius: 9, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
        <div
          style={{
            width: `${level}%`,
            height: "100%",
            background: "linear-gradient(90deg, #EF4444, #F59E0B)",
            borderRadius: 9,
          }}
        />
      </div>
      <div style={{ marginTop: 12, fontSize: 21, fontWeight: 600, color: "#CBD5E1" }}>
        حالتِ دفاعی: دست نزن!
      </div>
    </div>
  );
};

/** Visual Metaphor 4 (34.7-43s): Cutaway inside IG Safe Zone (Identity vs Experiment) */
const ShameVsRealityCutaway: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - 1040;
  const opacity =
    interpolate(local, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(local, [234, 250], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundColor: "#05070B",
        justifyContent: "center",
        alignItems: "center",
        paddingRight: 75,
        paddingLeft: 40,
        fontFamily: HMK_V2_FONT,
        direction: "rtl",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 830,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
        }}
      >
        <div style={{ fontSize: 32, fontWeight: 800, color: "#FBBF24" }}>
          تو یک دانشمندی، نه خودِ آزمایش
        </div>
        <div style={{ display: "flex", flexDirection: "row", gap: 22, width: "100%" }}>
          <div
            style={{
              flex: 1,
              background: "rgba(127, 29, 29, 0.28)",
              border: "2px solid rgba(239,68,68,0.7)",
              borderRadius: 24,
              padding: "28px 20px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 25, fontWeight: 700, color: "#FCA5A5", marginBottom: 12 }}>
              تلهٔ شرم
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#FFFFFF" }}>
              من کم هستم ❌
            </div>
          </div>
          <div
            style={{
              flex: 1,
              background: "rgba(15, 23, 42, 0.84)",
              border: "2px solid rgba(251,191,36,0.75)",
              borderRadius: 24,
              padding: "28px 20px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 25, fontWeight: 700, color: "#FDE68A", marginBottom: 12 }}>
              واقعیتِ مسیر
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#FFFFFF" }}>
              آزمایشِ ۱ ❌ ← ۲ 🔄
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Visual Metaphor 5 (43-57s): Mental Lock Breaking Open */
const MentalLockBreakProp: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 1290) return null;
  const op = interpolate(frame, [1290, 1310], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const unlocked = frame >= 1450;
  const ringR = unlocked ? 64 + ((frame - 1450) % 45) * 2.2 : 52;
  const ringOp = unlocked ? Math.max(0, 0.7 - ((frame - 1450) % 45) / 45) : 0.4;

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        left: 560,
        top: 350,
        width: 315,
        padding: "22px",
        borderRadius: 22,
        background: "rgba(10, 15, 28, 0.86)",
        border: `2px solid ${unlocked ? "#FBBF24" : "rgba(245,158,11,0.55)"}`,
        boxShadow: `0 18px 40px rgba(0,0,0,0.8), 0 0 34px rgba(251,191,36,${unlocked ? 0.35 : 0.16})`,
        opacity: op,
        zIndex: 25,
        fontFamily: HMK_V2_FONT,
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: 40, marginBottom: 6 }}>{unlocked ? "🔓" : "🔒"}</div>
      <div style={{ fontSize: 26, fontWeight: 900, color: unlocked ? "#FBBF24" : "#E2E8F0" }}>
        {unlocked ? "قفلِ ذهنی باز شد" : "روش غلط بود، نه تو"}
      </div>
      {unlocked && (
        <div
          style={{
            marginTop: 8,
            fontSize: 20,
            fontWeight: 700,
            color: "#FDE68A",
            opacity: 0.6 + ringOp * 0.4,
            transform: `scale(${0.98 + ringR * 0.0005})`,
          }}
        >
          شروعِ دوباره با آگاهی
        </div>
      )}
    </div>
  );
};

export const ReelFailureShame: React.FC = () => {
  const frame = useCurrentFrame();
  const isCutaway = frame >= 1040 && frame < 1290;

  // Dynamic Light Sources casting light & shadow onto actor & stage
  const lightSources: SceneLightSource[] = [];
  if (frame >= 18 && frame < 405) {
    lightSources.push({
      x: 720,
      y: 420,
      color: frame >= 58 ? "#EF4444" : "#F59E0B",
      intensity: frame >= 58 ? 0.85 : 0.65,
      radius: 440,
    });
  } else if (frame >= 405 && frame < 765) {
    lightSources.push({
      x: 705,
      y: 440,
      color: frame >= 560 ? "#EF4444" : "#F59E0B",
      intensity: frame >= 560 ? 0.95 : 0.6,
      radius: 480,
    });
  } else if (frame >= 765 && frame < 1040) {
    lightSources.push({
      x: 220,
      y: 460,
      color: "#EF4444",
      intensity: 0.78,
      radius: 440,
    });
  } else if (frame >= 1290) {
    lightSources.push({
      x: 715,
      y: 430,
      color: "#FBBF24",
      intensity: frame >= 1450 ? 0.92 : 0.62,
      radius: 500,
    });
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={CAMERA_CUTS}
        actorKeyframes={ACTOR_KEYFRAMES}
        lightSources={lightSources}
        backgroundLayer={
          <>
            <Sequence from={0} durationInFrames={58}>
              <DepthLayeredWord text="آینه؟" color="#F59E0B" y={600} />
            </Sequence>
            <Sequence from={58} durationInFrames={278}>
              <DepthLayeredWord text="فرار" color="#EF4444" y={590} />
            </Sequence>
            <Sequence from={336} durationInFrames={89}>
              <DepthLayeredWord text="بی‌حسی" color="#0EA5E9" y={590} />
            </Sequence>
            <Sequence from={425} durationInFrames={340}>
              <DepthLayeredWord text="برچسب" color="#EF4444" y={590} />
            </Sequence>
            <Sequence from={765} durationInFrames={275}>
              <DepthLayeredWord text="دوپامین" color="#F59E0B" y={590} />
            </Sequence>
            <Sequence from={1290} durationInFrames={TOTAL_FRAMES - 1290}>
              <DepthLayeredWord text="شروع" color="#FBBF24" y={585} />
            </Sequence>
          </>
        }
      >
        {/* Primary Actor (Illusion of Life Squash/Stretch/Overlap) */}
        <div
          style={{
            position: "absolute",
            left: ACTOR_LEFT,
            top: ACTOR_TOP,
            width: 800,
            height: 1020,
            pointerEvents: "none",
          }}
        >
          <HmkActorRigV2
            keyframes={ACTOR_KEYFRAMES}
            audioEnvelope={AUDIO_ENVELOPE}
            scale={1}
          />
        </div>

        {/* Scenario-Specific Motion Graphic Storytelling Props */}
        <GoalProgressCrackProp />
        <WordSwapStampProp />
        <DopamineShutoffGaugeProp />
        <MentalLockBreakProp />
      </HmkSceneStageV2>

      {/* Editorial Cutaway inside IG Safe Zone */}
      {isCutaway && (
        <Sequence from={1040} durationInFrames={250}>
          <ShameVsRealityCutaway />
        </Sequence>
      )}

      {/* Top Hook Banner (0-2.5s) */}
      <Sequence from={0} durationInFrames={76}>
        <HmkHookBanner
          headline="چرا از شروعِ دوباره فرار می‌کنی؟"
          accentWord="شروعِ دوباره"
          subline="مشکل شکست نیست؛ قصهٔ توی سرته"
          accentColor="#F59E0B"
          durationInFrames={76}
        />
      </Sequence>

      {/* Pop-Out Element Words Synced to Speech (Strictly IG Safe Zone) */}
      <PopOutWord text="آینه" color="#F59E0B" x={620} y={565} startFrame={95} endFrame={165} />
      <PopOutWord text="بی‌حسی؟" color="#0EA5E9" x={580} y={565} startFrame={338} endFrame={405} />
      <PopOutWord text="بی‌عرضه‌ام" color="#EF4444" x={560} y={585} startFrame={660} endFrame={755} />
      <PopOutWord text="قطعِ دوپامین" color="#F59E0B" x={85} y={660} startFrame={860} endFrame={1010} />
      <PopOutWord text="نه ریشهٔ تو" color="#FBBF24" x={580} y={590} startFrame={1460} endFrame={1560} />

      {/* CTA Kinetic Callout inside IG Safe Zone */}
      <Sequence from={1570} durationInFrames={TOTAL_FRAMES - 1570}>
        <HmkKineticCallout
          title="عدد ۷ رو کامنت کن"
          subtitle="برای شکستنِ قفلِ ذهنی و شروعِ دوباره"
          placement="upper-left"
          accentColor="#FBBF24"
          topPx={235}
          durationInFrames={TOTAL_FRAMES - 1570}
        />
      </Sequence>

      <HmkBrandBadgeV2 />
      <MinimalLowerThird title="تلهٔ شرم بعد از شکست • محور ۲" />
      <HmkCaptionTrack cues={CAPTION_CUES} audioEnvelope={AUDIO_ENVELOPE} bottomOffsetPx={445} />
    </AbsoluteFill>
  );
};

export const ReelFailureShameRoot: React.FC = () => (
  <Composition
    id="Reel-FailureShame-60s"
    component={ReelFailureShame}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={1080}
    height={1920}
  />
);

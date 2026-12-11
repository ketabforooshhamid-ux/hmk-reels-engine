import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import {
  CameraCut,
  HmkSceneStageV2,
  NARRATIVE_CAMERA,
} from "./HmkSceneStageV2";
import {
  HMK_V2_FONT_CSS,
  HmkBrandBadgeV2,
  HmkKineticCallout,
} from "./HmkKineticTypeV2";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";

export const EP4_FPS = 30;
export const EP4_DURATION_SEC = 57;
export const EP4_TOTAL_FRAMES = EP4_DURATION_SEC * EP4_FPS; // 1710

// Synced directly to silencedetect timestamps of ep4_ghosting_vo.wav (56.12s)
const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 2.25, text: "چرا وقتی کسی یه‌دفعه ناپدید می‌شه،", emphasis: true },
  { startSec: 2.54, endSec: 3.69, text: "مغزت ولش نمی‌کنه؟" },
  { startSec: 4.57, endSec: 7.98, text: "یه پیام می‌فرستی، سه تا نقطه‌ی تایپ ظاهر می‌شه و قطع می‌شه.", emphasis: true },
  { startSec: 8.37, endSec: 9.29, text: "نه جوابی، نه خداحافظی‌ای." },
  { startSec: 10.07, endSec: 11.88, text: "همه‌چی تو اوجِ ابهام یخ می‌زنه" },
  { startSec: 12.53, endSec: 14.75, text: "و قلبت می‌مونه وسطِ یه سوالِ بی‌جواب.", emphasis: true },
  { startSec: 15.07, endSec: 17.43, text: "توی روان‌شناسی به این می‌گن اثر زیگارنیک؛", emphasis: true },
  { startSec: 18.29, endSec: 20.84, text: "مغز ما رابطه‌های نیمه‌تموم رو، بیشتر از رابطه‌های تموم‌شده یادش می‌مونه." },
  { startSec: 21.49, endSec: 23.74, text: "اون سکوت، برای مغز تو یعنی یه پرونده‌ی باز؛", emphasis: true },
  { startSec: 24.0, endSec: 26.71, text: "برای همین فکرت تنگ می‌شه، اضطرابت بالا می‌ره" },
  { startSec: 27.25, endSec: 30.47, text: "و هی گوشی رو چک می‌کنی." },
  { startSec: 30.96, endSec: 35.58, text: "اما حقیقت اینه: سکوتِ اون آدم، خودش یه جوابِ کامله.", emphasis: true },
  { startSec: 36.39, endSec: 38.77, text: "تو دنبالِ اون آدم نیستی،" },
  { startSec: 39.08, endSec: 42.34, text: "فقط می‌خوای این حلقه‌ی باز توی ذهنت بسته شه.", emphasis: true },
  { startSec: 42.64, endSec: 45.36, text: "وقتی خودت نقطه بذاری، فضا دوباره باز می‌شه" },
  { startSec: 46.15, endSec: 50.82, text: "و ذهنت آروم می‌گیره." },
  { startSec: 51.79, endSec: 56.12, text: "برای دریافت چک‌لیست بستن رابطه‌های نیمه‌تموم، عدد «۴» رو کامنت کن.", emphasis: true },
];

// Story-driven Narrative Cinematography
const CAMERA_CUTS: CameraCut[] = [
  // Act 1 (0 - 4.5s): Steady intimate lock in dark cosmic void
  NARRATIVE_CAMERA.hookLock(0, 135),
  // Act 2 (4.5s - 15.0s): Slow downward weight & isolation push as hope freezes
  NARRATIVE_CAMERA.downcastWeight(135, 450),
  // Act 3 (15.0s - 31.0s): Claustrophobic tight punch-in + Dutch tilt (Zeigarnik pressure)
  NARRATIVE_CAMERA.claustrophobicPressure(450, 930),
  // Act 4A (31.0s - 42.6s): Reframing pan tracking actor turn & hand gestures
  NARRATIVE_CAMERA.explainingPan(930, 1278, 1),
  // Act 4B (42.6s - 57.0s): Wide pull-back opening negative space & calm release
  NARRATIVE_CAMERA.clarityRelease(1278, EP4_TOTAL_FRAMES),
];

// V2.4 Illusion-of-Life Actor Keyframes
// Color Lock: neutral=slate, depressed=deep blue + dim hollow heart, anxious=red, explaining/clarity=yellow-gold
const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  // Act 1: Clean 0-3s neutral lock (grounded on floor ripple, clear of top callouts)
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 140, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0, heartGlow: 0.72 },
  { frame: 135, emotion: "neutral", stageX: 0, stageY: 140, facingDeg: 4, handPose: "reach", gazeX: 8, gazeY: -4, heartGlow: 0.65 },
  // Act 2: Waiting for "..." bubble, then freezing into depressed blue downcast
  { frame: 225, emotion: "depressed", stageX: -12, stageY: 155, facingDeg: -8, handPose: "closed", gazeX: -4, gazeY: 10, heartGlow: 0.14 },
  { frame: 410, emotion: "depressed", stageX: -16, stageY: 162, facingDeg: -10, handPose: "closed", gazeX: -3, gazeY: 12, heartGlow: 0.12 },
  // Act 3: Zeigarnik anxiety (Red #EF4444 + tight orbital pressure + tremor)
  { frame: 455, emotion: "anxious", stageX: 14, stageY: 150, facingDeg: 10, handPose: "fist", gazeX: 9, gazeY: -3, heartGlow: 0.85 },
  { frame: 660, emotion: "anxious", stageX: -20, stageY: 152, facingDeg: -12, handPose: "reach", gazeX: -9, gazeY: -4, heartGlow: 0.92 },
  { frame: 880, emotion: "anxious", stageX: 10, stageY: 154, facingDeg: 6, handPose: "fist", gazeX: 7, gazeY: 2, heartGlow: 0.88 },
  // Act 4A: Explaining shift (Yellow/Gold + live conversational hand waves)
  { frame: 935, emotion: "explaining", stageX: 0, stageY: 140, facingDeg: 8, handPose: "open", gazeX: 4, gazeY: -2, heartGlow: 0.95 },
  { frame: 1120, emotion: "explaining", stageX: 12, stageY: 136, facingDeg: -6, handPose: "reach", gazeX: -4, gazeY: -2, heartGlow: 0.95 },
  // Act 4B: Clarity release (Yellow/Gold + open space + steady calm heart)
  { frame: 1278, emotion: "clarity", stageX: 0, stageY: 134, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: -1, heartGlow: 1.0 },
  { frame: EP4_TOTAL_FRAMES, emotion: "clarity", stageX: 0, stageY: 134, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0, heartGlow: 1.0 },
];

/** Literal Prop 1 (Act 2: 135-445f): Floating Chat Bubble "..." that freezes into empty dashed line */
const GhostingBubbleProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < 135 || frame > 445) return null;

  const enter = spring({ frame: frame - 135, fps, config: { damping: 14, stiffness: 180 } });
  const exit = interpolate(frame, [420, 445], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const isCutOff = frame >= 225;
  const floatY = Math.sin(frame * 0.08) * 6;

  return (
    <div
      style={{
        position: "absolute",
        top: 470,
        right: 95,
        width: 240,
        height: 112,
        borderRadius: 32,
        borderBottomRightRadius: 8,
        background: "rgba(15, 23, 42, 0.78)",
        border: `2.5px solid ${isCutOff ? "rgba(96, 165, 250, 0.45)" : "rgba(148, 163, 184, 0.6)"}`,
        boxShadow: isCutOff
          ? "0 14px 36px rgba(37, 99, 235, 0.25)"
          : "0 14px 36px rgba(0, 0, 0, 0.55)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        opacity: enter * exit,
        transform: `translateY(${floatY}px) scale(${interpolate(enter, [0, 1], [0.75, 1])})`,
        zIndex: 25,
      }}
    >
      {!isCutOff ? (
        [0, 1, 2].map((dot) => {
          const bounce = Math.sin((frame - 135) * 0.24 - dot * 1.1);
          return (
            <div
              key={dot}
              style={{
                width: 18,
                height: 18,
                borderRadius: "50%",
                background: "#E2E8F0",
                opacity: 0.45 + Math.max(0, bounce) * 0.55,
                transform: `translateY(${-Math.max(0, bounce) * 10}px)`,
              }}
            />
          );
        })
      ) : (
        <svg width="150" height="16" viewBox="0 0 150 16">
          <line
            x1="10"
            y1="8"
            x2="140"
            y2="8"
            stroke="#60A5FA"
            strokeWidth="4"
            strokeDasharray="12 12"
            strokeLinecap="round"
            opacity={0.75}
          />
        </svg>
      )}
    </div>
  );
};

/** Literal Prop 2 (Act 3 & 4: 455-1530f): Open Zeigarnik Loop that closes into calm gold circle */
const ZeigarnikLoopProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < 455 || frame > 1530) return null;

  const enter = spring({ frame: frame - 455, fps, config: { damping: 14, stiffness: 150 } });
  const exit = interpolate(frame, [1495, 1530], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Transition from Red (anxious) -> Gold (explaining/clarity)
  const isClarityPhase = frame >= 930;
  const closeProgress = interpolate(frame, [1278, 1345], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const ringColor = isClarityPhase ? "#FBBF24" : "#EF4444";
  const radius = 78;
  const circumference = 2 * Math.PI * radius; // ~490
  // Open loop = 75% filled (25% open gap); closed loop = 100% filled
  const filledFraction = interpolate(closeProgress, [0, 1], [0.74, 1.0]);
  const dashOffset = circumference * (1 - filledFraction);
  const pulseRot = isClarityPhase ? 0 : (frame - 455) * 0.9;
  const scale = interpolate(closeProgress, [0, 1], [1, 0.92]);

  return (
    <div
      style={{
        position: "absolute",
        top: 510,
        left: 95,
        width: 210,
        height: 210,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: enter * exit,
        transform: `scale(${interpolate(enter, [0, 1], [0.7, 1]) * scale})`,
        zIndex: 25,
      }}
    >
      <svg width="210" height="210" viewBox="0 0 210 210">
        {/* Subtle dashed ghost track */}
        <circle
          cx="105"
          cy="105"
          r={radius}
          fill="none"
          stroke={ringColor}
          strokeWidth="4"
          strokeDasharray="8 10"
          opacity={0.28}
        />
        {/* Active Zeigarnik arc */}
        <circle
          cx="105"
          cy="105"
          r={radius}
          fill="none"
          stroke={ringColor}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform={`rotate(${pulseRot - 45} 105 105)`}
          style={{
            filter: `drop-shadow(0 0 12px ${ringColor})`,
          }}
        />
        {/* Center symbol: anxious notification dot vs calm closed dot */}
        <circle
          cx="105"
          cy="105"
          r={isClarityPhase ? 10 : 12 + Math.sin(frame * 0.25) * 3}
          fill={ringColor}
          opacity={closeProgress > 0.9 ? 0.95 : 0.75}
        />
      </svg>
    </div>
  );
};

export const ReelGhostingV24_60s: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={CAMERA_CUTS}
        actorKeyframes={ACTOR_KEYFRAMES}
        showCompassBackdrop={true}
      >
        <HmkActorRigV2 keyframes={ACTOR_KEYFRAMES} />
        {/* Minimalist floating props in open negative space */}
        <GhostingBubbleProp />
        <ZeigarnikLoopProp />
      </HmkSceneStageV2>

      {/* V1 Signature Callouts (top-center, clean negative space above actor) */}
      <Sequence from={225} durationInFrames={195}>
        <HmkKineticCallout
          title="ابهامِ بی‌جواب"
          subtitle="نقطه‌چینِ تایپ قطع می‌شه، مغز قفل می‌شه"
          placement="top-center"
          accentColor="#60A5FA"
          durationInFrames={195}
        />
      </Sequence>

      <Sequence from={465} durationInFrames={250}>
        <HmkKineticCallout
          title="اثر زیگارنیک"
          subtitle="پرونده‌ی باز در ذهن = اضطرابِ مداوم"
          placement="top-center"
          accentColor="#EF4444"
          durationInFrames={250}
        />
      </Sequence>

      <Sequence from={945} durationInFrames={240}>
        <HmkKineticCallout
          title="سکوتِ او = جوابِ کامل"
          subtitle="حلقه‌ی باز رو خودت ببند"
          placement="top-center"
          accentColor="#FBBF24"
          durationInFrames={240}
        />
      </Sequence>

      <Sequence from={1545} durationInFrames={165}>
        <HmkKineticCallout
          title="عدد «۴» رو کامنت کن"
          subtitle="چک‌لیست بستن رابطه‌های نیمه‌تموم"
          placement="top-center"
          accentColor="#FBBF24"
          durationInFrames={165}
        />
      </Sequence>

      <HmkBrandBadgeV2 />
      <HmkCaptionTrack cues={CAPTION_CUES} />
    </AbsoluteFill>
  );
};

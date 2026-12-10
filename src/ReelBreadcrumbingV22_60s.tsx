import React from "react";
import {
  AbsoluteFill,
  Composition,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { CameraCut, HmkSceneStageV2 } from "./HmkSceneStageV2";
import {
  DepthLayeredWord,
  HMK_V2_FONT,
  HMK_V2_FONT_CSS,
  HookPunch,
  MinimalLowerThird,
  NegativeSpaceSlam,
} from "./HmkKineticTypeV2";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";

const FPS = 30;
const DURATION_SEC = 54;
const TOTAL_FRAMES = DURATION_SEC * FPS; // 1620

// Synced directly to silencedetect timestamps of ep3_vo.wav
const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.2, endSec: 3.05, text: "چرا کسی که ماهی یک‌بار یه پیامِ کوتاه می‌ده،", emphasis: true },
  { startSec: 3.35, endSec: 5.9, text: "بیشتر از آدمی که همیشه هست درگیرت می‌کنه؟" },
  { startSec: 6.65, endSec: 7.55, text: "این عشق نیست؛", emphasis: true },
  { startSec: 7.85, endSec: 10.25, text: "مغزت توی تله‌ی بردکرامبینگ افتاده." },
  { startSec: 10.85, endSec: 13.25, text: "بردکرامبینگ یعنی خرده‌نانِ توجه؛", emphasis: true },
  { startSec: 13.65, endSec: 15.55, text: "درست وقتی داری سرد می‌شی و می‌ری،" },
  { startSec: 15.85, endSec: 18.45, text: "یه لایک، یا یه «دلم برات تنگ شده»ی مبهم،" },
  { startSec: 18.6, endSec: 20.45, text: "یا یه قرارِ نصفه‌نیمه می‌ندازه جلوت." },
  { startSec: 21.05, endSec: 25.25, text: "مغز ما روی پاداشِ نامنظم مثل دستگاهِ قمار واکنش نشون می‌ده؛", emphasis: true },
  { startSec: 25.8, endSec: 28.0, text: "دوپامینِ انتظارِ خرده‌نانِ بعدی،" },
  { startSec: 28.2, endSec: 30.1, text: "از خودِ عشقِ امن قوی‌تره.", emphasis: true },
  { startSec: 30.5, endSec: 31.85, text: "برای همین به خودِ آدم نه،" },
  { startSec: 32.1, endSec: 35.05, text: "به چرخه‌ی انتظار و امیدِ بعدی معتاد می‌شی." },
  { startSec: 35.6, endSec: 37.9, text: "اما تو گرسنه‌ی توجهِ قطره‌چکانی نیستی؛", emphasis: true },
  { startSec: 38.35, endSec: 40.6, text: "فقط به کسی عادت کردی که بلد نیست بمونه." },
  { startSec: 41.1, endSec: 43.1, text: "وقتی دستت رو از خرده‌نان‌ها بکشی،", emphasis: true },
  { startSec: 43.35, endSec: 45.7, text: "جا برای یک رابطه‌ی واقعی باز می‌شه." },
  { startSec: 46.3, endSec: 47.5, text: "اگه تجربه‌اش رو داشتی،" },
  { startSec: 47.7, endSec: 49.0, text: "عدد «۱» رو کامنت کن", emphasis: true },
  { startSec: 49.15, endSec: 52.1, text: "تا چک‌لیست خروج از تله‌ی رابطه برات ارسال بشه." },
];

// 60%+ negative space: glassWallGap kept wide (900) so zero claustrophobic clutter
const CAMERA_CUTS: CameraCut[] = [
  // 0 - 3.2s: Clean ECU Heart + Brow + Gaze lock
  { startFrame: 0, endFrame: 96, zoomFrom: 1.48, zoomTo: 1.56, panYFrom: 75, panYTo: 85, glassWallGap: 900 },
  // 3.2 - 10.2s: Wide Blocking (first crumb chase + crimson snap)
  { startFrame: 96, endFrame: 306, zoomFrom: 0.96, zoomTo: 1.0, panXFrom: 0, panXTo: -25, panYFrom: 0, panYTo: 0, glassWallGap: 900 },
  // 10.2 - 17.0s: 3/4 Corridor chase
  { startFrame: 306, endFrame: 510, zoomFrom: 1.12, zoomTo: 1.2, panXFrom: -20, panXTo: 30, tiltDeg: -1.5, glassWallGap: 900 },
  // 17.0 - 21.0s: ECU Heart/Hands empty grasp
  { startFrame: 510, endFrame: 630, zoomFrom: 1.42, zoomTo: 1.5, panYFrom: 45, panYTo: 55, glassWallGap: 900 },
  // 21.0 - 35.6s: Editorial Cutaway (Dopamine Slot Machine)
  { startFrame: 630, endFrame: 1068, zoomFrom: 1.0, zoomTo: 1.0, glassWallGap: 900 },
  // 35.6 - 41.1s: 3/4 Pivot (stops reaching)
  { startFrame: 1068, endFrame: 1234, zoomFrom: 1.08, zoomTo: 1.02, panXFrom: 25, panXTo: 0, glassWallGap: 900 },
  // 41.1 - 50.5s: Low-Angle Clarity Reveal
  { startFrame: 1234, endFrame: 1515, zoomFrom: 1.02, zoomTo: 0.94, panYFrom: 20, panYTo: 0, glassWallGap: 900 },
  // 50.5 - 54.0s: Centered Signature
  { startFrame: 1515, endFrame: TOTAL_FRAMES, zoomFrom: 0.94, zoomTo: 0.92, glassWallGap: 900 },
];

const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "depressed", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: -4 },
  { frame: 43, emotion: "explaining", stageX: 0, stageY: -12, facingDeg: 4, handPose: "reach", gazeX: 2, gazeY: -6 },
  { frame: 96, emotion: "anxious", stageX: -60, stageY: 10, facingDeg: 10, handPose: "reach", gazeX: 6, gazeY: -5 },
  { frame: 145, emotion: "anxious", stageX: 40, stageY: -18, facingDeg: 14, handPose: "reach", gazeX: 8, gazeY: -6 },
  { frame: 201, emotion: "anxious", stageX: 20, stageY: 8, facingDeg: 6, handPose: "fist", gazeX: -4, gazeY: 2 },
  { frame: 327, emotion: "anxious", stageX: 110, stageY: -15, facingDeg: 18, handPose: "reach", gazeX: 10, gazeY: -5 },
  { frame: 476, emotion: "anxious", stageX: -80, stageY: 5, facingDeg: -16, handPose: "reach", gazeX: -9, gazeY: -5 },
  { frame: 520, emotion: "anxious", stageX: 0, stageY: 10, facingDeg: 0, handPose: "fist", gazeX: 0, gazeY: 2 },
  { frame: 1068, emotion: "explaining", stageX: 20, stageY: 0, facingDeg: 8, handPose: "reach", gazeX: 4, gazeY: -4 },
  { frame: 1165, emotion: "explaining", stageX: 0, stageY: 6, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0 },
  { frame: 1234, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: -1 },
  { frame: TOTAL_FRAMES, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0 },
];

/** Illusion of Life physics: Anticipation (3f dip) + Squash & Stretch + Spring Recoil on key hits */
function computeIllusionPhysics(frame: number, fps: number) {
  const hitFrames = [43, 145, 201, 327, 476, 1234];
  let scaleX = 1;
  let scaleY = 1;
  let offsetY = 0;

  for (const hit of hitFrames) {
    const dt = frame - hit;
    // 4-frame Anticipation right before hit
    if (dt >= -4 && dt < 0) {
      const p = (dt + 4) / 4;
      scaleY = 1 - 0.06 * p;
      scaleX = 1 + 0.05 * p;
      offsetY = 14 * p;
    } else if (dt >= 0 && dt <= 22) {
      // Squash on impact + spring overshoot recoil
      const rec = spring({ frame: dt, fps, config: { damping: 9, stiffness: 240, mass: 0.7 } });
      const impact = Math.exp(-dt * 0.25);
      scaleY = 1 + 0.09 * impact - 0.04 * (1 - rec);
      scaleX = 1 - 0.07 * impact + 0.03 * (1 - rec);
      offsetY = -18 * impact;
    }
  }
  return { scaleX, scaleY, offsetY };
}

/** Single glowing crumb prop dropping cleanly from dark void */
const GlowingCrumb: React.FC<{
  dropFrame: number;
  catchFrame: number;
  targetX: number;
  targetY: number;
  ignored?: boolean;
}> = ({ dropFrame, catchFrame, targetX, targetY, ignored = false }) => {
  const frame = useCurrentFrame();
  if (frame < dropFrame || frame > catchFrame + 18) return null;

  const progress = interpolate(frame, [dropFrame, catchFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const y = interpolate(progress, [0, 1], [160, targetY]);
  const x = targetX + Math.sin(progress * Math.PI * 2) * 14;

  const fadeOut = ignored
    ? interpolate(frame, [catchFrame, catchFrame + 18], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : interpolate(frame, [catchFrame - 2, catchFrame + 8], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <g opacity={fadeOut}>
      <circle cx={x} cy={y} r={22} fill="#FBBF24" opacity={0.18} />
      <circle cx={x} cy={y} r={8} fill="#FBBF24" />
      <circle cx={x} cy={y} r={3.5} fill="#FFFBEB" />
    </g>
  );
};

/** Editorial Graphic Cutaway (21.0s - 35.6s): Steady Love vs Breadcrumbing Dopamine Spike */
const DopamineSlotCutaway: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - 630;
  const opacity =
    interpolate(local, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(local, [420, 438], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const spikeProgress = interpolate(local, [110, 180], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const spikeGlow = Math.sin(local * 0.25) * 0.25 + 0.75;

  return (
    <AbsoluteFill
      style={{
        background: "#070B14",
        opacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 80px",
      }}
    >
      <style>{HMK_V2_FONT_CSS}</style>
      <svg viewBox="0 0 920 760" width={920} height={760}>
        {/* Top Row: Predictable Safe Love */}
        <text
          x={860}
          y={110}
          textAnchor="end"
          fill="#FBBF24"
          fontSize={36}
          fontFamily={HMK_V2_FONT}
          fontWeight={700}
        >
          عشقِ امن و پایدار
        </text>
        <line x1={60} y1={210} x2={860} y2={210} stroke="rgba(251,191,36,0.18)" strokeWidth={2} />
        <path
          d="M 60 210 Q 260 198 460 210 T 860 210"
          fill="none"
          stroke="#FBBF24"
          strokeWidth={5}
          opacity={0.75}
        />

        {/* Bottom Row: Breadcrumbing Variable Reward */}
        <text
          x={860}
          y={410}
          textAnchor="end"
          fill="#EF4444"
          fontSize={36}
          fontFamily={HMK_V2_FONT}
          fontWeight={700}
        >
          تله‌ی بردکرامبینگ (پاداشِ نامنظم)
        </text>
        <line x1={60} y1={590} x2={860} y2={590} stroke="rgba(239,68,68,0.18)" strokeWidth={2} />
        <path
          d={`M 60 590 L 340 590 L 365 ${590 - 210 * spikeProgress} L 395 590 L 630 590 L 655 ${
            590 - 250 * spikeProgress
          } L 685 590 L 860 590`}
          fill="none"
          stroke="#EF4444"
          strokeWidth={6}
          strokeLinejoin="round"
        />
        {spikeProgress > 0.3 && (
          <>
            <circle cx={365} cy={590 - 210 * spikeProgress} r={16} fill="#FBBF24" opacity={spikeGlow * 0.4} />
            <circle cx={365} cy={590 - 210 * spikeProgress} r={7} fill="#FBBF24" />
            <circle cx={655} cy={590 - 250 * spikeProgress} r={20} fill="#FBBF24" opacity={spikeGlow * 0.45} />
            <circle cx={655} cy={590 - 250 * spikeProgress} r={8} fill="#FBBF24" />
          </>
        )}
      </svg>
    </AbsoluteFill>
  );
};

export const ReelBreadcrumbingV22_60s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isCutaway = frame >= 630 && frame < 1068;
  const physics = computeIllusionPhysics(frame, fps);

  // Crimson craving tether opacity (appears on snap at 201f, dissolves at 1234f)
  const tetherOpacity =
    frame < 201 || frame > 1270
      ? 0
      : interpolate(frame, [201, 215, 1234, 1270], [0, 0.72, 0.72, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // Final golden sun expansion in Act 4 (41.1s+)
  const sunScale =
    frame >= 1234
      ? spring({ frame: frame - 1234, fps, config: { damping: 14, stiffness: 80 } })
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#070B14" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      {!isCutaway ? (
        <HmkSceneStageV2
          cameraCuts={CAMERA_CUTS}
          actorKeyframes={ACTOR_KEYFRAMES}
          backgroundLayer={
            frame >= 201 && frame < 306 ? (
              <DepthLayeredWord word="تله‌ی ذهن" color="#EF4444" />
            ) : frame >= 1234 && frame < 1400 ? (
              <DepthLayeredWord word="رهایی" color="#FBBF24" />
            ) : undefined
          }
        >
          {/* Single Primary Metaphor Layer (60%+ dark negative space) */}
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
          >
            {/* Sequential single golden crumbs */}
            <GlowingCrumb dropFrame={12} catchFrame={43} targetX={540} targetY={430} />
            <GlowingCrumb dropFrame={110} catchFrame={145} targetX={585} targetY={420} />
            <GlowingCrumb dropFrame={295} catchFrame={327} targetX={650} targetY={410} />
            <GlowingCrumb dropFrame={445} catchFrame={476} targetX={460} targetY={420} />
            <GlowingCrumb dropFrame={1110} catchFrame={1165} targetX={540} targetY={420} ignored />

            {/* Thin crimson craving tether opacity (opacity) */}
            {tetherOpacity > 0 && (
              <line
                x1={540}
                y1={465}
                x2={540 + Math.sin(frame * 0.14) * 18}
                y2={120}
                stroke="#EF4444"
                strokeWidth={3}
                strokeDasharray="10 10"
                opacity={tetherOpacity}
              />
            )}

            {/* Golden Clarity Sun behind heart in Act 4 */}
            {sunScale > 0 && (
              <g opacity={sunScale * 0.35}>
                <circle cx={540} cy={465} r={140 * sunScale} fill="#FBBF24" />
                <circle cx={540} cy={465} r={240 * sunScale} fill="none" stroke="#FBBF24" strokeWidth={2} />
              </g>
            )}
          </svg>

          {/* Actor with Illusion of Life Anticipation + Squash/Recoil */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              transformOrigin: "540px 610px",
              transform: `translateY(${physics.offsetY}px) scale(${physics.scaleX}, ${physics.scaleY})`,
            }}
          >
            <HmkActorRigV2 keyframes={ACTOR_KEYFRAMES} />
          </div>
        </HmkSceneStageV2>
      ) : (
        <DopamineSlotCutaway />
      )}

      {/* Sparse 1-3 word kinetic beats ONLY on climax moments */}
      {frame >= 201 && frame < 280 && (
        <NegativeSpaceSlam
          word="این عشق نیست"
          x={580}
          y={540}
          color="#EF4444"
          durationInFrames={79}
        />
      )}

      {frame >= 770 && frame < 860 && (
        <HookPunch text="اعتیاد به انتظار" accentColor="#EF4444" durationInFrames={90} />
      )}

      {frame >= 1500 && (
        <MinimalLowerThird text="hamidhmk.ir  •  عدد ۱ را کامنت کن" />
      )}

      {/* Mandatory Final Persian Subtitles from Frame 1 */}
      <HmkCaptionTrack cues={CAPTION_CUES} fontFamily={HMK_V2_FONT} bottomOffsetPx={410} />
    </AbsoluteFill>
  );
};

export const ReelBreadcrumbingV22Root: React.FC = () => (
  <Composition
    id="Reel-Breadcrumbing-V22-60s"
    component={ReelBreadcrumbingV22_60s}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={1080}
    height={1920}
  />
);

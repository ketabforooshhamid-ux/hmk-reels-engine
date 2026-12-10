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
  { startSec: 10.85, endSec: 13.25, text: "بردکرامبینگ یعنی خرده‌نان توجه؛", emphasis: true },
  { startSec: 13.65, endSec: 15.55, text: "درست وقتی داری سرد می‌شی،" },
  { startSec: 15.85, endSec: 18.45, text: "یه لایک، یه «دلم برات تنگ شده» می‌فرسته" },
  { startSec: 18.6, endSec: 20.45, text: "یا یه قرار نصفه‌نیمه می‌ذاره." },
  { startSec: 21.05, endSec: 25.25, text: "مغز ما رابطه‌ی پایدار و امن رو عادی حساب می‌کنه؛", emphasis: true },
  { startSec: 25.8, endSec: 28.0, text: "دوپامینِ انتظارِ خرده‌نان بعدی،" },
  { startSec: 28.2, endSec: 30.1, text: "از خودِ امنیت قوی‌تره.", emphasis: true },
  { startSec: 30.5, endSec: 31.85, text: "برای همینه که عینِ" },
  { startSec: 32.1, endSec: 35.05, text: "به انتظار و امیدِ بعدی معتاد می‌شی." },
  { startSec: 35.6, endSec: 37.9, text: "اما تو گرفتارِ توجه قطره‌چکانی نیستی؛", emphasis: true },
  { startSec: 38.35, endSec: 40.6, text: "فقط به کسی عادت کردی که بلد نیست بمونه." },
  { startSec: 41.1, endSec: 43.1, text: "وقتی دست رو از خرده‌نان‌ها بکشی،", emphasis: true },
  { startSec: 43.35, endSec: 45.7, text: "جای خالیِ یک رابطه واقعی باز می‌شه." },
  { startSec: 46.3, endSec: 47.5, text: "اگه تجربه‌اش رو داشتی،" },
  { startSec: 47.7, endSec: 49.0, text: "عدد «۱» رو کامنت کن", emphasis: true },
  { startSec: 49.15, endSec: 52.1, text: "تا چک‌لیست خروج از تله‌ی رابطه برات ارسال بشه." },
];

const CAMERA_CUTS: CameraCut[] = [
  // 0 - 3.2s: Dark Blue ECU Heart + Brow + Gaze (head 100% inside frame!)
  { startFrame: 0, endFrame: 96, zoomFrom: 1.22, zoomTo: 1.28, panYFrom: 90, panYTo: 80 },
  // 3.2 - 10.2s: Wide Blocking (first crumb chase + crimson snap)
  { startFrame: 96, endFrame: 306, zoomFrom: 0.96, zoomTo: 1.0, panXFrom: 0, panXTo: -18 },
  // 10.2 - 17.0s: 3/4 Corridor chase
  { startFrame: 306, endFrame: 510, zoomFrom: 1.08, zoomTo: 1.14, panXFrom: -15, panXTo: 20, tiltDeg: -1.2 },
  // 17.0 - 21.0s: ECU Heart/Hands empty grasp
  { startFrame: 510, endFrame: 630, zoomFrom: 1.24, zoomTo: 1.3, panYFrom: 55, panYTo: 65 },
  // 21.0 - 35.6s: Editorial Cutaway (Spinning Slot Machine + RTL Comparison)
  { startFrame: 630, endFrame: 1068, zoomFrom: 1.0, zoomTo: 1.0 },
  // 35.6 - 41.1s: 3/4 Pivot (stops reaching)
  { startFrame: 1068, endFrame: 1234, zoomFrom: 1.06, zoomTo: 1.0, panXFrom: 20, panXTo: 0 },
  // 41.1 - 50.5s: Low-Angle Clarity Reveal
  { startFrame: 1234, endFrame: 1515, zoomFrom: 1.0, zoomTo: 0.94, panYFrom: 15, panYTo: 0 },
  // 50.5 - 54.0s: Centered Signature
  { startFrame: 1515, endFrame: TOTAL_FRAMES, zoomFrom: 0.94, zoomTo: 0.92 },
];

const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  // Stay in Dark Blue depressed state for entire 0-3.2s opening hook (like Ep1!)
  { frame: 0, emotion: "depressed", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 3 },
  { frame: 96, emotion: "anxious", stageX: -55, stageY: 8, facingDeg: 10, handPose: "reach", gazeX: 6, gazeY: -4 },
  { frame: 145, emotion: "anxious", stageX: 35, stageY: -12, facingDeg: 14, handPose: "reach", gazeX: 8, gazeY: -6 },
  { frame: 201, emotion: "anxious", stageX: 15, stageY: 6, facingDeg: 6, handPose: "fist", gazeX: -4, gazeY: 2 },
  { frame: 327, emotion: "anxious", stageX: 95, stageY: -10, facingDeg: 18, handPose: "reach", gazeX: 10, gazeY: -5 },
  { frame: 476, emotion: "anxious", stageX: -75, stageY: 5, facingDeg: -16, handPose: "reach", gazeX: -9, gazeY: -5 },
  { frame: 520, emotion: "anxious", stageX: 0, stageY: 8, facingDeg: 0, handPose: "fist", gazeX: 0, gazeY: 2 },
  { frame: 1068, emotion: "explaining", stageX: 18, stageY: 0, facingDeg: 8, handPose: "reach", gazeX: 4, gazeY: -3 },
  { frame: 1165, emotion: "explaining", stageX: 0, stageY: 4, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0 },
  { frame: 1234, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: -1 },
  { frame: TOTAL_FRAMES, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0 },
];

/** Illusion of Life physics: Anticipation (4f dip) + Squash & Stretch + Spring Recoil */
function computeIllusionPhysics(frame: number, fps: number) {
  const hitFrames = [96, 145, 201, 327, 476, 1234];
  let scaleX = 1;
  let scaleY = 1;
  let offsetY = 0;

  for (const hit of hitFrames) {
    const dt = frame - hit;
    if (dt >= -4 && dt < 0) {
      const p = (dt + 4) / 4;
      scaleY = 1 - 0.06 * p;
      scaleX = 1 + 0.05 * p;
      offsetY = 14 * p;
    } else if (dt >= 0 && dt <= 22) {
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
  const y = interpolate(progress, [0, 1], [150, targetY]);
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

/** Editorial Graphic Cutaway (21.0s - 35.6s): Literal Spinning Slot Machine + Clean HTML/Flex RTL Labels */
const DopamineSlotCutaway: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - 630;
  const opacity =
    interpolate(local, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(local, [420, 438], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Slot machine cycle every 120 frames (4s): lever pull -> reels spin -> near-miss lock!
  const cycleFrame = local % 120;
  const leverAngle =
    cycleFrame < 14
      ? interpolate(cycleFrame, [0, 7, 14], [0, 48, 0], { extrapolateRight: "clamp" })
      : 0;
  const isSpinning = cycleFrame >= 10 && cycleFrame < 82;
  const spinOffset = isSpinning ? (cycleFrame - 10) * 34 : 0;

  // 3 reels: Reel 1 & 2 lock on gold heart (♥), Reel 3 locks on empty ring (○) = near-miss dopamine trap!
  const reelSymbols = ["♥", "✦", "○", "♥", "?", "✦"];

  const spikeProgress = interpolate(local, [110, 180], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const spikeGlow = Math.sin(local * 0.25) * 0.25 + 0.75;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#04060A",
        background:
          "radial-gradient(circle at 50% 38%, rgba(239,68,68,0.14) 0%, rgba(7,11,20,0.96) 65%, #04060A 100%)",
        opacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: 210,
        paddingLeft: 72,
        paddingRight: 72,
        gap: 34,
      }}
    >
      <style>{HMK_V2_FONT_CSS}</style>

      {/* Literal Spinning Slot Machine (Zero-Word Mute Test Clear!) */}
      <div
        style={{
          position: "relative",
          width: 680,
          padding: "28px 34px",
          borderRadius: 28,
          background: "linear-gradient(180deg, rgba(15,23,42,0.92) 0%, rgba(7,11,20,0.96) 100%)",
          border: isSpinning
            ? "2px solid rgba(251, 191, 36, 0.7)"
            : "2px solid rgba(239, 68, 68, 0.6)",
          boxShadow: isSpinning
            ? "0 0 48px rgba(251, 191, 36, 0.25), 0 20px 50px rgba(0,0,0,0.8)"
            : "0 0 44px rgba(239, 68, 68, 0.25), 0 20px 50px rgba(0,0,0,0.8)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        <div
          dir="rtl"
          style={{
            fontFamily: HMK_V2_FONT,
            fontSize: 30,
            fontWeight: 800,
            color: "#FDE68A",
            letterSpacing: 0.5,
          }}
        >
          تله‌ی پاداشِ متغیر (اسلات‌ماشینِ ذهن)
        </div>

        {/* 3 Spinning Reels */}
        <div style={{ display: "flex", gap: 22, alignItems: "center" }}>
          {[0, 1, 2].map((reelIdx) => {
            const stopFrame = 52 + reelIdx * 15;
            const reelActive = cycleFrame >= 10 && cycleFrame < stopFrame;
            const yShift = reelActive ? ((spinOffset + reelIdx * 95) % 360) : 0;
            const symbol =
              reelActive
                ? reelSymbols[Math.floor((cycleFrame + reelIdx * 2) / 4) % reelSymbols.length]
                : reelIdx < 2
                ? "♥"
                : "○";
            const isHeart = symbol === "♥";

            return (
              <div
                key={reelIdx}
                style={{
                  width: 150,
                  height: 168,
                  borderRadius: 20,
                  background: "#04060A",
                  border: reelActive
                    ? "1.5px solid rgba(251,191,36,0.5)"
                    : isHeart
                    ? "1.5px solid rgba(251,191,36,0.65)"
                    : "1.5px solid rgba(239,68,68,0.65)",
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "inset 0 12px 24px rgba(0,0,0,0.85)",
                }}
              >
                <div
                  style={{
                    fontSize: 74,
                    fontWeight: 800,
                    color: isHeart ? "#FBBF24" : "#EF4444",
                    textShadow: isHeart
                      ? "0 0 24px rgba(251,191,36,0.75)"
                      : "0 0 22px rgba(239,68,68,0.7)",
                    transform: `translateY(${reelActive ? Math.sin(yShift * 0.08) * 28 : 0}px)`,
                  }}
                >
                  {symbol}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mechanical Lever on Right Side */}
        <div
          style={{
            position: "absolute",
            right: -34,
            top: 85,
            width: 14,
            height: 115,
            borderRadius: 8,
            background: "linear-gradient(180deg, #94A3B8, #334155)",
            transformOrigin: "bottom center",
            transform: `rotate(${leverAngle}deg)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -16,
              left: -9,
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "#EF4444",
              boxShadow: "0 0 18px rgba(239,68,68,0.8)",
            }}
          />
        </div>
      </div>

      {/* Clean RTL HTML Comparison Cards (Zero SVG Text Overlap!) */}
      <div style={{ width: 820, display: "flex", flexDirection: "column", gap: 22 }}>
        {/* Row 1: Steady Safe Love */}
        <div
          style={{
            padding: "18px 26px",
            borderRadius: 20,
            background: "rgba(15, 23, 42, 0.7)",
            border: "1px solid rgba(251, 191, 36, 0.35)",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div
            dir="rtl"
            style={{
              fontFamily: HMK_V2_FONT,
              fontSize: 32,
              fontWeight: 700,
              color: "#FBBF24",
              textAlign: "right",
            }}
          >
            عشقِ امن و پایدار (قابل پیش‌بینی)
          </div>
          <svg viewBox="0 0 760 70" width="100%" height={70}>
            <line x1={10} y1={35} x2={750} y2={35} stroke="rgba(251,191,36,0.2)" strokeWidth={2} />
            <path d="M 10 35 Q 200 28 380 35 T 750 35" fill="none" stroke="#FBBF24" strokeWidth={5} opacity={0.85} />
          </svg>
        </div>

        {/* Row 2: Variable Reward Spike */}
        <div
          style={{
            padding: "18px 26px",
            borderRadius: 20,
            background: "rgba(15, 23, 42, 0.7)",
            border: "1px solid rgba(239, 68, 68, 0.45)",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div
            dir="rtl"
            style={{
              fontFamily: HMK_V2_FONT,
              fontSize: 32,
              fontWeight: 700,
              color: "#F87171",
              textAlign: "right",
            }}
          >
            تله‌ی بردکرامبینگ (پاداشِ نامنظم)
          </div>
          <svg viewBox="0 0 760 150" width="100%" height={150}>
            <line x1={10} y1={130} x2={750} y2={130} stroke="rgba(239,68,68,0.2)" strokeWidth={2} />
            <path
              d={`M 10 130 L 250 130 L 275 ${130 - 95 * spikeProgress} L 300 130 L 520 130 L 545 ${130 - 115 * spikeProgress} L 570 130 L 750 130`}
              fill="none"
              stroke="#EF4444"
              strokeWidth={5.5}
              strokeLinejoin="round"
            />
            {spikeProgress > 0.3 && (
              <>
                <circle cx={275} cy={130 - 95 * spikeProgress} r={14} fill="#FBBF24" opacity={spikeGlow * 0.4} />
                <circle cx={275} cy={130 - 95 * spikeProgress} r={6} fill="#FBBF24" />
                <circle cx={545} cy={130 - 115 * spikeProgress} r={16} fill="#FBBF24" opacity={spikeGlow * 0.45} />
                <circle cx={545} cy={130 - 115 * spikeProgress} r={7} fill="#FBBF24" />
              </>
            )}
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const ReelBreadcrumbingV22_60s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isCutaway = frame >= 630 && frame < 1068;
  const physics = computeIllusionPhysics(frame, fps);

  const tetherOpacity =
    frame < 201 || frame > 1270
      ? 0
      : interpolate(frame, [201, 215, 1234, 1270], [0, 0.72, 0.72, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const sunScale =
    frame >= 1234
      ? spring({ frame: frame - 1234, fps, config: { damping: 14, stiffness: 80 } })
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#04060A" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      {!isCutaway ? (
        <HmkSceneStageV2
          cameraCuts={CAMERA_CUTS}
          actorKeyframes={ACTOR_KEYFRAMES}
          backgroundLayer={
            frame >= 201 && frame < 306 ? (
              <DepthLayeredWord word="تله‌ی ذهن" color="#EF4444" top={175} />
            ) : frame >= 1234 && frame < 1420 ? (
              <DepthLayeredWord word="رهایی" color="#FBBF24" top={150} />
            ) : undefined
          }
        >
          {/* Single Primary Metaphor Layer */}
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
          >
            <GlowingCrumb dropFrame={50} catchFrame={96} targetX={540} targetY={465} />
            <GlowingCrumb dropFrame={115} catchFrame={145} targetX={575} targetY={450} />
            <GlowingCrumb dropFrame={295} catchFrame={327} targetX={635} targetY={430} />
            <GlowingCrumb dropFrame={445} catchFrame={476} targetX={465} targetY={440} />
            <GlowingCrumb dropFrame={1110} catchFrame={1165} targetX={540} targetY={450} ignored />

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

            {sunScale > 0 && (
              <g opacity={sunScale * 0.34}>
                <circle cx={540} cy={575} r={140 * sunScale} fill="#FBBF24" />
                <circle cx={540} cy={575} r={240 * sunScale} fill="none" stroke="#FBBF24" strokeWidth={2} />
              </g>
            )}
          </svg>

          {/* Centered Sleek Actor with Illusion of Life Physics */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-start",
              paddingTop: 120,
              transformOrigin: "540px 575px",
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
          text="این عشق نیست"
          accentColor="#EF4444"
          top={260}
          right={80}
          durationInFrames={79}
        />
      )}

      {frame >= 770 && frame < 860 && (
        <HookPunch text="اعتیاد به انتظار" accentColor="#EF4444" durationInFrames={90} />
      )}

      {frame >= 1500 && (
        <MinimalLowerThird text="hamidhmk.ir  •  عدد ۱ را کامنت کن" />
      )}

      {/* Mandatory Final Persian Subtitles from Frame 1 in IG Safe Zone */}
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

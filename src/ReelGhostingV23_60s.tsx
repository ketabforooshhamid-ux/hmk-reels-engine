import React from "react";
import {
  AbsoluteFill,
  Composition,
  Easing,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import {
  DepthLayeredWord,
  HMK_V2_FONT,
  HMK_V2_FONT_CSS,
  HmkHookBanner,
  HmkKineticCallout,
  MinimalLowerThird,
} from "./HmkKineticTypeV2";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";

const FPS = 30;
const DURATION_SEC = 56;
const TOTAL_FRAMES = DURATION_SEC * FPS; // 1680

// Synced directly to silencedetect timestamps of ghosting_charon_15lufs.mp3 (53.48s)
const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 2.3, text: "چرا غیب شدنِ یه آدم،", emphasis: true },
  { startSec: 2.3, endSec: 4.64, text: "از خداحافظیِ مستقیم بیشتر درد داره؟", emphasis: true },
  { startSec: 5.56, endSec: 7.5, text: "وقتی یه‌دفعه بی‌هیچ توضیحی می‌ره،" },
  { startSec: 7.76, endSec: 9.54, text: "مغزت نمی‌تونه پرونده رو ببنده." },
  { startSec: 10.27, endSec: 12.75, text: "تو روان‌شناسی بهش می‌گن اثرِ زیگارنیک؛", emphasis: true },
  { startSec: 13.17, endSec: 14.44, text: "یه حلقهٔ باز تو ذهن.", emphasis: true },
  { startSec: 14.93, endSec: 16.72, text: "نه می‌گه تموم شده، نه می‌مونه." },
  { startSec: 17.24, endSec: 19.14, text: "فقط یه نقطهٔ سه‌تاییِ خاموش." },
  { startSec: 19.74, endSec: 21.8, text: "و ذهنِ تو برای پر کردنِ این سکوت،" },
  { startSec: 21.8, endSec: 24.07, text: "شروع می‌کنه به مقصر کردنِ خودت:" },
  { startSec: 24.62, endSec: 25.71, text: "نکنه یه حرفی زدم؟" },
  { startSec: 26.17, endSec: 27.39, text: "نکنه کافی نبودم؟" },
  { startSec: 28.37, endSec: 30.24, text: "رد شدنِ مستقیم درد داره،" },
  { startSec: 30.6, endSec: 31.36, text: "ولی واضحه؛" },
  { startSec: 31.73, endSec: 33.32, text: "مغز می‌فهمه و آروم می‌شه." },
  { startSec: 33.87, endSec: 36.26, text: "اما گوستینگ، یه فقدانِ مبهمه؛", emphasis: true },
  { startSec: 36.72, endSec: 39.27, text: "شبیه کتابی که صفحهٔ آخرش کنده شده." },
  { startSec: 40.06, endSec: 40.76, text: "پس یادت باشه:", emphasis: true },
  { startSec: 41.25, endSec: 44.1, text: "سکوتِ طرفِ مقابل، گزارشِ ارزشِ تو نیست،", emphasis: true },
  { startSec: 44.56, endSec: 46.5, text: "نشونهٔ ظرفیتِ هیجانیِ اونه" },
  { startSec: 46.5, endSec: 48.43, text: "برای روبه‌رو شدن با حقیقت." },
  { startSec: 48.98, endSec: 49.94, text: "حلقه رو خودت ببند.", emphasis: true },
  { startSec: 50.42, endSec: 53.48, text: "جوابی که نیومد، خودش کامل‌ترین جوابه.", emphasis: true },
];

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 144),
  NARRATIVE_CAMERA.downcastWeight(144, 306),
  NARRATIVE_CAMERA.claustrophobicPressure(306, 585),
  NARRATIVE_CAMERA.downcastWeight(585, 840),
  { startFrame: 840, endFrame: 1200, zoomFrom: 1.0, zoomTo: 1.0 },
  NARRATIVE_CAMERA.explainingPan(1200, 1455, 1),
  NARRATIVE_CAMERA.clarityRelease(1455, TOTAL_FRAMES),
];

const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "depressed", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 3 },
  { frame: 144, emotion: "anxious", stageX: -35, stageY: 6, facingDeg: 8, handPose: "reach", gazeX: 5, gazeY: -3 },
  { frame: 306, emotion: "anxious", stageX: -50, stageY: 6, facingDeg: 10, handPose: "temple", gazeX: -6, gazeY: -2 },
  { frame: 460, emotion: "anxious", stageX: 25, stageY: 4, facingDeg: -8, handPose: "fist", gazeX: 4, gazeY: 2 },
  { frame: 585, emotion: "depressed", stageX: 0, stageY: 16, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 5 },
  { frame: 1200, emotion: "explaining", stageX: 12, stageY: 0, facingDeg: 10, handPose: "reach", gazeX: 4, gazeY: -1 },
  { frame: 1340, emotion: "explaining", stageX: -12, stageY: 0, facingDeg: -10, handPose: "open", gazeX: -4, gazeY: -1 },
  { frame: 1455, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: -2 },
  { frame: TOTAL_FRAMES, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0 },
];

/** Literal animated prop: Hopeful (...) typing bubble (starts AFTER 0-3s hook) that freezes red and drifts away */
const GhostingTypingSpark: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 96 || frame >= 585) return null;

  const isGhosted = frame >= 165;
  const driftX = isGhosted
    ? interpolate(frame, [165, 360], [0, 170], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 0;
  const driftY = isGhosted
    ? interpolate(frame, [165, 360], [0, -100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : Math.sin(frame * 0.08) * 6;
  const fadeIn = interpolate(frame, [96, 120], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = isGhosted
    ? interpolate(frame, [165, 390], [0.95, 0.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 1;
  const op = fadeIn * fadeOut;

  const bx = 540 + driftX;
  const by = 290 + driftY;
  const strokeCol = isGhosted ? "#EF4444" : "#60A5FA";
  const dotPhase = Math.floor(frame / 10) % 3;

  return (
    <g opacity={op}>
      <rect
        x={bx - 74}
        y={by - 32}
        width={148}
        height={64}
        rx={32}
        fill={isGhosted ? "rgba(239,68,68,0.16)" : "rgba(96,165,250,0.16)"}
        stroke={strokeCol}
        strokeWidth={3}
      />
      {[0, 1, 2].map((i) => {
        const active = !isGhosted && dotPhase === i;
        const dy = active ? -6 : 0;
        const r = active ? 8 : 6;
        const fill = isGhosted ? "#F87171" : active ? "#FBBF24" : "#93C5FD";
        return <circle key={i} cx={bx - 30 + i * 30} cy={by + dy} r={r} fill={fill} />;
      })}
    </g>
  );
};

/** Editorial Graphic Cutaway (28.0s - 40.0s): Zeigarnik Open Loop vs Direct Rejection */
const GhostingLoopCutaway: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - 840;
  const opacity =
    interpolate(local, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(local, [344, 360], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const dotIdx = Math.floor(local / 12) % 3;
  const spinDeg = (local * 4.5) % 360;

  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundColor: "#05070B",
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 205,
        fontFamily: HMK_V2_FONT,
      }}
    >
      {/* Top Engine Card: Frozen (...) -> Spinning Open Loop */}
      <div
        dir="rtl"
        style={{
          width: 720,
          borderRadius: 28,
          background: "rgba(11, 18, 34, 0.94)",
          border: "2.5px solid rgba(59, 130, 246, 0.62)",
          padding: "26px 36px 34px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          boxShadow: "0 20px 60px rgba(0,0,0,0.55)",
        }}
      >
        <div style={{ color: "#93C5FD", fontSize: 34, fontWeight: 700 }}>
          اثر زیگارنیک: حلقهٔ باز در مغز
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 34 }} dir="ltr">
          <svg width={180} height={90} viewBox="0 0 180 90">
            <rect
              x={4}
              y={4}
              width={172}
              height={82}
              rx={41}
              fill="rgba(15,23,42,0.95)"
              stroke="#EF4444"
              strokeWidth={3}
            />
            {[0, 1, 2].map((i) => (
              <circle
                key={i}
                cx={50 + i * 40}
                cy={45 + (dotIdx === i ? -6 : 0)}
                r={9}
                fill={dotIdx === i ? "#EF4444" : "rgba(100,116,139,0.55)"}
              />
            ))}
          </svg>

          <svg width={90} height={36} viewBox="0 0 90 36">
            <line x1={4} y1={18} x2={72} y2={18} stroke="#94A3B8" strokeWidth={5} strokeLinecap="round" />
            <polygon points="86,18 66,6 66,30" fill="#94A3B8" />
          </svg>

          <svg width={120} height={120} viewBox="0 0 120 120">
            <circle cx={60} cy={60} r={48} fill="none" stroke="rgba(239,68,68,0.22)" strokeWidth={10} />
            <circle
              cx={60}
              cy={60}
              r={48}
              fill="none"
              stroke="#EF4444"
              strokeWidth={10}
              strokeDasharray="222 80"
              strokeLinecap="round"
              transform={`rotate(${spinDeg} 60 60)`}
            />
          </svg>
        </div>
      </div>

      {/* Comparison Row 1: Direct Rejection (Gold Closed Loop) */}
      <div
        dir="rtl"
        style={{
          width: 820,
          marginTop: 42,
          borderRadius: 22,
          background: "rgba(15, 23, 42, 0.85)",
          border: "2px solid rgba(251, 191, 36, 0.5)",
          padding: "22px 32px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ color: "#FBBF24", fontSize: 31, fontWeight: 700 }}>
          رد شدنِ مستقیم: درد لحظه‌ای، حلقه بسته
        </div>
        <svg width="100%" height={50} viewBox="0 0 740 50">
          <polyline
            points="10,36 170,36 205,8 240,36 725,36"
            fill="none"
            stroke="#FBBF24"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={725} cy={36} r={9} fill="#FBBF24" />
        </svg>
      </div>

      {/* Comparison Row 2: Ghosting (Blue/Red Open Loop) */}
      <div
        dir="rtl"
        style={{
          width: 820,
          marginTop: 28,
          borderRadius: 22,
          background: "rgba(15, 23, 42, 0.85)",
          border: "2px solid rgba(59, 130, 246, 0.58)",
          padding: "22px 32px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ color: "#60A5FA", fontSize: 31, fontWeight: 700 }}>
          گوستینگ: سکوتِ مبهم، حلقه بازِ بی‌پایان
        </div>
        <svg width="100%" height={54} viewBox="0 0 740 54">
          <polyline
            points="10,42 120,42 155,8 190,42 260,42 295,8 330,42 400,42 435,8 470,42 540,42 575,8 610,42 730,42"
            fill="none"
            stroke="#EF4444"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

export const ReelGhostingV23_60s: React.FC = () => {
  const frame = useCurrentFrame();
  const isCutaway = frame >= 840 && frame < 1200;

  const openLoopOpacity =
    interpolate(frame, [306, 336], [0, 0.72], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [815, 840], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const clarityScale = interpolate(frame, [1320, 1370], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B", fontFamily: HMK_V2_FONT }}>
      <style>{HMK_V2_FONT_CSS}</style>

      {!isCutaway ? (
        <HmkSceneStageV2
          cameraCuts={CAMERA_CUTS}
          actorKeyframes={ACTOR_KEYFRAMES}
          showCompassBackdrop={true}
          backgroundLayer={
            <>
              {frame >= 585 && frame < 840 && (
                <DepthLayeredWord word="نکنه تقصیر منه؟" startFrame={585} color="#3B82F6" opacity={0.22} y={240} />
              )}
              {frame >= 1455 && frame < 1680 && (
                <DepthLayeredWord word="ظرفیتِ او" startFrame={1455} color="#FBBF24" opacity={0.26} y={220} />
              )}
            </>
          }
        >
          <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
            <HmkActorRigV2 keyframes={ACTOR_KEYFRAMES} />
          </AbsoluteFill>

          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <GhostingTypingSpark />

            {/* Broken Zeigarnik loop centered around chest/heart (y=465), never above head */}
            {openLoopOpacity > 0.01 && (
              <g opacity={openLoopOpacity}>
                <circle
                  cx={540}
                  cy={465}
                  r={120}
                  fill="none"
                  stroke="#EF4444"
                  strokeWidth={4}
                  strokeDasharray="520 220"
                  strokeLinecap="round"
                  transform={`rotate(${(frame * 2.8) % 360} 540 465)`}
                />
              </g>
            )}

            {/* Golden clarity aura around chest */}
            {clarityScale > 0.01 && (
              <g opacity={clarityScale}>
                <circle cx={540} cy={465} r={140 * clarityScale} fill="#FBBF24" opacity={0.18} />
                <circle
                  cx={540}
                  cy={465}
                  r={225 * clarityScale}
                  fill="none"
                  stroke="#FBBF24"
                  strokeWidth={3}
                  opacity={0.48}
                />
              </g>
            )}
          </svg>
        </HmkSceneStageV2>
      ) : (
        <GhostingLoopCutaway />
      )}

      {/* Act 1 Opening Hook (0-3s, clean & uncluttered) */}
      <Sequence from={0} durationInFrames={90}>
        <HmkHookBanner
          headline="چرا غیب شدن"
          accentWord="دردناکتره؟"
          accentColor="#60A5FA"
          durationInFrames={90}
        />
      </Sequence>

      {/* Act 2 Kinetic Callout */}
      <Sequence from={310} durationInFrames={90}>
        <HmkKineticCallout
          title="اثر زیگارنیک"
          subtitle="پروندهٔ باز در مغز"
          placement="upper-left"
          accentColor="#EF4444"
          durationInFrames={90}
        />
      </Sequence>

      {/* Act 4 Reframe Callout */}
      <Sequence from={1240} durationInFrames={105}>
        <HmkKineticCallout
          title="ظرفیتِ هیجانیِ او"
          subtitle="نه گزارشِ ارزشِ تو"
          placement="upper-right"
          accentColor="#FBBF24"
          durationInFrames={105}
        />
      </Sequence>

      {/* Act 4 Signature */}
      {frame >= 1500 && (
        <MinimalLowerThird
          brand="hamidhmk.ir"
          subtitle="جوابِ نیامده هم جوابه"
          startFrame={1500}
          color="#FBBF24"
        />
      )}

      {/* IG-Safe Synced Persian Subtitles from Frame 1 */}
      <HmkCaptionTrack cues={CAPTION_CUES} bottomOffsetPx={410} fontSize={48} />
    </AbsoluteFill>
  );
};

export const ReelGhostingV23Root: React.FC = () => {
  return (
    <Composition
      id="ReelGhostingV23-60s"
      component={ReelGhostingV23_60s}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};

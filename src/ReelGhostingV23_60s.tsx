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
const DURATION_SEC = 62;
const TOTAL_FRAMES = DURATION_SEC * FPS; // 1860

// Synced directly to silencedetect timestamps of ghosting_vo_15lufs.mp3
const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 2.1, text: "چرا غیب شدنِ یه آدم،", emphasis: true },
  { startSec: 2.35, endSec: 5.4, text: "از خداحافظیِ مستقیم بیشتر درد داره؟", emphasis: true },
  { startSec: 5.95, endSec: 8.8, text: "وقتی یه‌دفعه بی‌هیچ توضیحی می‌ره،" },
  { startSec: 9.0, endSec: 11.8, text: "مغزت نمی‌تونه پرونده رو ببنده." },
  { startSec: 12.2, endSec: 14.8, text: "تو روان‌شناسی بهش می‌گن اثر زیگارنیک؛", emphasis: true },
  { startSec: 15.15, endSec: 17.0, text: "یه حلقهٔ باز تو ذهن.", emphasis: true },
  { startSec: 17.4, endSec: 20.2, text: "نه می‌گه تموم شده، نه می‌مونه." },
  { startSec: 20.65, endSec: 23.0, text: "فقط یه نقطهٔ سه‌تاییِ خاموش…" },
  { startSec: 23.55, endSec: 26.2, text: "و ذهنِ تو برای پر کردنِ این سکوت،" },
  { startSec: 26.45, endSec: 29.2, text: "شروع می‌کنه به مقصر کردنِ خودت:" },
  { startSec: 29.6, endSec: 31.15, text: "نکنه یه حرفی زدم؟" },
  { startSec: 31.45, endSec: 32.85, text: "نکنه کافی نبودم؟" },
  { startSec: 33.1, endSec: 36.4, text: "رد شدنِ مستقیم درد داره، ولی واضحه؛" },
  { startSec: 36.8, endSec: 39.3, text: "مغز می‌فهمه و آروم می‌شه." },
  { startSec: 39.75, endSec: 42.45, text: "اما گوستینگ، یه فقدانِ مبهمه؛", emphasis: true },
  { startSec: 42.75, endSec: 45.9, text: "شبیه کتابی که صفحهٔ آخرش کنده شده." },
  { startSec: 46.3, endSec: 48.2, text: "پس یادت باشه:", emphasis: true },
  { startSec: 48.2, endSec: 51.7, text: "سکوتِ طرفِ مقابل، گزارشِ ارزشِ تو نیست…", emphasis: true },
  { startSec: 52.05, endSec: 54.3, text: "نشونهٔ ظرفیتِ هیجانیِ اونه" },
  { startSec: 54.3, endSec: 56.4, text: "برای روبه‌رو شدن با حقیقت." },
  { startSec: 56.75, endSec: 58.3, text: "حلقه رو خودت ببند.", emphasis: true },
  { startSec: 58.7, endSec: 61.8, text: "جوابی که نیومد، خودش کامل‌ترین جوابه.", emphasis: true },
];

const CAMERA_CUTS: CameraCut[] = [
  // 0 - 3.2s: Blue ECU Heart/Brow (head 100% inside frame)
  { startFrame: 0, endFrame: 96, zoomFrom: 1.22, zoomTo: 1.28, panYFrom: 90, panYTo: 80 },
  // 3.2 - 12.2s: Wide Blocking (typing bubble freezes & drifts)
  { startFrame: 96, endFrame: 366, zoomFrom: 0.96, zoomTo: 1.02, panYFrom: 0, panYTo: -16 },
  // 12.2 - 23.0s: 3/4 Corridor (Zeigarnik tether + open loop ring)
  { startFrame: 366, endFrame: 690, zoomFrom: 1.08, zoomTo: 1.15, panXFrom: -16, panXTo: 18, tiltDeg: -1.2 },
  // 23.0 - 32.8s: ECU Deep Blue Self-Blame
  { startFrame: 690, endFrame: 984, zoomFrom: 1.18, zoomTo: 1.26, panYFrom: 45, panYTo: 60 },
  // 32.8 - 46.0s: Editorial Cutaway (Zeigarnik Open Loop vs Direct Rejection)
  { startFrame: 984, endFrame: 1380, zoomFrom: 1.0, zoomTo: 1.0 },
  // 46.0 - 52.0s: 3/4 Pivot (tether dissolves)
  { startFrame: 1380, endFrame: 1560, zoomFrom: 1.06, zoomTo: 1.0, panXFrom: 18, panXTo: 0 },
  // 52.0 - 58.0s: Low-Angle Clarity Reveal
  { startFrame: 1560, endFrame: 1740, zoomFrom: 1.0, zoomTo: 0.94, panYFrom: 15, panYTo: 0 },
  // 58.0 - 62.0s: Centered Signature
  { startFrame: 1740, endFrame: TOTAL_FRAMES, zoomFrom: 0.94, zoomTo: 0.92 },
];

const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "depressed", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 3 },
  { frame: 96, emotion: "anxious", stageX: -45, stageY: 6, facingDeg: 8, handPose: "reach", gazeX: 6, gazeY: -4 },
  { frame: 220, emotion: "anxious", stageX: 40, stageY: -8, facingDeg: -8, handPose: "reach", gazeX: 8, gazeY: -5 },
  { frame: 366, emotion: "anxious", stageX: -60, stageY: 8, facingDeg: 10, handPose: "temple", gazeX: -8, gazeY: -2 },
  { frame: 540, emotion: "anxious", stageX: 0, stageY: 6, facingDeg: 0, handPose: "fist", gazeX: 0, gazeY: 2 },
  { frame: 690, emotion: "depressed", stageX: 0, stageY: 20, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 5 },
  { frame: 1380, emotion: "explaining", stageX: 14, stageY: 0, facingDeg: 6, handPose: "reach", gazeX: 3, gazeY: -2 },
  { frame: 1560, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: -1 },
  { frame: TOTAL_FRAMES, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0 },
];

/** Illusion of Life physics: Anticipation (4f dip) + Squash & Stretch + Spring Recoil */
function computeIllusionPhysics(frame: number, fps: number) {
  const hitFrames = [96, 165, 366, 690, 1380, 1560];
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
      const impact = Math.exp(-dt * 0.24);
      scaleY = 1 + 0.08 * impact - 0.03 * (1 - rec);
      scaleX = 1 - 0.06 * impact + 0.02 * (1 - rec);
      offsetY = -16 * impact;
    }
  }
  return { scaleX, scaleY, offsetY };
}

/** Literal animated prop: Hopeful (...) typing bubble that freezes, turns crimson, and drifts away */
const GhostingTypingSpark: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= 690) return null;

  const isGhosted = frame >= 140;
  const driftX = isGhosted
    ? interpolate(frame, [140, 320], [0, 160], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 0;
  const driftY = isGhosted
    ? interpolate(frame, [140, 320], [0, -110], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : Math.sin(frame * 0.08) * 6;
  const fadeIn = interpolate(frame, [15, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = isGhosted
    ? interpolate(frame, [140, 360], [0.95, 0.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 1;
  const op = fadeIn * fadeOut;

  const bx = 540 + driftX;
  const by = 265 + driftY;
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

/** Editorial Graphic Cutaway (32.8s - 46.0s): Zeigarnik Open Loop vs Direct Rejection */
const GhostingLoopCutaway: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - 984;
  const opacity =
    interpolate(local, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(local, [378, 396], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const dotIdx = Math.floor(local / 12) % 3;
  const spinDeg = (local * 4.5) % 360;

  return (
    <AbsoluteFill
      style={{
        opacity,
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
          width: 700,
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
          {/* Frozen typing bubble */}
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

          {/* Vector Arrow */}
          <svg width={90} height={36} viewBox="0 0 90 36">
            <line x1={4} y1={18} x2={72} y2={18} stroke="#94A3B8" strokeWidth={5} strokeLinecap="round" />
            <polygon points="86,18 66,6 66,30" fill="#94A3B8" />
          </svg>

          {/* Spinning Open Loop Ring */}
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
  const { fps } = useVideoConfig();

  const physics = computeIllusionPhysics(frame, fps);
  const isCutaway = frame >= 984 && frame < 1380;

  const tetherOpacity =
    interpolate(frame, [165, 190], [0, 0.72], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [1380, 1420], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const openLoopOpacity =
    interpolate(frame, [366, 390], [0, 0.78], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [960, 984], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const clarityScale = interpolate(frame, [1420, 1455], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const stageEmotion =
    frame < 96
      ? "depressed"
      : frame < 690
      ? "anxious"
      : frame < 1380
      ? "depressed"
      : frame < 1560
      ? "explaining"
      : "clarity";

  const stageEventColor =
    stageEmotion === "depressed"
      ? "#2563EB"
      : stageEmotion === "anxious"
      ? "#EF4444"
      : stageEmotion === "explaining"
      ? "#F59E0B"
      : "#FBBF24";

  return (
    <AbsoluteFill style={{ backgroundColor: "#04060A", fontFamily: HMK_V2_FONT }}>
      <style>{HMK_V2_FONT_CSS}</style>

      {!isCutaway ? (
        <HmkSceneStageV2
          cameraCuts={CAMERA_CUTS}
          ambientColor="#08122C"
          eventColor={stageEventColor}
          eventOpacity={stageEmotion === "clarity" ? 0.44 : 0.28}
          backgroundSlot={
            <>
              {frame >= 690 && frame < 984 && (
                <DepthLayeredWord word="نکنه تقصیر منه؟" startFrame={690} color="#3B82F6" opacity={0.24} y={240} />
              )}
              {frame >= 1560 && frame < 1740 && (
                <DepthLayeredWord word="ظرفیتِ او" startFrame={1560} color="#FBBF24" opacity={0.28} y={220} />
              )}
            </>
          }
          propSlot={
            <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
              <GhostingTypingSpark />

              {tetherOpacity > 0.01 && (
                <g opacity={tetherOpacity}>
                  <line
                    x1={540 + Math.sin(frame * 0.14) * 16}
                    y1={135}
                    x2={540}
                    y2={465}
                    stroke="#EF4444"
                    strokeWidth={3}
                    strokeDasharray="10 10"
                  />
                  <circle
                    cx={540}
                    cy={101}
                    r={36}
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth={5}
                    strokeDasharray="165 65"
                  />
                </g>
              )}

              {openLoopOpacity > 0.01 && (
                <g opacity={openLoopOpacity}>
                  <circle
                    cx={540}
                    cy={465}
                    r={90}
                    fill="none"
                    stroke="#3B82F6"
                    strokeWidth={5}
                    strokeDasharray="410 155"
                    transform={`rotate(${(frame * 3) % 360} 540 465)`}
                  />
                </g>
              )}

              {clarityScale > 0.01 && (
                <g opacity={clarityScale}>
                  <circle cx={540} cy={575} r={145 * clarityScale} fill="#FBBF24" opacity={0.22} />
                  <circle
                    cx={540}
                    cy={575}
                    r={235 * clarityScale}
                    fill="none"
                    stroke="#FBBF24"
                    strokeWidth={3}
                    opacity={0.55}
                  />
                </g>
              )}
            </svg>
          }
        >
          <g
            transform={`translate(540, 465) translate(0, ${physics.offsetY}) scale(${physics.scaleX}, ${physics.scaleY}) translate(-540, -465)`}
          >
            <HmkActorRigV2 keyframes={ACTOR_KEYFRAMES} />
          </g>
        </HmkSceneStageV2>
      ) : (
        <GhostingLoopCutaway />
      )}

      {/* Act 1 Opening Hook */}
      {frame < 96 && <HookPunch text="چرا غیب شدن دردناکتره؟" startFrame={0} endFrame={96} />}

      {/* Act 2 Kinetic Callout */}
      {frame >= 366 && frame < 456 && (
        <NegativeSpaceSlam text="حلقهٔ بازِ ذهن" startFrame={366} endFrame={456} x={660} y={220} accentColor="#EF4444" />
      )}

      {/* Act 4 Signature */}
      {frame >= 1740 && (
        <MinimalLowerThird
          brand="hamidhmk.ir"
          subtitle="جوابِ نیامده هم جوابه"
          startFrame={1740}
          color="#FBBF24"
        />
      )}

      {/* IG-Safe Synced Persian Subtitles from Frame 1 */}
      <HmkCaptionTrack cues={CAPTION_CUES} bottomOffsetPx={410} fontSize={46} />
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

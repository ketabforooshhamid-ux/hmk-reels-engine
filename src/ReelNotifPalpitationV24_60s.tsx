import React from "react";
import {
  AbsoluteFill,
  Composition,
  Easing,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";
import {
  ActorV2Keyframe,
  HmkActorRigV2,
  getActorHeartPosition,
} from "./HmkActorRigV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import {
  HmkGhostSilhouette,
  getGhostAnchorPosition,
} from "./HmkGhostSilhouette";
import { TactileHeartTether } from "./HmkTactileProps";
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
import audioEnvelopeRaw from "./notif_audio_envelope.json";

const AUDIO_ENVELOPE: number[] = Array.isArray(audioEnvelopeRaw)
  ? (audioEnvelopeRaw as number[])
  : [];

const FPS = 30;
const DURATION_SEC = 58;
const TOTAL_FRAMES = DURATION_SEC * FPS; // 1740

const ACTOR_LEFT = 140;
const ACTOR_TOP = 410;

// Exact silencedetect timestamps of notif_illusion_tts_pre.wav (57.27s)
const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 1.35, text: "هنوز صفحه رو ندیدی،", emphasis: true },
  { startSec: 1.87, endSec: 3.44, text: "ولی با یه صدای نوتیفیکیشن،", emphasis: true },
  { startSec: 3.79, endSec: 5.39, text: "قلبت یهو می‌کوبه به سینه‌ت.", emphasis: true },
  {
    startSec: 6.03,
    endSec: 10.16,
    text: "تو از خودِ صدا نترسیدی؛ به اون گوشی یه معنیِ سنگین وصل کردی.",
  },
  {
    startSec: 10.95,
    endSec: 13.91,
    text: "مغزت قبل از خوندن پیام، یه قصه می‌سازه:",
    emphasis: true,
  },
  {
    startSec: 14.5,
    endSec: 17.65,
    text: "نکنه سرد شده؟ نکنه همونی باشه که منتظرشی؟",
  },
  {
    startSec: 18.52,
    endSec: 21.45,
    text: "وقتی رابطه‌ت پر از گرمی و سردیِ ناگهانیه،",
  },
  {
    startSec: 21.45,
    endSec: 24.17,
    text: "هر پیام هم جایزه‌ست، هم زنگِ خطر.",
    emphasis: true,
  },
  {
    startSec: 24.38,
    endSec: 28.94,
    text: "آمیگدال فوری آدرنالین می‌ریزه و بدنت می‌لرزه؛",
    emphasis: true,
  },
  {
    startSec: 29.9,
    endSec: 34.17,
    text: "چون به تصویری که توی سرت ساختی واکنش نشون می‌دی، نه به خودِ اون آدم.",
  },
  {
    startSec: 35.01,
    endSec: 40.12,
    text: "تو از شکستنِ اون قصه‌ای می‌ترسی که تنهایی توی ذهنت بافتی.",
    emphasis: true,
  },
  { startSec: 41.06, endSec: 43.76, text: "دفعه بعد که قلبت لرزید،", emphasis: true },
  { startSec: 44.24, endSec: 45.4, text: "سه ثانیه به صفحه نگاه نکن.", emphasis: true },
  {
    startSec: 45.67,
    endSec: 49.15,
    text: "یه نفس عمیق بکش و بگو: این فقط یه صداست، نه سرنوشتِ من.",
  },
  {
    startSec: 50.13,
    endSec: 52.96,
    text: "همون مکث، بندِ اضطراب رو پاره می‌کنه.",
    emphasis: true,
  },
  {
    startSec: 53.84,
    endSec: 57.3,
    text: "برای تمرینِ رهایی از این توهم، عدد هفت رو کامنت کن.",
    emphasis: true,
  },
];

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 56),
  { ...NARRATIVE_CAMERA.overShoulderProp(56, 328, "right"), hardCut: true },
  { ...NARRATIVE_CAMERA.claustrophobicPressure(328, 810), hardCut: true },
  { startFrame: 810, endFrame: 1050, zoomFrom: 1.0, zoomTo: 1.0 },
  NARRATIVE_CAMERA.explainingPan(1050, 1260, 1),
  NARRATIVE_CAMERA.explainingPan(1260, 1498, -1),
  { ...NARRATIVE_CAMERA.lowAngleRelease(1498, TOTAL_FRAMES), hardCut: false },
];

const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  {
    frame: 0,
    emotion: "neutral",
    stageX: 0,
    stageY: 135,
    facingDeg: 0,
    handPose: "open",
    gazeX: 0,
    gazeY: 0,
  },
  {
    frame: 56,
    emotion: "anxious",
    stageX: -95,
    stageY: 120,
    facingDeg: 14,
    handPose: "reach",
    gazeX: 8,
    gazeY: -2,
  },
  {
    frame: 195,
    emotion: "anxious",
    stageX: -65,
    stageY: 132,
    facingDeg: 12,
    handPose: "temple",
    gazeX: 7,
    gazeY: -1,
  },
  {
    frame: 360,
    emotion: "anxious",
    stageX: -110,
    stageY: 142,
    facingDeg: 16,
    handPose: "fist",
    gazeX: 8,
    gazeY: 2,
  },
  {
    frame: 570,
    emotion: "anxious",
    stageX: -50,
    stageY: 128,
    facingDeg: -10,
    handPose: "temple",
    gazeX: -6,
    gazeY: 1,
  },
  {
    frame: 810,
    emotion: "anxious",
    stageX: -35,
    stageY: 136,
    facingDeg: 8,
    handPose: "fist",
    gazeX: 4,
    gazeY: 0,
  },
  {
    frame: 1050,
    emotion: "explaining",
    stageX: 35,
    stageY: 132,
    facingDeg: -12,
    handPose: "open",
    gazeX: -4,
    gazeY: -1,
  },
  {
    frame: 1260,
    emotion: "explaining",
    stageX: -22,
    stageY: 136,
    facingDeg: 10,
    handPose: "reach",
    gazeX: 3,
    gazeY: -1,
  },
  {
    frame: 1498,
    emotion: "clarity",
    stageX: 0,
    stageY: 135,
    facingDeg: 0,
    handPose: "open",
    gazeX: 0,
    gazeY: -2,
  },
  {
    frame: TOTAL_FRAMES,
    emotion: "clarity",
    stageX: 0,
    stageY: 135,
    facingDeg: 0,
    handPose: "open",
    gazeX: 0,
    gazeY: 0,
  },
];

/** Heart-locked pulse rings + notification pill anchored to live actor heart */
const NotificationPulseProp: React.FC<{
  heartX: number;
  heartY: number;
  pillX: number;
  pillY: number;
}> = ({ heartX, heartY, pillX, pillY }) => {
  const frame = useCurrentFrame();
  if (frame < 40 || frame >= 810) return null;

  const fadeIn = interpolate(frame, [40, 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [785, 810], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const op = fadeIn * fadeOut;

  const beatPhase = (frame % 18) / 18;
  const ringR1 = 56 + beatPhase * 135;
  const ringOp1 = (1 - beatPhase) * 0.72;

  const beatPhase2 = ((frame + 9) % 18) / 18;
  const ringR2 = 56 + beatPhase2 * 135;
  const ringOp2 = (1 - beatPhase2) * 0.48;

  const pingBob = Math.sin(frame * 0.18) * 5;
  const pingScale =
    frame >= 40 && frame <= 64
      ? 1 + 0.14 * Math.sin(((frame - 40) / 24) * Math.PI)
      : 1;

  return (
    <g opacity={op}>
      {frame >= 56 && (
        <>
          <circle
            cx={heartX}
            cy={heartY}
            r={ringR1}
            fill="none"
            stroke="#EF4444"
            strokeWidth={3.6}
            opacity={ringOp1}
          />
          <circle
            cx={heartX}
            cy={heartY}
            r={ringR2}
            fill="none"
            stroke="#FCA5A5"
            strokeWidth={2.4}
            opacity={ringOp2}
          />
        </>
      )}
      <g transform={`translate(${pillX}, ${pillY + pingBob}) scale(${pingScale})`}>
        <rect
          x={-76}
          y={-30}
          width={152}
          height={60}
          rx={30}
          fill="rgba(239,68,68,0.24)"
          stroke="#EF4444"
          strokeWidth={3}
        />
        <circle cx={-38} cy={0} r={10} fill="#EF4444" />
        <rect x={-14} y={-6} width={66} height={12} rx={6} fill="#FECACA" />
      </g>
    </g>
  );
};

/** Ep5-style Illusion of Story vs Reality Cutaway (27s - 35s, frames 810 - 1050) */
const IllusionVsRealityCutaway: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - 810;
  const opacity =
    interpolate(local, [0, 14], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(local, [224, 240], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const pulseScale = 1 + Math.sin(local * 0.28) * 0.05;
  const reveal = interpolate(local, [12, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundColor: "#05070B",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: HMK_V2_FONT,
        direction: "rtl",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 42%, rgba(239,68,68,0.22) 0%, rgba(245,158,11,0.08) 45%, #05070B 78%)",
        }}
      />

      <div
        style={{
          position: "relative",
          width: 900,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 34,
          padding: "0 24px",
        }}
      >
        <div
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: "#FBBF24",
            letterSpacing: "0.02em",
            opacity: reveal,
          }}
        >
          چرا قلبت این‌طور می‌کوبه؟
        </div>

        {/* Side-by-side Illusion vs Reality cards */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 28,
            width: "100%",
            justifyContent: "center",
          }}
        >
          {/* Card 1: Mental Illusion */}
          <div
            style={{
              flex: 1,
              background: "rgba(127, 29, 29, 0.28)",
              border: "2.5px solid rgba(239, 68, 68, 0.72)",
              borderRadius: 28,
              padding: "36px 26px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
              transform: `scale(${pulseScale})`,
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 700, color: "#FCA5A5" }}>
              توهمِ ذهن
            </div>
            <div
              style={{
                fontSize: 40,
                fontWeight: 900,
                color: "#FFFFFF",
                textAlign: "center",
                lineHeight: 1.35,
              }}
            >
              قصه‌ای که تو ساختی
            </div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 600,
                color: "#FECACA",
                textAlign: "center",
              }}
            >
              «نکنه سرد شده؟ نکنه بره؟»
            </div>
          </div>

          {/* Card 2: Reality */}
          <div
            style={{
              flex: 1,
              background: "rgba(15, 23, 42, 0.78)",
              border: "2.5px solid rgba(251, 191, 36, 0.65)",
              borderRadius: 28,
              padding: "36px 26px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 700, color: "#FDE68A" }}>
              واقعیتِ لحظه
            </div>
            <div
              style={{
                fontSize: 40,
                fontWeight: 900,
                color: "#FFFFFF",
                textAlign: "center",
                lineHeight: 1.35,
              }}
            >
              فقط یک صدای دیجیتال
            </div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 600,
                color: "#CBD5E1",
                textAlign: "center",
              }}
            >
              هیچ خطری در اتاق نیست
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const ReelNotifPalpitationV24: React.FC = () => {
  const frame = useCurrentFrame();

  const ghostOpacity = interpolate(
    frame,
    [40, 68, 790, 810],
    [0, 0.74, 0.74, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const ghostX = 835;
  const ghostY = 690;
  const ghostScale = 0.76;

  // Exact pixel-locked heart position & ghost chest anchor
  const heartPos = getActorHeartPosition(
    frame,
    ACTOR_KEYFRAMES,
    AUDIO_ENVELOPE,
    ACTOR_LEFT,
    ACTOR_TOP
  );
  const ghostPos = getGhostAnchorPosition(ghostX, ghostY, ghostScale, frame);

  const tetherOpacity = interpolate(
    frame,
    [48, 72, 1495, 1540],
    [0, 0.92, 0.92, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Also show tether during 35s-50s (after cutaway) until snap at 1498
  const showTether = frame >= 48 && (frame < 810 || frame >= 1050) && frame < 1545;

  const isCutaway = frame >= 810 && frame < 1050;

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={CAMERA_CUTS}
        actorKeyframes={ACTOR_KEYFRAMES}
        backgroundLayer={
          <>
            <Sequence from={0} durationInFrames={56}>
              <DepthLayeredWord text="تپش؟" color="#F59E0B" y={600} />
            </Sequence>
            <Sequence from={56} durationInFrames={272}>
              <DepthLayeredWord text="قصه‌سازی" color="#EF4444" y={590} />
            </Sequence>
            <Sequence from={328} durationInFrames={482}>
              <DepthLayeredWord text="آدرنالین" color="#EF4444" y={590} />
            </Sequence>
            <Sequence from={1050} durationInFrames={448}>
              <DepthLayeredWord text="سه ثانیه مکث" color="#FBBF24" y={585} />
            </Sequence>
            <Sequence from={1498} durationInFrames={TOTAL_FRAMES - 1498}>
              <DepthLayeredWord text="رهایی" color="#FBBF24" y={585} />
            </Sequence>
          </>
        }
      >
        {/* Expressive Dyadic Partner Silhouette */}
        {ghostOpacity > 0.01 && (
          <HmkGhostSilhouette
            x={ghostX}
            y={ghostY}
            scale={ghostScale}
            opacity={ghostOpacity}
            rimColor={frame >= 328 ? "#EF4444" : "#F59E0B"}
            tiltDeg={-4}
            phoneGlow={frame >= 40 && frame < 810 ? 0.95 : 0.45}
          />
        )}

        {/* Primary Actor Mounted in Exact Stage Box (140, 410, 800x1020) */}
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

        {/* Pixel-Locked Heart Tether connecting Actor Heart <-> Ghost Chest */}
        {showTether && (
          <TactileHeartTether
            fromX={heartPos.x}
            fromY={heartPos.y}
            toX={frame >= 1050 ? 830 : ghostPos.x}
            toY={frame >= 1050 ? 640 : ghostPos.y}
            color={frame >= 328 && frame < 1050 ? "#EF4444" : "#F59E0B"}
            tension={frame >= 328 && frame < 1050 ? 0.92 : 0.65}
            snapFrame={1498}
            opacity={tetherOpacity}
          />
        )}

        {/* Heart-Locked Notification Pulse Rings + Clarity Release Aura */}
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 13 }}
        >
          <NotificationPulseProp
            heartX={heartPos.x}
            heartY={heartPos.y}
            pillX={810}
            pillY={405}
          />
          {frame >= 1498 && (
            <circle
              cx={heartPos.x}
              cy={heartPos.y}
              r={95 + Math.sin(frame * 0.12) * 14}
              fill="none"
              stroke="#FBBF24"
              strokeWidth={3.4}
              opacity={0.62}
            />
          )}
        </svg>
      </HmkSceneStageV2>

      {/* Editorial Cutaway (27s - 35s) */}
      {isCutaway && (
        <Sequence from={810} durationInFrames={240}>
          <IllusionVsRealityCutaway />
        </Sequence>
      )}

      {/* Top Hook Banner (0-3.2s) */}
      <Sequence from={0} durationInFrames={96}>
        <HmkHookBanner
          title="تپش قلب با صدای پیام؟"
          subtitle="توهمِ ذهن قبل از خوندنِ صفحه"
          accentColor="#F59E0B"
        />
      </Sequence>

      {/* Kinetic Key Callouts */}
      <Sequence from={115} durationInFrames={85}>
        <HmkKineticCallout
          text="معنیِ سنگینِ یک صدا"
          color="#EF4444"
          top={430}
        />
      </Sequence>
      <Sequence from={540} durationInFrames={95}>
        <HmkKineticCallout
          text="جایزه یا زنگِ خطر؟"
          color="#EF4444"
          top={430}
        />
      </Sequence>
      <Sequence from={1325} durationInFrames={95}>
        <HmkKineticCallout
          text="۳ ثانیه مکث قبل از گوشی"
          color="#FBBF24"
          top={430}
        />
      </Sequence>
      <Sequence from={1590} durationInFrames={TOTAL_FRAMES - 1590}>
        <HmkKineticCallout
          text="عدد ۷ رو کامنت کن"
          color="#FBBF24"
          top={430}
        />
      </Sequence>

      <HmkBrandBadgeV2 />
      <MinimalLowerThird title="تپش قلبِ نوتیفیکیشن • تلهٔ توهمِ ذهن" />
      <HmkCaptionTrack cues={CAPTION_CUES} audioEnvelope={AUDIO_ENVELOPE} />
    </AbsoluteFill>
  );
};

export const ReelNotifPalpitationV24Root: React.FC = () => (
  <Composition
    id="Reel-NotifPalpitation-V24-60s"
    component={ReelNotifPalpitationV24}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={1080}
    height={1920}
  />
);

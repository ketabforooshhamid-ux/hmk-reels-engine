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
import audioEnvelopeRaw from "./failure_shame_audio_envelope.json";

const AUDIO_ENVELOPE: number[] = Array.isArray(audioEnvelopeRaw)
  ? (audioEnvelopeRaw as number[])
  : [];

const FPS = 30;
const DURATION_SEC = 58;
const TOTAL_FRAMES = DURATION_SEC * FPS; // 1740

const ACTOR_LEFT = 140;
const ACTOR_TOP = 410;

// Exact silencedetect timestamps of failure_shame_tts_pre.wav (57.24s)
const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 1.98, text: "وقتی به هدفت نمی‌رسی،", emphasis: true },
  {
    startSec: 2.58,
    endSec: 4.9,
    text: "بدترین ضربه خودِ شکست نیست؛ اون صدایِ توی سرته.",
    emphasis: true,
  },
  {
    startSec: 5.55,
    endSec: 7.03,
    text: "بلافاصله زیرِ پوستت زمزمه می‌کنه:",
  },
  {
    startSec: 7.51,
    endSec: 9.75,
    text: "«دیدی بازم نتونستی؟»",
    emphasis: true,
  },
  {
    startSec: 10.12,
    endSec: 11.41,
    text: "دست‌هات سرد می‌شه، گلوت می‌گیره،",
  },
  {
    startSec: 12.68,
    endSec: 14.77,
    text: "و سعی می‌کنی تلاشت رو قایم کنی",
  },
  {
    startSec: 14.95,
    endSec: 18.38,
    text: "تا کسی نبینه زمین خوردی.",
    emphasis: true,
  },
  {
    startSec: 18.9,
    endSec: 22.69,
    text: "خطرناک‌ترین لحظه اینجاست که مغزت یه جمله رو عوض می‌کنه:",
  },
  {
    startSec: 23.04,
    endSec: 24.84,
    text: "به‌جایِ «این بار نشد»،",
    emphasis: true,
  },
  {
    startSec: 25.23,
    endSec: 28.32,
    text: "می‌بافه: «من اصلاً آدمِ این کار نیستم؛ من بی‌عرضه‌ام».",
    emphasis: true,
  },
  {
    startSec: 28.99,
    endSec: 33.71,
    text: "وقتی یک شکستِ مقطعی رو به کلِ شخصیتت گره می‌زنی،",
  },
  {
    startSec: 33.99,
    endSec: 36.6,
    text: "از آینه و شروعِ دوباره فرار می‌کنی؛",
    emphasis: true,
  },
  {
    startSec: 37.04,
    endSec: 40.44,
    text: "چون شرم، تو رو قانع کرده مشکل از ریشهٔ خودته.",
    emphasis: true,
  },
  {
    startSec: 41.2,
    endSec: 43.41,
    text: "اما یه لحظه مکث کن و از این قصه بیا بیرون.",
    emphasis: true,
  },
  {
    startSec: 43.91,
    endSec: 48.02,
    text: "شکست یعنی روشِ این مرحله جواب نداد، نه اینکه تو کم باشی.",
  },
  {
    startSec: 48.5,
    endSec: 52.57,
    text: "ارزشِ تو با نتیجهٔ یک آزمایش صفر نمی‌شه.",
    emphasis: true,
  },
  {
    startSec: 53.01,
    endSec: 57.04,
    text: "برای رهایی از تلهٔ شرم و شروعِ دوباره، عدد هفت رو کامنت کن.",
    emphasis: true,
  },
];

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 60),
  { ...NARRATIVE_CAMERA.overShoulderProp(60, 225, "right"), hardCut: true },
  { ...NARRATIVE_CAMERA.claustrophobicPressure(225, 567), hardCut: true },
  { ...NARRATIVE_CAMERA.claustrophobicPressure(567, 870), hardCut: true },
  { startFrame: 870, endFrame: 1110, zoomFrom: 1.0, zoomTo: 1.0 },
  NARRATIVE_CAMERA.explainingPan(1110, 1236, 1),
  { ...NARRATIVE_CAMERA.lowAngleRelease(1236, TOTAL_FRAMES), hardCut: false },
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
    frame: 60,
    emotion: "depressed",
    stageX: -65,
    stageY: 140,
    facingDeg: 10,
    handPose: "temple",
    gazeX: 4,
    gazeY: 5,
  },
  {
    frame: 225,
    emotion: "depressed",
    stageX: -80,
    stageY: 144,
    facingDeg: 12,
    handPose: "fist",
    gazeX: 5,
    gazeY: 6,
  },
  {
    frame: 303,
    emotion: "numb",
    stageX: -70,
    stageY: 142,
    facingDeg: -8,
    handPose: "fist",
    gazeX: -4,
    gazeY: 5,
  },
  {
    frame: 448,
    emotion: "depressed",
    stageX: -90,
    stageY: 146,
    facingDeg: 14,
    handPose: "temple",
    gazeX: 6,
    gazeY: 6,
  },
  {
    frame: 567,
    emotion: "anxious",
    stageX: -95,
    stageY: 136,
    facingDeg: 15,
    handPose: "temple",
    gazeX: 8,
    gazeY: 2,
  },
  {
    frame: 750,
    emotion: "anxious",
    stageX: -60,
    stageY: 140,
    facingDeg: -12,
    handPose: "fist",
    gazeX: -6,
    gazeY: 3,
  },
  {
    frame: 870,
    emotion: "anxious",
    stageX: -35,
    stageY: 138,
    facingDeg: 8,
    handPose: "fist",
    gazeX: 4,
    gazeY: 2,
  },
  {
    frame: 1110,
    emotion: "explaining",
    stageX: 28,
    stageY: 132,
    facingDeg: -10,
    handPose: "open",
    gazeX: -4,
    gazeY: -1,
  },
  {
    frame: 1236,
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

/** Heart-locked shame-weight rings anchored to live actor heart */
const ShameWeightProp: React.FC<{
  heartX: number;
  heartY: number;
  isIdentityTrap: boolean;
}> = ({ heartX, heartY, isIdentityTrap }) => {
  const frame = useCurrentFrame();
  if (frame < 55 || frame >= 870) return null;

  const fadeIn = interpolate(frame, [55, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [845, 870], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const op = fadeIn * fadeOut;

  const beatPeriod = isIdentityTrap ? 18 : 26;
  const beatPhase = (frame % beatPeriod) / beatPeriod;
  const ringR1 = 52 + beatPhase * 125;
  const ringOp1 = (1 - beatPhase) * (isIdentityTrap ? 0.72 : 0.55);

  const beatPhase2 = ((frame + Math.floor(beatPeriod / 2)) % beatPeriod) / beatPeriod;
  const ringR2 = 52 + beatPhase2 * 125;
  const ringOp2 = (1 - beatPhase2) * (isIdentityTrap ? 0.48 : 0.36);

  const strokePrimary = isIdentityTrap ? "#EF4444" : "#3B82F6";
  const strokeSecondary = isIdentityTrap ? "#FCA5A5" : "#93C5FD";

  return (
    <g opacity={op}>
      <circle
        cx={heartX}
        cy={heartY}
        r={ringR1}
        fill="none"
        stroke={strokePrimary}
        strokeWidth={3.4}
        opacity={ringOp1}
      />
      <circle
        cx={heartX}
        cy={heartY}
        r={ringR2}
        fill="none"
        stroke={strokeSecondary}
        strokeWidth={2.2}
        opacity={ringOp2}
      />
    </g>
  );
};

/** Editorial Cutaway (29s - 37s, frames 870 - 1110): Shame Story vs Reality */
const ShameVsRealityCutaway: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - 870;
  const opacity =
    interpolate(local, [0, 14], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(local, [224, 240], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const pulseScale = 1 + Math.sin(local * 0.24) * 0.04;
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
            "radial-gradient(circle at 50% 42%, rgba(239,68,68,0.20) 0%, rgba(245,158,11,0.08) 45%, #05070B 78%)",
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
          مرزِ بینِ شکست و هویت کجاست؟
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 28,
            width: "100%",
            justifyContent: "center",
          }}
        >
          {/* Card 1: Shame Story */}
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
              قصهٔ شرم
            </div>
            <div
              style={{
                fontSize: 38,
                fontWeight: 900,
                color: "#FFFFFF",
                textAlign: "center",
                lineHeight: 1.35,
              }}
            >
              من اصلاً بی‌عرضه‌ام
            </div>
            <div
              style={{
                fontSize: 25,
                fontWeight: 600,
                color: "#FECACA",
                textAlign: "center",
              }}
            >
              گره زدنِ یک نتیجه به کلِ شخصیت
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
              واقعیتِ مسیر
            </div>
            <div
              style={{
                fontSize: 38,
                fontWeight: 900,
                color: "#FFFFFF",
                textAlign: "center",
                lineHeight: 1.35,
              }}
            >
              این بار روش جواب نداد
            </div>
            <div
              style={{
                fontSize: 25,
                fontWeight: 600,
                color: "#CBD5E1",
                textAlign: "center",
              }}
            >
              ارزشِ تو با یک آزمایش صفر نمی‌شه
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const ReelFailureShame: React.FC = () => {
  const frame = useCurrentFrame();

  const ghostOpacity = interpolate(
    frame,
    [55, 85, 845, 870],
    [0, 0.68, 0.68, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const ghostX = 835;
  const ghostY = 695;
  const ghostScale = 0.75;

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
    [58, 82, 1232, 1275],
    [0, 0.9, 0.9, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const showTether =
    frame >= 58 && (frame < 870 || frame >= 1110) && frame < 1280;
  const isCutaway = frame >= 870 && frame < 1110;
  const isIdentityTrap = frame >= 567 && frame < 870;

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={CAMERA_CUTS}
        actorKeyframes={ACTOR_KEYFRAMES}
        backgroundLayer={
          <>
            <Sequence from={0} durationInFrames={60}>
              <DepthLayeredWord text="شکست؟" color="#F59E0B" y={600} />
            </Sequence>
            <Sequence from={60} durationInFrames={165}>
              <DepthLayeredWord text="صدایِ سر" color="#3B82F6" y={590} />
            </Sequence>
            <Sequence from={225} durationInFrames={342}>
              <DepthLayeredWord text="پنهان‌کاری" color="#0EA5E9" y={590} />
            </Sequence>
            <Sequence from={567} durationInFrames={303}>
              <DepthLayeredWord text="برچسبِ شرم" color="#EF4444" y={590} />
            </Sequence>
            <Sequence from={1110} durationInFrames={126}>
              <DepthLayeredWord text="تلهٔ شرم" color="#F59E0B" y={585} />
            </Sequence>
            <Sequence from={1236} durationInFrames={TOTAL_FRAMES - 1236}>
              <DepthLayeredWord text="شروعِ دوباره" color="#FBBF24" y={585} />
            </Sequence>
          </>
        }
      >
        {/* Inner Judge / Shame Shadow Silhouette */}
        {ghostOpacity > 0.01 && (
          <HmkGhostSilhouette
            x={ghostX}
            y={ghostY}
            scale={ghostScale}
            opacity={ghostOpacity}
            rimColor={isIdentityTrap ? "#EF4444" : "#3B82F6"}
            tiltDeg={-5}
            phoneGlow={0.12}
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

        {/* Pixel-Locked Heart Tether connecting Actor Heart <-> Shame Shadow */}
        {showTether && (
          <TactileHeartTether
            fromX={heartPos.x}
            fromY={heartPos.y}
            toX={frame >= 1110 ? 830 : ghostPos.x}
            toY={frame >= 1110 ? 645 : ghostPos.y}
            color={
              isIdentityTrap
                ? "#EF4444"
                : frame >= 1110
                ? "#F59E0B"
                : "#3B82F6"
            }
            tension={isIdentityTrap ? 0.94 : 0.68}
            snapFrame={1236}
            opacity={tetherOpacity}
          />
        )}

        {/* Heart-Locked Shame Pulse Rings + Clarity Release Aura */}
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 13,
          }}
        >
          <ShameWeightProp
            heartX={heartPos.x}
            heartY={heartPos.y}
            isIdentityTrap={isIdentityTrap}
          />
          {frame >= 1236 && (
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

      {/* Editorial Cutaway (29s - 37s) */}
      {isCutaway && (
        <Sequence from={870} durationInFrames={240}>
          <ShameVsRealityCutaway />
        </Sequence>
      )}

      {/* Top Hook Banner (0-3.2s) */}
      <Sequence from={0} durationInFrames={96}>
        <HmkHookBanner
          title="شرمِ پنهان بعد از شکست"
          subtitle="وقتی «این بار نشد» می‌شه «من بی‌عرضه‌ام»"
          accentColor="#F59E0B"
        />
      </Sequence>

      {/* Kinetic Key Callouts */}
      <Sequence from={220} durationInFrames={85}>
        <HmkKineticCallout
          text="دیدی بازم نتونستی؟"
          color="#3B82F6"
          top={430}
        />
      </Sequence>
      <Sequence from={690} durationInFrames={95}>
        <HmkKineticCallout
          text="شکست ≠ بی‌عرضگی"
          color="#EF4444"
          top={430}
        />
      </Sequence>
      <Sequence from={1245} durationInFrames={95}>
        <HmkKineticCallout
          text="از قصهٔ شرم بیا بیرون"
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
      <MinimalLowerThird title="شرمِ پنهان بعد از شکست • محور ۲" />
      <HmkCaptionTrack cues={CAPTION_CUES} audioEnvelope={AUDIO_ENVELOPE} />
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

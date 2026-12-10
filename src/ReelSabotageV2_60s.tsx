import React from "react";
import {
  AbsoluteFill,
  Composition,
  Easing,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { CameraCut, HmkSceneStageV2 } from "./HmkSceneStageV2";
import {
  DepthLayeredWord,
  GlassShardTag,
  HMK_V2_FONT,
  HMK_V2_FONT_CSS,
  HmkBrandBadgeV2,
  HookPunch,
  MinimalLowerThird,
  NegativeSpaceSlam,
} from "./HmkKineticTypeV2";

const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  {
    frame: 0,
    emotion: "explaining",
    stageX: -120,
    stageY: 20,
    facingDeg: 18,
    handPose: "reach",
    gazeX: 10,
    gazeY: -4,
  },
  {
    frame: 132, // 4.40s: Glass ceiling slams!
    emotion: "anxious",
    stageX: 20,
    stageY: 0,
    facingDeg: 0,
    handPose: "fist",
    gazeX: 0,
    gazeY: -6,
  },
  {
    frame: 428, // 14.28s: Nervous system alarm
    emotion: "anxious",
    stageX: 95,
    stageY: 12,
    facingDeg: -10,
    handPose: "temple",
    gazeX: -10,
    gazeY: 0,
  },
  {
    frame: 698, // 23.28s: Pulling the brake -> slump
    emotion: "depressed",
    stageX: -115,
    stageY: 45,
    facingDeg: -16,
    handPose: "open",
    gazeX: -6,
    gazeY: 6,
  },
  {
    frame: 1156, // 38.55s: Re-calibrating thermostat -> step forward
    emotion: "explaining",
    stageX: 40,
    stageY: 0,
    facingDeg: 12,
    handPose: "reach",
    gazeX: 8,
    gazeY: -2,
  },
  {
    frame: 1428, // 47.60s: Clarity & safety at peak
    emotion: "clarity",
    stageX: 0,
    stageY: -10,
    facingDeg: 0,
    handPose: "open",
    gazeX: 0,
    gazeY: -4,
  },
];

// Hard Cinematic Camera Cuts (Pattern Interrupt every 2.5 - 4s)
const CAMERA_CUTS: CameraCut[] = [
  {
    startFrame: 0,
    endFrame: 132, // Wide climbing shot
    zoomFrom: 0.98,
    zoomTo: 1.06,
    panXFrom: 25,
    panYTo: -15,
    glassWallGap: 420,
  },
  {
    startFrame: 132,
    endFrame: 270, // Hard ECU cut on glass ceiling slam
    zoomFrom: 1.38,
    zoomTo: 1.28,
    panXFrom: 0,
    panXTo: 0,
    panYFrom: 65,
    panYTo: 35,
    tiltDeg: -1.4,
    glassWallGap: 260,
  },
  {
    startFrame: 270,
    endFrame: 428, // 3/4 Glass corridor
    zoomFrom: 1.12,
    zoomTo: 1.18,
    panXFrom: -35,
    panXTo: -50,
    tiltDeg: 1.2,
    glassWallGap: 205,
  },
  {
    startFrame: 428,
    endFrame: 698, // ECU Eye + Heart under red alarm
    zoomFrom: 1.44,
    zoomTo: 1.52,
    panXFrom: -95,
    panXTo: -105,
    panYFrom: 95,
    panYTo: 110,
    tiltDeg: -1.8,
    glassWallGap: 165,
  },
  {
    startFrame: 698,
    endFrame: 975, // Wide depressed slump
    zoomFrom: 0.96,
    zoomTo: 1.02,
    panXFrom: 45,
    panXTo: 35,
    panYFrom: -20,
    panYTo: -10,
    glassWallGap: 320,
  },
  {
    startFrame: 975,
    endFrame: 1156, // Editorial Cutaway (Thermostat Gauge)
    zoomFrom: 1.0,
    zoomTo: 1.06,
    glassWallGap: 520,
  },
  {
    startFrame: 1156,
    endFrame: 1428, // 3/4 Pivot + sliding limit bar up
    zoomFrom: 1.14,
    zoomTo: 1.04,
    panXFrom: -20,
    panXTo: 0,
    tiltDeg: 0.8,
    glassWallGap: 380,
  },
  {
    startFrame: 1428,
    endFrame: 1620, // Low-Angle Clarity Reveal
    zoomFrom: 0.94,
    zoomTo: 1.0,
    panYFrom: 25,
    panYTo: 0,
    glassWallGap: 580,
  },
];

/** Visual Prop 1: Rising Golden Steps + Summit Door + Slamming Glass Ceiling */
const StepsAndCeilingProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ceilingDrop =
    frame >= 132
      ? spring({
          frame: frame - 132,
          fps,
          config: { damping: 12, stiffness: 220 },
        })
      : 0;
  const ceilingY = interpolate(ceilingDrop, [0, 1], [-180, 520]);
  const ceilingMelt =
    frame >= 1156
      ? interpolate(frame, [1156, 1210], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const isDepressed = frame >= 698 && frame < 975;

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      {/* Golden Summit Door on Upper Right */}
      <g
        transform="translate(760, 480)"
        opacity={frame < 975 ? (isDepressed ? 0.25 : 0.85) : 0}
      >
        <rect
          x="-65"
          y="-130"
          width="130"
          height="240"
          rx="12"
          fill="rgba(251, 191, 36, 0.14)"
          stroke="#FBBF24"
          strokeWidth="3"
        />
        <circle cx="-35" cy="0" r="8" fill="#FDE68A" />
      </g>

      {/* Rising Luminous Steps */}
      {[0, 1, 2].map((i) => {
        const shatter = isDepressed ? (i + 1) * 28 : 0;
        const rot = isDepressed ? (i % 2 === 0 ? -14 : 18) : 0;
        return (
          <rect
            key={i}
            x={330 + i * 115}
            y={1280 - i * 85 + shatter}
            width={110}
            height={14}
            rx={7}
            fill={isDepressed ? "#475569" : "#FBBF24"}
            opacity={frame < 975 ? 0.72 : 0}
            transform={`rotate(${rot}, ${385 + i * 115}, ${1287 - i * 85})`}
          />
        );
      })}

      {/* Slamming Glass Ceiling */}
      {frame >= 132 && frame < 1215 && (
        <g transform={`translate(540, ${ceilingY})`} opacity={ceilingMelt}>
          <rect
            x="-380"
            y="-14"
            width="760"
            height="28"
            rx="10"
            fill="rgba(239, 68, 68, 0.28)"
            stroke="#F87171"
            strokeWidth="3"
          />
          <line
            x1="-360"
            y1="0"
            x2="360"
            y2="0"
            stroke="#FCA5A5"
            strokeWidth="1.5"
            strokeDasharray="18 10"
          />
        </g>
      )}
    </svg>
  );
};

/** Visual Prop 2: Editorial Cutaway — Nervous System Thermostat Gauge (No Actor!) */
const ThermostatCutaway: React.FC = () => {
  const frame = useCurrentFrame(); // local frame 0..181
  // Needle climbs toward gold zone, hits red limit bar, and snaps back!
  const cycle = (frame % 75) / 75;
  const needleVal =
    cycle < 0.65
      ? interpolate(cycle, [0, 0.65], [0.25, 0.78], { easing: Easing.out(Easing.quad) })
      : interpolate(cycle, [0.65, 1.0], [0.78, 0.25], { easing: Easing.in(Easing.cubic) });

  const isAlarm = needleVal > 0.62;
  const barY = 960 - needleVal * 460;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <svg width={760} height={900} viewBox="0 0 760 900">
        {/* Outer Glass Gauge */}
        <rect
          x="290"
          y="160"
          width="180"
          height="580"
          rx="90"
          fill="rgba(15, 23, 42, 0.72)"
          stroke={isAlarm ? "#EF4444" : "#94A3B8"}
          strokeWidth="4"
        />

        {/* Gold Zone Above Limit */}
        <rect
          x="312"
          y="185"
          width="136"
          height="190"
          rx="68"
          fill="rgba(251, 191, 36, 0.16)"
        />

        {/* Red Upper Limit Line */}
        <line
          x1="230"
          y1="380"
          x2="530"
          y2="380"
          stroke="#EF4444"
          strokeWidth="6"
          strokeDasharray="16 10"
        />
        <circle cx="230" cy="380" r="10" fill="#EF4444" />
        <circle cx="530" cy="380" r="10" fill="#EF4444" />

        {/* Rising Mercury / Energy Column */}
        <rect
          x="328"
          y={barY - 220}
          width="104"
          height={Math.max(40, 720 - (barY - 220))}
          rx="52"
          fill={isAlarm ? "#EF4444" : "#F59E0B"}
          opacity="0.88"
        />

        {/* Alarm Shockwave Ring when hitting limit */}
        {isAlarm && (
          <circle
            cx="380"
            cy="380"
            r={90 + (frame % 18) * 6}
            fill="none"
            stroke="#F87171"
            strokeWidth="3"
            opacity={1 - (frame % 18) / 18}
          />
        )}
      </svg>
    </AbsoluteFill>
  );
};

export const ReelSabotageV2_60s: React.FC = () => {
  const frame = useCurrentFrame();
  const isEditorialCutaway = frame >= 975 && frame < 1156;
  const isHook = frame < 132;
  const isClarity = frame >= 1428;

  return (
    <AbsoluteFill>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={CAMERA_CUTS}
        actorKeyframes={ACTOR_KEYFRAMES}
        backgroundLayer={
          frame >= 698 && frame < 975 ? (
            <Sequence from={698} durationInFrames={277}>
              <DepthLayeredWord word="عقب‌نشینی" color="#64748B" top={430} />
            </Sequence>
          ) : undefined
        }
      >
        {/* Visual Props: Steps, Summit Door, Glass Ceiling */}
        <StepsAndCeilingProp />

        {/* Actor (hidden during pure Editorial Cutaway 975..1156) */}
        {!isEditorialCutaway && (
          <AbsoluteFill
            style={{
              justifyContent: "center",
              alignItems: "center",
              top: 130,
            }}
          >
            <HmkActorRigV2 keyframes={ACTOR_KEYFRAMES} scale={1.1} />
          </AbsoluteFill>
        )}

        {/* Editorial Cutaway (32.51–38.55s): Nervous System Thermostat Gauge */}
        {isEditorialCutaway && (
          <Sequence from={975} durationInFrames={181}>
            <ThermostatCutaway />
          </Sequence>
        )}
      </HmkSceneStageV2>

      {/* Non-Repetitive 1-3 Word Kinetic Typography */}
      <Sequence from={0} durationInFrames={132}>
        <HookPunch text="نزدیکِ موفقیت؟" accentColor="#FBBF24" durationInFrames={132} />
      </Sequence>

      <Sequence from={132} durationInFrames={138}>
        <NegativeSpaceSlam
          text="ترمزِ ناخودآگاه"
          accentColor="#F87171"
          top={260}
          right={72}
          durationInFrames={138}
        />
      </Sequence>

      <Sequence from={270} durationInFrames={158}>
        <GlassShardTag
          text="آشنا = امن"
          accentColor="#F59E0B"
          top={240}
          left={80}
          durationInFrames={158}
        />
      </Sequence>

      <Sequence from={428} durationInFrames={270}>
        <NegativeSpaceSlam
          text="آژیرِ خطر"
          accentColor="#EF4444"
          top={230}
          left={84}
          durationInFrames={270}
        />
      </Sequence>

      <Sequence from={975} durationInFrames={181}>
        <GlassShardTag
          text="سقفِ تحمل"
          accentColor="#EF4444"
          top={210}
          left={340}
          durationInFrames={181}
        />
      </Sequence>

      <Sequence from={1156} durationInFrames={272}>
        <NegativeSpaceSlam
          text="تنظیمِ دوباره"
          accentColor="#FBBF24"
          top={250}
          right={80}
          durationInFrames={272}
        />
      </Sequence>

      <Sequence from={1428} durationInFrames={192}>
        <MinimalLowerThird text="اوج‌گرفتن امن است • گامِ صفر" accentColor="#FDE68A" />
      </Sequence>

      <HmkBrandBadgeV2
        position={isHook ? "top-left" : "bottom-center"}
        glow={isClarity}
      />
    </AbsoluteFill>
  );
};

export const ReelSabotageV2Root: React.FC = () => (
  <Composition
    id="Reel-Sabotage-V2-60s"
    component={ReelSabotageV2_60s}
    durationInFrames={1620}
    fps={30}
    width={1080}
    height={1920}
  />
);

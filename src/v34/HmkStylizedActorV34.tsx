import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ActorEmotion, ActorV2Keyframe, HandPose } from "../HmkActorRigV2";
import { HMK_CHARACTER_DNA } from "../shared/characterDNA";
import { V34_PALETTE } from "./styleV34";

interface HmkStylizedActorV34Props {
  keyframes: ActorV2Keyframe[];
  audioEnvelope?: number[];
  scale?: number;
  coatAccentOverride?: string;
}

interface PoseState {
  spineBend: number;
  headPitch: number;
  browTilt: number;
  eyeAperture: number;
  leftArm: number;
  rightArm: number;
  heartGlow: number;
  heartColor: string;
  coatAccent: string;
  tremor: number;
}

const DNA = HMK_CHARACTER_DNA;

const POSE_BY_EMOTION: Record<ActorEmotion, PoseState> = {
  neutral: {
    spineBend: 0,
    headPitch: 0,
    browTilt: 0,
    eyeAperture: 0.78,
    leftArm: 10,
    rightArm: -10,
    heartGlow: Math.max(DNA.proportions.heartGlowMin, 0.65),
    heartColor: DNA.colors.heartHalo,
    coatAccent: DNA.colors.compassAccent,
    tremor: 0,
  },
  explaining: {
    spineBend: -2,
    headPitch: -2,
    browTilt: -4,
    eyeAperture: 0.9,
    leftArm: 34,
    rightArm: -28,
    heartGlow: 0.8,
    heartColor: DNA.colors.heartHalo,
    coatAccent: DNA.colors.compassAccent,
    tremor: 0,
  },
  anxious: {
    spineBend: 9,
    headPitch: 6,
    browTilt: 14,
    eyeAperture: 0.95,
    leftArm: 22,
    rightArm: -52,
    heartGlow: 0.88,
    heartColor: DNA.colors.compassAccent,
    coatAccent: "#B25238",
    tremor: 1.6,
  },
  angry: {
    spineBend: -4,
    headPitch: 4,
    browTilt: -14,
    eyeAperture: 0.72,
    leftArm: 38,
    rightArm: -42,
    heartGlow: 0.9,
    heartColor: "#D94F30",
    coatAccent: "#9E3B27",
    tremor: 2.0,
  },
  depressed: {
    spineBend: 20,
    headPitch: 20,
    browTilt: 16,
    eyeAperture: 0.36,
    leftArm: 8,
    rightArm: -8,
    heartGlow: DNA.proportions.heartGlowMin,
    heartColor: DNA.colors.coatFill,
    coatAccent: DNA.colors.coatFill,
    tremor: 0,
  },
  numb: {
    spineBend: 8,
    headPitch: 10,
    browTilt: 4,
    eyeAperture: 0.38,
    leftArm: 6,
    rightArm: -6,
    heartGlow: DNA.proportions.heartGlowMin,
    heartColor: DNA.colors.coatFill,
    coatAccent: DNA.colors.coatFill,
    tremor: 0,
  },
  clarity: {
    spineBend: -3,
    headPitch: -4,
    browTilt: -3,
    eyeAperture: 0.88,
    leftArm: 26,
    rightArm: -26,
    heartGlow: Math.min(DNA.proportions.heartGlowMax, 0.96),
    heartColor: DNA.colors.heartHalo,
    coatAccent: DNA.colors.compassAccent,
    tremor: 0,
  },
};

function interpolateKeyframes(frame: number, keyframes: ActorV2Keyframe[]) {
  const sorted = [...keyframes].sort((a, b) => a.frame - b.frame);
  let prev = sorted[0];
  let next = sorted[sorted.length - 1];
  for (let i = 0; i < sorted.length; i++) {
    if (sorted[i].frame <= frame) prev = sorted[i];
    if (sorted[i].frame >= frame) {
      next = sorted[i];
      break;
    }
  }
  const t =
    prev.frame === next.frame
      ? 1
      : interpolate(frame, [prev.frame, next.frame], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.cubic),
        });
  const pA = POSE_BY_EMOTION[prev.emotion];
  const pB = POSE_BY_EMOTION[next.emotion];
  const lerp = (a: number, b: number) => a + (b - a) * t;
  const rawGlow = lerp(prev.heartGlow ?? pA.heartGlow, next.heartGlow ?? pB.heartGlow);
  return {
    spineBend: lerp(pA.spineBend, pB.spineBend),
    headPitch: lerp(pA.headPitch, pB.headPitch),
    browTilt: lerp(pA.browTilt, pB.browTilt),
    eyeAperture: lerp(pA.eyeAperture, pB.eyeAperture),
    leftArm: lerp(pA.leftArm, pB.leftArm),
    rightArm: lerp(pA.rightArm, pB.rightArm),
    heartGlow: Math.max(DNA.proportions.heartGlowMin, Math.min(DNA.proportions.heartGlowMax, rawGlow)),
    facingDeg: lerp(prev.facingDeg ?? 0, next.facingDeg ?? 0),
    gazeX: lerp(prev.gazeX ?? 0, next.gazeX ?? 0),
    gazeY: lerp(prev.gazeY ?? 0, next.gazeY ?? 0),
    tremor: lerp(pA.tremor, pB.tremor),
    heartColor: t > 0.5 ? pB.heartColor : pA.heartColor,
    coatAccent: t > 0.5 ? pB.coatAccent : pA.coatAccent,
    handPose: (t > 0.5 ? next.handPose : prev.handPose) ?? ("open" as HandPose),
  };
}

export const HmkStylizedActorV34: React.FC<HmkStylizedActorV34Props> = ({
  keyframes,
  audioEnvelope,
  scale = DNA.proportions.soloScaleDefault,
  coatAccentOverride,
}) => {
  const frame = useCurrentFrame();
  const pose = interpolateKeyframes(frame, keyframes);
  const coatAccent = coatAccentOverride ?? pose.coatAccent;
  const voiceEnergy = audioEnvelope ? (audioEnvelope[frame] ?? 0.25) : 0.25;
  const breathY = Math.sin(frame * 0.08) * 3.5;
  const microSway = Math.sin(frame * 0.045) * 1.4;
  const jitterX = pose.tremor * Math.sin(frame * 0.85);
  const speakMouth = 2 + voiceEnergy * 9;
  const gestureBoost = voiceEnergy * 10;

  const rightArmAngle =
    pose.handPose === "temple"
      ? -112
      : pose.handPose === "reach"
      ? -68 - gestureBoost
      : pose.rightArm - gestureBoost * 0.6;

  const leftArmAngle =
    pose.handPose === "reach"
      ? 48 + gestureBoost * 0.5
      : pose.leftArm + gestureBoost * 0.6;

  return (
    <svg
      width={800}
      height={1020}
      viewBox="-400 -520 800 1020"
      style={{ overflow: "visible" }}
    >
      <defs>
        <radialGradient id="v34HeartAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={DNA.colors.warmWhite} stopOpacity={0.95} />
          <stop offset="35%" stopColor={pose.heartColor} stopOpacity={0.75} />
          <stop offset="100%" stopColor={pose.heartColor} stopOpacity={0} />
        </radialGradient>
        <filter id="v34PaperShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="6" dy="10" stdDeviation="0" floodColor="rgba(35, 26, 22, 0.16)" />
        </filter>
      </defs>

      <g
        transform={`translate(${jitterX}, ${breathY}) scale(${scale}) rotate(${
          microSway + pose.facingDeg * 0.18
        })`}
      >
        <ellipse cx={0} cy={455} rx={145} ry={22} fill="rgba(35, 26, 22, 0.18)" />

        <g>
          <path d="M -42 150 L -56 438 L -18 446 L -6 156 Z" fill={DNA.colors.inkStroke} />
          <path d="M 42 150 L 56 438 L 18 446 L 6 156 Z" fill={DNA.colors.inkStroke} />
          <path
            d="M -62 436 Q -38 456 -10 446 L -18 432 Z"
            fill={DNA.colors.inkSoft}
            stroke={DNA.colors.heartHalo}
            strokeWidth={2}
          />
          <path
            d="M 62 436 Q 38 456 10 446 L 18 432 Z"
            fill={DNA.colors.inkSoft}
            stroke={DNA.colors.heartHalo}
            strokeWidth={2}
          />
        </g>

        <g transform={`translate(0, 145) rotate(${pose.spineBend * 0.45})`}>
          <g transform={`translate(-76, -245) rotate(${leftArmAngle})`}>
            <path
              d="M -18 0 Q -26 75 -16 142 L 14 140 Q 18 70 16 0 Z"
              fill={DNA.colors.inkSoft}
              stroke={DNA.colors.inkStroke}
              strokeWidth={DNA.proportions.limbStrokePx}
            />
            <g transform="translate(-2, 142) rotate(12)">
              <path
                d="M -13 0 L -9 102 L 13 100 L 13 0 Z"
                fill={coatAccent}
                stroke={DNA.colors.inkStroke}
                strokeWidth={DNA.proportions.limbStrokePx}
              />
              <circle
                cx={2}
                cy={112}
                r={16}
                fill={DNA.colors.skinCream}
                stroke={DNA.colors.inkStroke}
                strokeWidth={DNA.proportions.limbStrokePx}
              />
            </g>
          </g>

          <g filter="url(#v34PaperShadow)">
            <path
              d="M -88 -265 C -96 -140 -108 -10 -116 92 L 116 92 C 108 -10 96 -140 88 -265 Q 0 -292 -88 -265 Z"
              fill={pose.coatAccent}
              stroke={DNA.colors.inkStroke}
              strokeWidth={DNA.proportions.torsoStrokePx}
            />
            <polygon
              points="-34,-274 34,-274 0,-135"
              fill={DNA.colors.skinCream}
              stroke={DNA.colors.inkStroke}
              strokeWidth={DNA.proportions.limbStrokePx}
            />
            <polygon points="-34,-274 -66,-244 -26,-162 0,-135" fill={DNA.colors.inkStroke} />
            <polygon points="34,-274 66,-244 26,-162 0,-135" fill={DNA.colors.inkStroke} />
          </g>

          <g transform="translate(0, -198)">
            <circle cx={0} cy={0} r={44 + voiceEnergy * 14} fill="url(#v34HeartAura)" opacity={pose.heartGlow} />
            <circle cx={0} cy={0} r={20} fill={pose.heartColor} stroke={DNA.colors.inkStroke} strokeWidth={DNA.proportions.limbStrokePx} />
            <polygon points="0,-13 5,-3 13,0 5,3 0,13 -5,3 -13,0 -5,-3" fill={DNA.colors.warmWhite} />
          </g>

          <g transform={`translate(78, -245) rotate(${rightArmAngle})`}>
            <path
              d="M -16 0 Q -18 75 -14 142 L 16 140 Q 26 70 18 0 Z"
              fill={DNA.colors.inkSoft}
              stroke={DNA.colors.inkStroke}
              strokeWidth={DNA.proportions.limbStrokePx}
            />
            <g transform="translate(2, 142) rotate(-18)">
              <path
                d="M -13 0 L -11 104 L 11 104 L 13 0 Z"
                fill={pose.coatAccent}
                stroke={DNA.colors.inkStroke}
                strokeWidth={DNA.proportions.limbStrokePx}
              />
              <path
                d="M -14 104 C -18 122 -8 136 4 134 C 16 132 20 116 12 104 Z"
                fill={DNA.colors.skinCream}
                stroke={DNA.colors.inkStroke}
                strokeWidth={DNA.proportions.limbStrokePx}
              />
            </g>
          </g>

          <g transform={`translate(${pose.facingDeg * 0.4}, -330) rotate(${pose.headPitch * 0.55})`}>
            <rect
              x={-18}
              y={32}
              width={36}
              height={34}
              rx={10}
              fill={DNA.colors.skinCream}
              stroke={DNA.colors.inkStroke}
              strokeWidth={DNA.proportions.limbStrokePx}
            />
            <path
              d="M -68 -24 C -74 -96 74 -96 68 -24 C 76 -6 66 26 54 36 C 50 -2 38 -36 0 -38 C -38 -36 -50 -2 -54 36 C -66 26 -76 -6 -68 -24 Z"
              fill={DNA.colors.inkStroke}
            />
            <path
              d="M -46 -64 Q 0 -86 48 -60"
              fill="none"
              stroke={DNA.colors.heartHalo}
              strokeWidth={3.5}
              strokeLinecap="round"
              opacity={0.85}
            />
            <path
              d="M -52 -24 C -54 24 -32 56 0 58 C 32 56 54 24 52 -24 C 46 -48 -46 -48 -52 -24 Z"
              fill={DNA.colors.skinCream}
              stroke={DNA.colors.inkStroke}
              strokeWidth={DNA.proportions.torsoStrokePx}
            />
            <g transform={`translate(${pose.gazeX * 0.4}, ${pose.gazeY * 0.4})`}>
              <path
                d="M -34 -18 Q -20 -26 -8 -18"
                fill="none"
                stroke={DNA.colors.inkStroke}
                strokeWidth={DNA.proportions.browStrokePx}
                strokeLinecap="round"
                transform={`rotate(${pose.browTilt * 0.45}, -20, -20)`}
              />
              <path
                d="M 8 -18 Q 20 -26 34 -18"
                fill="none"
                stroke={DNA.colors.inkStroke}
                strokeWidth={DNA.proportions.browStrokePx}
                strokeLinecap="round"
                transform={`rotate(${-pose.browTilt * 0.45}, 20, -20)`}
              />
              <ellipse cx={-21} cy={-2} rx={9.5} ry={Math.max(2.5, 9 * pose.eyeAperture)} fill={DNA.colors.inkStroke} />
              <circle cx={-19} cy={-4} r={3} fill={V34_PALETTE.sunlitOchre} />
              <ellipse cx={21} cy={-2} rx={9.5} ry={Math.max(2.5, 9 * pose.eyeAperture)} fill={DNA.colors.inkStroke} />
              <circle cx={23} cy={-4} r={3} fill={V34_PALETTE.sunlitOchre} />
            </g>
            <path
              d="M 0 -2 L -4 14 L 4 16"
              fill="none"
              stroke={DNA.colors.inkStroke}
              strokeWidth={DNA.proportions.noseStrokePx}
              strokeLinecap="round"
            />
            <ellipse
              cx={0}
              cy={32}
              rx={11}
              ry={Math.max(2.2, speakMouth * 0.65)}
              fill={DNA.colors.inkStroke}
            />
          </g>
        </g>
      </g>
    </svg>
  );
};

import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export type ActorEmotion =
  | "neutral"
  | "depressed"
  | "numb"
  | "anxious"
  | "angry"
  | "explaining"
  | "clarity";

export type HandPose = "open" | "fist" | "temple" | "reach" | "closed";

export interface ActorV2Keyframe {
  frame: number;
  emotion: ActorEmotion;
  stageX?: number; // -320..+320 px offset in 1080x1920
  stageY?: number; // -180..+180 px offset
  facingDeg?: number; // pseudo-3D turn: -25 (left) .. 0 (front) .. +25 (right)
  handPose?: HandPose;
  gazeX?: number; // -12..+12
  gazeY?: number; // -6..+6
  heartGlow?: number; // optional director override (minimum floor 0.18 enforced)
  spineBendDeg?: number; // optional director override
  headPitchDeg?: number; // optional director override
  leftArmDeg?: number; // optional director override
  rightArmDeg?: number; // optional director override
  orbitSpread?: number; // optional director override
}

interface PosePreset {
  spineBendDeg: number;
  kneeBendDeg: number;
  chestDropY: number;
  headPitchDeg: number;
  browTiltDeg: number; // + = worried/sad inner-up, - = V-angry/anxious
  browLiftY: number;
  eyeAperture: number; // 0.32 (heavy/downcast) .. 1.0 (wide/alert)
  leftArmDeg: number;
  leftForearmDeg: number;
  rightArmDeg: number;
  rightForearmDeg: number;
  heartColor: string;
  heartGlow: number; // 0.18..1.0 (always visible, dimmed on dark/depressed)
  heartRadius: number;
  rimColor: string;
  orbitSpread: number; // < 1 contracts inward, > 1 expands outward
  tremorAmp: number;
}

const PRESETS: Record<ActorEmotion, PosePreset> = {
  neutral: {
    spineBendDeg: 0,
    kneeBendDeg: 2,
    chestDropY: 0,
    headPitchDeg: 0,
    browTiltDeg: 0,
    browLiftY: 0,
    eyeAperture: 0.72,
    leftArmDeg: 7,
    leftForearmDeg: 9,
    rightArmDeg: -7,
    rightForearmDeg: -9,
    heartColor: "#F59E0B", // Warm candle-yellow visual hook (never flat white)
    heartGlow: 0.56,
    heartRadius: 14,
    rimColor: "#64748B",
    orbitSpread: 0.92,
    tremorAmp: 0,
  },
  depressed: {
    spineBendDeg: 28, // Deep downcast slump (سرافکندگی واضح)
    kneeBendDeg: 16,
    chestDropY: 32,
    headPitchDeg: 34, // Head clearly bowed down
    browTiltDeg: 18, // Sad inner-up brow
    browLiftY: 4,
    eyeAperture: 0.34, // Heavy downcast eyes
    leftArmDeg: 14,
    leftForearmDeg: 20,
    rightArmDeg: -14,
    rightForearmDeg: -20,
    heartColor: "#2563EB", // Deep blue (ONLY for genuine depression)
    heartGlow: 0.22, // Dimmed hollow heart, still clearly visible
    heartRadius: 10,
    rimColor: "#60A5FA",
    orbitSpread: 0.78,
    tremorAmp: 0,
  },
  numb: {
    spineBendDeg: 10,
    kneeBendDeg: 5,
    chestDropY: 16,
    headPitchDeg: 14,
    browTiltDeg: 5,
    browLiftY: 2,
    eyeAperture: 0.32,
    leftArmDeg: 6,
    leftForearmDeg: 8,
    rightArmDeg: -6,
    rightForearmDeg: -8,
    heartColor: "#0EA5E9",
    heartGlow: 0.18,
    heartRadius: 9,
    rimColor: "#93C5FD",
    orbitSpread: 0.74,
    tremorAmp: 0,
  },
  anxious: {
    spineBendDeg: 12,
    kneeBendDeg: 10,
    chestDropY: 12,
    headPitchDeg: 9,
    browTiltDeg: -22, // Sharp V-brow tension
    browLiftY: -2,
    eyeAperture: 1.0, // Wide alert eyes
    leftArmDeg: 46,
    leftForearmDeg: 84,
    rightArmDeg: -46,
    rightForearmDeg: -84,
    heartColor: "#EF4444", // Anxiety = Red!
    heartGlow: 0.95,
    heartRadius: 20,
    rimColor: "#FCA5A5",
    orbitSpread: 0.62, // Symbols press inward tightly
    tremorAmp: 5.8,
  },
  angry: {
    spineBendDeg: -4,
    kneeBendDeg: 8,
    chestDropY: 4,
    headPitchDeg: -4,
    browTiltDeg: -26,
    browLiftY: -4,
    eyeAperture: 0.92,
    leftArmDeg: 36,
    leftForearmDeg: 72,
    rightArmDeg: -36,
    rightForearmDeg: -72,
    heartColor: "#DC2626",
    heartGlow: 1.0,
    heartRadius: 21,
    rimColor: "#F87171",
    orbitSpread: 0.72,
    tremorAmp: 1.8,
  },
  explaining: {
    spineBendDeg: 2,
    kneeBendDeg: 3,
    chestDropY: 0,
    headPitchDeg: -3,
    browTiltDeg: 3,
    browLiftY: -1,
    eyeAperture: 0.86,
    leftArmDeg: 18,
    leftForearmDeg: 28,
    rightArmDeg: -68,
    rightForearmDeg: -36,
    heartColor: "#FBBF24", // Understanding/Explanation = Warm Yellow/Gold
    heartGlow: 0.82,
    heartRadius: 17,
    rimColor: "#FDE68A",
    orbitSpread: 1.08,
    tremorAmp: 0,
  },
  clarity: {
    spineBendDeg: -6, // Open chest, lifted posture
    kneeBendDeg: 0,
    chestDropY: -8,
    headPitchDeg: -10,
    browTiltDeg: 0,
    browLiftY: -4,
    eyeAperture: 0.92,
    leftArmDeg: 32,
    leftForearmDeg: 18,
    rightArmDeg: -32,
    rightForearmDeg: -18,
    heartColor: "#FBBF24", // Calm & Clarity = Bright Yellow/Gold
    heartGlow: 1.0,
    heartRadius: 24,
    rimColor: "#FDE68A",
    orbitSpread: 1.34, // Symbols expand outward, opening space
    tremorAmp: 0,
  },
};

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function hexToRgb(hex: string): [number, number, number] {
  const c = hex.replace("#", "");
  const n = parseInt(c, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function lerpColor(c1: string, c2: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(c1);
  const [r2, g2, b2] = hexToRgb(c2);
  const clamped = Math.max(0, Math.min(1, t));
  return `rgb(${Math.round(lerp(r1, r2, clamped))}, ${Math.round(
    lerp(g1, g2, clamped)
  )}, ${Math.round(lerp(b1, b2, clamped))})`;
}

/**
 * Illusion-of-Life transition curve:
 * - 0.00..0.15: subtle anticipation (-6% wind-up)
 * - 0.15..0.82: expressive ease-out into slight overshoot (+5%)
 * - 0.82..1.00: organic settle to 1.0
 */
function illusionCurve(raw: number): number {
  if (raw <= 0) return 0;
  if (raw >= 1) return 1;
  if (raw < 0.15) {
    const p = raw / 0.15;
    return -0.06 * Math.sin(p * Math.PI);
  }
  if (raw < 0.82) {
    const p = (raw - 0.15) / 0.67;
    return Easing.out(Easing.cubic)(p) * 1.05;
  }
  const p = (raw - 0.82) / 0.18;
  return 1.05 - 0.05 * Easing.inOut(Easing.quad)(p);
}

function getPalpitationBounceY(frame: number, emA: ActorEmotion, emB: ActorEmotion, rawT: number): number {
  const wA = emA === "anxious" ? 1 : emA === "angry" ? 0.7 : 0;
  const wB = emB === "anxious" ? 1 : emB === "angry" ? 0.7 : 0;
  const w = lerp(wA, wB, rawT);
  if (w <= 0.01) return 0;
  const cycle = (frame % 18) / 18;
  const lub = Math.exp(-Math.pow((cycle - 0.14) / 0.085, 2));
  const dub = 0.68 * Math.exp(-Math.pow((cycle - 0.36) / 0.085, 2));
  return -w * (lub + dub) * 12.5;
}

function getTransition(
  frame: number,
  keyframes: ActorV2Keyframe[],
  delayFrames: number,
  duration = 26,
  useIllusion = true
): {
  a: ActorV2Keyframe;
  b: ActorV2Keyframe;
  t: number;
  rawT: number;
} {
  const sorted = [...keyframes].sort((x, y) => x.frame - y.frame);
  if (sorted.length === 0) {
    const def: ActorV2Keyframe = { frame: 0, emotion: "neutral" };
    return { a: def, b: def, t: 1, rawT: 1 };
  }
  let idx = 0;
  for (let i = 0; i < sorted.length; i++) {
    if (frame >= sorted[i].frame + delayFrames) idx = i;
  }
  const b = sorted[idx];
  const a = sorted[Math.max(0, idx - 1)];
  if (idx === 0) return { a: b, b, t: 1, rawT: 1 };
  const elapsed = frame - (b.frame + delayFrames);
  const raw = interpolate(elapsed, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return {
    a,
    b,
    t: useIllusion ? illusionCurve(raw) : Easing.inOut(Easing.cubic)(raw),
    rawT: raw,
  };
}

/** Sleek minimalist hand silhouette */
const HandSilhouette: React.FC<{
  pose: HandPose;
  side: "left" | "right";
  rimColor: string;
}> = ({ pose, side, rimColor }) => {
  const flip = side === "left" ? 1 : -1;
  if (pose === "fist" || pose === "closed") {
    return (
      <g transform={`scale(${flip}, 1)`}>
        <rect
          x="-9"
          y="-3"
          width="18"
          height="20"
          rx="8"
          fill="#070B14"
          stroke={rimColor}
          strokeWidth="1.8"
        />
      </g>
    );
  }
  const spread = pose === "reach" ? 1.18 : 1.0;
  return (
    <g transform={`scale(${flip * spread}, ${spread})`}>
      <path
        d="M-6,-2 C-9,5 -11,14 -7,22 C-4,27 2,28 6,24 C9,20 9,10 6,-2 Z"
        fill="#070B14"
        stroke={rimColor}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M-7,6 C-12,10 -12,15 -9,17"
        fill="none"
        stroke={rimColor}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </g>
  );
};

export interface HmkActorRigV2Props {
  keyframes: ActorV2Keyframe[];
  audioEnvelope?: number[]; // V2.5: 30fps normalized 0..1 vocal energy
  scale?: number;
  showOrbitals?: boolean;
}

export const HmkActorRigV2: React.FC<HmkActorRigV2Props> = ({
  keyframes,
  audioEnvelope,
  scale = 1,
  showOrbitals = true,
}) => {
  const frame = useCurrentFrame();
  const voiceEnergy = audioEnvelope
    ? Math.max(0, Math.min(1, audioEnvelope[frame] ?? 0))
    : 0;

  // Overlapping action delays (Illusion of Life: Spine -> Head -> Arms -> Orbitals)
  const trBody = getTransition(frame, keyframes, 0, 26, true);
  const trHead = getTransition(frame, keyframes, 4, 22, true);
  const trArm = getTransition(frame, keyframes, 7, 24, true);
  const trOrbit = getTransition(frame, keyframes, 10, 30, false);

  const pA = PRESETS[trBody.a.emotion];
  const pB = PRESETS[trBody.b.emotion];
  const hA = PRESETS[trHead.a.emotion];
  const hB = PRESETS[trHead.b.emotion];
  const aA = PRESETS[trArm.a.emotion];
  const aB = PRESETS[trArm.b.emotion];
  const oA = PRESETS[trOrbit.a.emotion];
  const oB = PRESETS[trOrbit.b.emotion];

  // Locomotion, weight transfer & stage blocking
  const stageX = lerp(trBody.a.stageX ?? 0, trBody.b.stageX ?? 0, trBody.t);
  const stageY = lerp(trBody.a.stageY ?? 0, trBody.b.stageY ?? 0, trBody.t);
  const facingDeg = lerp(
    trBody.a.facingDeg ?? 0,
    trBody.b.facingDeg ?? 0,
    trBody.t
  );
  const weightShiftX = facingDeg * 0.42;

  // Subtle step bob when moving horizontally
  const stepBob =
    Math.abs(Math.sin(frame * 0.14)) *
    (Math.abs((trBody.b.stageX ?? 0) - (trBody.a.stageX ?? 0)) > 20 &&
    trBody.rawT > 0.05 &&
    trBody.rawT < 0.95
      ? 8
      : 0);

  const breath = Math.sin(frame * 0.085) * (3.4 + voiceEnergy * 1.4);
  const spineBend = lerp(
    trBody.a.spineBendDeg ?? pA.spineBendDeg,
    trBody.b.spineBendDeg ?? pB.spineBendDeg,
    trBody.t
  );
  const kneeBend = lerp(pA.kneeBendDeg, pB.kneeBendDeg, trBody.t);
  const chestDropY =
    lerp(pA.chestDropY, pB.chestDropY, trBody.t) + breath - stepBob;

  // Dynamic gaze + natural eye blink every ~3.4s
  const blinkCycle = frame % 102;
  const blinkScale =
    blinkCycle >= 96 && blinkCycle <= 101
      ? Math.abs(blinkCycle - 98.5) / 2.5
      : 1;

  // V2.5: Subtle vocal head nod when speaking
  const vocalHeadNod = audioEnvelope
    ? -voiceEnergy * 2.6 * Math.sin(frame * 0.24)
    : trHead.b.emotion === "explaining"
    ? Math.sin(frame * 0.11) * 2.5
    : 0;

  const headPitch =
    lerp(
      trHead.a.headPitchDeg ?? hA.headPitchDeg,
      trHead.b.headPitchDeg ?? hB.headPitchDeg,
      trHead.t
    ) + vocalHeadNod;

  const browTilt = lerp(hA.browTiltDeg, hB.browTiltDeg, trHead.t);
  const browLift =
    lerp(hA.browLiftY, hB.browLiftY, trHead.t) - voiceEnergy * 1.6;
  const eyeAperture =
    lerp(hA.eyeAperture, hB.eyeAperture, trHead.t) * Math.max(0.12, blinkScale);

  const gazeShift =
    trHead.b.emotion === "anxious"
      ? Math.sin(frame * 0.28) * 3.5
      : trHead.b.emotion === "explaining"
      ? Math.sin(frame * 0.09) * 2.8
      : 0;
  const gazeX =
    lerp(trHead.a.gazeX ?? 0, trHead.b.gazeX ?? 0, trHead.t) + gazeShift;
  const gazeY = lerp(trHead.a.gazeY ?? 0, trHead.b.gazeY ?? 0, trHead.t);

  // V2.5: Voice-reactive hand articulation (moves with speech energy, settles in silence)
  const ampScale = audioEnvelope
    ? trArm.b.emotion === "explaining" || trArm.b.emotion === "clarity"
      ? 5 + voiceEnergy * 18
      : 2 + voiceEnergy * 10
    : trArm.b.emotion === "explaining"
    ? 14
    : 2;
  const explainWave = Math.sin(frame * 0.18) * ampScale;
  const explainWaveOpp = Math.cos(frame * 0.14) * (ampScale * 0.85);

  const leftArmDeg =
    lerp(
      trArm.a.leftArmDeg ?? aA.leftArmDeg,
      trArm.b.leftArmDeg ?? aB.leftArmDeg,
      trArm.t
    ) +
    explainWave * 0.5;
  const leftForearmDeg =
    lerp(aA.leftForearmDeg, aB.leftForearmDeg, trArm.t) + explainWave;
  const rightArmDeg =
    lerp(
      trArm.a.rightArmDeg ?? aA.rightArmDeg,
      trArm.b.rightArmDeg ?? aB.rightArmDeg,
      trArm.t
    ) +
    explainWaveOpp * 0.65;
  const rightForearmDeg =
    lerp(aA.rightForearmDeg, aB.rightForearmDeg, trArm.t) + explainWaveOpp;

  const tremorAmp = lerp(pA.tremorAmp, pB.tremorAmp, trBody.rawT);
  const tremorX = Math.sin(frame * 2.3) * tremorAmp;
  const palpitationBounceY = getPalpitationBounceY(frame, trBody.a.emotion, trBody.b.emotion, trBody.rawT);
  const tremorY = Math.cos(frame * 2.7) * (tremorAmp * 0.72) + palpitationBounceY;

  const heartColor = lerpColor(pA.heartColor, pB.heartColor, trBody.rawT);
  const isUrgent =
    trBody.b.emotion === "anxious" || trBody.b.emotion === "angry";
  // Organic candle flicker: breathes between dim (کم‌سو) and bright (پر‌سو)
  const candleWave =
    0.58 +
    0.26 * Math.sin(frame * 0.16) +
    0.12 * Math.sin(frame * 0.41 + 1.3) +
    0.06 * Math.cos(frame * 0.73);
  const baseHeartGlow = Math.max(
    0.18,
    lerp(
      trBody.a.heartGlow ?? pA.heartGlow,
      trBody.b.heartGlow ?? pB.heartGlow,
      trBody.rawT
    )
  );
  const heartGlow = Math.max(
    0.18,
    Math.min(1.0, baseHeartGlow * (isUrgent ? 0.85 + 0.15 * candleWave : 0.45 + 0.72 * candleWave))
  );
  const heartPulse =
    (isUrgent
      ? 1 + 0.16 * Math.sin(frame * 0.48)
      : 1 + 0.11 * Math.sin(frame * 0.16) + 0.04 * Math.sin(frame * 0.41 + 1.3)) +
    voiceEnergy * 0.07;
  const heartRadius =
    lerp(pA.heartRadius, pB.heartRadius, trBody.rawT) * heartPulse;

  const rimColor = lerpColor(pA.rimColor, pB.rimColor, trBody.rawT);
  const orbitSpread = lerp(
    trOrbit.a.orbitSpread ?? oA.orbitSpread,
    trOrbit.b.orbitSpread ?? oB.orbitSpread,
    trOrbit.t
  );
  const handPose: HandPose = trArm.b.handPose ?? "open";

  // Illusion of Life: Volume-preserving Squash & Stretch on anticipation, transition & breath
  const transMove = Math.abs((trBody.b.stageX ?? 0) - (trBody.a.stageX ?? 0)) + Math.abs(pB.chestDropY - pA.chestDropY);
  const impactSquash =
    transMove > 8 && trBody.rawT > 0 && trBody.rawT < 1
      ? trBody.rawT < 0.16
        ? -0.045 * Math.sin((trBody.rawT / 0.16) * Math.PI)
        : trBody.rawT < 0.72
        ? 0.04 * Math.sin(((trBody.rawT - 0.16) / 0.56) * Math.PI)
        : -0.025 * Math.sin(((trBody.rawT - 0.72) / 0.28) * Math.PI)
      : 0;
  const breathSquash = Math.sin(frame * 0.085) * 0.012;
  const squashY = Math.max(0.91, Math.min(1.08, 1 + impactSquash + breathSquash));
  const squashX = 1 / Math.sqrt(squashY);

  const hipX = 400 + stageX + weightShiftX + tremorX;
  const hipY = 610 + stageY + chestDropY * 0.35 + tremorY;

  const eyeColor =
    heartColor === "#2563EB" || heartColor === "#0EA5E9"
      ? "#BFDBFE"
      : "#F8FAFC";
  const pupilOffsetX = Math.max(-3.6, Math.min(3.6, gazeX * 0.36));
  const pupilOffsetY = Math.max(-1.8, Math.min(1.8, gazeY * 0.24));

  return (
    <svg
      width={800}
      height={1020}
      viewBox="0 0 800 1020"
      style={{ transform: `scale(${scale * squashX}, ${scale * squashY})`, transformOrigin: "50% 62%", overflow: "visible" }}
    >
      <defs>
        <radialGradient id="hmkHeartGlowV2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={heartColor} stopOpacity={Math.min(1, heartGlow * 1.1)} />
          <stop
            offset="38%"
            stopColor={heartColor}
            stopOpacity={heartGlow * 0.92}
          />
          <stop offset="100%" stopColor={heartColor} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hmkBodyGradV23" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#111827" />
          <stop offset="55%" stopColor="#070B14" />
          <stop offset="100%" stopColor="#030712" />
        </linearGradient>
      </defs>

      {/* Coupled Compass Orbitals & Tick-Marked Rings (V1 Signature) */}
      {showOrbitals && (
        <g transform={`translate(${hipX}, ${hipY - 155})`}>
          {/* Outer subtle dotted compass ring */}
          <g transform={`rotate(${frame * 0.14}) scale(${orbitSpread})`}>
            <circle
              cx="0"
              cy="0"
              r="348"
              fill="none"
              stroke={rimColor}
              strokeWidth="1.5"
              strokeDasharray="3 14"
              opacity={0.28 + heartGlow * 0.22}
            />
          </g>
          {/* Main tick-marked compass ring */}
          <g transform={`rotate(${frame * 0.24}) scale(${orbitSpread})`}>
            <circle
              cx="0"
              cy="0"
              r="268"
              fill="none"
              stroke={rimColor}
              strokeWidth="1.8"
              opacity={0.42 + heartGlow * 0.34}
            />
            {Array.from({ length: 24 }, (_, idx) => {
              const deg = idx * 15;
              const isMajor = idx % 6 === 0;
              const tickLen = isMajor ? 22 : 11;
              return (
                <line
                  key={idx}
                  x1="0"
                  y1={-268}
                  x2="0"
                  y2={-268 + tickLen}
                  stroke={rimColor}
                  strokeWidth={isMajor ? "2.4" : "1.4"}
                  opacity={isMajor ? 0.82 : 0.54}
                  transform={`rotate(${deg})`}
                />
              );
            })}
            <polygon
              points="0,-284 7,-268 -7,-268"
              fill={rimColor}
              opacity="0.85"
            />
            <polygon
              points="0,284 7,268 -7,268"
              fill={rimColor}
              opacity="0.62"
            />
          </g>
          {/* Inner dashed compass ring */}
          <g transform={`rotate(${-frame * 0.36}) scale(${orbitSpread})`}>
            <circle
              cx="0"
              cy="0"
              r="168"
              fill="none"
              stroke={heartColor}
              strokeWidth="2.2"
              strokeDasharray="18 16"
              opacity={0.45 + heartGlow * 0.35}
            />
          </g>
        </g>
      )}

      {/* Ground Shadow */}
      <ellipse
        cx={hipX}
        cy={905 + stageY}
        rx={75 + Math.abs(spineBend)}
        ry={15}
        fill={heartColor}
        opacity={0.16 + heartGlow * 0.18}
      />

      {/* Sleek Minimalist Legs with Weight Transfer */}
      <g transform={`translate(${hipX}, ${hipY})`}>
        <g transform={`rotate(${kneeBend * 0.22 - facingDeg * 0.14})`}>
          <path
            d="M-20,-4 L-26,142 L-22,285"
            fill="none"
            stroke="#070B14"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M-30,0 L-36,142 L-32,282"
            fill="none"
            stroke={rimColor}
            strokeWidth="1.6"
            opacity="0.45"
          />
        </g>
        <g transform={`rotate(${-kneeBend * 0.28 - facingDeg * 0.08})`}>
          <path
            d="M20,-4 L26,142 L22,285"
            fill="none"
            stroke="#070B14"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M30,0 L36,142 L32,282"
            fill="none"
            stroke={rimColor}
            strokeWidth="1.6"
            opacity="0.45"
          />
        </g>
      </g>

      {/* Hierarchical Upper Body (Spine -> Torso -> Heart -> Arms -> Neck/Head) */}
      <g
        transform={`translate(${hipX}, ${hipY}) rotate(${
          spineBend + facingDeg * 0.22
        })`}
      >
        <path
          d="M-28,6 C-34,-68 -48,-156 -44,-224 C-42,-246 -20,-256 0,-256 C20,-256 42,-246 44,-224 C48,-156 34,-68 28,6 C16,12 -16,12 -28,6 Z"
          fill="url(#hmkBodyGradV23)"
          stroke={rimColor}
          strokeWidth="2.6"
        />

        {/* Emotional Heart Core (Always-visible living heartbeat + vocal resonance) */}
        <g transform="translate(0, -155)">
          <circle
            cx="0"
            cy="0"
            r={heartRadius * 4.4}
            fill="url(#hmkHeartGlowV2)"
          />
          <circle
            cx="0"
            cy="0"
            r={heartRadius}
            fill={heartGlow < 0.28 ? "#070C18" : heartColor}
            fillOpacity={heartGlow < 0.28 ? 0.85 : 0.42 + heartGlow * 0.58}
            stroke={heartColor}
            strokeOpacity={0.72 + heartGlow * 0.28}
            strokeWidth="2.6"
          />
          <circle
            cx="0"
            cy="0"
            r={heartRadius * 0.46}
            fill={isUrgent ? "#FCA5A5" : (trBody.b.emotion === "depressed" || trBody.b.emotion === "numb") ? "#93C5FD" : "#FEF08A"}
            opacity={Math.max(0.35, heartGlow * 0.95)}
          />
        </g>

        {/* Left Slim Articulated Arm + Hand */}
        <g transform={`translate(-44, -220) rotate(${leftArmDeg})`}>
          <path
            d="M0,0 L-10,112"
            stroke="#070B14"
            strokeWidth="19"
            strokeLinecap="round"
          />
          <path
            d="M-9,6 L-18,110"
            stroke={rimColor}
            strokeWidth="1.6"
            opacity="0.6"
          />
          <g transform={`translate(-10, 112) rotate(${leftForearmDeg})`}>
            <path
              d="M0,0 L6,102"
              stroke="#070B14"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <path
              d="M-7,6 L-2,98"
              stroke={rimColor}
              strokeWidth="1.4"
              opacity="0.55"
            />
            <g transform="translate(6, 105)">
              <HandSilhouette pose={handPose} side="left" rimColor={rimColor} />
            </g>
          </g>
        </g>

        {/* Right Slim Articulated Arm + Hand */}
        <g transform={`translate(44, -220) rotate(${rightArmDeg})`}>
          <path
            d="M0,0 L10,112"
            stroke="#070B14"
            strokeWidth="19"
            strokeLinecap="round"
          />
          <path
            d="M9,6 L18,110"
            stroke={rimColor}
            strokeWidth="1.6"
            opacity="0.6"
          />
          <g transform={`translate(10, 112) rotate(${rightForearmDeg})`}>
            <path
              d="M0,0 L-6,102"
              stroke="#070B14"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <path
              d="M7,6 L2,98"
              stroke={rimColor}
              strokeWidth="1.4"
              opacity="0.55"
            />
            <g transform="translate(-6, 105)">
              <HandSilhouette
                pose={handPose}
                side="right"
                rimColor={rimColor}
              />
            </g>
          </g>
        </g>

        {/* Neck & Sculpted Head with Luminous Brow + Interactive Gaze Pupils */}
        <g transform={`translate(${facingDeg * 0.45}, -262) rotate(${headPitch})`}>
          <rect x="-12" y="-22" width="24" height="32" rx="10" fill="#070B14" />
          <path
            d="M0,-120 C35,-120 50,-92 48,-55 C46,-24 27,2 0,4 C-27,2 -46,-24 -48,-55 C-50,-92 -35,-120 0,-120 Z"
            fill="url(#hmkBodyGradV23)"
            stroke={rimColor}
            strokeWidth="2.4"
          />

          {/* Luminous Brow + Slim Eyes + Tracking Pupils */}
          <g transform={`translate(${facingDeg * 0.55 + gazeX * 0.5}, ${-60 + gazeY * 0.5})`}>
            <line
              x1="-28"
              y1={-12 + browLift}
              x2="-7"
              y2={-12 + browLift + browTilt * 0.42}
              stroke={rimColor}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <line
              x1="7"
              y1={-12 + browLift + browTilt * 0.42}
              x2="28"
              y2={-12 + browLift}
              stroke={rimColor}
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Left Eye + Tracking Pupil */}
            <ellipse
              cx="-16"
              cy="4"
              rx="8.4"
              ry={3.4 * eyeAperture}
              fill={eyeColor}
              opacity={0.86}
            />
            <ellipse
              cx={-16 + pupilOffsetX}
              cy={4 + pupilOffsetY}
              rx="2.8"
              ry={Math.max(0.8, 2.4 * eyeAperture)}
              fill="#05070B"
              opacity={0.92}
            />

            {/* Right Eye + Tracking Pupil */}
            <ellipse
              cx="16"
              cy="4"
              rx="8.4"
              ry={3.4 * eyeAperture}
              fill={eyeColor}
              opacity={0.86}
            />
            <ellipse
              cx={16 + pupilOffsetX}
              cy={4 + pupilOffsetY}
              rx="2.8"
              ry={Math.max(0.8, 2.4 * eyeAperture)}
              fill="#05070B"
              opacity={0.92}
            />
          </g>
        </g>
      </g>
    </svg>
  );
};

/**
 * V2.9 Exact Heart Stage Coordinates:
 * Computes the exact (x, y) center of the actor's glowing heart in 1080x1920 stage space
 * so props like TactileHeartTether lock pixel-accurately to the heart on every frame.
 */
export function getActorHeartPosition(
  frame: number,
  keyframes: ActorV2Keyframe[],
  audioEnvelope?: number[],
  containerLeft = 140,
  containerTop = 410
): { x: number; y: number } {
  const voiceEnergy = audioEnvelope
    ? Math.max(0, Math.min(1, audioEnvelope[frame] ?? 0))
    : 0;
  const trBody = getTransition(frame, keyframes, 0, 26, true);
  const pA = PRESETS[trBody.a.emotion];
  const pB = PRESETS[trBody.b.emotion];

  const stageX = lerp(trBody.a.stageX ?? 0, trBody.b.stageX ?? 0, trBody.t);
  const stageY = lerp(trBody.a.stageY ?? 0, trBody.b.stageY ?? 0, trBody.t);
  const facingDeg = lerp(trBody.a.facingDeg ?? 0, trBody.b.facingDeg ?? 0, trBody.t);
  const weightShiftX = facingDeg * 0.42;

  const stepBob =
    Math.abs(Math.sin(frame * 0.14)) *
    (Math.abs((trBody.b.stageX ?? 0) - (trBody.a.stageX ?? 0)) > 20 &&
    trBody.rawT > 0.05 &&
    trBody.rawT < 0.95
      ? 8
      : 0);

  const breath = Math.sin(frame * 0.085) * (3.4 + voiceEnergy * 1.4);
  const spineBend = lerp(
    trBody.a.spineBendDeg ?? pA.spineBendDeg,
    trBody.b.spineBendDeg ?? pB.spineBendDeg,
    trBody.t
  );
  const chestDropY = lerp(pA.chestDropY, pB.chestDropY, trBody.t) + breath - stepBob;

  const tremorAmp = lerp(pA.tremorAmp, pB.tremorAmp, trBody.rawT);
  const tremorX = Math.sin(frame * 2.3) * tremorAmp;
  const palpitationBounceY = getPalpitationBounceY(frame, trBody.a.emotion, trBody.b.emotion, trBody.rawT);
  const tremorY = Math.cos(frame * 2.7) * (tremorAmp * 0.72) + palpitationBounceY;

  const hipX = 400 + stageX + weightShiftX + tremorX;
  const hipY = 610 + stageY + chestDropY * 0.35 + tremorY;

  const theta = ((spineBend + facingDeg * 0.22) * Math.PI) / 180;
  const heartLocalX = hipX + 155 * Math.sin(theta);
  const heartLocalY = hipY - 155 * Math.cos(theta);

  return {
    x: containerLeft + heartLocalX,
    y: containerTop + heartLocalY,
  };
}

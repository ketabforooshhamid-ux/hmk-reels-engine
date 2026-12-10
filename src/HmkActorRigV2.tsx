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

export type HandPose = "open" | "fist" | "temple" | "reach";

export interface ActorV2Keyframe {
  frame: number;
  emotion: ActorEmotion;
  stageX?: number; // -320..+320 px offset in 1080x1920
  stageY?: number; // -180..+180 px offset
  facingDeg?: number; // pseudo-3D turn: -25 (left) .. 0 (front) .. +25 (right)
  handPose?: HandPose;
  gazeX?: number; // -12..+12
  gazeY?: number; // -6..+6
}

interface PosePreset {
  spineBendDeg: number;
  kneeBendDeg: number;
  chestDropY: number;
  headPitchDeg: number;
  browTiltDeg: number; // + = worried/sad inner-up, - = V-angry/anxious
  browLiftY: number;
  eyeAperture: number; // 0.35 (squint/heavy) .. 1.0 (wide/alert)
  leftArmDeg: number;
  leftForearmDeg: number;
  rightArmDeg: number;
  rightForearmDeg: number;
  heartColor: string;
  heartGlow: number;
  heartRadius: number;
  rimColor: string;
  orbitSpread: number;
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
    leftArmDeg: 6,
    leftForearmDeg: 8,
    rightArmDeg: -6,
    rightForearmDeg: -8,
    heartColor: "#CBD5E1", // Subtle silver-white pulse in empty darkness
    heartGlow: 0.14,
    heartRadius: 11,
    rimColor: "#64748B", // Minimal cool slate rim in black void
    orbitSpread: 0.85,
    tremorAmp: 0,
  },
  depressed: {
    spineBendDeg: 24,
    kneeBendDeg: 14,
    chestDropY: 28,
    headPitchDeg: 26,
    browTiltDeg: 16, // inner-up grief
    browLiftY: 3,
    eyeAperture: 0.42,
    leftArmDeg: 10,
    leftForearmDeg: 12,
    rightArmDeg: -10,
    rightForearmDeg: -10,
    heartColor: "#2563EB", // Deep emotional blue
    heartGlow: 0.36,
    heartRadius: 13,
    rimColor: "#60A5FA", // Cold icy blue rimlight
    orbitSpread: 0.82,
    tremorAmp: 0,
  },
  numb: {
    spineBendDeg: 6,
    kneeBendDeg: 4,
    chestDropY: 12,
    headPitchDeg: 10,
    browTiltDeg: 4,
    browLiftY: 1,
    eyeAperture: 0.35, // heavy detached gaze
    leftArmDeg: 5,
    leftForearmDeg: 6,
    rightArmDeg: -5,
    rightForearmDeg: -6,
    heartColor: "#0EA5E9", // Pale frost cyan-blue
    heartGlow: 0.18,
    heartRadius: 10,
    rimColor: "#93C5FD",
    orbitSpread: 0.72,
    tremorAmp: 0,
  },
  anxious: {
    spineBendDeg: 10,
    kneeBendDeg: 10,
    chestDropY: 10,
    headPitchDeg: 8,
    browTiltDeg: -20, // sharp V-brow tension
    browLiftY: -2,
    eyeAperture: 1.0,
    leftArmDeg: 46,
    leftForearmDeg: 82,
    rightArmDeg: -44,
    rightForearmDeg: -84,
    heartColor: "#F59E0B", // Anxiety = Yellow/Amber!
    heartGlow: 0.9,
    heartRadius: 19,
    rimColor: "#FCD34D",
    orbitSpread: 0.68,
    tremorAmp: 2.4,
  },
  angry: {
    spineBendDeg: -4,
    kneeBendDeg: 8,
    chestDropY: 4,
    headPitchDeg: -4,
    browTiltDeg: -26, // fierce downward V-brow
    browLiftY: -4,
    eyeAperture: 0.92,
    leftArmDeg: 34,
    leftForearmDeg: 68,
    rightArmDeg: -34,
    rightForearmDeg: -68,
    heartColor: "#DC2626",
    heartGlow: 1.0,
    heartRadius: 21,
    rimColor: "#FCA5A5",
    orbitSpread: 0.76,
    tremorAmp: 1.6,
  },
  explaining: {
    spineBendDeg: 2,
    kneeBendDeg: 3,
    chestDropY: 0,
    headPitchDeg: -3,
    browTiltDeg: 3,
    browLiftY: -1,
    eyeAperture: 0.85,
    leftArmDeg: 16,
    leftForearmDeg: 24,
    rightArmDeg: -72,
    rightForearmDeg: -34,
    heartColor: "#F59E0B",
    heartGlow: 0.74,
    heartRadius: 16,
    rimColor: "#FDE68A",
    orbitSpread: 1.04,
    tremorAmp: 0,
  },
  clarity: {
    spineBendDeg: -6,
    kneeBendDeg: 0,
    chestDropY: -8,
    headPitchDeg: -10,
    browTiltDeg: 0,
    browLiftY: -4,
    eyeAperture: 0.9,
    leftArmDeg: 30,
    leftForearmDeg: 16,
    rightArmDeg: -30,
    rightForearmDeg: -16,
    heartColor: "#FBBF24",
    heartGlow: 1.0,
    heartRadius: 24,
    rimColor: "#FDE68A",
    orbitSpread: 1.32,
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
  return `rgb(${Math.round(lerp(r1, r2, t))}, ${Math.round(
    lerp(g1, g2, t)
  )}, ${Math.round(lerp(b1, b2, t))})`;
}

function getTransition(
  frame: number,
  keyframes: ActorV2Keyframe[],
  delayFrames: number,
  duration = 24
): {
  a: ActorV2Keyframe;
  b: ActorV2Keyframe;
  t: number;
} {
  const sorted = [...keyframes].sort((x, y) => x.frame - y.frame);
  if (sorted.length === 0) {
    const def: ActorV2Keyframe = { frame: 0, emotion: "neutral" };
    return { a: def, b: def, t: 1 };
  }
  let idx = 0;
  for (let i = 0; i < sorted.length; i++) {
    if (frame >= sorted[i].frame + delayFrames) idx = i;
  }
  const b = sorted[idx];
  const a = sorted[Math.max(0, idx - 1)];
  if (idx === 0) return { a: b, b, t: 1 };
  const elapsed = frame - (b.frame + delayFrames);
  const raw = interpolate(elapsed, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  return { a, b, t: raw };
}

/** Sleek minimalist hand silhouette (no stiff stick-fork fingers) */
const HandSilhouette: React.FC<{
  pose: HandPose;
  side: "left" | "right";
  rimColor: string;
}> = ({ pose, side, rimColor }) => {
  const flip = side === "left" ? 1 : -1;
  if (pose === "fist") {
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
  const spread = pose === "reach" ? 1.16 : 1.0;
  return (
    <g transform={`scale(${flip * spread}, ${spread})`}>
      <path
        d="M-6,-2 C-9,5 -11,14 -7,22 C-4,27 2,28 6,24 C9,20 9,10 6,-2 Z"
        fill="#070B14"
        stroke={rimColor}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Subtle thumb contour */}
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
  scale?: number;
  showOrbitals?: boolean;
}

export const HmkActorRigV2: React.FC<HmkActorRigV2Props> = ({
  keyframes,
  scale = 1,
  showOrbitals = true,
}) => {
  const frame = useCurrentFrame();

  // Overlapping action delays (Illusion of Life)
  const trBody = getTransition(frame, keyframes, 0, 26);
  const trHead = getTransition(frame, keyframes, 4, 22);
  const trArm = getTransition(frame, keyframes, 7, 24);
  const trOrbit = getTransition(frame, keyframes, 10, 30);

  const pA = PRESETS[trBody.a.emotion];
  const pB = PRESETS[trBody.b.emotion];
  const hA = PRESETS[trHead.a.emotion];
  const hB = PRESETS[trHead.b.emotion];
  const aA = PRESETS[trArm.a.emotion];
  const aB = PRESETS[trArm.b.emotion];
  const oA = PRESETS[trOrbit.a.emotion];
  const oB = PRESETS[trOrbit.b.emotion];

  // Locomotion & stage blocking
  const stageX = lerp(trBody.a.stageX ?? 0, trBody.b.stageX ?? 0, trBody.t);
  const stageY = lerp(trBody.a.stageY ?? 0, trBody.b.stageY ?? 0, trBody.t);
  const facingDeg = lerp(
    trBody.a.facingDeg ?? 0,
    trBody.b.facingDeg ?? 0,
    trBody.t
  );

  // Subtle step bob when moving horizontally
  const stepBob =
    Math.abs(Math.sin(frame * 0.14)) *
    (Math.abs((trBody.b.stageX ?? 0) - (trBody.a.stageX ?? 0)) > 20 &&
    trBody.t > 0.05 &&
    trBody.t < 0.95
      ? 8
      : 0);

  const breath = Math.sin(frame * 0.085) * 3.2;
  const spineBend = lerp(pA.spineBendDeg, pB.spineBendDeg, trBody.t);
  const kneeBend = lerp(pA.kneeBendDeg, pB.kneeBendDeg, trBody.t);
  const chestDropY =
    lerp(pA.chestDropY, pB.chestDropY, trBody.t) + breath - stepBob;

  const headPitch = lerp(hA.headPitchDeg, hB.headPitchDeg, trHead.t);
  const browTilt = lerp(hA.browTiltDeg, hB.browTiltDeg, trHead.t);
  const browLift = lerp(hA.browLiftY, hB.browLiftY, trHead.t);
  const eyeAperture = lerp(hA.eyeAperture, hB.eyeAperture, trHead.t);
  const gazeX = lerp(trHead.a.gazeX ?? 0, trHead.b.gazeX ?? 0, trHead.t);
  const gazeY = lerp(trHead.a.gazeY ?? 0, trHead.b.gazeY ?? 0, trHead.t);

  const leftArmDeg = lerp(aA.leftArmDeg, aB.leftArmDeg, trArm.t);
  const leftForearmDeg = lerp(aA.leftForearmDeg, aB.leftForearmDeg, trArm.t);
  const rightArmDeg = lerp(aA.rightArmDeg, aB.rightArmDeg, trArm.t);
  const rightForearmDeg = lerp(
    aA.rightForearmDeg,
    aB.rightForearmDeg,
    trArm.t
  );

  const tremorAmp = lerp(pA.tremorAmp, pB.tremorAmp, trBody.t);
  const tremorX = Math.sin(frame * 1.9) * tremorAmp;
  const tremorY = Math.cos(frame * 2.3) * (tremorAmp * 0.6);

  const heartColor = lerpColor(pA.heartColor, pB.heartColor, trBody.t);
  const heartGlow = lerp(pA.heartGlow, pB.heartGlow, trBody.t);
  const isUrgent =
    trBody.b.emotion === "anxious" || trBody.b.emotion === "angry";
  const heartPulse = isUrgent
    ? 1 + 0.14 * Math.sin(frame * 0.55)
    : 1 + 0.04 * Math.sin(frame * 0.12);
  const heartRadius =
    lerp(pA.heartRadius, pB.heartRadius, trBody.t) * heartPulse;

  const rimColor = lerpColor(pA.rimColor, pB.rimColor, trBody.t);
  const orbitSpread = lerp(oA.orbitSpread, oB.orbitSpread, trOrbit.t);
  const handPose: HandPose = trArm.b.handPose ?? "open";

  const hipX = 400 + stageX + tremorX;
  const hipY = 610 + stageY + chestDropY * 0.35 + tremorY;

  return (
    <svg
      width={800}
      height={1020}
      viewBox="0 0 800 1020"
      style={{ transform: `scale(${scale})`, overflow: "visible" }}
    >
      <defs>
        <radialGradient id="hmkHeartGlowV2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={heartGlow} />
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

      {/* Coupled Compass Orbitals */}
      {showOrbitals && (
        <g transform={`translate(${hipX}, ${hipY - 155})`}>
          <g transform={`rotate(${frame * 0.28}) scale(${orbitSpread})`}>
            <circle
              cx="0"
              cy="0"
              r="225"
              fill="none"
              stroke={rimColor}
              strokeWidth="1.4"
              strokeDasharray="16 14"
              opacity="0.3"
            />
            <polygon
              points="0,-240 7,-223 -7,-223"
              fill={rimColor}
              opacity="0.72"
            />
            <polygon
              points="0,240 7,223 -7,223"
              fill={rimColor}
              opacity="0.45"
            />
          </g>
          <g transform={`rotate(${-frame * 0.42}) scale(${orbitSpread * 0.88})`}>
            <circle
              cx="0"
              cy="0"
              r="180"
              fill="none"
              stroke={heartColor}
              strokeWidth="1.4"
              strokeDasharray="5 12"
              opacity="0.38"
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
        opacity={0.2 + heartGlow * 0.16}
      />

      {/* Sleek Minimalist Legs (No coat flaps / no shorts) */}
      <g transform={`translate(${hipX}, ${hipY})`}>
        {/* Left Leg */}
        <g transform={`rotate(${kneeBend * 0.22})`}>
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
        {/* Right Leg */}
        <g transform={`rotate(${-kneeBend * 0.28})`}>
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

      {/* Hierarchical Upper Body (Sleek Coatless Silhouette: Spine -> Torso -> Heart -> Arms -> Neck/Head) */}
      <g
        transform={`translate(${hipX}, ${hipY}) rotate(${
          spineBend + facingDeg * 0.2
        })`}
      >
        {/* Sleek Tapered Minimalist Torso (No coat, no lapels) */}
        <path
          d="M-28,6 C-34,-68 -48,-156 -44,-224 C-42,-246 -20,-256 0,-256 C20,-256 42,-246 44,-224 C48,-156 34,-68 28,6 C16,12 -16,12 -28,6 Z"
          fill="url(#hmkBodyGradV23)"
          stroke={rimColor}
          strokeWidth="2"
        />

        {/* Emotional Heart Core */}
        <g transform="translate(0, -155)">
          <circle
            cx="0"
            cy="0"
            r={heartRadius * 3.1}
            fill="url(#hmkHeartGlowV2)"
          />
          <circle
            cx="0"
            cy="0"
            r={heartRadius}
            fill={heartColor}
            stroke="#FFFFFF"
            strokeOpacity={0.35 + heartGlow * 0.55}
            strokeWidth="2"
          />
          <circle
            cx="0"
            cy="0"
            r={heartRadius * 0.4}
            fill="#FFFFFF"
            opacity={heartGlow * 0.9}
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

        {/* Neck & Sculpted Head with Luminous Brow + Gaze Visor */}
        <g transform={`translate(${facingDeg * 0.45}, -262) rotate(${headPitch})`}>
          <rect x="-12" y="-22" width="24" height="32" rx="10" fill="#070B14" />
          <path
            d="M0,-120 C35,-120 50,-92 48,-55 C46,-24 27,2 0,4 C-27,2 -46,-24 -48,-55 C-50,-92 -35,-120 0,-120 Z"
            fill="url(#hmkBodyGradV23)"
            stroke={rimColor}
            strokeWidth="2.4"
          />

          {/* Luminous Brow + Gaze Visor */}
          <g transform={`translate(${facingDeg * 0.55 + gazeX}, ${-60 + gazeY})`}>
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

            <ellipse
              cx="-16"
              cy="4"
              rx="8"
              ry={3.2 * eyeAperture}
              fill={heartColor === "#2563EB" || heartColor === "#0EA5E9" ? "#BFDBFE" : "#F8FAFC"}
              opacity={0.78}
            />
            <ellipse
              cx="16"
              cy="4"
              rx="8"
              ry={3.2 * eyeAperture}
              fill={heartColor === "#2563EB" || heartColor === "#0EA5E9" ? "#BFDBFE" : "#F8FAFC"}
              opacity={0.78}
            />
          </g>
        </g>
      </g>
    </svg>
  );
};

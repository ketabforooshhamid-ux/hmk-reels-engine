import React from "react";
import { interpolate, spring } from "remotion";
import { ActingPose } from "./schema";
import { HMK_V4_PALETTE } from "./palette";

type JointAngles = {
  hipY: number;
  torsoLean: number;
  chestShiftX: number;
  headTilt: number;
  headNod: number;
  leftShoulder: number;
  leftElbow: number;
  rightShoulder: number;
  rightElbow: number;
  leftHip: number;
  leftKnee: number;
  rightHip: number;
  rightKnee: number;
  browLeftY: number;
  browRightY: number;
  browTilt: number;
  mouthCurve: number;
  mouthOpen: number;
  eyeGazeX: number;
  eyeGazeY: number;
  shoulderLift: number;
  heartGlow: number;
  facing: 1 | -1;
};

const POSE_LIBRARY: Record<ActingPose, JointAngles> = {
  hook_lean: {
    hipY: 0,
    torsoLean: 8,
    chestShiftX: 6,
    headTilt: -4,
    headNod: 4,
    leftShoulder: 28,
    leftElbow: -52,
    rightShoulder: -42,
    rightElbow: -68,
    leftHip: -6,
    leftKnee: 10,
    rightHip: 8,
    rightKnee: 6,
    browLeftY: -3,
    browRightY: 2,
    browTilt: -6,
    mouthCurve: -2,
    mouthOpen: 0.35,
    eyeGazeX: 2,
    eyeGazeY: 0,
    shoulderLift: 2,
    heartGlow: 0.85,
    facing: 1,
  },
  surprised_wait: {
    hipY: -4,
    torsoLean: -4,
    chestShiftX: -2,
    headTilt: 5,
    headNod: -3,
    leftShoulder: 18,
    leftElbow: -38,
    rightShoulder: -24,
    rightElbow: -48,
    leftHip: -2,
    leftKnee: 4,
    rightHip: 4,
    rightKnee: 4,
    browLeftY: -6,
    browRightY: -6,
    browTilt: 2,
    mouthCurve: -1,
    mouthOpen: 0.45,
    eyeGazeX: 5,
    eyeGazeY: -1,
    shoulderLift: -4,
    heartGlow: 0.65,
    facing: 1,
  },
  silent_turn: {
    hipY: 2,
    torsoLean: -6,
    chestShiftX: -4,
    headTilt: -8,
    headNod: 5,
    leftShoulder: 12,
    leftElbow: -20,
    rightShoulder: 16,
    rightElbow: -85,
    leftHip: 2,
    leftKnee: 3,
    rightHip: -4,
    rightKnee: 6,
    browLeftY: 2,
    browRightY: 2,
    browTilt: -10,
    mouthCurve: -5,
    mouthOpen: 0.05,
    eyeGazeX: -6,
    eyeGazeY: 2,
    shoulderLift: 6,
    heartGlow: 0.25,
    facing: -1,
  },
  heavy_chest: {
    hipY: 10,
    torsoLean: 12,
    chestShiftX: 0,
    headTilt: 3,
    headNod: 10,
    leftShoulder: 36,
    leftElbow: -105,
    rightShoulder: -38,
    rightElbow: -102,
    leftHip: -8,
    leftKnee: 16,
    rightHip: 6,
    rightKnee: 14,
    browLeftY: 3,
    browRightY: -1,
    browTilt: 10,
    mouthCurve: -6,
    mouthOpen: 0.15,
    eyeGazeX: 0,
    eyeGazeY: 4,
    shoulderLift: 10,
    heartGlow: 0.45,
    facing: 1,
  },
  glass_wall_reach: {
    hipY: 4,
    torsoLean: 14,
    chestShiftX: 12,
    headTilt: -2,
    headNod: -2,
    leftShoulder: -24,
    leftElbow: -35,
    rightShoulder: -76,
    rightElbow: -18,
    leftHip: -10,
    leftKnee: 14,
    rightHip: 14,
    rightKnee: 8,
    browLeftY: -4,
    browRightY: -2,
    browTilt: 8,
    mouthCurve: -4,
    mouthOpen: 0.5,
    eyeGazeX: 6,
    eyeGazeY: -1,
    shoulderLift: 4,
    heartGlow: 0.72,
    facing: 1,
  },
  self_doubt_slump: {
    hipY: 12,
    torsoLean: 16,
    chestShiftX: -4,
    headTilt: 6,
    headNod: 14,
    leftShoulder: 22,
    leftElbow: -72,
    rightShoulder: -18,
    rightElbow: -66,
    leftHip: -6,
    leftKnee: 18,
    rightHip: 8,
    rightKnee: 16,
    browLeftY: 4,
    browRightY: 2,
    browTilt: 12,
    mouthCurve: -7,
    mouthOpen: 0.08,
    eyeGazeX: -2,
    eyeGazeY: 5,
    shoulderLift: 12,
    heartGlow: 0.35,
    facing: 1,
  },
  questioning_pause: {
    hipY: 0,
    torsoLean: 3,
    chestShiftX: 2,
    headTilt: 9,
    headNod: -2,
    leftShoulder: 16,
    leftElbow: -30,
    rightShoulder: -56,
    rightElbow: -96,
    leftHip: -3,
    leftKnee: 5,
    rightHip: 4,
    rightKnee: 4,
    browLeftY: -5,
    browRightY: 1,
    browTilt: 5,
    mouthCurve: 0,
    mouthOpen: 0.25,
    eyeGazeX: 1,
    eyeGazeY: -3,
    shoulderLift: 0,
    heartGlow: 0.8,
    facing: 1,
  },
  calm_boundary: {
    hipY: -4,
    torsoLean: -2,
    chestShiftX: 0,
    headTilt: 0,
    headNod: -2,
    leftShoulder: 14,
    leftElbow: -28,
    rightShoulder: -48,
    rightElbow: -42,
    leftHip: -4,
    leftKnee: 4,
    rightHip: 5,
    rightKnee: 3,
    browLeftY: -2,
    browRightY: -2,
    browTilt: 0,
    mouthCurve: 4,
    mouthOpen: 0.28,
    eyeGazeX: 2,
    eyeGazeY: 0,
    shoulderLift: -4,
    heartGlow: 1.0,
    facing: 1,
  },
  warm_payoff: {
    hipY: -6,
    torsoLean: 0,
    chestShiftX: 0,
    headTilt: -4,
    headNod: -2,
    leftShoulder: -24,
    leftElbow: -58,
    rightShoulder: 22,
    rightElbow: -52,
    leftHip: -5,
    leftKnee: 4,
    rightHip: 5,
    rightKnee: 4,
    browLeftY: -3,
    browRightY: -3,
    browTilt: 0,
    mouthCurve: 8,
    mouthOpen: 0.22,
    eyeGazeX: 0,
    eyeGazeY: 0,
    shoulderLift: -5,
    heartGlow: 1.15,
    facing: 1,
  },
};

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function blendPose(from: JointAngles, to: JointAngles, t: number): JointAngles {
  return {
    hipY: lerp(from.hipY, to.hipY, t),
    torsoLean: lerp(from.torsoLean, to.torsoLean, t),
    chestShiftX: lerp(from.chestShiftX, to.chestShiftX, t),
    headTilt: lerp(from.headTilt, to.headTilt, t),
    headNod: lerp(from.headNod, to.headNod, t),
    leftShoulder: lerp(from.leftShoulder, to.leftShoulder, t),
    leftElbow: lerp(from.leftElbow, to.leftElbow, t),
    rightShoulder: lerp(from.rightShoulder, to.rightShoulder, t),
    rightElbow: lerp(from.rightElbow, to.rightElbow, t),
    leftHip: lerp(from.leftHip, to.leftHip, t),
    leftKnee: lerp(from.leftKnee, to.leftKnee, t),
    rightHip: lerp(from.rightHip, to.rightHip, t),
    rightKnee: lerp(from.rightKnee, to.rightKnee, t),
    browLeftY: lerp(from.browLeftY, to.browLeftY, t),
    browRightY: lerp(from.browRightY, to.browRightY, t),
    browTilt: lerp(from.browTilt, to.browTilt, t),
    mouthCurve: lerp(from.mouthCurve, to.mouthCurve, t),
    mouthOpen: lerp(from.mouthOpen, to.mouthOpen, t),
    eyeGazeX: lerp(from.eyeGazeX, to.eyeGazeX, t),
    eyeGazeY: lerp(from.eyeGazeY, to.eyeGazeY, t),
    shoulderLift: lerp(from.shoulderLift, to.shoulderLift, t),
    heartGlow: lerp(from.heartGlow, to.heartGlow, t),
    facing: t >= 0.5 ? to.facing : from.facing,
  };
}

export interface RiggedHeroV4Props {
  pose: ActingPose;
  previousPose?: ActingPose;
  shotLocalFrame: number;
  globalFrame: number;
  fps: number;
  variant?: "hero" | "partner";
  /** Target pixel height of full character silhouette */
  heightPx: number;
  accentColor?: string;
}

/**
 * HMK V4 Articulated Skeletal 2D Character Rig
 * Hierarchical Forward-Kinematics:
 * Pelvis -> Spine/Torso -> Chest -> Neck/Head -> Hair/Scarf Follow-through
 *                      -> Left/Right Shoulder -> Upper Arm -> Forearm/Hand
 *        -> Left/Right Hip -> Thigh -> Shin/Foot
 */
export const RiggedHeroV4: React.FC<RiggedHeroV4Props> = ({
  pose,
  previousPose,
  shotLocalFrame,
  globalFrame,
  fps,
  variant = "hero",
  heightPx,
  accentColor = HMK_V4_PALETTE.gold,
}) => {
  const transition = spring({
    frame: shotLocalFrame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.9 },
  });

  const fromPose = previousPose ? POSE_LIBRARY[previousPose] : POSE_LIBRARY[pose];
  const toPose = POSE_LIBRARY[pose];
  const base = blendPose(fromPose, toPose, Math.min(1, transition));

  // Layered phase-offset organic idle & follow-through motion (eliminates stiffness)
  const t = globalFrame / fps;
  const breath = Math.sin(t * 2.1) * 3.2;
  const chestDelay = Math.sin(t * 2.1 - 0.55) * 1.8;
  const armSway = Math.sin(t * 1.7 - 0.8) * 3.4;
  const headMicro = Math.sin(t * 1.3 - 0.3) * 2.1;
  const scarfFollow = Math.sin(t * 2.6 - 1.15) * 7.5 + (1 - Math.min(1, transition)) * 10;

  // Periodic natural blink
  const blinkCycle = globalFrame % Math.round(fps * 3.4);
  const blinkScaleY =
    blinkCycle > fps * 3.25 && blinkCycle < fps * 3.36
      ? interpolate(blinkCycle, [fps * 3.25, fps * 3.3, fps * 3.36], [1, 0.1, 1])
      : 1;

  // Subtle living mouth articulation
  const talkPulse = Math.abs(Math.sin(t * 8.2)) * 0.45 + 0.55;
  const mouthOpenPx = Math.max(2, base.mouthOpen * 16 * talkPulse);

  // Squash & stretch anticipation on cut entry
  const squashY = interpolate(Math.min(1, transition), [0, 0.25, 1], [0.94, 1.03, 1]);
  const squashX = 1 / squashY;

  const isHero = variant === "hero";
  // Locked Cast Identity: Hero = Man (hamidhmk.ir), Partner = Woman (warm editorial counterpart)
  const coatColor = isHero ? "#243044" : "#7E4F59";
  const coatLight = isHero ? "#31415A" : "#9B6570";
  const skinColor = isHero ? "#F1C7A3" : "#F5D2B5";
  const skinShadow = isHero ? "#DDA67D" : "#E0B38E";
  const hairColor = isHero ? "#231F20" : "#3D2622";
  const pantColor = isHero ? "#1B2330" : "#3B2F37";

  // Base vector rig height is 420 units
  const scale = heightPx / 420;
  const hipX = 0;
  const hipY = 185 + base.hipY + breath * 0.6;

  return (
    <div
      style={{
        width: 340 * scale,
        height: 440 * scale,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        transform: `scaleX(${base.facing * squashX}) scaleY(${squashY})`,
        transformOrigin: "50% 92%",
      }}
    >
      <svg
        width={340 * scale}
        height={440 * scale}
        viewBox="-170 -220 340 440"
        style={{ overflow: "visible" }}
      >
        <defs>
          <radialGradient id={`heartGlow-${variant}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE5A3" stopOpacity={0.85 * Math.min(1.15, base.heartGlow)} />
            <stop offset="38%" stopColor={accentColor} stopOpacity={0.48 * Math.min(1.15, base.heartGlow)} />
            <stop offset="72%" stopColor={accentColor} stopOpacity={0.14 * Math.min(1.15, base.heartGlow)} />
            <stop offset="100%" stopColor={accentColor} stopOpacity={0} />
          </radialGradient>
          <radialGradient id={`innerHeartCore-${variant}`} cx="42%" cy="38%" r="62%">
            <stop offset="0%" stopColor="#FFF0B8" />
            <stop offset="45%" stopColor={accentColor} />
            <stop offset="100%" stopColor="#B45309" />
          </radialGradient>
          <radialGradient id={`chestCavityGrad-${variant}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#141923" stopOpacity={0.62} />
            <stop offset="68%" stopColor="#1E2430" stopOpacity={0.34} />
            <stop offset="100%" stopColor={coatColor} stopOpacity={0} />
          </radialGradient>
          <linearGradient id={`coatGrad-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={coatLight} />
            <stop offset="100%" stopColor={coatColor} />
          </linearGradient>
          <linearGradient id={`faceShade-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={skinColor} />
            <stop offset="72%" stopColor={skinColor} />
            <stop offset="100%" stopColor={skinShadow} />
          </linearGradient>
          <clipPath id={`torsoClip-${variant}`}>
            <path d="M-50 -122 C-54 -138, 54 -138, 50 -122 L42 6 C38 22, -38 22, -42 6 Z" />
          </clipPath>
        </defs>

        {/* Ground contact shadow */}
        <ellipse
          cx={0}
          cy={206}
          rx={68 - base.hipY * 0.4}
          ry={12}
          fill="rgba(30, 36, 48, 0.14)"
        />

        {/* === LOWER BODY (Pelvis Root -> Legs) === */}
        <g transform={`translate(${hipX}, ${hipY - 110})`}>
          {/* Back Leg (Left) */}
          <g transform={`translate(-18, 0) rotate(${base.leftHip})`}>
            <circle cx={0} cy={2} r={14.5} fill={pantColor} opacity={0.92} />
            <path d="M-14 0 L14 0 L12 60 Q0 68 -12 60 Z" fill={pantColor} opacity={0.92} />
            <g transform={`translate(0, 56) rotate(${base.leftKnee})`}>
              <circle cx={0} cy={0} r={12.5} fill={pantCor} opacity={0.96} />
              <path d="M-12 0 L12 0 L10 58 Q0 64 -10 58 Z" fill={pantColor} />
              <path d="M-1 55 Q2 51 24 61 Q28 69 18 71 L-15 71 Q-19 65 -11 55 Z" fill="#161C26" />
            </g>
          </g>

          {/* Front Leg (Right) */}
          <g transform={`translate(18, 0) rotate(${base.rightHip})`}>
            <circle cx={0} cy={2} r={14.5} fill={pantColor} />
            <path d="M-14 0 L14 0 L12 60 Q0 68 -12 60 Z" fill={pantColor} />
            <g transform={`translate(0, 56) rotate(${base.rightKnee})`}>
              <circle cx={0} cy={0} r={12.5} fill={pantColor} />
              <path d="M-12 0 L12 0 L10 58 Q0 64 -10 58 Z" fill={pantColor} />
              <path d="M-11 55 Q2 51 26 61 Q30 69 20 71 L-15 71 Q-19 65 -11 55 Z" fill="#141922" />
            </g>
          </g>

          {/* === SPINE / TORSO (FK Child of Pelvis) === */}
          <g transform={`translate(${base.chestShiftX * 0.4}, ${-8 - breath * 0.7}) rotate(${base.torsoLean + chestDelay})`}>
            {/* Back Arm (Left) — smooth overlapping shoulder/elbow/wrist joints */}
            <g transform={`translate(-45, ${-108 + base.shoulderLift * 0.35}) rotate(${base.leftShoulder + armSway})`}>
              <circle cx={0} cy={0} r={15.5} fill={coatColor} />
              <path d="M-14 -2 L14 -2 L12.5 54 Q0 62 -12.5 54 Z" fill={coatColor} />
              <g transform={`translate(0, 52) rotate(${base.leftElbow + armSway * 0.6})`}>
                <circle cx={0} cy={0} r={13} fill={coatLight} />
                <path d="M-12 -2 L12 -2 L10.5 50 Q0 56 -10.5 50 Z" fill={coatLight} />
                <rect x={-10} y={44} width={20} height={6} rx={3} fill="#E7DED2" opacity={0.85} />
                <circle cx={0} cy={57} r={11.5} fill={skinShadow} />
              </g>
            </g>

            {/* Scarf / Collar Follow-through */}
            <path
              d={`M-28 -124 Q-45 ${-108 + scarfFollow * 0.4} ${-58 - scarfFollow * 0.8} ${-76 + scarfFollow * 0.7} Q-44 -72 -24 -102 Z`}
              fill={isHero ? accentColor : "#94A3B8"}
              opacity={0.95}
            />

            {/* Main Torso Jacket */}
            <path
              d="M-50 -122 C-54 -138, 54 -138, 50 -122 L42 6 C38 22, -38 22, -42 6 Z"
              fill={`url(#coatGrad-${variant})`}
            />
            {/* Editorial Shirt Lapel V */}
            <path d="M-18 -130 L0 -84 L18 -130 Z" fill="#FFF9F0" />
            <path d="M-24 -132 L0 -80 L-8 -134 Z" fill="rgba(255,255,255,0.12)" />
            <path d="M24 -132 L0 -80 L8 -134 Z" fill="rgba(255,255,255,0.12)" />

            {/* Internal Translucent Chest Cavity Heart (living INSIDE torso, never a shirt sticker) */}
            {isHero && (
              <g clipPath={`url(#torsoClip-${variant})`}>
                {/* Recessed translucent x-ray chest cavity inside coat */}
                <ellipse cx={-4} cy={-74} rx={30} ry={34} fill={`url(#chestCavityGrad-${variant})`} />
                {/* Soft inner warm glow diffused beneath clothing */}
                <circle
                  cx={-5}
                  cy={-74}
                  r={38 + breath * 1.4}
                  fill={`url(#heartGlow-${variant})`}
                  opacity={0.78}
                />
                {/* Faint anatomical ribcage translucency cues */}
                <path
                  d="M-21 -83 Q-5 -79 11 -83 M-22 -72 Q-5 -67 12 -72 M-18 -61 Q-5 -57 8 -61"
                  fill="none"
                  stroke="rgba(255, 244, 214, 0.22)"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                />
                {/* Living pulsing golden heart seated deep inside chest */}
                <g transform={`translate(-5, -74) scale(${0.92 + breath * 0.022})`}>
                  <path
                    d="M0 14 C-16 3 -19 -11 -8 -16 C-2 -18 0 -11 0 -9 C0 -11 2 -18 8 -16 C19 -11 16 3 0 14 Z"
                    fill={`url(#innerHeartCore-${variant})`}
                  />
                  {/* Soft internal highlight */}
                  <ellipse cx={-5.5} cy={-7.5} rx={3.4} ry={2.1} fill="#FFFBEB" opacity={0.68} transform="rotate(-24, -5.5, -7.5)" />
                </g>
                {/* Translucent fabric veil over edges so heart reads INSIDE the garment */}
                <ellipse
                  cx={-4}
                  cy={-74}
                  rx={32}
                  ry={36}
                  fill="none"
                  stroke={coatColor}
                  strokeWidth={10}
                  opacity={0.34}
                />
              </g>
            )}

            {/* === NECK & HEAD (FK Child of Torso) === */}
            <g transform={`translate(0, ${-134 + base.shoulderLift * 0.5}) rotate(${base.headTilt + headMicro})`}>
              {/* Neck */}
              <rect x={-14} y={-24} width={28} height={34} rx={10} fill={skinShadow} />
              {/* Head Base */}
              <g transform={`translate(0, ${-68 + base.headNod * 0.6})`}>
                {/* Partner (Woman) back flowing hair with subtle follow-through sway */}
                {!isHero && (
                  <g transform={`rotate(${scarfFollow * 0.25}, 0, -28)`}>
                    <path
                      d="M-56 -22 C-66 12, -62 66, -42 92 C-28 106, -12 96, -12 72 L12 72 C12 96, 28 106, 42 92 C62 66, 66 12, 56 -22 Z"
                      fill={hairColor}
                    />
                  </g>
                )}
                {/* Back Ear */}
                <circle cx={-48} cy={6} r={11} fill={skinShadow} />
                <circle cx={48} cy={6} r={11} fill={skinColor} />
                {/* Sculpted Face Contour with Warm Dimensional Shading */}
                <path
                  d="M-45 -18 C-45 -52, 45 -52, 45 -18 L43 16 C40 44, 22 55, 0 56 C-22 55, -40 44, -43 16 Z"
                  fill={`url(#faceShade-${variant})`}
                />
                {/* Warm left rim light highlight */}
                <path
                  d="M-42 -12 C-42 -34, -30 -44, -14 -47"
                  fill="none"
                  stroke="#FFF6E8"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  opacity={0.45}
                />
                {/* Soft Warm Cheek Blush */}
                <ellipse cx={-25} cy={15} rx={11} ry={6.5} fill="#E88D72" opacity={0.30} />
                <ellipse cx={25} cy={15} rx={11} ry={6.5} fill="#E88D72" opacity={0.26} />

                {/* Sculpted Hair Silhouette (distinct male vs female styling) */}
                {isHero ? (
                  <>
                    <path
                      d="M-50 -10 C-54 -62, 54 -68, 50 -10 C42 -26, 20 -36, -6 -34 C-26 -32, -40 -24, -50 -10 Z"
                      fill={hairColor}
                    />
                    <path
                      d="M-38 -36 Q-10 -66 28 -52 Q42 -42 36 -28 Q8 -44 -28 -30 Z"
                      fill="#3A3433"
                      opacity={0.55}
                    />
                  </>
                ) : (
                  <>
                    <path
                      d="M-50 -6 C-58 -68, 58 -68, 50 -6 C42 -30, 14 -38, -8 -36 C-30 -32, -42 -22, -50 -6 Z"
                      fill={hairColor}
                    />
                    <path
                      d="M-46 -22 Q-12 -52 24 -38 Q36 -28 28 -18 Q0 -34 -34 -16 Z"
                      fill="#5A3933"
                      opacity={0.5}
                    />
                    {/* Subtle pearl earrings */}
                    <circle cx={-48} cy={19} r={5} fill="#FFF5E6" stroke="#D9A441" strokeWidth={1.5} />
                    <circle cx={48} cy={19} r={5} fill="#FFF5E6" stroke="#D9A441" strokeWidth={1.5} />
                  </>
                )}

                {/* Natural Tapered Eyebrows tied to emotion */}
                <path
                  d={`M-31 ${-14 + base.browLeftY} Q-20 ${-20 + base.browLeftY} -9 ${-15 + base.browLeftY}`}
                  fill="none"
                  stroke={hairColor}
                  strokeWidth={4.4}
                  strokeLinecap="round"
                  transform={`rotate(${base.browTilt * 0.85}, -20, ${-16 + base.browLeftY})`}
                />
                <path
                  d={`M9 ${-15 + base.browRightY} Q20 ${-20 + base.browRightY} 31 ${-14 + base.browRightY}`}
                  fill="none"
                  stroke={hairColor}
                  strokeWidth={4.4}
                  strokeLinecap="round"
                  transform={`rotate(${-base.browTilt * 0.85}, 20, ${-16 + base.browRightY})`}
                />

                {/* Expressive Eyes: soft eyelid arch + iris + dual catchlights + smooth blink */}
                <g transform={`translate(-19, -2) scale(1, ${blinkScaleY})`}>
                  <ellipse cx={0} cy={0} rx={8.5} ry={9.2} fill="#FFFDF9" />
                  <circle cx={base.eyeGazeX * 0.42} cy={base.eyeGazeY * 0.42} r={5.1} fill="#3A2D28" />
                  <circle cx={base.eyeGazeX * 0.42} cy={base.eyeGazeY * 0.42} r={2.8} fill="#161C26" />
                  <circle cx={base.eyeGazeX * 0.42 - 1.8} cy={base.eyeGazeY * 0.42 - 1.9} r={1.6} fill="#FFFFFF" />
                  <circle cx={base.eyeGazeX * 0.42 + 1.5} cy={base.eyeGazeY * 0.42 + 1.4} r={0.8} fill="#FFFFFF" opacity={0.75} />
                  <path d="M-9 -1 Q0 -11 9 -1" fill="none" stroke="#1E2430" strokeWidth={2.3} strokeLinecap="round" />
                </g>
                <g transform={`translate(19, -2) scale(1, ${blinkScaleY})`}>
                  <ellipse cx={0} cy={0} rx={8.5} ry={9.2} fill="#FFFDF9" />
                  <circle cx={base.eyeGazeX * 0.42} cy={base.eyeGazeY * 0.42} r={5.1} fill="#3A2D28" />
                  <circle cx={base.eyeGazeX * 0.42} cy={base.eyeGazeY * 0.42} r={2.8} fill="#161C26" />
                  <circle cx={base.eyeGazeX * 0.42 - 1.8} cy={base.eyeGazeY * 0.42 - 1.9} r={1.6} fill="#FFFFFF" />
                  <circle cx={base.eyeGazeX * 0.42 + 1.5} cy={base.eyeGazeY * 0.42 + 1.4} r={0.8} fill="#FFFFFF" opacity={0.75} />
                  <path d="M-9 -1 Q0 -11 9 -1" fill="none" stroke="#1E2430" strokeWidth={2.3} strokeLinecap="round" />
                </g>

                {/* Refined Editorial Nose */}
                <path
                  d="M0 3 Q5 13 -1.5 17 Q-4 18 -6 16.5"
                  fill="none"
                  stroke={skinShadow}
                  strokeWidth={2.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Soft Lip-Sync Mouth Contour */}
                <g transform="translate(0, 30)">
                  <path
                    d={`M-14 0 Q0 ${base.mouthCurve + mouthOpenPx * 0.5} 14 0 Q0 ${base.mouthCurve - mouthOpenPx * 0.25} -14 0 Z`}
                    fill={mouthOpenPx > 4 ? "#8F3D3D" : "none"}
                    stroke="#6B342E"
                    strokeWidth={3.0}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Subtle lower lip shadow */}
                  <path
                    d={`M-7 ${base.mouthCurve + mouthOpenPx * 0.42 + 5} Q0 ${base.mouthCurve + mouthOpenPx * 0.42 + 7.5} 7 ${base.mouthCurve + mouthOpenPx * 0.42 + 5}`}
                    fill="none"
                    stroke={skinShadow}
                    strokeWidth={2.0}
                    strokeLinecap="round"
                    opacity={0.7}
                  />
                </g>

                {/* Short Beard Shadow for Hero */}
                {isHero && (
                  <path
                    d="M-38 14 C-38 56, 38 56, 38 14 C32 32, 18 42, 0 42 C-18 42, -32 32, -38 14 Z"
                    fill={hairColor}
                    opacity={0.14}
                  />
                )}
              </g>
            </g>

            {/* Front Arm (Right) — smooth articulated shoulder/elbow/wrist caps */}
            <g transform={`translate(45, ${-108 + base.shoulderLift * 0.35}) rotate(${base.rightShoulder - armSway * 0.8})`}>
              <circle cx={0} cy={0} r={15.5} fill={coatLight} />
              <path d="M-14 -2 L14 -2 L12.5 54 Q0 62 -12.5 54 Z" fill={coatLight} />
              <g transform={`translate(0, 52) rotate(${base.rightElbow - armSway * 0.5})`}>
                <circle cx={0} cy={0} r={13} fill={coatLight} />
                <path d="M-12 -2 L12 -2 L10.5 50 Q0 56 -10.5 50 Z" fill={coatLight} />
                <rect x={-10} y={44} width={20} height={6} rx={3} fill="#FFF5E6" opacity={0.92} />
                <circle cx={0} cy={57} r={12} fill={skinColor} />
                <circle cx={9.5} cy={53} r={4.8} fill={skinColor} />
              </g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
};

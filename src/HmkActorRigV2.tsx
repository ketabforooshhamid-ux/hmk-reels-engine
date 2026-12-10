import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export type ActorEmotion = "depressed" | "anxious" | "explaining" | "clarity";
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
  coatFlare: number;
  heartColor: string;
  heartGlow: number;
  heartRadius: number;
  rimColor: string;
  orbitSpread: number;
  tremorAmp: number;
}

const PRESETS: Record<ActorEmotion, PosePreset> = {
  depressed: {
    spineBendDeg: 28,
    kneeBendDeg: 18,
    chestDropY: 32,
    headPitchDeg: 30,
    browTiltDeg: 16, // inner-up grief
    browLiftY: 3,
    eyeAperture: 0.45,
    leftArmDeg: 14,
    leftForearmDeg: 16,
    rightArmDeg: -14,
    rightForearmDeg: -12,
    coatFlare: 0.92,
    heartColor: "#334155",
    heartGlow: 0.16,
    heartRadius: 11,
    rimColor: "#64748B",
    orbitSpread: 0.84,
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
    leftArmDeg: 48,
    leftForearmDeg: 84,
    rightArmDeg: -46,
    rightForearmDeg: -86,
    coatFlare: 0.96,
    heartColor: "#EF4444",
    heartGlow: 0.95,
    heartRadius: 19,
    rimColor: "#F87171",
    orbitSpread: 0.68,
    tremorAmp: 2.6,
  },
  explaining: {
    spineBendDeg: 2,
    kneeBendDeg: 3,
    chestDropY: 0,
    headPitchDeg: -3,
    browTiltDeg: 3,
    browLiftY: -1,
    eyeAperture: 0.85,
    leftArmDeg: 18,
    leftForearmDeg: 26,
    rightArmDeg: -74,
    rightForearmDeg: -36,
    coatFlare: 1.04,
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
    leftArmDeg: 32,
    leftForearmDeg: 18,
    rightArmDeg: -34,
    rightForearmDeg: -20,
    coatFlare: 1.12,
    heartColor: "#FBBF24",
    heartGlow: 1.0,
    heartRadius: 24,
    rimColor: "#FDE68A",
    orbitSpread: 1.36,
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
    const def: ActorV2Keyframe = { frame: 0, emotion: "explaining" };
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
          x="-11"
          y="-4"
          width="22"
          height="24"
          rx="8"
          fill="#0B111E"
          stroke={rimColor}
          strokeWidth="2"
        />
        <line x1="-6" y1="6" x2="6" y2="6" stroke={rimColor} strokeWidth="1.2" opacity="0.6" />
      </g>
    );
  }
  // Open / reach / temple articulated palm + fingers
  const spread = pose === "reach" ? 1.25 : 1.0;
  return (
    <g transform={`scale(${flip * spread}, ${spread})`}>
      <path
        d="M-9,-2 L-11,16 C-11,22 -5,26 0,26 C6,26 11,21 11,15 L10,-2 Z"
        fill="#0B111E"
        stroke={rimColor}
        strokeWidth="1.8"
      />
      {/* Thumb + 3 articulated finger silhouettes */}
      <path
        d="M-10,6 L-16,14 M-5,24 L-6,36 M0,25 L0,38 M6,24 L7,35"
        stroke={rimColor}
        strokeWidth="3.2"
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
  const stepBob = Math.abs(Math.sin(frame * 0.14)) * (Math.abs((trBody.b.stageX ?? 0) - (trBody.a.stageX ?? 0)) > 20 && trBody.t > 0.05 && trBody.t < 0.95 ? 8 : 0);

  const breath = Math.sin(frame * 0.085) * 3.5;
  const spineBend = lerp(pA.spineBendDeg, pB.spineBendDeg, trBody.t);
  const kneeBend = lerp(pA.kneeBendDeg, pB.kneeBendDeg, trBody.t);
  const chestDropY = lerp(pA.chestDropY, pB.chestDropY, trBody.t) + breath - stepBob;

  const headPitch = lerp(hA.headPitchDeg, hB.headPitchDeg, trHead.t);
  const browTilt = lerp(hA.browTiltDeg, hB.browTiltDeg, trHead.t);
  const browLift = lerp(hA.browLiftY, hB.browLiftY, trHead.t);
  const eyeAperture = lerp(hA.eyeAperture, hB.eyeAperture, trHead.t);
  const gazeX = lerp(trHead.a.gazeX ?? 0, trHead.b.gazeX ?? 0, trHead.t);
  const gazeY = lerp(trHead.a.gazeY ?? 0, trHead.b.gazeY ?? 0, trHead.t);

  const leftArmDeg = lerp(aA.leftArmDeg, aB.leftArmDeg, trArm.t);
  const leftForearmDeg = lerp(aA.leftForearmDeg, aB.leftForearmDeg, trArm.t);
  const rightArmDeg = lerp(aA.rightArmDeg, aB.rightArmDeg, trArm.t);
  const rightForearmDeg = lerp(aA.rightForearmDeg, aB.rightForearmDeg, trArm.t);
  const coatFlare = lerp(pA.coatFlare, pB.coatFlare, trOrbit.t);

  const tremorAmp = lerp(pA.tremorAmp, pB.tremorAmp, trBody.t);
  const tremorX = Math.sin(frame * 1.9) * tremorAmp;
  const tremorY = Math.cos(frame * 2.3) * (tremorAmp * 0.6);

  const heartColor = lerpColor(pA.heartColor, pB.heartColor, trBody.t);
  const heartGlow = lerp(pA.heartGlow, pB.heartGlow, trBody.t);
  const heartPulse =
    trBody.b.emotion === "anxious" ? 1 + 0.14 * Math.sin(frame * 0.55) : 1 + 0.04 * Math.sin(frame * 0.12);
  const heartRadius = lerp(pA.heartRadius, pB.heartRadius, trBody.t) * heartPulse;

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
          <stop offset="38%" stopColor={heartColor} stopOpacity={heartGlow * 0.92} />
          <stop offset="100%" stopColor={heartColor} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hmkCoatGradV2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="50%" stopColor="#0B1120" />
          <stop offset="100%" stopColor="#030712" />
        </linearGradient>
      </defs>

      {/* Coupled Compass Orbitals */}
      {showOrbitals && (
        <g transform={`translate(${hipX}, ${hipY - 125})`}>
          <g transform={`rotate(${frame * 0.28}) scale(${orbitSpread})`}>
            <circle
              cx="0"
              cy="0"
              r="225"
              fill="none"
              stroke={rimColor}
              strokeWidth="1.6"
              strokeDasharray="16 14"
              opacity="0.34"
            />
            <polygon points="0,-240 8,-222 -8,-222" fill={rimColor} opacity="0.78" />
            <polygon points="0,240 8,222 -8,222" fill={rimColor} opacity="0.5" />
          </g>
          <g transform={`rotate(${-frame * 0.42}) scale(${orbitSpread * 0.88})`}>
            <circle
              cx="0"
              cy="0"
              r="180"
              fill="none"
              stroke={heartColor}
              strokeWidth="1.5"
              strokeDasharray="5 12"
              opacity="0.42"
            />
          </g>
        </g>
      )}

      {/* Ground Shadow */}
      <ellipse
        cx={hipX}
        cy={905 + stageY}
        rx={95 + Math.abs(spineBend)}
        ry={18}
        fill={heartColor}
        opacity={0.22 + heartGlow * 0.16}
      />

      {/* Articulated Legs with Knee Bend */}
      <g transform={`translate(${hipX}, ${hipY})`}>
        {/* Left Leg */}
        <g transform={`rotate(${-kneeBend * 0.4})`}>
          <path
            d="M-32,0 L-44,140 L-36,285"
            fill="none"
            stroke="#0A0F1C"
            strokeWidth="34"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M-47,4 L-58,140 L-50,285"
            fill="none"
            stroke={rimColor}
            strokeWidth="2"
            opacity="0.5"
          />
        </g>
        {/* Right Leg */}
        <g transform={`rotate(${kneeBend * 0.55})`}>
          <path
            d="M32,0 L46,140 L38,285"
            fill="none"
            stroke="#0A0F1C"
            strokeWidth="34"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M47,4 L60,140 L52,285"
            fill="none"
            stroke={rimColor}
            strokeWidth="2"
            opacity="0.5"
          />
        </g>

        {/* Tailored Coat Hem Tails (Smooth Follow-Through) */}
        <path
          d={`M-54,-8 C-60,55 ${-66 * coatFlare},115 ${-56 * coatFlare},148 L-14,138 C-18,90 -16,35 -14,-6 Z`}
          fill="url(#hmkCoatGradV2)"
          stroke={rimColor}
          strokeWidth="1.5"
          opacity="0.9"
        />
        <path
          d={`M54,-8 C60,55 ${66 * coatFlare},115 ${56 * coatFlare},148 L14,138 C18,90 16,35 14,-6 Z`}
          fill="url(#hmkCoatGradV2)"
          stroke={rimColor}
          strokeWidth="1.5"
          opacity="0.9"
        />
      </g>

      {/* Hierarchical Upper Body (Spine -> Shoulders/Coat -> Lapels -> Heart -> Arms -> Neck/Head) */}
      <g
        transform={`translate(${hipX}, ${hipY}) rotate(${spineBend + facingDeg * 0.2})`}
      >
        {/* Sculpted Torso / Tailored Coat */}
        <path
          d="M-56,8 C-62,-65 -84,-155 -78,-218 C-74,-242 -36,-256 0,-256 C36,-256 74,-242 78,-218 C84,-155 62,-65 56,8 Z"
          fill="url(#hmkCoatGradV2)"
          stroke={rimColor}
          strokeWidth="2.8"
        />
        {/* Coat Lapels & Collar Detail */}
        <path
          d="M-24,-254 L-44,-210 L-12,-145 M24,-254 L44,-210 L12,-145"
          fill="none"
          stroke={rimColor}
          strokeWidth="2.2"
          opacity="0.8"
        />

        {/* Emotional Heart Core */}
        <g transform="translate(0, -155)">
          <circle cx="0" cy="0" r={heartRadius * 3.1} fill="url(#hmkHeartGlowV2)" />
          <circle
            cx="0"
            cy="0"
            r={heartRadius}
            fill={heartColor}
            stroke="#FFFFFF"
            strokeOpacity={0.35 + heartGlow * 0.55}
            strokeWidth="2"
          />
          <circle cx="0" cy="0" r={heartRadius * 0.4} fill="#FFFFFF" opacity={heartGlow * 0.9} />
        </g>

        {/* Left Articulated Arm + Hand */}
        <g transform={`translate(-76, -214) rotate(${leftArmDeg})`}>
          <path
            d="M0,0 L-12,115"
            stroke="#0B1120"
            strokeWidth="28"
            strokeLinecap="round"
          />
          <path d="M-13,4 L-24,112" stroke={rimColor} strokeWidth="2.2" opacity="0.75" />
          <g transform={`translate(-12, 115) rotate(${leftForearmDeg})`}>
            <path d="M0,0 L8,104" stroke="#0B1120" strokeWidth="23" strokeLinecap="round" />
            <path d="M-10,6 L-3,100" stroke={rimColor} strokeWidth="1.8" opacity="0.7" />
            <g transform="translate(8, 108)">
              <HandSilhouette pose={handPose} side="left" rimColor={rimColor} />
            </g>
          </g>
        </g>

        {/* Right Articulated Arm + Hand */}
        <g transform={`translate(76, -214) rotate(${rightArmDeg})`}>
          <path
            d="M0,0 L12,115"
            stroke="#0B1120"
            strokeWidth="28"
            strokeLinecap="round"
          />
          <path d="M13,4 L24,112" stroke={rimColor} strokeWidth="2.2" opacity="0.75" />
          <g transform={`translate(12, 115) rotate(${rightForearmDeg})`}>
            <path ô‰4À°À0´à°ÄÀÐˆÍÑÉ½­”ôˆŒÁÄÄÈÀˆÍÑÉ½­•]¥‘Ñ ôˆÈÌˆÍÑÉ½­•1¥¹•…Àô‰É½Õ¹ˆ€¼ø(€€€€€€€€€€€€ñÁ…Ñ ô‰4ÄÀ°Ø0Ì°ÄÀÀˆÍÑÉ½­”õíÉ¥µ½±½ÉôÍÑÉ½­•]¥‘Ñ ôˆÄ¸àˆ½Á…¥ÑäôˆÀ¸Üˆ€¼ø(€€€€€€€€€€€€ñœÑÉ…¹Í™½É´ô‰ÑÉ…¹Í±…Ñ” ´à°€ÄÀà¤ˆø(€€€€€€€€€€€€€€ñ!…¹‘M¥±¡½Õ•ÑÑ”Á½Í”õí¡…¹‘A½Í•ôÍ¥‘”ô‰É¥¡ÐˆÉ¥µ½±½ÈõíÉ¥µ½±½Éô€¼ø(€€€€€€€€€€€€ð½œø(€€€€€€€€€€ð½œø(€€€€€€€€ð½œø((€€€€€€€ì¼¨9•¬€˜…•±•ÍÌ!•…Ý¥Ñ 1Õµ¥¹½ÕÌ	É½Ü€¬…é”Y¥Í½È€¨½ô(€€€€€€€€ñœÑÉ…¹Í™½É´õíÑÉ…¹Í±…Ñ” ‘í™…¥¹•œ€¨€À¸ÐÕô°€´ÈØÈ¤É½Ñ…Ñ” ‘í¡•…‘A¥Ñ¡ô¥ôø(€€€€€€€€€ì¼¨9•¬€¨½ô(€€€€€€€€€€ñÉ•Ðàôˆ´ÄÔˆäôˆ´ÈÈˆÝ¥‘Ñ ôˆÌÀˆ¡•¥¡ÐôˆÌÈˆÉàôˆÄÀˆ™¥±°ôˆŒÁÄÄÈÀˆ€¼ø(€€€€€€€€€ì¼¨MÕ±ÁÑ•!•…M¥±¡½Õ•ÑÑ”€¨½ô(€€€€€€€€€€ñÁ…Ñ (€€€€€€€€€€€ô‰4À°´ÄÈÈÌØ°´ÄÈÈ€ÔÈ°´äÐ€ÔÀ°´ÔØÐà°´ÈÐ€Èà°È€À°Ð´Èà°È€´Ðà°´ÈÐ€´ÔÀ°´ÔØ´ÔÈ°´äÐ€´ÌØ°´ÄÈÈ€À°´ÄÈÈhˆ(€€€€€€€€€€€™¥±°ô‰ÕÉ° ¡µ­½…ÑÉ…‘XÈ¤ˆ(€€€€€€€€€€€ÍÑÉ½­”õíÉ¥µ½±½Éô(€€€€€€€€€€€ÍÑÉ½­•]¥‘Ñ ôˆÈ¸Øˆ(€€€€€€€€€€¼ø((€€€€€€€€€ì¼¨1Õµ¥¹½ÕÌ	É½Ü€¬…é”Y¥Í½È€¡Í¡¥™ÑÌÝ¥Ñ ™…¥¹œ€˜…é•`½d¤€¨½ô(€€€€€€€€€€ñœÑÉ…¹Í™½É´õíÑÉ…¹Í±…Ñ” ‘í™…¥¹•œ€¨€À¸ÔÔ€¬…é•aô°€‘ì´ØÀ€¬…é•eô¥ôø(€€€€€€€€€€€ì¼¨1•™Ð€˜I¥¡Ð1Õµ¥¹½ÕÌ	É½Ü1¥¹•Ì€¨½ô(€€€€€€€€€€€€ñ±¥¹”(€€€€€€€€€€€€€àÄôˆ´Èàˆ(€€€€€€€€€€€€€äÄõì´ÄÈ€¬‰É½Ý1¥™Ñô(€€€€€€€€€€€€€àÈôˆ´Üˆ(€€€€€€€€€€€€€äÈõì´ÄÈ€¬‰É½Ý1¥™Ð€¬‰É½ÝQ¥±Ð€¨€À¸ÐÉô(€€€€€€€€€€€€€ÍÑÉ½­”õíÉ¥µ½±½Éô(€€€€€€€€€€€€€ÍÑÉ½­•]¥‘Ñ ôˆÌ¸Ôˆ(€€€€€€€€€€€€€ÍÑÉ½­•1¥¹•…Àô‰É½Õ¹ˆ(€€€€€€€€€€€€¼ø(€€€€€€€€€€€€ñ±¥¹”(€€€€€€€€€€€€€àÄôˆÜˆ(€€€€€€€€€€€€€äÄõì´ÄÈ€¬‰É½Ý1¥™Ð€¬‰É½ÝQ¥±Ð€¨€À¸ÐÉô(€€€€€€€€€€€€€àÈôˆÈàˆ(€€€€€€€€€€€€€äÈõì´ÄÈ€¬‰É½Ý1¥™Ñô(€€€€€€€€€€€€€ÍÑÉ½­”õíÉ¥µ½±½Éô(€€€€€€€€€€€€€ÍÑÉ½­•]¥‘Ñ ôˆÌ¸Ôˆ(€€€€€€€€€€€€€ÍÑÉ½­•1¥¹•…Àô‰É½Õ¹ˆ(€€€€€€€€€€€€¼ø((€€€€€€€€€€€ì¼¨5¥¹¥µ…°å”µM±¥Ð€¼…é”±¥¹Ð€¨½ô(€€€€€€€€€€€€ñ•±±¥ÁÍ”(€€€€€€€€€€€€€àôˆ´ÄØˆ(€€€€€€€€€€€€€äôˆÐˆ(€€€€€€€€€€€€€Éàôˆàˆ(€€€€€€€€€€€€€ÉäõìÌ¸È€¨•å•Á•ÉÑÕÉ•ô(€€€€€€€€€€€€€™¥±°õí¡•…ÉÑ½±½È€ôôô€ˆŒÌÌÐÄÔÔˆ€ü€ˆŒäÑÍàˆ€è€ˆá‰ô(€€€€€€€€€€€€€½Á…¥ÑäõìÀ¸ÜÕô(€€€€€€€€€€€€¼ø(€€€€€€€€€€€€ñ•±±¥ÁÍ”(€€€€€€€€€€€€€àôˆÄØˆ(€€€€€€€€€€€€€äôˆÐˆ(€€€€€€€€€€€€€Éàôˆàˆ(€€€€€€€€€€€€€ÉäõìÌ¸È€¨•å•Á•ÉÑÕÉ•ô(€€€€€€€€€€€€€™¥±°õí¡•…ÉÑ½±½È€ôôô€ˆŒÌÌÐÄÔÔˆ€ü€ˆŒäÑÍàˆ€è€ˆá‰ô(€€€€€€€€€€€€€½Á…¥ÑäõìÀ¸ÜÕô(€€€€€€€€€€€€¼ø(€€€€€€€€€€ð½œø(€€€€€€€€ð½œø(€€€€€€ð½œø(€€€€ð½ÍÙœø(€€¤ì)ôì
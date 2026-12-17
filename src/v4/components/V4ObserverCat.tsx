import React from "react";
import { useCurrentFrame } from "remotion";

interface V4ObserverCatProps {
  /** World-space SVG anchor X (center of cat feet) */
  x?: number;
  /** World-space SVG anchor Y (floor/surface contact line) */
  y?: number;
  scale?: number;
  isNight?: boolean;
  /** Optional gaze offset (-1 left, +1 right) to subtly watch Mina & Arash */
  lookX?: number;
  /** Legacy compatibility props (ignored if x/y are used) */
  bottomPx?: number;
  rightPx?: number;
  sizePx?: number;
}

/**
 * Pure Coded Matte-Clay Observer Cat Mascot for V4 Studio.
 * Zero pasted JPEG, zero halo artifacts — renders directly inside the scene's
 * SVG world so it shares exact camera motion, lighting, and tactile clay finish.
 *
 * Animated using Disney's "The Illusion of Life" principles:
 * - Volume-preserving squash & stretch breathing
 * - Follow-through & overlapping action (tail & scarf tip lag behind breath)
 * - Secondary action (periodic ear twitch, gentle blink, subtle head curiosity tilt)
 * - Appeal (soft rounded matte clay, warm rim light, dual-catchlight bead eyes, golden heart)
 */
export const V4ObserverCat: React.FC<V4ObserverCatProps> = ({
  x,
  y,
  scale,
  isNight = false,
  lookX = -0.5,
  bottomPx = 490,
  rightPx = 44,
  sizePx = 195,
}) => {
  const frame = useCurrentFrame();

  // Illusion of Life: volume-preserving calm breathing (squash & stretch)
  const breathPhase = Math.sin(frame * 0.048);
  const scaleY = 1 + breathPhase * 0.024;
  const scaleX = 1 - breathPhase * 0.016;

  // Overlapping action / follow-through (phase-delayed secondary waves)
  const tailSway = Math.sin(frame * 0.052 - 0.9) * 10;
  const tailTipLag = Math.sin(frame * 0.052 - 1.7) * 8;
  const scarfLag = Math.sin(frame * 0.048 - 0.7) * 3.5;

  // Secondary action: curious subtle head tilt & ear twitch
  const headTilt = Math.sin(frame * 0.024) * 3.2 - 1.8;
  const earTwitchCycle = frame % 210;
  const leftEarTwitch =
    earTwitchCycle >= 198 && earTwitchCycle <= 204
      ? Math.sin(((earTwitchCycle - 198) / 6) * Math.PI) * -10
      : 0;

  // Natural staggered blink
  const blinkCycle = frame % 162;
  const eyeScaleY = blinkCycle >= 156 && blinkCycle <= 161 ? 0.12 : 1;

  // Gentle micro-hop anticipation every ~9s (very subtle, stays respectful observer)
  const hopCycle = frame % 270;
  let hopY = 0;
  let hopSquashX = 1;
  let hopSquashY = 1;
  if (hopCycle >= 250 && hopCycle <= 254) {
    // Anticipation dip
    const p = Math.sin(((hopCycle - 250) / 4) * Math.PI);
    hopSquashX = 1 + p * 0.06;
    hopSquashY = 1 - p * 0.05;
  } else if (hopCycle > 254 && hopCycle <= 263) {
    // Arcing micro-hop
    const p = Math.sin(((hopCycle - 254) / 9) * Math.PI);
    hopY = -p * 10;
    hopSquashX = 1 - p * 0.035;
    hopSquashY = 1 + p * 0.045;
  }

  // Convert legacy bottom/right props to world placement if explicit x/y not supplied
  const useWorldCoords = x !== undefined && y !== undefined;
  const resolvedScale = scale ?? sizePx / 210;
  const bodyFill = isNight ? "url(#obsCatBodyNight)" : "url(#obsCatBodyDay)";
  const rimOpacity = isNight ? 0.16 : 0.28;

  const svgContent = (
    <svg
      width={220}
      height={240}
      viewBox="-110 -205 220 240"
      style={{
        overflow: "visible",
        filter: isNight
          ? "brightness(0.84) contrast(1.04) drop-shadow(0 14px 22px rgba(10,14,22,0.55))"
          : "drop-shadow(0 14px 20px rgba(72, 48, 22, 0.24))",
      }}
    >
      <defs>
        <radialGradient id="obsCatBodyDay" cx="34%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#465D73" />
          <stop offset="58%" stopColor="#2B3A4A" />
          <stop offset="100%" stopColor="#1B2632" />
        </radialGradient>
        <radialGradient id="obsCatBodyNight" cx="34%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#3B4F63" />
          <stop offset="60%" stopColor="#23303E" />
          <stop offset="100%" stopColor="#141C26" />
        </radialGradient>
        <radialGradient id="obsCatScarf" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#DC8164" />
          <stop offset="65%" stopColor="#C86D51" />
          <stop offset="100%" stopColor="#9A4D35" />
        </radialGradient>
        <radialGradient id="obsCatPaw" cx="38%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#D67B5E" />
          <stop offset="70%" stopColor="#B86045" />
          <stop offset="100%" stopColor="#8E4631" />
        </radialGradient>
        <radialGradient id="obsCatHeart" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFE69A" />
          <stop offset="55%" stopColor="#F6C453" />
          <stop offset="100%" stopColor="#C98A1F" />
        </radialGradient>
      </defs>

      {/* Grounded contact shadow (shrinks softly during micro-hop) */}
      <ellipse
        cx="0"
        cy="6"
        rx={58 + hopY * 0.8}
        ry={12 + hopY * 0.15}
        fill={isNight ? "rgba(0,0,0,0.48)" : "rgba(54,36,18,0.28)"}
      />

      {/* Animated cat root anchored at feet (0, 0) */}
      <g
        transform={`translate(0, ${hopY}) scale(${scaleX * hopSquashX}, ${scaleY * hopSquashY})`}
      >
        {/* Swaying clay tail behind body (overlapping action) */}
        <path
          d={`M 34 -24 C ${72 + tailSway * 0.6} -22, ${84 + tailSway} ${-48 + tailTipLag * 0.3}, ${68 + tailSway + tailTipLag} -76`}
          fill="none"
          stroke={isNight ? "#1F2B38" : "#22303E"}
          strokeWidth="20"
          strokeLinecap="round"
        />
        <path
          d={`M 34 -26 C ${70 + tailSway * 0.6} -25, ${80 + tailSway} ${-49 + tailTipLag * 0.3}, ${66 + tailSway + tailTipLag} -74`}
          fill="none"
          stroke="#465D73"
          strokeWidth="6"
          strokeLinecap="round"
          opacity={rimOpacity}
        />

        {/* Rounded stubby clay legs/feet */}
        <ellipse cx="-24" cy="-8" rx="20" ry="13" fill={bodyFill} />
        <ellipse cx="24" cy="-8" rx="20" ry="13" fill={bodyFill} />
        <ellipse cx="-26" cy="-12" rx="8" ry="3.5" fill="#7D96AE" opacity="0.24" />
        <ellipse cx="22" cy="-12" rx="8" ry="3.5" fill="#7D96AE" opacity="0.24" />

        {/* Plump sculpted matte-clay torso */}
        <path
          d="M -52 -52 C -54 -96, -34 -116, 0 -116 C 34 -116, 54 -96, 52 -52 C 52 -16, 36 -4, 0 -4 C -36 -4, -52 -16, -52 -52 Z"
          fill={bodyFill}
        />
        {/* Soft warm top-left rim highlight on belly */}
        <ellipse cx="-22" cy="-58" rx="14" ry="26" fill="#9BB3C9" opacity={rimOpacity * 0.45} />

        {/* Embossed golden heart brand signature */}
        <path
          d="M 0 -52 C -12 -64, -22 -52, 0 -36 C 22 -52, 12 -64, 0 -52 Z"
          fill="url(#obsCatHeart)"
          style={{ filter: "drop-shadow(0 2px 4px rgba(201,138,31,0.35))" }}
        />

        {/* Left & Right stubby clay arms with terracotta mitts */}
        <path
          d="M -42 -80 C -64 -70, -68 -50, -56 -40"
          fill="none"
          stroke={bodyFill}
          strokeWidth="22"
          strokeLinecap="round"
        />
        <circle cx="-55" cy="-40" r="11.5" fill="url(#obsCatPaw)" />

        <path
          d="M 42 -80 C 62 -70, 66 -50, 56 -40"
          fill="none"
          stroke={bodyFill}
          strokeWidth="22"
          strokeLinecap="round"
        />
        <circle cx="55" cy="-40" r="11.5" fill="url(#obsCatPaw)" />

        {/* Cozy felted terracotta scarf + overlapping swaying tail */}
        <path
          d={`M -44 -98 C -18 -78, 18 -78, 44 -98 C 48 -90, 44 -78, 36 -74 C 12 -64, -12 -64, -36 -74 C -44 -78, -48 -90, -44 -98 Z`}
          fill="url(#obsCatScarf)"
        />
        {/* Subtle knitted ridge lines on scarf */}
        <path
          d="M -30 -86 Q 0 -74, 30 -86"
          fill="none"
          stroke="#FFE2C8"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.28"
        />
        {/* Hanging scarf end lagging behind breath */}
        <path
          d={`M 18 -76 C ${22 + scarfLag} -62, ${20 + scarfLag} -46, ${16 + scarfLag} -34 C 10 -32, 4 -34, 4 -38 C 6 -50, 7 -64, 4 -74 Z`}
          fill="url(#obsCatScarf)"
        />

        {/* Sculpted rounded clay head group */}
        <g transform={`translate(0, -110) rotate(${headTilt}, 0, 14)`}>
          {/* Left sculpted clay ear (with secondary twitch) */}
          <g transform={`rotate(${leftEarTwitch}, -28, -40)`}>
            <path
              d="M -42 -26 C -48 -58, -32 -74, -18 -56 L -12 -32 Z"
              fill={bodyFill}
            />
            <path
              d="M -36 -32 C -39 -48, -30 -56, -23 -46 L -20 -34 Z"
              fill="#62788D"
              opacity="0.45"
            />
          </g>
          {/* Right sculpted clay ear */}
          <path
            d="M 42 -26 C 48 -58, 32 -74, 18 -56 L 12 -32 Z"
            fill={bodyFill}
          />
          <path
            d="M 36 -32 C 39 -48, 30 -56, 23 -46 L 20 -34 Z"
            fill="#62788D"
            opacity="0.42"
          />

          {/* Main soft rounded clay head */}
          <path
            d="M -52 -16 C -54 -48, -32 -60, 0 -60 C 32 -60, 54 -48, 52 -16 C 50 8, 34 18, 0 18 C -34 18, -50 8, -52 -16 Z"
            fill={bodyFill}
          />
          {/* Soft matte top-left forehead rim highlight */}
          <ellipse
            cx="-18"
            cy="-40"
            rx="16"
            ry="7"
            transform="rotate(-14, -18, -40)"
            fill="#A6BDD2"
            opacity={rimOpacity * 0.72}
          />

          {/* Glossy dark bead eyes looking gently inward toward Mina & Arash */}
          {[-21, 21].map((ex, i) => (
            <g key={i} transform={`translate(${ex}, -16)`}>
              {eyeScaleY < 0.25 ? (
                <path
                  d="M -7 0 Q 0 4, 7 0"
                  fill="none"
                  stroke="#0E141C"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              ) : (
                <>
                  <ellipse
                    cx={lookX * 3.5}
                    cy={0}
                    rx="7.6"
                    ry={8.2 * eyeScaleY}
                    fill="#12161D"
                  />
                  <circle cx={lookX * 3.5 + 2.4} cy={-2.5} r="2.6" fill="#FFFFFF" opacity="0.95" />
                  <circle cx={lookX * 3.5 - 1.8} cy={2.1} r="1.1" fill="#FFF6DC" opacity="0.65" />
                </>
              )}
            </g>
          ))}

          {/* Tiny soft clay smile dimple */}
          <path
            d="M -5.5 -2 Q 0 3.5, 5.5 -2"
            fill="none"
            stroke="#10151C"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Warm subtle cheek tint */}
          <ellipse cx="-30" cy="-4" rx="7" ry="4" fill="#C86D51" opacity="0.22" />
          <ellipse cx="30" cy="-4" rx="7" ry="4" fill="#C86D51" opacity="0.22" />
        </g>
      </g>
    </svg>
  );

  if (useWorldCoords) {
    return (
      <g transform={`translate(${x}, ${y}) scale(${resolvedScale})`}>
        {svgContent.props.children}
      </g>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        bottom: bottomPx,
        right: rightPx,
        width: sizePx,
        height: sizePx * 1.09,
        zIndex: 38,
        pointerEvents: "none",
      }}
    >
      {svgContent}
    </div>
  );
};

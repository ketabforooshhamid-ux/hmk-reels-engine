import React from "react";
import { useCurrentFrame } from "remotion";
import { V4PaletteConfig } from "../types";

interface V4CharacterArashProps {
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  palette: V4PaletteConfig;
  isSpeaking?: boolean;
  audioEnergy?: number;
  foregroundBlurPx?: number;
}

/**
 * Handcrafted Matte Clay & Felted Wool character: Arash (آرش)
 * Sage-slate felted cardigan over warm cream tee, terracotta collar scarf accent,
 * sculpted matte clay face & neat beard, glossy bead eyes with catchlights, zero harsh outlines.
 */
export const V4CharacterArash: React.FC<V4CharacterArashProps> = ({
  x,
  y,
  scale = 1,
  opacity = 1,
  palette,
  isSpeaking = false,
  audioEnergy = 0,
  foregroundBlurPx = 0,
}) => {
  const frame = useCurrentFrame();
  const breathY = Math.sin(frame * 0.05 + 1.4) * 2.0;
  const headNod = isSpeaking ? Math.sin(frame * 0.32) * 2.0 : 0;

  const blinkCycle = frame % 150;
  const eyeScaleY = blinkCycle >= 145 && blinkCycle <= 149 ? 0.14 : 1;
  const speakingOpen = isSpeaking ? 3.2 + Math.min(6.5, audioEnergy * 8.0) : 0;

  return (
    <g
      transform={`translate(${x}, ${y + breathY}) scale(${scale})`}
      opacity={opacity}
      style={{
        filter:
          foregroundBlurPx > 0
            ? `blur(${foregroundBlurPx}px) drop-shadow(0 18px 26px rgba(48, 34, 22, 0.2))`
            : "drop-shadow(0 18px 26px rgba(48, 34, 22, 0.22))",
      }}
    >
      <defs>
        <radialGradient id="arashClaySkin" cx="42%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#EAC19E" />
          <stop offset="68%" stopColor="#D8A67D" />
          <stop offset="100%" stopColor="#BD885F" />
        </radialGradient>
        <linearGradient id="arashFeltedCardigan" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#60767B" />
          <stop offset="55%" stopColor={palette.sageSlate} />
          <stop offset="100%" stopColor="#354448" />
        </linearGradient>
        <linearGradient id="arashClayHair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3D322E" />
          <stop offset="100%" stopColor="#1F1917" />
        </linearGradient>
        <linearGradient id="arashTerracottaScarf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D4785B" />
          <stop offset="100%" stopColor="#A6533B" />
        </linearGradient>
      </defs>

      {/* Cozy Sage-Slate Felted Cardigan */}
      <path
        d="M -108 122 C -126 172, -130 308, -126 502 L 126 502 C 132 308, 126 172, 108 122 C 72 94, -72 94, -108 122 Z"
        fill="url(#arashFeltedCardigan)"
      />
      {/* Warm Cream Inner Clay Shirt */}
      <path
        d="M -32 98 L 2 225 L 34 98 Z"
        fill={palette.goldenCream}
        opacity="0.92"
      />
      {/* Subtle Cardigan Pocket */}
      <path
        d="M -78 212 L -34 212 L -34 256 Q -56 264, -78 256 Z"
        fill="#3B4C50"
        opacity="0.45"
      />
      {/* Warm Terracotta Scarf Collar Accent (echoes Clay Cat & Mina!) */}
      <path
        d="M -68 112 C -30 148, 30 148, 68 112 C 56 92, -56 92, -68 112 Z"
        fill="url(#arashTerracottaScarf)"
      />
      <path
        d="M 18 124 L 38 128 L 28 196 C 22 200, 12 198, 10 190 Z"
        fill="url(#arashTerracottaScarf)"
      />

      {/* Sculpted Clay Neck */}
      <rect x="-21" y="56" width="42" height="52" rx="18" fill="#C49169" />

      {/* Head Group (3/4 profile gently turned toward Mina) */}
      <g transform={`rotate(${headNod - 2.5}, 0, 40)`}>
        {/* Clay Ears */}
        <ellipse cx="-52" cy="10" rx="10" ry="15" fill="#C8956D" />
        <ellipse cx="52" cy="12" rx="9" ry="14" fill="#D8A67D" />

        {/* Soft Sculpted Clay Face */}
        <path
          d="M -50 -35 C -52 24, -34 66, 8 70 C 42 66, 54 20, 50 -35 C 46 -78, -46 -78, -50 -35 Z"
          fill="url(#arashClaySkin)"
        />

        {/* Neat Sculpted Matte Clay Beard */}
        <path
          d="M -38 22 C -34 56, -12 72, 10 72 C 30 70, 46 54, 46 22 C 38 42, 24 50, 8 50 C -10 50, -28 40, -38 22 Z"
          fill="url(#arashClayHair)"
          opacity="0.92"
        />

        {/* Sculpted Clay Hair */}
        <path
          d="M -53 -36 C -54 -88, 52 -86, 52 -34 C 36 -56, -14 -58, -40 -36 L -42 -2 L -55 -10 Z"
          fill="url(#arashClayHair)"
        />

        {/* Soft Warm Cheek Blush */}
        <ellipse cx="32" cy="20" rx="11" ry="6" fill={palette.terracotta} opacity="0.24" />

        {/* Glossy Dark Bead Eyes with Soft White Catchlight */}
        <g transform="translate(-8, -2)">
          {eyeScaleY < 0.25 ? (
            <path d="M -7 0 Q 0 4, 7 0" fill="none" stroke="#231A16" strokeWidth="3.2" strokeLinecap="round" />
          ) : (
            <>
              <ellipse cx="0" cy="0" rx="6.8" ry={7.4 * eyeScaleY} fill="#231A16" />
              <circle cx="2" cy="-2.2" r="2.2" fill="#FFFFFF" opacity="0.9" />
            </>
          )}
        </g>
        <g transform="translate(24, -2)">
          {eyeScaleY < 0.25 ? (
            <path d="M -7.5 0 Q 0 4, 7.5 0" fill="none" stroke="#231A16" strokeWidth="3.2" strokeLinecap="round" />
          ) : (
            <>
              <ellipse cx="0" cy="0" rx="7.6" ry={8 * eyeScaleY} fill="#231A16" />
              <circle cx="2.3" cy="-2.4" r="2.4" fill="#FFFFFF" opacity="0.92" />
            </>
          )}
        </g>

        {/* Soft Sculpted Brows */}
        <path d="M -18 -16 Q -8 -21, 2 -15" fill="none" stroke="#2C221E" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M 12 -16 Q 24 -21, 36 -15" fill="none" stroke="#2C221E" strokeWidth="4.2" strokeLinecap="round" />

        {/* Subtle Clay Nose */}
        <ellipse cx="10" cy="14" rx="5.5" ry="7" fill="#C7926A" opacity="0.7" />

        {/* Mouth */}
        {isSpeaking ? (
          <ellipse cx="14" cy="43" rx="8" ry={Math.max(2.8, speakingOpen * 0.65)} fill="#4E2620" />
        ) : (
          <path d="M 4 43 Q 14 45, 24 41" fill="none" stroke="#5A332A" strokeWidth="3" strokeLinecap="round" />
        )}
      </g>

      {/* Soft Clay Arm & Hand Holding Phone */}
      <path
        d="M 104 148 C 124 198, 118 242, 86 244"
        fill="none"
        stroke="url(#arashFeltedCardigan)"
        strokeWidth="32"
        strokeLinecap="round"
      />
      <g transform="translate(74, 218) rotate(-12)">
        <rect x="-18" y="-33" width="36" height="66" rx="8" fill="#2B3A4A" />
        <rect x="-13" y="-25" width="26" height="48" rx="4" fill="#CBD5E1" opacity="0.72" />
      </g>
      <ellipse cx="78" cy="242" rx="13" ry="11" fill="url(#arashClaySkin)" />
    </g>
  );
};

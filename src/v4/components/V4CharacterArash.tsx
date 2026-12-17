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
 * Handcrafted Matte-Clay & Felted-Wool Character: Arash (آرش)
 * Designed to match the brand's adorable matte-clay cat world:
 * sculpted rounded dome shoulders & torso (zero flat cut-off rectangles!),
 * soft subsurface radial shading, warm rim lighting, glossy bead eyes with
 * dual catchlights, cozy terracotta scarf accent, and zero harsh ink outlines.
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

  const breath = Math.sin(frame * 0.048 + 1.4);
  const speakBounce = isSpeaking ? Math.min(4.0, audioEnergy * 6.5) : 0;
  const scaleY = 1 + breath * 0.014 + speakBounce * 0.004;
  const scaleX = 1 - breath * 0.01 - speakBounce * 0.002;
  const breathY = breath * -2.0 - speakBounce * 0.5;

  const headNod = isSpeaking ? Math.sin(frame * 0.28) * 2.6 : Math.sin(frame * 0.028) * 1.2;
  const scarfLag = Math.sin(frame * 0.044 - 0.6) * 3.8;
  const armSway = Math.sin(frame * 0.05 + 1.1) * 3.0;

  const blinkCycle = frame % 154;
  const eyeScaleY = blinkCycle >= 149 && blinkCycle <= 153 ? 0.12 : 1;
  const speakingOpen = isSpeaking ? 3.8 + Math.min(7.2, audioEnergy * 8.5) : 0;

  return (
    <g
      transform={`translate(${x}, ${y + breathY}) scale(${scale * scaleX}, ${scale * scaleY})`}
      opacity={opacity}
      style={{
        filter:
          foregroundBlurPx > 0
            ? `blur(${foregroundBlurPx}px) drop-shadow(0 20px 28px rgba(48, 32, 18, 0.22))`
            : "drop-shadow(0 20px 28px rgba(48, 32, 18, 0.24))",
      }}
    >
      <defs>
        <radialGradient id="arashClaySkin" cx="38%" cy="28%" r="74%">
          <stop offset="0%" stopColor="#F5CEA9" />
          <stop offset="62%" stopColor="#D9A77E" />
          <stop offset="100%" stopColor="#B88159" />
        </radialGradient>
        <radialGradient id="arashFeltedCardigan" cx="32%" cy="24%" r="78%">
          <stop offset="0%" stopColor="#698086" />
          <stop offset="56%" stopColor={palette.sageSlate} />
          <stop offset="100%" stopColor="#2F3D41" />
        </radialGradient>
        <radialGradient id="arashClayHair" cx="38%" cy="26%" r="76%">
          <stop offset="0%" stopColor="#4B3E38" />
          <stop offset="65%" stopColor="#2A221E" />
          <stop offset="100%" stopColor="#181311" />
        </radialGradient>
        <radialGradient id="arashTerracottaScarf" cx="34%" cy="28%" r="76%">
          <stop offset="0%" stopColor="#DE8266" />
          <stop offset="64%" stopColor={palette.terracotta} />
          <stop offset="100%" stopColor="#9A4932" />
        </radialGradient>
      </defs>

      <path
        d="M -98 124 C -128 164, -134 266, -120 356 C -116 348, -76 358, 0 358 C 76 358, 116 348, 120 332 C 134 266, 128 164, 98 124 C 62 92, -62 92, -98 124 Z"
        fill="url(#arashFeltedCardigan)"
      />
      <path
        d="M -114 326 C -84 348, 84 348, 114 326 C 106 350, 62 358, 0 358 C -62 358, -106 350, -114 326 Z"
        fill="#232E32"
        opacity="0.32"
      />
      <path d="M -34 100 L 2 222 L 36 100 Z" fill={palette.goldenCream} opacity="0.92" />
      <path d="M -88 132 C -114 166, -122 216, -122 268 C -106 218, -90 176, -68 142 Z" fill="#DCE6E8" opacity="0.22" />
      <rect x="-78" y="218" width="46" height="44" rx="14" fill="#324145" opacity="0.45" />

      <path d="M -70 110 C -30 150, 30 150, 70 110 C 56 86, -56 86, -70 110 Z" fill="url(#arashTerracottaScarf)" />
      <path
        d={`M 18 122 C ${26 + scarfLag * 0.5} 152, ${28 + scarfLag} 182, ${20 + scarfLag} 204 C 14 208, 6 204, 6 196 C 10 172, 12 146, 12 124 Z`}
        fill="url(#arashTerracottaScarf)"
      />

      <ellipse cx="2" cy="102" rx="32" ry="11" fill="#7D3723" opacity="0.25" />
      <rect x="-20" y="54" width="40" height="50" rx="18" fill="#C7926A" />

      <g transform={`rotate(${headNod - 2.2}, 0, 38)`}>
        <ellipse cx="-52" cy="10" rx="10.5" ry="15" fill="#C8956D" />
        <ellipse cx="52" cy="12" rx="9.5" ry="14" fill="#D9A77E" />
        <path d="M -52 -32 C -54 24, -36 66, 6 72 C 44 66, 56 22, 52 -32 C 48 -76, -48 -76, -52 -32 Z" fill="url(#arashClaySkin)" />
        <path d="M -40 20 C -36 56, -14 72, 8 72 C 30 70, 48 54, 48 20 C 40 40, 24 48, 8 48 C -12 48, -30 38, -40 20 Z" fill="url(#arashClayHair)" opacity="0.92" />
        <path d="M -54 -34 C -56 -88, 54 -86, 54 -32 C 38 -56, -14 -58, -42 -34 L -44 -2 L -56 -10 Z" fill="url(#arashClayHair)" />
        <ellipse cx="-16" cy="-44" rx="18" ry="7" transform="rotate(-14, -16, -44)" fill="#85746C" opacity="0.28" />
        <ellipse cx="32" cy="20" rx="11.5" ry="6.5" fill={palette.terracotta} opacity="0.26" />

        <g transform="translate(-8, -2)">
          {eyeScaleY < 0.25 ? (
            <path d="M -7.5 0 Q 0 4.5, 7.5 0" fill="none" stroke="#1C1512" strokeWidth="3.4" strokeLinecap="round" />
          ) : (
            <>
              <ellipse cx="0" cy="0" rx="7.2" ry={7.8 * eyeScaleY} fill="#1C1512" />
              <circle cx="2.2" cy="-2.4" r="2.4" fill="#FFFFFF" opacity="0.92" />
              <circle cx="-1.5" cy="1.8" r="1.0" fill="#FFF6DC" opacity="0.65" />
            </>
          )}
        </g>
        <g transform="translate(24, -2)">
          {eyeScaleY < 0.25 ? (
            <path d="M -8 0 Q 0 4.5, 8 0" fill="none" stroke="#1C1512" strokeWidth="3.4" strokeLinecap="round" />
          ) : (
            <>
              <ellipse cx="0" cy="0" rx="8.0" ry={8.4 * eyeScaleY} fill="#1C1512" />
              <circle cx="2.5" cy="-2.6" r="2.6" fill="#FFFFFF" opacity="0.94" />
              <circle cx="-1.6" cy="2.0" r="1.1" fill="#FFF6DC" opacity="0.68" />
            </>
          )}
        </g>

        <path d="M -18 -16 Q -8 -22, 2 -15" fill="none" stroke="#2C221E" strokeWidth="4.4" strokeLinecap="round" />
        <path d="M 12 -16 Q 24 -22, 36 -15" fill="none" stroke="#2C221E" strokeWidth="4.4" strokeLinecap="round" />
        <ellipse cx="10" cy="14" rx="5.5" ry="6.5" fill="#C7926A" opacity="0.68" />

        {isSpeaking ? (
          <ellipse cx="14" cy="42" rx="8.5" ry={Math.max(3.0, speakingOpen * 0.65)} fill="#4E2620" />
        ) : (
          <path d="M 4 43 Q 14 45.5, 24 41" fill="none" stroke="#5A332A" strokeWidth="3.2" strokeLinecap="round" />
        )}
      </g>

      <path d="M -94 154 C -118 214, -104 268, -74 282" fill="none" stroke="url(#arashFeltedCardigan)" strokeWidth="34" strokeLinecap="round" />
      <circle cx="-72" cy="282" r="13.5" fill="url(#arashClaySkin)" />

      <path d={`M 94 150 C 122 198, 118 ${240 + armSway * 0.5}, 86 242`} fill="none" stroke="url(#arashFeltedCardigan)" strokeWidth="34" strokeLinecap="round" />
      <g transform={`translate(74, ${216 + armSway * 0.4}) rotate(-12)`}>
        <rect x="-18" y="-33" width="36" height="66" rx="9" fill="#2B3A4A" />
        <rect x="-13" y="-25" width="26" height="48" rx="4" fill="#CBD5E1" opacity="0.72" />
      </g>
      <ellipse cx="78" cy={240 + armSway * 0.4} rx="14" ry="12" fill="url(#arashClaySkin)" />
    </g>
  );
};

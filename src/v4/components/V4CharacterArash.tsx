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
 * Secondary 2D-illustrated character: Arash (آرش)
 * Studio-grade 3/4 profile with both eyes, articulated arm/hand, tailored overshirt, and audioEnergy lip-sync.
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
  const breathY = Math.sin(frame * 0.055 + 1.4) * 2;
  const headNod = isSpeaking ? Math.sin(frame * 0.35) * 2.2 : 0;

  // Natural blink cycle
  const blinkCycle = frame % 150;
  const eyeScaleY = blinkCycle >= 145 && blinkCycle <= 149 ? 0.14 : 1;

  const speakingOpen = isSpeaking ? 3.2 + Math.min(6.5, audioEnergy * 7.5) : 0;

  const ink = palette.espressoInk;
  const shirt = palette.sageSlate;
  const shirtShadow = "#38474B";
  const shirtHighlight = "#60777D";
  const skin = "#E6B38E";
  const skinShadow = "#CF9770";
  const hair = "#1E1918";
  const hairHighlight = "#38302E";

  return (
    <g
      transform={`translate(${x}, ${y + breathY}) scale(${scale})`}
      opacity={opacity}
      style={foregroundBlurPx > 0 ? { filter: `blur(${foregroundBlurPx}px)` } : undefined}
    >
      {/* Tailored Shoulders & Slate-Teal Overshirt */}
      <path
        d="M -108 118 C -126 168, -130 305, -126 500 L 126 500 C 132 305, 126 168, 108 118 C 72 92, -72 92, -108 118 Z"
        fill={shirt}
        stroke={ink}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Subtle Shoulder Rim & Center Placket */}
      <path
        d="M -104 120 C -70 96, 70 96, 104 120"
        fill="none"
        stroke={shirtHighlight}
        strokeWidth="2.5"
        opacity="0.55"
      />
      <line x1="6" y1="185" x2="8" y2="500" stroke={shirtShadow} strokeWidth="2.4" opacity="0.65" />
      {/* Chest Pocket Detail */}
      <path
        d="M -78 195 L -34 195 L -34 242 Q -56 250, -78 242 Z"
        fill={shirtShadow}
        opacity="0.35"
        stroke={ink}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Inner Crewneck Tee & Structured Collar */}
      <path
        d="M -32 96 L 2 186 L 34 96 Z"
        fill={palette.goldenCream}
        opacity="0.9"
        stroke={ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M -42 98 L -10 156 L -48 152 Z"
        fill={shirtShadow}
        stroke={ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 42 98 L 14 156 L 50 152 Z"
        fill={shirtShadow}
        stroke={ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Neck with Chin Shadow */}
      <path
        d="M -21 56 L -22 110 C -8 118, 10 118, 22 110 L 20 56 Z"
        fill={skinShadow}
        stroke={ink}
        strokeWidth="2.8"
      />

      {/* Head Group (3/4 Profile facing slightly right toward Mina) */}
      <g transform={`rotate(${headNod - 3}, 0, 40)`}>
        {/* Back Ear with Inner Contour */}
        <ellipse cx="-52" cy="8" rx="9" ry="15" fill={skinShadow} stroke={ink} strokeWidth="2.5" />
        <path
          d="M -54 2 C -50 2, -49 14, -54 15"
          fill="none"
          stroke={ink}
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Face Silhouette */}
        <path
          d="M -50 -35 C -52 24, -34 66, 8 70 C 42 66, 54 20, 50 -35 C 46 -78, -46 -78, -50 -35 Z"
          fill={skin}
          stroke={ink}
          strokeWidth="3"
        />
        {/* Subtle Cheekbone / Jaw Shadow */}
        <path
          d="M -44 18 C -38 46, -16 62, 6 64 C -10 56, -32 40, -40 16 Z"
          fill={skinShadow}
          opacity="0.45"
        />

        {/* Structured Hair + Highlight */}
        <path
          d="M -53 -36 C -54 -86, 52 -84, 52 -34 C 36 -54, -14 -56, -40 -36 L -42 -2 L -55 -10 Z"
          fill={hair}
          stroke={ink}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M -32 -56 C -8 -66, 22 -64, 38 -50"
          fill="none"
          stroke={hairHighlight}
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Both Eyes in 3/4 Perspective (Far Eye + Near Eye) */}
        <g transform="translate(-8, -3)">
          <ellipse
            cx="0"
            cy="0"
            rx="7"
            ry={5.6 * eyeScaleY}
            fill="#FFFDF8"
            stroke={ink}
            strokeWidth="2.1"
          />
          {eyeScaleY > 0.25 && (
            <>
              <circle cx="1.8" cy="0" r="3.4" fill="#2B1D17" />
              <circle cx="2.9" cy="-1.2" r="1.1" fill="#FFFFFF" />
            </>
          )}
        </g>

        <g transform="translate(24, -3)">
          <ellipse
            cx="0"
            cy="0"
            rx="8.5"
            ry={6.2 * eyeScaleY}
            fill="#FFFDF8"
            stroke={ink}
            strokeWidth="2.2"
          />
          {eyeScaleY > 0.25 && (
            <>
              <circle cx="1.8" cy="0" r="3.8" fill="#2B1D17" />
              <circle cx="3.1" cy="-1.3" r="1.3" fill="#FFFFFF" />
            </>
          )}
        </g>

        {/* Expressive Brows */}
        <path
          d="M -18 -15 Q -8 -19, 2 -14"
          fill="none"
          stroke={ink}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M 12 -15 Q 24 -20, 36 -14"
          fill="none"
          stroke={ink}
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* 3/4 Nose Bridge & Tip */}
        <path
          d="M 9 -2 C 15 12, 16 20, 7 24"
          fill="none"
          stroke={ink}
          strokeWidth="2.3"
          strokeLinecap="round"
        />

        {/* Mouth */}
        {isSpeaking ? (
          <ellipse
            cx="14"
            cy="43"
            rx="7.5"
            ry={Math.max(2.6, speakingOpen * 0.68)}
            fill="#5A2A24"
            stroke={ink}
            strokeWidth="2.2"
          />
        ) : (
          <path d="M 4 43 Q 14 44, 24 41" fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round" />
        )}
      </g>

      {/* Articulated Arm, Sleeve Cuff & Hand Holding Smartphone */}
      <path
        d="M 104 148 C 124 198, 118 242, 86 244"
        fill="none"
        stroke={ink}
        strokeWidth="34"
        strokeLinecap="round"
      />
      <path
        d="M 104 148 C 124 198, 118 242, 86 244"
        fill="none"
        stroke={shirtShadow}
        strokeWidth="27"
        strokeLinecap="round"
      />
      <rect
        x="76"
        y="228"
        width="16"
        height="30"
        rx="5"
        transform="rotate(8, 84, 243)"
        fill={shirt}
        stroke={ink}
        strokeWidth="2.4"
      />

      {/* Smartphone */}
      <g transform="translate(74, 218) rotate(-12)">
        <rect x="-18" y="-33" width="36" height="66" rx="7" fill="#1F2933" stroke={ink} strokeWidth="2.5" />
        <rect x="-13" y="-25" width="26" height="48" rx="3" fill="#CBD5E1" opacity="0.72" />
        <line x1="-6" y1="-29" x2="6" y2="-29" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Articulated Hand & Thumb */}
      <path
        d="M 70 236 C 78 232, 88 236, 88 246 C 88 254, 76 256, 68 250 Z"
        fill={skin}
        stroke={ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 66 226 C 60 226, 58 234, 66 236"
        fill={skin}
        stroke={ink}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </g>
  );
};

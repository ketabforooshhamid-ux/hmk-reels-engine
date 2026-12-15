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
  foregroundBlurPx?: number;
}

/**
 * Secondary 2D-illustrated character: Arash (آرش)
 * Distinct taller silhouette, slate-teal overshirt, distracted phone/watch posture.
 */
export const V4CharacterArash: React.FC<V4CharacterArashProps> = ({
  x,
  y,
  scale = 1,
  opacity = 1,
  palette,
  isSpeaking = false,
  foregroundBlurPx = 0,
}) => {
  const frame = useCurrentFrame();
  const breathY = Math.sin(frame * 0.055 + 1.4) * 2;
  const headNod = isSpeaking ? Math.sin(frame * 0.35) * 2.5 : 0;

  const ink = palette.espressoInk;
  const shirt = palette.sageSlate;
  const shirtShadow = "#38474B";
  const skin = "#E6B38E";
  const hair = "#1E1918";

  return (
    <g
      transform={`translate(${x}, ${y + breathY}) scale(${scale})`}
      opacity={opacity}
      style={foregroundBlurPx > 0 ? { filter: `blur(${foregroundBlurPx}px)` } : undefined}
    >
      {/* Broad Shoulders / Slate-Teal Overshirt */}
      <path
        d="M -112 115 C -132 165, -138 270, -130 380 L 130 380 C 138 270, 132 165, 112 115 C 76 90, -76 90, -112 115 Z"
        fill={shirt}
        stroke={ink}
        strokeWidth="3.5"
      />
      <path d="M -25 98 L 0 185 L 25 98 Z" fill={shirtShadow} stroke={ink} strokeWidth="2.5" />

      {/* Neck */}
      <rect x="-20" y="55" width="40" height="52" rx="10" fill={skin} stroke={ink} strokeWidth="3" />

      {/* Head (angled slightly away / distracted) */}
      <g transform={`rotate(${headNod - 4}, 0, 40)`}>
        <path
          d="M -52 -35 C -52 24, -36 66, 4 70 C 42 66, 54 20, 50 -35 C 46 -78, -48 -78, -52 -35 Z"
          fill={skin}
          stroke={ink}
          strokeWidth="3.2"
        />
        {/* Short Structured Hair */}
        <path
          d="M -54 -36 C -54 -84, 52 -84, 52 -34 C 36 -54, -22 -58, -54 -36 Z"
          fill={hair}
          stroke={ink}
          strokeWidth="3"
        />
        {/* Brow & Eye */}
        <path d="M 8 -14 L 34 -16" stroke={ink} strokeWidth="3.4" strokeLinecap="round" />
        <ellipse cx="22" cy="-2" rx="7" ry="5" fill="#FFFDF8" stroke={ink} strokeWidth="2.2" />
        <circle cx="24" cy="-2" r="3" fill={ink} />
        {/* Mouth */}
        {isSpeaking ? (
          <ellipse cx="14" cy="42" rx="8" ry="5" fill="#5A2A24" stroke={ink} strokeWidth="2.4" />
        ) : (
          <path d="M 4 42 L 24 41" stroke={ink} strokeWidth="2.8" strokeLinecap="round" />
        )}
      </g>

      {/* Phone in hand */}
      <g transform="translate(82, 225) rotate(-14)">
        <rect x="-18" y="-32" width="36" height="64" rx="7" fill="#1F2933" stroke={ink} strokeWidth="2.5" />
        <rect x="-13" y="-24" width="26" height="46" rx="3" fill="#94A3B8" opacity="0.55" />
      </g>
    </g>
  );
};

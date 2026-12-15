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
  const skinShadow = "#CF9770";
  const hair = "#1E1918";

  return (
    <g
      transform={`translate(${x}, ${y + breathY}) scale(${scale})`}
      opacity={opacity}
      style={foregroundBlurPx > 0 ? { filter: `blur(${foregroundBlurPx}px)` } : undefined}
    >
      {/* Broad Shoulders / Slate-Teal Overshirt */}
      <path
        d="M -112 115 C -132 165, -138 300, -134 500 L 134 500 C 138 300, 132 165, 112 115 C 76 90, -76 90, -112 115 Z"
        fill={shirt}
        stroke={ink}
        strokeWidth="3.5"
      />
      {/* Shirt Collar & Inner Tee */}
      <path d="M -32 96 L 0 185 L 32 96 Z" fill={palette.goldenCream} opacity="0.85" stroke={ink} strokeWidth="2.5" />
      <path d="M -42 98 L -14 150 L -50 148 Z" fill={shirtShadow} stroke={ink} strokeWidth="2.4" />
      <path d="M 42 98 L 14 150 L 50 148 Z" fill={shirtShadow} stroke={ink} strokeWidth="2.4" />

      {/* Neck */}
      <rect x="-20" y="55" width="40" height="52" rx="10" fill={skinShadow} stroke={ink} strokeWidth="3" />

      {/* Head (angled slightly toward Mina / distracted) */}
      <g transform={`rotate(${headNod - 4}, 0, 40)`}>
        {/* Back Ear */}
        <ellipse cx="-52" cy="8" rx="9" ry="15" fill={skinShadow} stroke={ink} strokeWidth="2.6" />
        <path
          d="M -52 -35 C -52 24, -36 66, 4 70 C 42 66, 54 20, 50 -35 C 46 -78, -48 -78, -52 -35 Z"
          fill={skin}
          stroke={ink}
          strokeWidth="3.2"
        />
        {/* Short Structured Hair with Sideburn Contour */}
        <path
          d="M -54 -36 C -54 -86, 52 -84, 52 -34 C 36 -54, -18 -56, -42 -36 L -44 -2 L -56 -10 Z"
          fill={hair}
          stroke={ink}
          strokeWidth="3"
          strokeLinejoin="round"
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

      {/* Forearm & Hand Holding Phone */}
      <path
        d="M 110 155 C 122 210, 108 250, 82 244"
        fill="none"
        stroke={ink}
        strokeWidth="32"
        strokeLinecap="round"
      />
      <path
        d="M 110 155 C 122 210, 108 250, 82 244"
        fill="none"
        stroke={shirtShadow}
        strokeWidth="25"
        strokeLinecap="round"
      />
      <g transform="translate(76, 222) rotate(-14)">
        <rect x="-18" y="-32" width="36" height="64" rx="7" fill="#1F2933" stroke={ink} strokeWidth="2.5" />
        <rect x="-13" y="-24" width="26" height="46" rx="3" fill="#94A3B8" opacity="0.65" />
      </g>
      <circle cx="80" cy="242" r="11" fill={skin} stroke={ink} strokeWidth="2.4" />
    </g>
  );
};

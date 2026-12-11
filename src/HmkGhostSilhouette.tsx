import React from "react";
import { useCurrentFrame } from "remotion";

export interface HmkGhostSilhouetteProps {
  /** Center X on 1080x1920 stage (e.g. 760 for right-background) */
  x: number;
  /** Center Y on 1080x1920 stage (e.g. 540) */
  y: number;
  /** Scale for depth (0.55 - 0.85 for background presence) */
  scale?: number;
  /** Overall opacity (0 - 0.75; keep <= 0.65 so main actor stays focal anchor) */
  opacity?: number;
  /** Rim glow color */
  rimColor?: string;
  /** Subtle turn/retreat tilt in degrees */
  tiltDeg?: number;
}

/**
 * V2.9 Dyadic Distant Figure Silhouette:
 * Sleek, faceless, rim-lit secondary presence (no cartoonish ghost oval, no expensive CSS blur).
 * Intentionally minimal and low-luminance so the primary actor's candle/mood heart remains the #1 focal anchor.
 */
export const HmkGhostSilhouette: React.FC<HmkGhostSilhouetteProps> = ({
  x,
  y,
  scale = 0.68,
  opacity = 0.48,
  rimColor = "#94A3B8",
  tiltDeg = 0,
}) => {
  const frame = useCurrentFrame();
  const breathY = Math.sin(frame * 0.055) * 3.5;

  if (opacity <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + breathY,
        transform: `translate(-50%, -50%) scale(${scale}) rotate(${tiltDeg}deg)`,
        opacity,
        pointerEvents: "none",
        zIndex: 8,
      }}
    >
      <svg width={260} height={540} viewBox="0 0 260 540" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="ghostAura" cx="50%" cy="34%" r="52%">
            <stop offset="0%" stopColor={rimColor} stopOpacity={0.18} />
            <stop offset="100%" stopColor={rimColor} stopOpacity={0} />
          </radialGradient>
          <linearGradient id="ghostBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0F172A" stopOpacity={0.95} />
            <stop offset="72%" stopColor="#070B14" stopOpacity={0.85} />
            <stop offset="100%" stopColor="#05070B" stopOpacity={0} />
          </linearGradient>
        </defs>

        <ellipse cx="130" cy="190" rx="108" ry="175" fill="url(#ghostAura)" />

        <path
          d="M 130 42 C 154 42, 168 62, 166 90 C 164 114, 149 128, 130 130 C 111 128, 96 114, 94 90 C 92 62, 106 42, 130 42 Z"
          fill="url(#ghostBody)"
          stroke={rimColor}
          strokeWidth={1.6}
          strokeOpacity={0.55}
        />
        <path
          d="M 118 128 L 116 146 L 144 146 L 142 128"
          fill="#090E1A"
        />

        <path
          d="M 114 144 C 82 148, 60 166, 56 202 L 48 340 C 47 368, 64 388, 74 396 L 82 498 L 178 498 L 186 396 C 196 388, 213 368, 212 340 L 204 202 C 200 166, 178 148, 146 144 Z"
          fill="url(#ghostBody)"
          stroke={rimColor}
          strokeWidth={1.5}
          strokeOpacity={0.45}
        />

        <circle cx="96" cy="285" r="4.5" fill={rimColor} opacity={0.52} />
        <circle cx="96" cy="285" r="14" fill={rimColor} opacity={0.14} />
      </svg>
    </div>
  );
};

import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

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
  /** Blur in px for shallow depth-of-field separation */
  blurPx?: number;
}

/**
 * V2.8 Dyadic Ghost Silhouette:
 * Faceless, rim-lit secondary presence for relational episodes (Breadcrumbing, Ghosting, Attachment).
 * Intentionally minimal and low-luminance so the primary actor's candle/mood heart remains the #1 focal anchor.
 */
export const HmkGhostSilhouette: React.FC<HmkGhostSilhouetteProps> = ({
  x,
  y,
  scale = 0.68,
  opacity = 0.48,
  rimColor = "#94A3B8",
  tiltDeg = 0,
  blurPx = 1.2,
}) => {
  const frame = useCurrentFrame();
  const breathY = Math.sin(frame * 0.055) * 4;
  const breathScale = 1 + Math.sin(frame * 0.055) * 0.012;

  if (opacity <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + breathY,
        transform: `translate(-50%, -50%) scale(${scale * breathScale}) rotate(${tiltDeg}deg)`,
        opacity,
        filter: blurPx > 0 ? `blur(${blurPx}px)` : undefined,
        pointerEvents: "none",
        zIndex: 8,
      }}
    >
      <svg width={260} height={540} viewBox="0 0 260 540" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="ghostAura" cx="50%" cy="38%" r="55%">
            <stop offset="0%" stopColor={rimColor} stopOpacity={0.22} />
            <stop offset="100%" stopColor={rimColor} stopOpacity={0} />
          </radialGradient>
          <linearGradient id="ghostBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0D1320" stopOpacity={0.95} />
            <stop offset="75%" stopColor="#070A12" stopOpacity={0.85} />
            <stop offset="100%" stopColor="#05070B" stopOpacity={0} />
          </linearGradient>
        </defs>

        {/* Soft rim aura */}
        <ellipse cx="130" cy="210" rx="115" ry="190" fill="url(#ghostAura)" />

        {/* Head */}
        <ellipse
          cx="130"
          cy="86"
          rx="36"
          ry="44"
          fill="url(#ghostBody)"
          stroke={rimColor}
          strokeWidth={1.6}
          strokeOpacity={0.55}
        />

        {/* Shoulders & Torso fading into void */}
        <path
          d="M 68 184 C 68 148, 95 138, 130 138 C 165 138, 192 148, 192 184 L 182 370 C 180 410, 165 470, 160 510 L 100 510 C 95 470, 80 410, 78 370 Z"
          fill="url(#ghostBody)"
          stroke={rimColor}
          strokeWidth={1.5}
          strokeOpacity={0.45}
        />

        {/* Subtle chest ember (dimmer than main actor's heart) */}
        <circle cx="130" cy="222" r="7" fill={rimColor} opacity={0.35} />
      </svg>
    </div>
  );
};

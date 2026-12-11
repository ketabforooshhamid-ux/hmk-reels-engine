import React from "react";
import { useCurrentFrame } from "remotion";

export interface HmkGhostSilhouetteProps {
  /** Center X on 1080x1920 stage (e.g. 810 for right-background) */
  x: number;
  /** Center Y on 1080x1920 stage (e.g. 640) */
  y: number;
  /** Scale for depth (0.55 - 0.90 for background presence) */
  scale?: number;
  /** Overall opacity (0 - 0.85) */
  opacity?: number;
  /** Rim glow color */
  rimColor?: string;
  /** Subtle turn/retreat tilt in degrees */
  tiltDeg?: number;
  /** Optional phone screen glow pulse (0..1) */
  phoneGlow?: number;
}

/**
 * Computes exact stage coordinates of the ghost's chest/heart attachment node
 * so TactileHeartTether locks pixel-accurately to the distant partner.
 */
export function getGhostAnchorPosition(
  x: number,
  y: number,
  scale = 0.76,
  frame = 0
): { x: number; y: number } {
  const breathY = Math.sin(frame * 0.055) * 4.0;
  // Chest node is at (114, 226) inside 260x540 SVG centered at (x, y + breathY)
  return {
    x: x + (114 - 130) * scale,
    y: y + breathY + (226 - 270) * scale,
  };
}

/**
 * V2.9.2 Expressive Dyadic Partner Silhouette ("Illusion of Story"):
 * Layered double-rim human presence holding a glowing smartphone in the dark void,
 * with sculpted shoulders, bowed/turned head, atmospheric mist fade, and chest tether node.
 */
export const HmkGhostSilhouette: React.FC<HmkGhostSilhouetteProps> = ({
  x,
  y,
  scale = 0.76,
  opacity = 0.68,
  rimColor = "#F87171",
  tiltDeg = -4,
  phoneGlow = 0.85,
}) => {
  const frame = useCurrentFrame();
  const breathY = Math.sin(frame * 0.055) * 4.0;
  const phonePulse = phoneGlow * (0.72 + 0.28 * Math.sin(frame * 0.24));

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
          <radialGradient id="ghostAuraV2" cx="46%" cy="38%" r="54%">
            <stop offset="0%" stopColor={rimColor} stopOpacity={0.28} />
            <stop offset="55%" stopColor="#94A3B8" stopOpacity={0.08} />
            <stop offset="100%" stopColor={rimColor} stopOpacity={0} />
          </radialGradient>
          <radialGradient id="ghostPhoneGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FCA5A5" stopOpacity={0.9 * phonePulse} />
            <stop offset="45%" stopColor={rimColor} stopOpacity={0.38 * phonePulse} />
            <stop offset="100%" stopColor={rimColor} stopOpacity={0} />
          </radialGradient>
          <linearGradient id="ghostBodyV2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" stopOpacity={0.96} />
            <stop offset="52%" stopColor="#090E1A" stopOpacity={0.94} />
            <stop offset="100%" stopColor="#05070B" stopOpacity={0.05} />
          </linearGradient>
          <linearGradient id="ghostRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={rimColor} stopOpacity={0.92} />
            <stop offset="55%" stopColor="#CBD5E1" stopOpacity={0.45} />
            <stop offset="100%" stopColor={rimColor} stopOpacity={0.12} />
          </linearGradient>
        </defs>

        {/* Atmospheric aura behind dyadic partner */}
        <ellipse cx="128" cy="210" rx="124" ry="195" fill="url(#ghostAuraV2)" />

        {/* Subtle shoulder shadow & mist */}
        <ellipse cx="130" cy="488" rx="76" ry="18" fill={rimColor} opacity={0.12} />

        {/* Sculpted torso / coat silhouette */}
        <path
          d="M 106 140 C 70 148, 48 172, 46 214 L 40 356 C 40 388, 56 410, 68 424 L 78 510 L 184 510 L 194 418 C 208 400, 218 370, 214 334 L 204 202 C 198 164, 174 146, 146 140 Z"
          fill="url(#ghostBodyV2)"
          stroke="url(#ghostRimGrad)"
          strokeWidth={2.2}
        />

        {/* Inner lapel / collarbone contour */}
        <path
          d="M 98 148 Q 128 176 156 148"
          fill="none"
          stroke={rimColor}
          strokeWidth={1.3}
          strokeOpacity={0.42}
        />

        {/* Neck & slightly bowed/turned head */}
        <path
          d="M 112 122 L 108 146 L 146 146 L 140 120 Z"
          fill="#0B1120"
        />
        <path
          d="M 122 36 C 149 36, 165 56, 162 86 C 159 112, 144 128, 124 128 C 103 128, 89 110, 90 84 C 91 55, 102 36, 122 36 Z"
          fill="url(#ghostBodyV2)"
          stroke="url(#ghostRimGrad)"
          strokeWidth={2.2}
        />
        {/* Subtle profile jaw/brow rim */}
        <path
          d="M 96 64 C 90 78, 92 98, 102 112"
          fill="none"
          stroke="#F8FAFC"
          strokeWidth={1.5}
          strokeOpacity={0.45}
        />

        {/* Extended arm holding glowing smartphone toward actor */}
        <path
          d="M 66 196 C 46 226, 44 258, 62 272 L 88 260"
          fill="none"
          stroke="url(#ghostRimGrad)"
          strokeWidth={10}
          strokeLinecap="round"
        />
        <path
          d="M 66 196 C 46 226, 44 258, 62 272 L 88 260"
          fill="none"
          stroke="#090E1A"
          strokeWidth={6.5}
          strokeLinecap="round"
        />

        {/* Smartphone & notification light */}
        <circle cx="58" cy="248" r={34} fill="url(#ghostPhoneGlow)" />
        <g transform="translate(56, 248) rotate(-18)">
          <rect
            x={-8}
            y={-15}
            width={16}
            height={30}
            rx={4}
            fill="#0F172A"
            stroke="#FCA5A5"
            strokeWidth={1.6}
          />
          <rect
            x={-5.5}
            y={-11}
            width={11}
            height={22}
            rx={2}
            fill={rimColor}
            opacity={0.75 * phonePulse}
          />
        </g>

        {/* Chest attachment node where TactileHeartTether anchors */}
        <circle cx="114" cy="226" r={16} fill={rimColor} opacity={0.22} />
        <circle cx="114" cy="226" r={6.5} fill={rimColor} opacity={0.85} />
        <circle cx="114" cy="226" r={2.8} fill="#FFFFFF" opacity={0.9} />
      </svg>
    </div>
  );
};

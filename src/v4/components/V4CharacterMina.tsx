import React from "react";
import { useCurrentFrame } from "remotion";
import { V4CharacterPose, V4PaletteConfig } from "../types";

interface V4CharacterMinaProps {
  pose: V4CharacterPose;
  palette: V4PaletteConfig;
  audioEnergy?: number;
}

/**
 * Handcrafted Matte Clay & Felted Wool protagonist: Mina (مینا)
 * Soft sculpted matte clay skin, cream-ochre felted sweater, warm terracotta
 * knit shawl/headscarf, glossy bead eyes with soft catchlights, zero harsh outlines.
 */
export const V4CharacterMina: React.FC<V4CharacterMinaProps> = ({
  pose,
  palette,
  audioEnergy = 0,
}) => {
  const frame = useCurrentFrame();

  const breathY = Math.sin(frame * 0.055) * 2.4;
  const hairSway = Math.sin(frame * 0.04 + 0.8) * 1.8;

  const blinkCycle = frame % 135;
  const autoBlink = blinkCycle >= 130 && blinkCycle <= 134 ? 0.14 : 1;
  const eyeScaleY = Math.max(0.1, pose.eyeOpen * autoBlink);

  const speakingOpen =
    pose.mouth === "speaking_open" ? 3.5 + Math.min(7.5, audioEnergy * 9.5) : 0;

  return (
    <g
      transform={`translate(${pose.x}, ${pose.y + breathY}) scale(${pose.scale}) rotate(${pose.spineLeanDeg}, 0, 260)`}
      style={{ filter: "drop-shadow(0 18px 26px rgba(54, 38, 22, 0.22))" }}
    >
      <defs>
        <radialGradient id="minaClaySkin" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#F6D1B0" />
          <stop offset="68%" stopColor="#E4B38A" />
          <stop offset="100%" stopColor="#C9946A" />
        </radialGradient>
        <linearGradient id="minaClaySweater" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#F9ECCE" />
          <stop offset="60%" stopColor="#EDD8AC" />
          <stop offset="100%" stopColor="#D8BE8C" />
        </linearGradient>
        <linearGradient id="minaTerracottaShawl" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#D4785B" />
          <stop offset="65%" stopColor={palette.terracotta} />
          <stop offset="100%" stopColor="#A6533B" />
        </linearGradient>
        <linearGradient id="minaClayHair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#43322C" />
          <stop offset="100%" stopColor="#261B17" />
        </linearGradient>
      </defs>

      {/* Soft draped terracotta knit shawl back */}
      <path
        d="M -78 -72 C -106 -10, -104 72, -74 114 C -28 128, 30 128, 76 112 C 102 68, 102 -14, 76 -74 C 46 -120, -46 -120, -78 -72 Z"
        fill="url(#minaTerracottaShawl)"
      />

      {/* Torso / Cozy Cream-Ochre Felted Wool Sweater */}
      <g>
        <path
          d="M -90 126 C -112 172, -122 315, -124 520 L 124 520 C 122 315, 112 172, 90 126 C 58 98, -58 98, -90 126 Z"
          fill="url(#minaClaySweater)"
        />
        {/* Soft knit shawl draped across collarbone */}
        <path
          d="M -84 120 C -44 168, 44 168, 84 120 C 68 96, -68 96, -84 120 Z"
          fill="url(#minaTerracottaShawl)"
        />
        {/* Hanging knit scarf tail */}
        <path
          d={`M 36 138 C ${48 + hairSway} 195, ${44 + hairSway} 265, 34 316 C 24 322, 10 318, 10 308 C 14 252, 18 192, 14 140 Z`}
          fill="url(#minaTerracottaShawl)"
          opacity="0.96"
        />
        {/* Subtle warm highlight rim on shoulder */}
        <path
          d="M 52 126 C 84 140, 102 182, 106 238 C 92 192, 74 156, 52 126 Z"
          fill={palette.goldenCream}
          opacity="0.34"
        />
      </g>

      {/* Sculpted Clay Neck */}
      <rect x="-20" y="64" width="40" height="52" rx="18" fill="#CF9A72" />

      {/* Head Group */}
      <g transform={`rotate(${pose.headTiltDeg}, 0, 45)`}>
        {/* Soft Clay Ears */}
        <ellipse cx="-56" cy="14" rx="10" ry="15" fill="#D4A076" />
        <ellipse cx="56" cy="14" rx="10" ry="15" fill="#E4B38A" />

        {/* Rounded Sculpted Clay Face */}
        <path
          d="M -56 -28 C -58 26, -42 68, 0 74 C 42 68, 58 26, 56 -28 C 52 -74, -52 -74, -56 -28 Z"
          fill="url(#minaClaySkin)"
        />

        {/* Soft Sculpted Clay Hair Framing Face */}
        <path
          d="M -60 -34 C -58 -86, 58 -86, 60 -34 C 42 -58, 12 -64, -4 -44 C -20 -62, -46 -56, -60 -34 Z"
          fill="url(#minaClayHair)"
        />

        {/* Warm Matte Terracotta Cheek Blush */}
        <ellipse cx="-32" cy="24" rx="14" ry="8" fill={palette.terracotta} opacity="0.28" />
        <ellipse cx="32" cy="24" rx="14" ry="8" fill={palette.terracotta} opacity="0.28" />

        {/* Subtle Sculpted Clay Nose */}
        <ellipse cx="0" cy="18" rx="6" ry="7" fill="#D59D72" opacity="0.72" />

        {/* Glossy Dark Bead Eyes with Soft White Catchlight (matching Clay Cat!) */}
        {[-24, 24].map((ex, idx) => (
          <g key={idx} transform={`translate(${ex}, 0)`}>
            {eyeScaleY < 0.25 ? (
              <path
                d="M -9 0 Q 0 5, 9 0"
                fill="none"
                stroke="#231A16"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
            ) : (
              <>
                <ellipse
                  cx={pose.gazeX * 0.35}
                  cy={pose.gazeY * 0.35}
                  rx="8.2"
                  ry={8.6 * eyeScaleY}
                  fill="#231A16"
                />
                <circle
                  cx={pose.gazeX * 0.35 + 2.5}
                  cy={pose.gazeY * 0.35 - 2.6}
                  r="2.6"
                  fill="#FFFFFF"
                  opacity="0.92"
                />
                <circle
                  cx={pose.gazeX * 0.35 - 1.8}
                  cy={pose.gazeY * 0.35 + 2.2}
                  r="1.1"
                  fill="#FFF6DC"
                  opacity="0.65"
                />
              </>
            )}
          </g>
        ))}

        {/* Soft Sculpted Clay Brows */}
        <path
          d={`M -36 ${-18 - pose.browRaise * 5} Q -24 ${-23 - pose.browRaise * 6}, -12 ${-17 - pose.browRaise * 3}`}
          fill="none"
          stroke="#362620"
          strokeWidth="4.4"
          strokeLinecap="round"
        />
        <path
          d={`M 12 ${-17 - pose.browRaise * 3} Q 24 ${-23 - pose.browRaise * 6}, 36 ${-18 - pose.browRaise * 5}`}
          fill="none"
          stroke="#362620"
          strokeWidth="4.4"
          strokeLinecap="round"
        />

        {/* Soft Calm Clay Mouth */}
        {pose.mouth === "speaking_open" ? (
          <ellipse
            cx="0"
            cy="46"
            rx="9.5"
            ry={Math.max(3, speakingOpen * 0.68)}
            fill="#5C2E26"
          />
        ) : pose.mouth === "tense" ? (
          <path d="M -11 47 Q 0 44, 11 48" fill="none" stroke="#5A332A" strokeWidth="3.2" strokeLinecap="round" />
        ) : (
          <path
            d={pose.mouth === "soft_smile" ? "M -12 43 Q 0 53, 12 43" : "M -10 46 Q 0 49, 10 46"}
            fill="none"
            stroke="#5A332A"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        )}
      </g>

      {/* Soft Clay Arms & Hand Gestures (zero harsh outlines) */}
      {pose.handGesture === "mug_hold" && (
        <g>
          <rect x="-22" y="216" width="44" height="46" rx="12" fill="#B68B66" />
          <path d="M 22 226 C 35 226, 35 250, 22 250" fill="none" stroke="#9B7351" strokeWidth="6" strokeLinecap="round" />
          <path d="M -86 155 C -96 225, -52 246, -18 242" fill="none" stroke="url(#minaClaySweater)" strokeWidth="30" strokeLinecap="round" />
          <path d="M 86 155 C 96 225, 52 246, 18 242" fill="none" stroke="url(#minaClaySweater)" strokeWidth="30" strokeLinecap="round" />
          <circle cx="-18" cy="242" r="13" fill="url(#minaClaySkin)" />
          <circle cx="18" cy="242" r="13" fill="url(#minaClaySkin)" />
        </g>
      )}

      {pose.handGesture === "lap_rest" && (
        <g>
          <path d="M -86 155 C -94 230, -56 276, -18 286" fill="none" stroke="url(#minaClaySweater)" strokeWidth="30" strokeLinecap="round" />
          <path d="M 86 155 C 94 230, 56 276, 18 286" fill="none" stroke="url(#minaClaySweater)" strokeWidth="30" strokeLinecap="round" />
          <ellipse cx="-6" cy="288" rx="16" ry="12" fill="url(#minaClaySkin)" />
          <ellipse cx="8" cy="288" rx="16" ry="12" fill="url(#minaClaySkin)" />
        </g>
      )}

      {pose.handGesture === "open_calm" && (
        <g>
          <path d="M -86 155 C -104 220, -78 266, -48 258" fill="none" stroke="url(#minaClaySweater)" strokeWidth="30" strokeLinecap="round" />
          <path d="M 86 155 C 108 212, 86 254, 52 238" fill="none" stroke="url(#minaClaySweater)" strokeWidth="30" strokeLinecap="round" />
          <circle cx="-46" cy="258" r="13" fill="url(#minaClaySkin)" />
          <circle cx="50" cy="236" r="13" fill="url(#minaClaySkin)" />
        </g>
      )}

      {pose.handGesture === "phone_check" && (
        <g>
          <path d="M -86 155 C -96 226, -64 268, -28 274" fill="none" stroke="url(#minaClaySweater)" strokeWidth="30" strokeLinecap="round" />
          <circle cx="-26" cy="274" r="12.5" fill="url(#minaClaySkin)" />
          <path d="M 86 155 C 104 218, 76 238, 42 206" fill="none" stroke="url(#minaClaySweater)" strokeWidth="30" strokeLinecap="round" />
          <g transform="translate(36, 184) rotate(12)">
            <rect x="-15" y="-27" width="30" height="54" rx="7" fill="#2B3A4A" />
            <rect x="-11" y="-20" width="22" height="39" rx="4" fill="#94A3B8" opacity="0.72" />
          </g>
          <circle cx="42" cy="204" r="12.5" fill="url(#minaClaySkin)" />
        </g>
      )}

      {pose.handGesture === "subtle_reach" && (
        <g>
          <path d="M -86 155 C -114 205, -112 242, -76 232" fill="none" stroke="url(#minaClaySweater)" strokeWidth="30" strokeLinecap="round" />
          <ellipse cx="-70" cy="230" rx="14" ry="11" fill="url(#minaClaySkin)" transform="rotate(-18, -70, 230)" />
          <path d="M 86 155 C 94 225, 62 268, 28 272" fill="none" stroke="url(#minaClaySweater)" strokeWidth="30" strokeLinecap="round" />
          <circle cx="26" cy="272" r="12.5" fill="url(#minaClaySkin)" />
        </g>
      )}

      {pose.handGesture === "arms_crossed" && (
        <g>
          <path d="M 86 155 C 94 208, 42 224, -46 218" fill="none" stroke="#DFC89B" strokeWidth="30" strokeLinecap="round" />
          <path d="M -86 155 C -94 204, -36 226, 46 212" fill="none" stroke="url(#minaClaySweater)" strokeWidth="30" strokeLinecap="round" />
          <ellipse cx="48" cy="212" rx="13" ry="10.5" fill="url(#minaClaySkin)" />
          <ellipse cx="-48" cy="218" rx="12" ry="9.5" fill="#D5A177" />
        </g>
      )}
    </g>
  );
};

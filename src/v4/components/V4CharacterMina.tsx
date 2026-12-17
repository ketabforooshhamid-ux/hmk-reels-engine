import React from "react";
import { useCurrentFrame } from "remotion";
import { V4CharacterPose, V4PaletteConfig } from "../types";

interface V4CharacterMinaProps {
  pose: V4CharacterPose;
  palette: V4PaletteConfig;
  audioEnergy?: number;
}

/**
 * Handcrafted Matte-Clay & Felted-Wool Protagonist: Mina (مینا)
 * Designed to share the exact adorable stop-motion craft of the brand's clay cat:
 * sculpted rounded dome shoulders, soft subsurface radial shading, warm rim light,
 * glossy dark bead eyes with dual catchlights, zero harsh black ink outlines,
 * and zero flat cut-off rectangular slabs.
 */
export const V4CharacterMina: React.FC<V4CharacterMinaProps> = ({
  pose,
  palette,
  audioEnergy = 0,
}) => {
  const frame = useCurrentFrame();

  // Volume-preserving calm breathing (squash & stretch)
  const breath = Math.sin(frame * 0.052);
  const speakBounce = pose.mouth === "speaking_open" ? Math.min(4.5, audioEnergy * 7) : 0;
  const scaleY = 1 + breath * 0.015 + speakBounce * 0.004;
  const scaleX = 1 - breath * 0.01 - speakBounce * 0.002;
  const breathY = breath * -2.2 - speakBounce * 0.6;

  // Follow-through / overlapping action on scarf tail
  const scarfSway = Math.sin(frame * 0.044 - 0.8) * 5.2 + pose.headTiltDeg * 0.7;

  // Natural staggered blink
  const blinkCycle = frame % 138;
  const autoBlink = blinkCycle >= 133 && blinkCycle <= 137 ? 0.12 : 1;
  const eyeScaleY = Math.max(0.1, pose.eyeOpen * autoBlink);

  const speakingOpen =
    pose.mouth === "speaking_open" ? 4 + Math.min(8.5, audioEnergy * 10.5) : 0;

  // Subtle idle hand arc motion
  const armWave = Math.sin(frame * 0.055 + 0.5) * 3.5;

  return (
    <g
      transform={`translate(${pose.x}, ${pose.y + breathY}) scale(${pose.scale * scaleX}, ${pose.scale * scaleY}) rotate(${pose.spineLeanDeg}, 0, 220)`}
      style={{ filter: "drop-shadow(0 20px 28px rgba(54, 34, 18, 0.24))" }}
    >
      <defs>
        <radialGradient id="minaClaySkin" cx="34%" cy="28%" r="74%">
          <stop offset="0%" stopColor="#FCE0C4" />
          <stop offset="62%" stopColor="#E8B78F" />
          <stop offset="100%" stopColor="#C48D64" />
        </radialGradient>
        <radialGradient id="minaClaySweater" cx="32%" cy="24%" r="78%">
          <stop offset="0%" stopColor="#FFF5DF" />
          <stop offset="56%" stopColor="#EED9B0" />
          <stop offset="100%" stopColor="#CCA974" />
        </radialGradient>
        <radialGradient id="minaTerracottaShawl" cx="32%" cy="26%" r="76%">
          <stop offset="0%" stopColor="#DE8266" />
          <stop offset="62%" stopColor={palette.terracotta} />
          <stop offset="100%" stopColor="#9A4932" />
        </radialGradient>
        <radialGradient id="minaClayHair" cx="38%" cy="25%" r="75%">
          <stop offset="0%" stopColor="#4F3B33" />
          <stop offset="65%" stopColor="#2F211C" />
          <stop offset="100%" stopColor="#1B1310" />
        </radialGradient>
      </defs>

      {/* Draped soft terracotta clay headscarf back (rounded bell shape) */}
      <path
        d="M -76 -58 C -98 -6, -98 62, -74 112 C -32 134, 32 134, 74 112 C 98 62, 98 -6, 76 -58 C 52 -106, -52 -106, -76 -58 Z"
        fill="url(#minaTerracottaShawl)"
      />
      <ellipse cx="-26" cy="-70" rx="28" ry="10" transform="rotate(-18, -26, -70)" fill="#FFDCC7" opacity="0.28" />

      {/* Sculpted Dome Torso / Cozy Cream Felted Sweater */}
      <g>
        <path
          d="M -86 128 C -114 166, -120 264, -108 352 C -104 348, -68 358, 0 358 C 68 358, 104 348, 108 332 C 120 264, 114 166, 86 128 C 54 96, -54 96, -86 128 Z"
          fill="url(#minaClaySweater)"
        />
        <path
          d="M -102 326 C -76 348, 76 348, 102 326 C 96 350, 56 358, 0 358 C -56 358, -96 350, -102 326 Z"
          fill="#B68F59"
          opacity="0.28"
        />
        <path d="M -78 134 C -100 164, -108 214, -108 264 C -94 218, -80 176, -58 144 Z" fill="#FFFFFF" opacity="0.28" />
        <path d="M -82 114 C -42 162, 42 162, 82 114 C 66 86, -66 86, -82 114 Z" fill="url(#minaTerracottaShawl)" />
        <path d="M -56 124 Q 0 148, 56 124" fill="none" stroke="#FFE6D4" strokeWidth="3" strokeLinecap="round" opacity="0.3" />
        <path
          d={`M 32 132 C ${44 + scarfSway * 0.6} 188, ${42 + scarfSway} 248, ${32 + scarfSway} 296 C 22 302, 10 298, 10 288 C 14 238, 16 184, 14 134 Z`}
          fill="url(#minaTerracottaShawl)"
        />
      </g>

      <ellipse cx="0" cy="108" rx="34" ry="12" fill="#7D3723" opacity="0.28" />
      <rect x="-18" y="60" width="36" height="48" rx="16" fill="#D59E74" />

      <g transform={`rotate(${pose.headTiltDeg}, 0, 40)`}>
        <path d="M -58 -22 C -62 30, -44 68, 0 74 C 44 68, 62 30, 58 -22 C 54 -70, -54 -70, -58 -22 Z" fill="url(#minaClaySkin)" />
        <path d="M -58 -32 C -46 -72, 46 -72, 58 -32 C 38 -52, 12 -58, -4 -40 C -20 -56, -42 -50, -58 -32 Z" fill="url(#minaClayHair)" />
        <ellipse cx="-32" cy="24" rx="14" ry="8.5" fill={palette.terracotta} opacity="0.3" />
        <ellipse cx="32" cy="24" rx="14" ry="8.5" fill={palette.terracotta} opacity="0.3" />
        <ellipse cx="0" cy="16" rx="5.5" ry="6.2" fill="#D79E74" opacity="0.68" />

        {[-24, 24].map((ex, idx) => (
          <g key={idx} transform={`translate(${ex}, 0)`}>
            {eyeScaleY < 0.25 ? (
              <path d="M -9 0 Q 0 5.5, 9 0" fill="none" stroke="#231A16" strokeWidth="3.8" strokeLinecap="round" />
            ) : (
              <>
                <ellipse cx={pose.gazeX * 0.4} cy={pose.gazeY * 0.4} rx="8.6" ry={9.2 * eyeScaleY} fill="#1C1512" />
                <circle cx={pose.gazeX * 0.4 + 2.8} cy={pose.gazeY * 0.4 - 2.8} r="2.9" fill="#FFFFFF" opacity="0.94" />
                <circle cx={pose.gazeX * 0.4 - 1.9} cy={pose.gazeY * 0.4 + 2.2} r="1.2" fill="#FFF6DC" opacity="0.7" />
              </>
            )}
          </g>
        ))}

        <path d={`M -36 ${-18 - pose.browRaise * 5} Q -24 ${-24 - pose.browRaise * 6}, -12 ${-17 - pose.browRaise * 3}`} fill="none" stroke="#362620" strokeWidth="4.6" strokeLinecap="round" />
        <path d={`M 12 ${-17 - pose.browRaise * 3} Q 24 ${-24 - pose.browRaise * 6}, 36 ${-18 - pose.browRaise * 5}`} fill="none" stroke="#362620" strokeWidth="4.6" strokeLinecap="round" />

        {pose.mouth === "speaking_open" ? (
          <ellipse cx="0" cy="44" rx="9.5" ry={Math.max(3.2, speakingOpen * 0.68)} fill="#5C2E26" />
        ) : pose.mouth === "tense" ? (
          <path d="M -11 46 Q 0 43, 11 47" fill="none" stroke="#5A332A" strokeWidth="3.2" strokeLinecap="round" />
        ) : (
          <path d={pose.mouth === "soft_smile" ? "M -12 42 Q 0 53, 12 42" : "M -10 45 Q 0 49, 10 45"} fill="none" stroke="#5A332A" strokeWidth="3.4" strokeLinecap="round" />
        )}
      </g>

      {pose.handGesture === "mug_hold" && (
        <g>
          <rect x="-22" y="218" width="44" height="44" rx="14" fill="#B87A56" />
          <path d="M 22 228 C 36 228, 36 250, 22 250" fill="none" stroke="#9B6342" strokeWidth="6" strokeLinecap="round" />
          <path d={`M -82 156 C -106 218, -60 ${246 + armWave * 0.4}, -18 240`} fill="none" stroke="url(#minaClaySweater)" strokeWidth="34" strokeLinecap="round" />
          <path d={`M 82 156 C 106 218, 60 ${246 + armWave * 0.4}, 18 240`} fill="none" stroke="url(#minaClaySweater)" strokeWidth="34" strokeLinecap="round" />
          <circle cx="-18" cy="240" r="14" fill="url(#minaClaySkin)" />
          <circle cx="18" cy="240" r="14" fill="url(#minaClaySkin)" />
        </g>
      )}

      {pose.handGesture === "lap_rest" && (
        <g>
          <path d="M -82 156 C -102 224, -62 272, -16 280" fill="none" stroke="url(#minaClaySweater)" strokeWidth="34" strokeLinecap="round" />
          <path d="M 82 156 C 102 224, 62 272, 16 280" fill="none" stroke="url(#minaClaySweater)" strokeWidth="34" strokeLinecap="round" />
          <ellipse cx="-6" cy="282" rx="16" ry="12" fill="url(#minaClaySkin)" />
          <ellipse cx="8" cy="282" rx="16" ry="12" fill="url(#minaClaySkin)" />
        </g>
      )}

      {pose.handGesture === "open_calm" && (
        <g>
          <path d={`M -82 156 C -112 212, -88 ${256 + armWave}, -52 248`} fill="none" stroke="url(#minaClaySweater)" strokeWidth="34" strokeLinecap="round" />
          <path d={`M 82 156 C 114 206, 92 ${248 - armWave}, 56 234`} fill="none" stroke="url(#minaClaySweater)" strokeWidth="34" strokeLinecap="round" />
          <circle cx="-50" cy={248 + armWave * 0.6} r="14" fill="url(#minaClaySkin)" />
          <circle cx="54" cy={234 - armWave * 0.6} r="14" fill="url(#minaClaySkin)" />
        </g>
      )}

      {pose.handGesture === "phone_check" && (
        <g>
          <path d="M -82 156 C -102 224, -68 264, -28 270" fill="none" stroke="url(#minaClaySweater)" strokeWidth="34" strokeLinecap="round" />
          <circle cx="-26" cy="270" r="13.5" fill="url(#minaClaySkin)" />
          <path d="M 82 156 C 108 214, 78 238, 42 204" fill="none" stroke="url(#minaClaySweater)" strokeWidth="34" strokeLinecap="round" />
          <g transform="translate(36, 182) rotate(12)">
            <rect x="-15" y="-27" width="30" height="54" rx="8" fill="#2B3A4A" />
            <rect x="-11" y="-20" width="22" height="39" rx="4" fill="#94A3B8" opacity="0.72" />
          </g>
          <circle cx="42" cy="204" r="13.5" fill="url(#minaClaySkin)" />
        </g>
      )}

      {pose.handGesture === "subtle_reach" && (
        <g>
          <path d={`M -82 156 C -118 202, -118 ${238 + armWave}, -80 228`} fill="none" stroke="url(#minaClaySweater)" strokeWidth="34" strokeLinecap="round" />
          <ellipse cx="-74" cy={226 + armWave * 0.7} rx="15" ry="12" fill="url(#minaClaySkin)" transform="rotate(-18, -74, 226)" />
          <path d="M 82 156 C 100 222, 64 264, 28 268" fill="none" stroke="url(#minaClaySweater)" strokeWidth="34" strokeLinecap="round" />
          <circle cx="26" cy="268" r="13.5" fill="url(#minaClaySkin)" />
        </g>
      )}

      {pose.handGesture === "arms_crossed" && (
        <g>
          <path d="M 82 156 C 98 208, 44 226, -46 218" fill="none" stroke="#DEC596" strokeWidth="32" strokeLinecap="round" />
          <path d="M -82 156 C -98 204, -36 226, 46 212" fill="none" stroke="url(#minaClaySweater)" strokeWidth="32" strokeLinecap="round" />
          <ellipse cx="48" cy="212" rx="14" ry="11" fill="url(#minaClaySkin)" />
          <ellipse cx="-48" cy="218" rx="13" ry="10" fill="#D5A177" />
        </g>
      )}
    </g>
  );
};

import React from "react";
import { useCurrentFrame } from "remotion";
import { V4CharacterPose, V4PaletteConfig } from "../types";

interface V4CharacterMinaProps {
  pose: V4CharacterPose;
  palette: V4PaletteConfig;
  audioEnergy?: number;
}

/**
 * Studio 2D-illustrated protagonist: Mina (مینا)
 * Distinctive warm-ochre coat, expressive eyes/brows, subtle breathing & micro-acting.
 * Phase 2: Adds phone_check, subtle_reach, and arms_crossed gestures; zero flat aura orbs.
 */
export const V4CharacterMina: React.FC<V4CharacterMinaProps> = ({
  pose,
  palette,
  audioEnergy = 0,
}) => {
  const frame = useCurrentFrame();

  // Subtle organic breathing & stray hair sway
  const breathY = Math.sin(frame * 0.065) * 2.5;
  const hairSway = Math.sin(frame * 0.045 + 0.8) * 2.2;

  // Natural blink cycle if eyeOpen is near 1
  const blinkCycle = frame % 135;
  const autoBlink = blinkCycle >= 130 && blinkCycle <= 134 ? 0.12 : 1;
  const eyeScaleY = Math.max(0.08, pose.eyeOpen * autoBlink);

  const ink = palette.espressoInk;
  const skin = "#F3C7A4";
  const skinShadow = "#DFA57E";
  const coat = "#D4882A";
  const coatShadow = "#B36A1B";
  const hair = "#2C201C";
  const hairHighlight = "#4B3730";

  const speakingOpen =
    pose.mouth === "speaking_open" ? 4 + Math.min(8, audioEnergy * 10) : 0;

  return (
    <g
      transform={`translate(${pose.x}, ${pose.y + breathY}) scale(${pose.scale}) rotate(${pose.spineLeanDeg}, 0, 260)`}
    >
      {/* Back Hair Volume */}
      <path
        d="M -68 -65 C -92 -10, -88 55, -62 92 C -25 104, 28 104, 66 90 C 90 52, 92 -12, 68 -68 C 44 -112, -44 -112, -68 -65 Z"
        fill={hair}
        stroke={ink}
        strokeWidth="3"
      />

      {/* Torso / Warm Ochre Coat */}
      <g>
        <path
          d="M -88 122 C -106 165, -120 310, -124 520 L 124 520 C 120 310, 106 165, 86 122 C 58 98, -58 98, -88 122 Z"
          fill={coat}
          stroke={ink}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Subtle Coat Center Seam */}
        <line
          x1="0"
          y1="185"
          x2="0"
          y2="520"
          stroke={coatShadow}
          strokeWidth="2.2"
          opacity="0.6"
        />
        {/* Coat lapel & shadow fold */}
        <path
          d="M -38 108 L -8 195 L -54 205 Z"
          fill={coatShadow}
          stroke={ink}
          strokeWidth="2.5"
        />
        <path
          d="M 38 108 L 8 195 L 54 205 Z"
          fill={coatShadow}
          stroke={ink}
          strokeWidth="2.5"
        />
        {/* Inner Cream Sweater */}
        <path
          d="M -34 106 L 0 185 L 34 106 Z"
          fill={palette.goldenCream}
          stroke={ink}
          strokeWidth="2.5"
        />
      </g>

      {/* Neck */}
      <path
        d="M -20 65 L -22 114 C -8 122, 8 122, 22 114 L 20 65 Z"
        fill={skinShadow}
        stroke={ink}
        strokeWidth="3"
      />

      {/* Head Group */}
      <g transform={`rotate(${pose.headTiltDeg}, 0, 45)`}>
        {/* Ears */}
        <ellipse cx="-58" cy="14" rx="9" ry="15" fill={skinShadow} stroke={ink} strokeWidth="2.5" />
        <ellipse cx="58" cy="14" rx="9" ry="15" fill={skin} stroke={ink} strokeWidth="2.5" />

        {/* Face Shape */}
        <path
          d="M -56 -32 C -58 24, -44 68, 0 74 C 44 68, 58 24, 56 -32 C 52 -78, -52 -78, -56 -32 Z"
          fill={skin}
          stroke={ink}
          strokeWidth="3.2"
        />

        {/* Soft Cheek Warmth */}
        <ellipse cx="-32" cy="24" rx="13" ry="7" fill={palette.terracotta} opacity="0.22" />
        <ellipse cx="32" cy="24" rx="13" ry="7" fill={palette.terracotta} opacity="0.22" />

        {/* Subtle Nose */}
        <path
          d="M 1 4 C 5 18, 6 25, -2 28"
          fill="none"
          stroke={ink}
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Eyes */}
        {[-24, 24].map((ex, idx) => (
          <g key={idx} transform={`translate(${ex}, 0)`}>
            <ellipse
              cx="0"
              cy="0"
              rx="10"
              ry={8.5 * eyeScaleY}
              fill="#FFFDF8"
              stroke={ink}
              strokeWidth="2.4"
            />
            {eyeScaleY > 0.2 && (
              <>
                <circle
                  cx={pose.gazeX * 0.45}
                  cy={pose.gazeY * 0.45}
                  r={4.8}
                  fill="#2B1D17"
                />
                <circle
                  cx={pose.gazeX * 0.45 + 1.8}
                  cy={pose.gazeY * 0.45 - 1.8}
                  r={1.6}
                  fill="#FFFFFF"
                />
              </>
            )}
          </g>
        ))}

        {/* Expressive Eyebrows */}
        <path
          d={`M -37 ${-16 - pose.browRaise * 5} Q -24 ${-21 - pose.browRaise * 7}, -12 ${-15 - pose.browRaise * 3}`}
          fill="none"
          stroke={ink}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d={`M 12 ${-15 - pose.browRaise * 3} Q 24 ${-21 - pose.browRaise * 7}, 37 ${-16 - pose.browRaise * 5}`}
          fill="none"
          stroke={ink}
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Mouth */}
        {pose.mouth === "soft_smile" && (
          <path
            d="M -13 44 Q 0 53, 13 44"
            fill="none"
            stroke={ink}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        )}
        {pose.mouth === "closed" && (
          <path
            d="M -11 46 Q 0 47, 11 46"
            fill="none"
            stroke={ink}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        )}
        {pose.mouth === "tense" && (
          <path
            d="M -12 47 Q 0 44, 12 48"
            fill="none"
            stroke={ink}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        )}
        {pose.mouth === "speaking_open" && (
          <ellipse
            cx="0"
            cy="47"
            rx="10"
            ry={Math.max(3, speakingOpen * 0.7)}
            fill="#6E352C"
            stroke={ink}
            strokeWidth="2.5"
          />
        )}

        {/* Front Bangs & Stray Lock (frames outer left temple cleanly, never crosses eye) */}
        <path
          d="M -60 -36 C -58 -84, 58 -84, 60 -36 C 42 -58, 12 -64, -4 -44 C -18 -62, -44 -56, -60 -36 Z"
          fill={hair}
          stroke={ink}
          strokeWidth="3"
        />
        <path
          d={`M -48 -44 Q ${-64 + hairSway} -12, ${-66 + hairSway * 1.2} 30`}
          fill="none"
          stroke={hairHighlight}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </g>

      {/* Arms / Hand Gestures (with crisp ink sleeve outlines) */}
      {pose.handGesture === "mug_hold" && (
        <g>
          <rect
            x="-22"
            y="218"
            width="44"
            height="46"
            rx="10"
            fill={palette.goldenCream}
            stroke={ink}
            strokeWidth="3"
          />
          <path
            d="M 22 228 C 36 228, 36 252, 22 252"
            fill="none"
            stroke={ink}
            strokeWidth="3"
          />
          <path d="M -86 155 C -96 225, -52 246, -18 242" fill="none" stroke={ink} strokeWidth="33" strokeLinecap="round" />
          <path d="M -86 155 C -96 225, -52 246, -18 242" fill="none" stroke={coat} strokeWidth="26" strokeLinecap="round" />
          <path d="M 86 155 C 96 225, 52 246, 18 242" fill="none" stroke={ink} strokeWidth="33" strokeLinecap="round" />
          <path d="M 86 155 C 96 225, 52 246, 18 242" fill="none" stroke={coat} strokeWidth="26" strokeLinecap="round" />
          <circle cx="-18" cy="242" r="11" fill={skin} stroke={ink} strokeWidth="2.5" />
          <circle cx="18" cy="242" r="11" fill={skin} stroke={ink} strokeWidth="2.5" />
        </g>
      )}

      {pose.handGesture === "lap_rest" && (
        <g>
          <path d="M -86 155 C -94 230, -56 276, -18 286" fill="none" stroke={ink} strokeWidth="32" strokeLinecap="round" />
          <path d="M -86 155 C -94 230, -56 276, -18 286" fill="none" stroke={coatShadow} strokeWidth="25" strokeLinecap="round" />
          <path d="M 86 155 C 94 230, 56 276, 18 286" fill="none" stroke={ink} strokeWidth="32" strokeLinecap="round" />
          <path d="M 86 155 C 94 230, 56 276, 18 286" fill="none" stroke={coatShadow} strokeWidth="25" strokeLinecap="round" />
          <ellipse cx="-6" cy="288" rx="16" ry="11" fill={skin} stroke={ink} strokeWidth="2.5" />
          <ellipse cx="8" cy="288" rx="16" ry="11" fill={skin} stroke={ink} strokeWidth="2.5" />
        </g>
      )}

      {pose.handGesture === "open_calm" && (
        <g>
          <path d="M -86 155 C -104 220, -78 266, -48 258" fill="none" stroke={ink} strokeWidth="32" strokeLinecap="round" />
          <path d="M -86 155 C -104 220, -78 266, -48 258" fill="none" stroke={coatShadow} strokeWidth="25" strokeLinecap="round" />
          <path d="M 86 155 C 108 212, 86 254, 52 238" fill="none" stroke={ink} strokeWidth="32" strokeLinecap="round" />
          <path d="M 86 155 C 108 212, 86 254, 52 238" fill="none" stroke={coatShadow} strokeWidth="25" strokeLinecap="round" />
          <circle cx="-46" cy="258" r="11" fill={skin} stroke={ink} strokeWidth="2.5" />
          <circle cx="50" cy="236" r="11" fill={skin} stroke={ink} strokeWidth="2.5" />
        </g>
      )}

      {pose.handGesture === "phone_check" && (
        <g>
          {/* Left arm resting calmly */}
          <path d="M -86 155 C -96 226, -64 268, -28 274" fill="none" stroke={ink} strokeWidth="32" strokeLinecap="round" />
          <path d="M -86 155 C -96 226, -64 268, -28 274" fill="none" stroke={coatShadow} strokeWidth="25" strokeLinecap="round" />
          <circle cx="-26" cy="274" r="10.5" fill={skin} stroke={ink} strokeWidth="2.5" />

          {/* Right arm raised holding phone */}
          <path d="M 86 155 C 104 218, 76 238, 42 206" fill="none" stroke={ink} strokeWidth="32" strokeLinecap="round" />
          <path d="M 86 155 C 104 218, 76 238, 42 206" fill="none" stroke={coat} strokeWidth="25" strokeLinecap="round" />
          <g transform="translate(36, 184) rotate(12)">
            <rect x="-15" y="-27" width="30" height="54" rx="6" fill="#1F2933" stroke={ink} strokeWidth="2.5" />
            <rect x="-11" y="-20" width="22" height="39" rx="3" fill="#94A3B8" opacity="0.72" />
          </g>
          <circle cx="42" cy="204" r="10.5" fill={skin} stroke={ink} strokeWidth="2.5" />
        </g>
      )}

      {pose.handGesture === "subtle_reach" && (
        <g>
          {/* Left hand extending gently forward/outward */}
          <path d="M -86 155 C -114 205, -112 242, -76 232" fill="none" stroke={ink} strokeWidth="32" strokeLinecap="round" />
          <path d="M -86 155 C -114 205, -112 242, -76 232" fill="none" stroke={coat} strokeWidth="25" strokeLinecap="round" />
          <ellipse cx="-70" cy="230" rx="13" ry="9.5" fill={skin} stroke={ink} strokeWidth="2.5" transform="rotate(-18, -70, 230)" />

          {/* Right arm resting near torso */}
          <path d="M 86 155 C 94 225, 62 268, 28 272" fill="none" stroke={ink} strokeWidth="32" strokeLinecap="round" />
          <path d="M 86 155 C 94 225, 62 268, 28 272" fill="none" stroke={coatShadow} strokeWidth="25" strokeLinecap="round" />
          <circle cx="26" cy="272" r="10.5" fill={skin} stroke={ink} strokeWidth="2.5" />
        </g>
      )}

      {pose.handGesture === "arms_crossed" && (
        <g>
          {/* Back folded forearm */}
          <path d="M 86 155 C 94 208, 42 224, -46 218" fill="none" stroke={ink} strokeWidth="32" strokeLinecap="round" />
          <path d="M 86 155 C 94 208, 42 224, -46 218" fill="none" stroke={coatShadow} strokeWidth="25" strokeLinecap="round" />
          {/* Front folded forearm */}
          <path d="M -86 155 C -94 204, -36 226, 46 212" fill="none" stroke={ink} strokeWidth="32" strokeLinecap="round" />
          <path d="M -86 155 C -94 204, -36 226, 46 212" fill="none" stroke={coat} strokeWidth="25" strokeLinecap="round" />
          {/* Tucked hands */}
          <ellipse cx="48" cy="212" rx="12" ry="9" fill={skin} stroke={ink} strokeWidth="2.5" />
          <ellipse cx="-48" cy="218" rx="11" ry="8.5" fill={skinShadow} stroke={ink} strokeWidth="2.5" />
        </g>
      )}
    </g>
  );
};

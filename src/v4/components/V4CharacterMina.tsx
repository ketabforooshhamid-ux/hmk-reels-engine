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
 * Editorial line-weight, warm ochre coat with shaded lapels, expressive eyes, and grounded lighting.
 */
export const V4CharacterMina: React.FC<V4CharacterMinaProps> = ({
  pose,
  palette,
  audioEnergy = 0,
}) => {
  const frame = useCurrentFrame();

  // Subtle organic breathing & stray hair sway
  const breathY = Math.sin(frame * 0.065) * 2.4;
  const hairSway = Math.sin(frame * 0.045 + 0.8) * 2.0;

  // Natural blink cycle if eyeOpen is near 1
  const blinkCycle = frame % 135;
  const autoBlink = blinkCycle >= 130 && blinkCycle <= 134 ? 0.12 : 1;
  const eyeScaleY = Math.max(0.08, pose.eyeOpen * autoBlink);

  const ink = palette.espressoInk;
  const skin = "#F3C7A4";
  const skinShadow = "#DFA57E";
  const coat = "#D4882A";
  const coatShadow = "#B36A1B";
  const coatHighlight = "#E6A349";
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
        strokeWidth="2.8"
      />

      {/* Torso / Warm Ochre Coat */}
      <g>
        <path
          d="M -86 122 C -104 166, -118 310, -122 520 L 122 520 C 118 310, 104 166, 86 122 C 58 98, -58 98, -86 122 Z"
          fill={coat}
          stroke={ink}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Warm Shoulder Rim Light */}
        <path
          d="M -82 124 C -56 102, 56 102, 82 124"
          fill="none"
          stroke={coatHighlight}
          strokeWidth="2.6"
          opacity={0.4 + pose.warmthGlow * 0.35}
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
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M 38 108 L 8 195 L 54 205 Z"
          fill={coatShadow}
          stroke={ink}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Inner Cream Sweater */}
        <path
          d="M -34 106 L 0 185 L 34 106 Z"
          fill={palette.goldenCream}
          stroke={ink}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>

      {/* Neck */}
      <path
        d="M -20 65 L -22 114 C -8 122, 8 122, 22 114 L 20 65 Z"
        fill={skinShadow}
        stroke={ink}
        strokeWidth="2.8"
      />

      {/* Head Group */}
      <g transform={`rotate(${pose.headTiltDeg}, 0, 45)`}>
        {/* Ears */}
        <ellipse cx="-57" cy="14" rx="8.5" ry="14" fill={skinShadow} stroke={ink} strokeWidth="2.4" />
        <ellipse cx="57" cy="14" rx="8.5" ry="14" fill={skin} stroke={ink} strokeWidth="2.4" />

        {/* Face Shape */}
        <path
          d="M -55 -32 C -57 24, -43 68, 0 74 C 43 68, 57 24, 55 -32 C 51 -78, -51 -78, -55 -32 Z"
          fill={skin}
          stroke={ink}
          strokeWidth="3"
        />
        {/* Subtle Chin/Jaw Contour Shadow */}
        <path
          d="M -44 36 C -32 60, -14 70, 0 71 C 14 70, 32 60, 44 36 C 28 56, -28 56, -44 36 Z"
          fill={skinShadow}
          opacity="0.32"
        />

        {/* Soft Cheek Warmth */}
        <ellipse cx="-32" cy="24" rx="12" ry="6.5" fill={palette.terracotta} opacity="0.2" />
        <ellipse cx="32" cy="24" rx="12" ry="6.5" fill={palette.terracotta} opacity="0.2" />

        {/* Subtle Nose */}
        <path
          d="M 1 4 C 5 18, 6 25, -2 28"
          fill="none"
          stroke={ink}
          strokeWidth="2.3"
          strokeLinecap="round"
        />

        {/* Eyes with Upper Eyelid Weight */}
        {[-24, 24].map((ex, idx) => (
          <g key={idx} transform={`translate(${ex}, 0)`}>
            <ellipse
              cx="0"
              cy="0"
              rx="10"
              ry={8.2 * eyeScaleY}
              fill="#FFFDF8"
              stroke={ink}
              strokeWidth="2.3"
            />
            {eyeScaleY > 0.2 && (
              <>
                <circle
                  cx={pose.gazeX * 0.45}
                  cy={pose.gazeY * 0.45}
                  r={4.7}
                  fill="#2B1D17"
                />
                <circle
                  cx={pose.gazeX * 0.45 + 1.7}
                  cy={pose.gazeY * 0.45 - 1.7}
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
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d={`M 12 ${-15 - pose.browRaise * 3} Q 24 ${-21 - pose.browRaise * 7}, 37 ${-16 - pose.browRaise * 5}`}
          fill="none"
          stroke={ink}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Mouth */}
        {pose.mouth === "soft_smile" && (
          <path
            d="M -13 44 Q 0 53, 13 44"
            fill="none"
            stroke={ink}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        )}
        {pose.mouth === "closed" && (
          <path
            d="M -11 46 Q 0 47, 11 46"
            fill="none"
            stroke={ink}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        )}
        {pose.mouth === "tense" && (
          <path
            d="M -12 47 Q 0 44, 12 48"
            fill="none"
            stroke={ink}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        )}
        {pose.mouth === "speaking_open" && (
          <ellipse
            cx="0"
            cy="47"
            rx="9.5"
            ry={Math.max(3, speakingOpen * 0.7)}
            fill="#6E352C"
            stroke={ink}
            strokeWidth="2.4"
          />
        )}

        {/* Front Bangs & Stray Lock */}
        <path
          d="M -59 -36 C -57 -84, 57 -84, 59 -36 C 42 -58, 12 -64, -4 -44 C -18 -62, -44 -56, -59 -36 Z"
          fill={hair}
          stroke={ink}
          strokeWidth="2.8"
        />
        <path
          d={`M -48 -44 Q ${-63 + hairSway} -12, ${-65 + hairSway * 1.2} 30`}
          fill="none"
          stroke={hairHighlight}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </g>

      {/* Arms / Hand Gestures */}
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
            strokeWidth="2.8"
          />
          <path
            d="M 22 228 C 36 228, 36 252, 22 252"
            fill="none"
            stroke={ink}
            strokeWidth="2.8"
          />
          <path
            d="M -86 155 C -96 225, -52 246, -18 242"
            fill="none"
            stroke={ink}
            strokeWidth="32"
            strokeLinecap="round"
          />
          <path
            d="M -86 155 C -96 225, -52 246, -18 242"
            fill="none"
            stroke={coat}
            strokeWidth="25"
            strokeLinecap="round"
          />
          <path
            d="M 86 155 C 96 225, 52 246, 18 242"
            fill="none"
            stroke={ink}
            strokeWidth="32"
            strokeLinecap="round"
          />
          <path
            d="M 86 155 C 96 225, 52 246, 18 242"
            fill="none"
            stroke={coat}
            strokeWidth="25"
            strokeLinecap="round"
          />
          <ellipse cx="-18" cy="242" rx="11" ry="9" fill={skin} stroke={ink} strokeWidth="2.4" />
          <ellipse cx="18" cy="242" rx="11" ry="9" fill={skin} stroke={ink} strokeWidth="2.4" />
        </g>
      )}

      {pose.handGesture === "lap_rest" && (
        <g>
          <path
            d="M -86 155 C -94 230, -56 276, -18 286"
            fill="none"
            stroke={ink}
            strokeWidth="31"
            strokeLinecap="round"
          />
          <path
            d="M -86 155 C -94 230, -56 276, -18 286"
            fill="none"
            stroke={coatShadow}
            strokeWidth="24"
            strokeLinecap="round"
          />
          <path
            d="M 86 155 C 94 230, 56 276, 18 286"
            fill="none"
            stroke={ink}
            strokeWidth="31"
            strokeLinecap="round"
          />
          <path
            d="M 86 155 C 94 230, 56 276, 18 286"
            fill="none"
            stroke={coatShadow}
            strokeWidth="24"
            strokeLinecap="round"
          />
          <ellipse cx="-6" cy="288" rx="15" ry="10" fill={skin} stroke={ink} strokeWidth="2.4" />
          <ellipse cx="8" cy="288" rx="15" ry="10" fill={skin} stroke={ink} strokeWidth="2.4" />
        </g>
      )}

      {pose.handGesture === "open_calm" && (
        <g>
          <path
            d="M -86 155 C -104 220, -78 266, -48 258"
            fill="none"
            stroke={ink}
            strokeWidth="31"
            strokeLinecap="round"
          />
          <path
            d="M -86 155 C -104 220, -78 266, -48 258"
            fill="none"
            stroke={coatShadow}
            strokeWidth="24"
            strokeLinecap="round"
          />
          <path
            d="M 86 155 C 108 212, 86 254, 52 238"
            fill="none"
            stroke={ink}
            strokeWidth="31"
            strokeLinecap="round"
          />
          <path
            d="M 86 155 C 108 212, 86 254, 52 238"
            fill="none"
            stroke={coatShadow}
            strokeWidth="24"
            strokeLinecap="round"
          />
          <ellipse cx="-46" cy="258" rx="11" ry="9" fill={skin} stroke={ink} strokeWidth="2.4" />
          <ellipse cx="50" cy="236" rx="11" ry="9" fill={skin} stroke={ink} strokeWidth="2.4" />
        </g>
      )}
    </g>
  );
};

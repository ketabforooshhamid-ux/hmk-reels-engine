import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { HMK_V2_FONT } from "../HmkKineticTypeV2";

export interface PriceTagScalePropProps {
  startFrame: number;
  heavyFrame: number;
  releaseFrame: number;
  endFrame: number;
  heartCenterX?: number;
  heartCenterY?: number;
}

export const PriceTagScaleProp: React.FC<PriceTagScalePropProps> = ({
  startFrame,
  heavyFrame,
  releaseFrame,
  endFrame,
  heartCenterX = 540,
  heartCenterY = 770,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame || frame > endFrame) return null;

  const enter = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 14, stiffness: 150 },
  });
  const exit = interpolate(frame, [endFrame - 6, endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const heavyProgress = interpolate(frame, [heavyFrame, heavyFrame + 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const releaseSpring =
    frame >= releaseFrame
      ? spring({
          frame: frame - releaseFrame,
          fps,
          config: { damping: 10, stiffness: 160 },
        })
      : 0;

  const tiltDeg = interpolate(heavyProgress, [0, 1], [-4, 15]) * (1 - releaseSpring);
  const tagSlideX = releaseSpring * 150;
  const tagOpacity = 1 - releaseSpring * 0.65;
  const tetherOpacity = (1 - releaseSpring) * enter * exit;

  const scaleCenterX = 240;
  const scaleCenterY = 470;

  return (
    <>
      {tetherOpacity > 0.02 && (
        <svg
          width={1080}
          height={1920}
          style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: tetherOpacity }}
        >
          <path
            d={`M ${heartCenterX} ${heartCenterY} Q ${(heartCenterX + scaleCenterX) / 2} ${
              (heartCenterY + scaleCenterY) / 2 - 40
            } ${scaleCenterX + 70} ${scaleCenterY + 55}`}
            fill="none"
            stroke="#EF4444"
            strokeWidth={2.2 + heavyProgress * 1.4}
            strokeDasharray={heavyProgress > 0.5 ? "none" : "6 5"}
            opacity={0.78}
          />
        </svg>
      )}

      <div
        style={{
          position: "absolute",
          top: 235,
          left: 72,
          width: 340,
          opacity: enter * exit,
          transform: `scale(${0.92 + enter * 0.08})`,
          pointerEvents: "none",
        }}
      >
        <svg width="340" height="250" viewBox="0 0 340 250">
          <line x1="170" y1="36" x2="170" y2="215" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
          <rect x="115" y="212" width="110" height="10" rx="5" fill="#475569" />

          <g transform={`rotate(${tiltDeg} 170 46)`}>
            <line x1="56" y1="46" x2="284" y2="46" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />

            <line x1="66" y1="46" x2="46" y2="112" stroke="#94A3B8" strokeWidth="2" />
            <line x1="66" y1="46" x2="86" y2="112" stroke="#94A3B8" strokeWidth="2" />
            <path d="M34 112 Q66 130 98 112 Z" fill="rgba(251,191,36,0.22)" stroke="#FBBF24" strokeWidth="2" />
            <path
              d="M66 108 C58 98, 46 102, 48 110 C50 118, 66 126, 66 126 C66 126, 82 118, 84 110 C86 102, 74 98, 66 108 Z"
              fill="#FBBF24"
            />

            <g transform={`translate(${tagSlideX}, 0)`} opacity={tagOpacity}>
              <line x1="274" y1="46" x2="254" y2="112" stroke="#94A3B8" strokeWidth="2" />
              <line x1="274" y1="46" x2="294" y2="112" stroke="#94A3B8" strokeWidth="2" />
              <path d="M238 112 Q274 132 310 112 Z" fill="rgba(239,68,68,0.22)" stroke="#EF4444" strokeWidth="2" />
              <rect
                x="234"
                y="74"
                width="80"
                height="38"
                rx="8"
                fill="rgba(127, 29, 29, 0.92)"
                stroke="#FCA5A5"
                strokeWidth="2"
              />
              <text
                x="274"
                y="98"
                textAnchor="middle"
                fill="#FEE2E2"
                fontSize="15"
                fontFamily={HMK_V2_FONT}
                fontWeight="900"
              >
                برچسب قیمت
              </text>
            </g>
          </g>
        </svg>
      </div>
    </>
  );
};

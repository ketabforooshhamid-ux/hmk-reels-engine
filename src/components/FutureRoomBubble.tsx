import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { HMK_V2_FONT } from "../HmkKineticTypeV2";

export interface FutureRoomBubbleProps {
  startFrame: number;
  endFrame: number;
  lifePassingFrame: number;
}

export const FutureRoomBubble: React.FC<FutureRoomBubbleProps> = ({
  startFrame,
  endFrame,
  lifePassingFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame || frame > endFrame) return null;

  const enter = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 16, stiffness: 130 },
  });
  const exit = interpolate(frame, [endFrame - 6, endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const floatY = Math.sin((frame - startFrame) * 0.08) * 6;
  const lifePassing = interpolate(
    frame,
    [lifePassingFrame, lifePassingFrame + 24],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <>
      <div
        style={{
          position: "absolute",
          top: 210 + floatY,
          right: 78,
          width: 390,
          opacity: enter * exit,
          transform: `scale(${0.92 + enter * 0.08})`,
          direction: "rtl",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            background: "rgba(15, 23, 42, 0.78)",
            border: "1.5px dashed rgba(251, 191, 36, 0.45)",
            borderRadius: 26,
            padding: "14px 18px",
            boxShadow: "0 16px 40px rgba(251, 191, 36, 0.10)",
            backdropFilter: "blur(8px)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <span
              style={{
                fontFamily: HMK_V2_FONT,
                fontSize: 18,
                fontWeight: 800,
                color: "#FDE68A",
                letterSpacing: 0.3,
              }}
            >
              اتاقِ «وقتی بخرم»
            </span>
            <span
              style={{
                fontFamily: HMK_V2_FONT,
                fontSize: 14,
                fontWeight: 700,
                color: "#94A3B8",
                padding: "2px 10px",
                borderRadius: 999,
                border: "1px solid rgba(148,163,184,0.3)",
              }}
            >
              آینده
            </span>
          </div>

          <svg width="350" height="118" viewBox="0 0 350 118">
            <rect
              x="14"
              y="12"
              width="64"
              height="96"
              rx="8"
              fill="rgba(251,191,36,0.12)"
              stroke="#FDE68A"
              strokeWidth="2"
            />
            <line x1="14" y1="44" x2="78" y2="44" stroke="#FDE68A" strokeWidth="1.6" />
            <line x1="66" y1="24" x2="66" y2="36" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="66" y1="54" x2="66" y2="74" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />

            <rect
              x="104"
              y="34"
              width="68"
              height="74"
              rx="8"
              fill="rgba(248,250,252,0.08)"
              stroke="#CBD5E1"
              strokeWidth="2"
            />
            <circle cx="138" cy="75" r="21" fill="none" stroke="#FDE68A" strokeWidth="2" />
            <circle cx="138" cy="75" r="11" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />

            <path
              d="M198 62 C198 52, 208 46, 222 46 L306 46 C320 46, 330 52, 330 62 L330 98 L198 98 Z"
              fill="rgba(248,250,252,0.08)"
              stroke="#CBD5E1"
              strokeWidth="2"
            />
            <rect x="192" y="70" width="14" height="34" rx="4" fill="rgba(15,23,42,0.9)" stroke="#CBD5E1" strokeWidth="1.8" />
            <rect x="322" y="70" width="14" height="34" rx="4" fill="rgba(15,23,42,0.9)" stroke="#CBD5E1" strokeWidth="1.8" />
          </svg>
        </div>
      </div>

      {lifePassing > 0 && (
        <div
          style={{
            position: "absolute",
            left: 240,
            top: 970,
            width: 600,
            height: 6,
            borderRadius: 999,
            background: "rgba(30, 41, 59, 0.55)",
            overflow: "hidden",
            opacity: exit * lifePassing,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              width: `${Math.round(lifePassing * 100)}%`,
              height: "100%",
              background: "linear-gradient(90deg, #F59E0B, #FDE68A)",
              boxShadow: "0 0 18px rgba(251,191,36,0.7)",
            }}
          />
        </div>
      )}
    </>
  );
};

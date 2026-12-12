import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export interface HmkBrandSignatureHookProps {
  /** Brand handle displayed in bold geometric lockup (default: HAMIDHMK.IR) */
  brandText?: string;
  /** Gold accent prefix length (default: 5 -> "HAMID" in gold, "HMK.IR" in mist) */
  accentChars?: number;
  /** Frames at start for opening signature (default: 42 = 1.4s) */
  hookFrames?: number;
  /** Frames at end for closing loop signature (default: 36 = 1.2s) */
  outroFrames?: number;
  /** Center Y of character heart anchor (default: 465) */
  heartCenterY?: number;
}

const TICKS = Array.from({ length: 60 }, (_, i) => i);

export const HmkBrandSignatureHook: React.FC<HmkBrandSignatureHookProps> = ({
  brandText = "HAMIDHMK.IR",
  accentChars = 5,
  hookFrames = 42,
  outroFrames = 36,
  heartCenterY = 465,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const outroStart = Math.max(hookFrames + 30, durationInFrames - outroFrames);

  // Opening 0..hookFrames: crisp expand & fade out
  const inOpacity =
    frame <= hookFrames
      ? interpolate(frame, [0, 6, hookFrames - 10, hookFrames], [0.92, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Closing outroStart..durationInFrames: seamless loop re-entry
  const outOpacity =
    frame >= outroStart
      ? interpolate(
          frame,
          [outroStart, outroStart + 12, durationInFrames - 1],
          [0, 0.92, 0.95],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        )
      : 0;

  const opacity = Math.max(inOpacity, outOpacity);
  if (opacity <= 0.01) return null;

  const ringScale =
    frame <= hookFrames
      ? interpolate(frame, [0, 20, hookFrames], [0.76, 1.0, 1.06], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : interpolate(frame, [outroStart, durationInFrames - 1], [1.08, 0.78], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.cubic),
        });

  const ringRot =
    frame <= hookFrames
      ? interpolate(frame, [0, hookFrames], [-14, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : interpolate(frame, [outroStart, durationInFrames - 1], [0, -14], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const accentPart = brandText.slice(0, accentChars);
  const restPart = brandText.slice(accentChars);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity,
      }}
    >
      {/* Bold Geometric Brand Stamp safely below IG top bar (y=232px) */}
      <div
        style={{
          position: "absolute",
          top: 232,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
            fontWeight: 800,
            fontSize: 44,
            letterSpacing: "0.14em",
            textShadow: "0 4px 28px rgba(251, 191, 36, 0.28)",
          }}
        >
          <span style={{ color: "#FBBF24" }}>{accentPart}</span>
          <span style={{ color: "#F8FAFC" }}>{restPart}</span>
        </div>
      </div>

      {/* Luminous Golden Compass Ring around Actor Heart */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <g
          transform={`translate(540, ${heartCenterY}) scale(${ringScale}) rotate(${ringRot})`}
        >
          <circle
            cx={0}
            cy={0}
            r={238}
            fill="none"
            stroke="rgba(251, 191, 36, 0.55)"
            strokeWidth={2.2}
          />
          <circle
            cx={0}
            cy={0}
            r={206}
            fill="none"
            stroke="rgba(251, 191, 36, 0.26)"
            strokeWidth={1.2}
          />
          {TICKS.map((t) => {
            const angle = (t * 6 * Math.PI) / 180;
            const isCardinal = t % 15 === 0;
            const isMajor = t % 5 === 0;
            const rInner = isCardinal ? 190 : isMajor ? 202 : 210;
            const rOuter = isCardinal ? 276 : 238;
            return (
              <line
                key={t}
                x1={Math.cos(angle) * rInner}
                y1={Math.sin(angle) * rInner}
                x2={Math.cos(angle) * rOuter}
                y2={Math.sin(angle) * rOuter}
                stroke={
                  isCardinal
                    ? "rgba(251, 191, 36, 0.85)"
                    : "rgba(251, 191, 36, 0.42)"
                }
                strokeWidth={isCardinal ? 2.4 : 1.2}
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
};

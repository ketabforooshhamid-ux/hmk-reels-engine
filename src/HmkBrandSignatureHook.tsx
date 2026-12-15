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
  /** Center X of character heart anchor (default: 540) */
  heartCenterX?: number;
  /** Center Y of character heart anchor (default: 465) */
  heartCenterY?: number;
  theme?: "dark" | "v34_editorial";
}

const TICKS = Array.from({ length: 60 }, (_, i) => i);

/**
 * HMK 3.0 Locked Brand Signature — Option 1: Candle-Compass Pulse
 * - 0..42f (1.4s): Glowing candle-heart pulse expands from spark + compass iris rotates 14deg -> 0deg + HAMIDHMK.IR lockup.
 * - Final outroFrames (1.2s): Compass ring & heart pulse bridge smoothly back toward frame 0 for seamless looping.
 */
export const HmkBrandSignatureHook: React.FC<HmkBrandSignatureHookProps> = ({
  brandText = "HAMIDHMK.IR",
  accentChars = 5,
  hookFrames = 42,
  outroFrames = 36,
  heartCenterX = 540,
  heartCenterY = 465,
  theme = "dark",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const outroStart = Math.max(hookFrames + 30, durationInFrames - outroFrames);

  const inOpacity =
    frame <= hookFrames
      ? interpolate(frame, [0, 5, hookFrames - 10, hookFrames], [0.95, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const outOpacity =
    frame >= outroStart
      ? interpolate(
          frame,
          [outroStart, outroStart + 12, durationInFrames - 1],
          [0, 0.9, 0.96],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        )
      : 0;

  const opacity = Math.max(inOpacity, outOpacity);
  if (opacity <= 0.01) return null;

  const isIntro = frame <= hookFrames;

  // Candle-Compass Pulse: heart spark expands organically from 18px -> 86px -> 64px
  const pulseRadius = isIntro
    ? interpolate(frame, [0, 12, 26, hookFrames], [18, 86, 72, 64], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })
    : interpolate(frame, [outroStart, durationInFrames - 1], [68, 22], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      });

  const ringScale = isIntro
    ? interpolate(frame, [0, 22, hookFrames], [0.78, 1.0, 1.05], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })
    : interpolate(frame, [outroStart, durationInFrames - 1], [1.05, 0.78], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      });

  const ringRot = isIntro
    ? interpolate(frame, [0, hookFrames], [14, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })
    : interpolate(frame, [outroStart, durationInFrames - 1], [0, 14], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      });

  const textScale = isIntro
    ? interpolate(frame, [0, 16, hookFrames], [0.92, 1.0, 1.0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })
    : 1.0;

  const accentPart = brandText.slice(0, accentChars);
  const restPart = brandText.slice(accentChars);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity,
        zIndex: 40,
      }}
    >
      {/* Safe-zone Brand Stamp below IG top bar (y=224px) */}
      <div
        style={{
          position: "absolute",
          top: 224,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${textScale})`,
        }}
      >
        <div
          style={{
            fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
            fontWeight: 800,
            fontSize: 42,
            letterSpacing: "0.14em",
            textShadow: "0 4px 28px rgba(245, 158, 11, 0.36)",
          }}
        >
          <span style={{ color: theme === "v34_editorial" ? "#C86D51" : "#FBBF24" }}>{accentPart}</span>
          <span style={{ color: theme === "v34_editorial" ? "#231A16" : "#F8FAFC" }}>{restPart}</span>
        </div>
      </div>

      {/* Candle-Compass Pulse Ring & Warm Heart Core */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <radialGradient id="candlePulseGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity={0.9} />
            <stop offset="45%" stopColor="#F59E0B" stopOpacity={0.42} />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity={0} />
          </radialGradient>
        </defs>
        <g
          transform={`translate(${heartCenterX}, ${heartCenterY}) scale(${ringScale}) rotate(${ringRot})`}
        >
          <circle cx={0} cy={0} r={pulseRadius} fill="url(#candlePulseGlow)" />
          <circle
            cx={0}
            cy={0}
            r={238}
            fill="none"
            stroke="rgba(251, 191, 36, 0.58)"
            strokeWidth={2.2}
          />
          <circle
            cx={0}
            cy={0}
            r={206}
            fill="none"
            stroke="rgba(254, 240, 138, 0.28)"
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
                    ? "rgba(254, 240, 138, 0.9)"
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

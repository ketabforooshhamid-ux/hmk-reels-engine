import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { V4PaletteConfig } from "../types";

interface V4MotionCalloutProps {
  text: string;
  localFrame: number;
  sceneDuration: number;
  palette: V4PaletteConfig;
  isNight?: boolean;
  topPx?: number;
  rightPx?: number;
}

export const V4MotionCallout: React.FC<V4MotionCalloutProps> = ({
  text,
  localFrame,
  sceneDuration,
  palette,
  isNight = false,
  topPx = 205,
  rightPx = 68,
}) => {
  const { fps } = useVideoConfig();
  const enterFrame = Math.max(0, localFrame - 6);
  const pop = spring({
    frame: enterFrame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.72 },
  });

  const fadeIn = interpolate(localFrame, [6, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    localFrame,
    [Math.max(16, sceneDuration - 16), Math.max(18, sceneDuration - 2)],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const opacity = Math.min(fadeIn, fadeOut);

  if (opacity <= 0.01) {
    return null;
  }

  // Smooth active zoom-in / breathe pulse matching SoloClayV4Template
  const enterScale = interpolate(pop, [0, 0.72, 1], [0.88, 1.04, 1]);
  const breatheScale = 1 + 0.014 * Math.sin(enterFrame * 0.14);
  const scale = enterScale * breatheScale;
  const translateY = interpolate(pop, [0, 1], [18, 0]);
  const shimmerPct = interpolate(localFrame, [10, 48], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dotPulse = 1 + 0.14 * Math.sin(localFrame * 0.16);

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: topPx,
        right: rightPx,
        left: rightPx,
        display: "flex",
        justifyContent: "center",
        zIndex: 45,
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        transformOrigin: "center center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          gap: 16,
          maxWidth: 920,
          background: isNight
            ? "rgba(26, 32, 41, 0.76)"
            : "rgba(255, 246, 220, 0.82)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: isNight
            ? "1.5px solid rgba(246, 196, 83, 0.48)"
            : "1px solid rgba(35, 26, 22, 0.11)",
          borderRadius: 24,
          padding: "18px 28px 20px 28px",
          boxShadow: isNight
            ? "0 18px 40px rgba(0, 0, 0, 0.36)"
            : "0 20px 46px rgba(120, 82, 34, 0.14), 0 3px 10px rgba(35, 26, 22, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.65)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: 8,
            alignSelf: "stretch",
            borderRadius: 6,
            backgroundColor: palette.sunlitOchre,
            boxShadow: "0 0 12px rgba(246, 196, 83, 0.55)",
            flexShrink: 0,
          }}
        />
        <div
          style={{
            width: 11,
            height: 11,
            borderRadius: "50%",
            backgroundColor: isNight ? palette.warmHoney : palette.terracotta,
            transform: `scale(${dotPulse})`,
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: "'Vazirmatn', 'VazirmatnLocal', sans-serif",
            fontSize: isNight ? 36 : 34,
            fontWeight: 800,
            lineHeight: 1.4,
            color: isNight ? palette.goldenCream : palette.espressoInk,
            letterSpacing: 0,
            textAlign: "right",
          }}
        >
          {text}
        </span>
        <div
          style={{
            position: "absolute",
            right: 0,
            bottom: 0,
            height: 3.5,
            width: `${shimmerPct}%`,
            background: `linear-gradient(90deg, ${palette.warmHoney}, ${palette.sunlitOchre})`,
            opacity: 0.9,
          }}
        />
      </div>
    </div>
  );
};

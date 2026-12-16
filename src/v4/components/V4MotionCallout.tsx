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
  topPx = 220,
  rightPx = 72,
}) => {
  const { fps } = useVideoConfig();
  const enterFrame = Math.max(0, localFrame - 6);
  const pop = spring({
    frame: enterFrame,
    fps,
    config: { damping: 12, stiffness: 320, mass: 0.55 },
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

  const scale = interpolate(pop, [0, 0.72, 1], [0.84, 1.035, 1]);
  const translateY = interpolate(pop, [0, 1], [22, 0]);
  const shimmerPct = interpolate(localFrame, [10, 44], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulseScale = 1 + 0.12 * Math.sin(localFrame * 0.16);

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: topPx,
        right: rightPx,
        maxWidth: 830,
        zIndex: 45,
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        transformOrigin: "right center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          gap: 16,
          background: isNight
            ? "linear-gradient(135deg, rgba(22, 28, 40, 0.94) 0%, rgba(36, 42, 58, 0.92) 100%)"
            : "linear-gradient(135deg, rgba(35, 26, 22, 0.94) 0%, rgba(56, 38, 26, 0.92) 100%)",
          border: `2px solid ${palette.sunlitOchre}`,
          borderRadius: 22,
          padding: "16px 26px 18px 28px",
          boxShadow:
            "0 14px 36px rgba(20, 15, 12, 0.36), 0 0 22px rgba(246, 196, 83, 0.22)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: 8,
            alignSelf: "stretch",
            borderRadius: 6,
            backgroundColor: palette.sunlitOchre,
            boxShadow: "0 0 14px rgba(246, 196, 83, 0.65)",
            flexShrink: 0,
          }}
        />
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: palette.warmHoney,
            boxShadow: "0 0 12px rgba(251, 225, 146, 0.8)",
            transform: `scale(${pulseScale})`,
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: "'VazirmatnLocal', 'Vazirmatn', sans-serif",
            fontSize: isNight ? 40 : 38,
            fontWeight: 800,
            lineHeight: 1.35,
            color: palette.goldenCream,
            textShadow: "0 2px 10px rgba(0, 0, 0, 0.45)",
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
            height: 4,
            width: `${shimmerPct}%`,
            background: `linear-gradient(90deg, ${palette.warmHoney}, ${palette.sunlitOchre})`,
            opacity: 0.9,
          }}
        />
      </div>
    </div>
  );
};

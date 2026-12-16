import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { V4PaletteConfig } from "../types";

interface V4BrandWatermarkProps {
  palette: V4PaletteConfig;
  isNight?: boolean;
  topPx?: number;
  leftPx?: number;
  label?: string;
}

export const V4BrandWatermark: React.FC<V4BrandWatermarkProps> = ({
  palette,
  isNight = false,
  topPx = 112,
  leftPx = 64,
  label = "Hamidhmk.ir",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 280, mass: 0.6 },
  });

  const opacity = interpolate(enter, [0, 1], [0, 0.96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(enter, [0, 1], [-10, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: topPx,
        left: leftPx,
        zIndex: 60,
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          background: isNight
            ? "rgba(22, 28, 40, 0.86)"
            : "rgba(35, 26, 22, 0.86)",
          border: `1.5px solid ${palette.sunlitOchre}`,
          borderRadius: 999,
          padding: "8px 18px",
          boxShadow:
            "0 8px 22px rgba(20, 15, 12, 0.30), 0 0 14px rgba(246, 196, 83, 0.18)",
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            backgroundColor: palette.sunlitOchre,
            boxShadow: "0 0 10px rgba(246, 196, 83, 0.85)",
            display: "inline-block",
          }}
        />
        <span
          style={{
            fontFamily: "'VazirmatnLocal', 'Vazirmatn', sans-serif",
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: "0.06em",
            color: palette.goldenCream,
            textShadow: "0 1px 6px rgba(0, 0, 0, 0.4)",
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
};

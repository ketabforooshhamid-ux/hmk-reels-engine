import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { V4PaletteConfig } from "../types";

interface V4PaperAtmosphereProps {
  palette: V4PaletteConfig;
  sunbeamOpacity?: number;
  dustCount?: number;
  vignetteStrength?: number;
}

export const V4PaperAtmosphere: React.FC<V4PaperAtmosphereProps> = ({
  palette,
  sunbeamOpacity = 0.65,
  dustCount = 14,
  vignetteStrength = 0.22,
}) => {
  const frame = useCurrentFrame();

  const motes = Array.from({ length: dustCount }, (_, i) => {
    const seed = (i * 137.5) % 100;
    const baseX = 120 + ((i * 193) % 840);
    const baseY = 180 + ((i * 251) % 1300);
    const dx = Math.sin(frame * 0.018 + seed) * 18;
    const dy = Math.cos(frame * 0.014 + seed * 0.7) * 24 - (frame * 0.25) % 90;
    const r = 2.2 + (i % 3) * 1.4;
    const op = interpolate(
      Math.sin(frame * 0.04 + seed),
      [-1, 1],
      [0.15, 0.55]
    );
    return { x: baseX + dx, y: ((baseY + dy + 1920) % 1650) + 120, r, op };
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Diagonal Volumetric Sunbeam */}
      {sunbeamOpacity > 0 && (
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, opacity: sunbeamOpacity }}
        >
          <defs>
            <linearGradient id="v4Sunbeam" x1="0%" y1="0%" x2="85%" y2="85%">
              <stop offset="0%" stopColor={palette.goldenCream} stopOpacity="0.58" />
              <stop offset="55%" stopColor={palette.warmHoney} stopOpacity="0.22" />
              <stop offset="100%" stopColor={palette.sunlitOchre} stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points="0,0 520,0 1080,1220 1080,1760 0,680" fill="url(#v4Sunbeam)" />
          <polygon points="80,0 320,0 1080,1480 960,1640" fill="url(#v4Sunbeam)" opacity="0.45" />
        </svg>
      )}

      {/* Floating Golden Dust Motes */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {motes.map((m, idx) => (
          <circle
            key={idx}
            cx={m.x}
            cy={m.y}
            r={m.r}
            fill={palette.goldenCream}
            opacity={m.op}
          />
        ))}
      </svg>

      {/* Subtle Warm Paper Grain & Soft Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 48% 42%, transparent 52%, rgba(35, 26, 22, ${vignetteStrength}) 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};

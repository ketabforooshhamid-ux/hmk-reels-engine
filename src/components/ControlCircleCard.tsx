import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { HMK_V2_FONT } from "../HmkKineticTypeV2";

export interface ControlCircleRow {
  label: string;
  mark: "✓" | "✗";
  ok: boolean;
  triggerFrame: number;
}

export interface ControlCircleCardProps {
  startFrame: number;
  endFrame: number;
  rows: ControlCircleRow[];
  outerLabel?: string;
  innerLabel?: string;
  topPx?: number;
}

export const ControlCircleCard: React.FC<ControlCircleCardProps> = ({
  startFrame,
  endFrame,
  rows,
  outerLabel = "خارج از کنترل ✗",
  innerLabel = "دستِ تو ✓",
  topPx = 1000,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame || frame > endFrame) return null;

  const enter = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 14, stiffness: 180 },
  });
  const exit = interpolate(frame, [endFrame - 6, endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: topPx,
        left: 72,
        right: 72,
        opacity: enter * exit,
        transform: `translateY(${(1 - enter) * 14}px)`,
        direction: "rtl",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: "rgba(15, 23, 42, 0.92)",
          border: "1.5px solid rgba(148, 163, 184, 0.32)",
          borderRadius: 24,
          padding: "16px 22px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
          boxShadow: "0 18px 42px rgba(0, 0, 0, 0.48)",
        }}
      >
        <svg width={176} height={176} viewBox="0 0 180 180" style={{ flexShrink: 0 }}>
          <circle
            cx={90}
            cy={90}
            r={80}
            fill="rgba(239,68,68,0.08)"
            stroke="#EF4444"
            strokeWidth={2.5}
            strokeDasharray="7 6"
          />
          <text
            x={90}
            y={25}
            textAnchor="middle"
            fill="#FCA5A5"
            fontSize={14}
            fontFamily={HMK_V2_FONT}
            fontWeight={700}
          >
            {outerLabel}
          </text>
          <circle
            cx={90}
            cy={98}
            r={48}
            fill="rgba(251,191,36,0.16)"
            stroke="#FBBF24"
            strokeWidth={3}
          />
          <text
            x={90}
            y={103}
            textAnchor="middle"
            fill="#FDE68A"
            fontSize={15}
            fontFamily={HMK_V2_FONT}
            fontWeight={900}
          >
            {innerLabel}
          </text>
        </svg>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          {rows.map((row, idx) => {
            const active = frame >= row.triggerFrame;
            const rowSpring = active
              ? spring({
                  frame: frame - row.triggerFrame,
                  fps,
                  config: { damping: 14, stiffness: 200 },
                })
              : 0;
            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "6px 12px",
                  borderRadius: 12,
                  background: active
                    ? row.ok
                      ? "rgba(251, 191, 36, 0.14)"
                      : "rgba(239, 68, 68, 0.12)"
                    : "rgba(30, 41, 59, 0.45)",
                  border: active
                    ? row.ok
                      ? "1px solid rgba(251, 191, 36, 0.45)"
                      : "1px solid rgba(239, 68, 68, 0.4)"
                    : "1px solid rgba(148, 163, 184, 0.14)",
                  opacity: active ? 0.35 + rowSpring * 0.65 : 0.38,
                  transform: `translateX(${(1 - rowSpring) * 10}px)`,
                }}
              >
                <span
                  style={{
                    fontFamily: HMK_V2_FONT,
                    fontSize: 22,
                    fontWeight: 700,
                    color: row.ok ? "#FDE68A" : "#FCA5A5",
                  }}
                >
                  {row.label}
                </span>
                <span
                  style={{
                    fontFamily: HMK_V2_FONT,
                    fontSize: 22,
                    fontWeight: 900,
                    color: row.ok ? "#FBBF24" : "#EF4444",
                  }}
                >
                  {row.mark}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

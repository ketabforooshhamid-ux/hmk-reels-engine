import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface TactileHeartTetherProps {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  color?: string;
  /** Tension 0..1 controls sag (1 = taut/anxious, 0 = slack) */
  tension?: number;
  /** Frame when the tether snaps with recoil; omit if unbroken */
  snapFrame?: number;
  opacity?: number;
}

/**
 * V2.8 Tactile Heart Tether:
 * Living bezier thread connecting the actor's heart to a temptation/ghost silhouette.
 * Tightens under anxiety and physically snaps with spring recoil at snapFrame.
 */
export const TactileHeartTether: React.FC<TactileHeartTetherProps> = ({
  fromX,
  fromY,
  toX,
  toY,
  color = "#F59E0B",
  tension = 0.75,
  snapFrame,
  opacity = 0.85,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isSnapped = snapFrame !== undefined && frame >= snapFrame;
  const snapProgress = isSnapped
    ? spring({ frame: frame - snapFrame!, fps, config: { damping: 10, stiffness: 220 } })
    : 0;

  if (isSnapped && snapProgress > 0.98) return null;

  const sag = interpolate(tension, [0, 1], [95, 10]) + Math.sin(frame * 0.16) * (1 - tension) * 14;
  const midX = (fromX + toX) / 2;
  const midY = (fromY + toY) / 2 + sag;

  if (!isSnapped) {
    const d = `M ${fromX} ${fromY} Q ${midX} ${midY} ${toX} ${toY}`;
    return (
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 12 }}
      >
        <path d={d} fill="none" stroke={color} strokeWidth={5} strokeOpacity={opacity * 0.22} strokeLinecap="round" />
        <path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={2.2}
          strokeOpacity={opacity}
          strokeDasharray="10 6"
          strokeLinecap="round"
        />
        <circle cx={toX} cy={toY} r={5} fill={color} opacity={opacity} />
      </svg>
    );
  }

  // Snapped recoil halves pulling back toward origin & target
  const recoilOpacity = interpolate(snapProgress, [0, 1], [opacity, 0]);
  const leftEndX = interpolate(snapProgress, [0, 1], [midX, fromX + 24]);
  const leftEndY = interpolate(snapProgress, [0, 1], [midY, fromY + 42]);
  const rightStartX = interpolate(snapProgress, [0, 1], [midX, toX - 24]);
  const rightStartY = interpolate(snapProgress, [0, 1], [midY, toY + 38]);

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 12 }}
    >
      <path
        d={`M ${fromX} ${fromY} Q ${(fromX + leftEndX) / 2} ${leftEndY + 20} ${leftEndX} ${leftEndY}`}
        fill="none"
        stroke={color}
        strokeWidth={2.2}
        strokeOpacity={recoilOpacity}
        strokeLinecap="round"
      />
      <path
        d={`M ${rightStartX} ${rightStartY} Q ${(rightStartX + toX) / 2} ${rightStartY + 20} ${toX} ${toY}`}
        fill="none"
        stroke={color}
        strokeWidth={2.2}
        strokeOpacity={recoilOpacity}
        strokeLinecap="round"
      />
    </svg>
  );
};

export interface TactileBreadcrumbPoolProps {
  x: number;
  y: number;
  color?: string;
  opacity?: number;
  scale?: number;
}

/**
 * V2.8 Tactile Breadcrumb Light Pool:
 * A warm flickering amber drop on the stage floor that lures the actor forward.
 */
export const TactileBreadcrumbPool: React.FC<TactileBreadcrumbPoolProps> = ({
  x,
  y,
  color = "#F59E0B",
  opacity = 0.85,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const flicker = 0.88 + Math.sin(frame * 0.24) * 0.08 + Math.sin(frame * 0.63) * 0.04;

  if (opacity <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 140,
        height: 44,
        transform: `translate(-50%, -50%) scale(${scale * flicker})`,
        borderRadius: "50%",
        background: `radial-gradient(ellipse at center, #FEF08A 0%, ${color} 42%, transparent 74%)`,
        opacity: opacity * flicker,
        boxShadow: `0 0 28px ${color}66`,
        pointerEvents: "none",
        zIndex: 9,
      }}
    />
  );
};

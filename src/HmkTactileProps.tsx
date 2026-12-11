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
 * Living bezier thread connecting the actor's heart to the distant figure.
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

  const sag = interpolate(tension, [0, 1], [85, 8]) + Math.sin(frame * 0.16) * (1 - tension) * 12;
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
        <circle cx={fromX} cy={fromY} r={4.5} fill={color} opacity={opacity} />
        <circle cx={toX} cy={toY} r={5} fill={color} opacity={opacity} />
      </svg>
    );
  }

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
 * V2.9 Tactile Breadcrumb Trail (replaces blurry yellow oval):
 * Crisp minimal falling/drifting message crumbs leading from the distant figure toward the actor.
 */
export const TactileBreadcrumbPool: React.FC<TactileBreadcrumbPoolProps> = ({
  x,
  y,
  color = "#F59E0B",
  opacity = 0.85,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  if (opacity <= 0.01) return null;

  const crumbs = [
    { dx: 36, dy: -56, r: 5.5, phase: 0.0 },
    { dx: 12, dy: -24, r: 4.5, phase: 1.1 },
    { dx: -16, dy: 6, r: 6.0, phase: 2.2 },
    { dx: -42, dy: 30, r: 3.8, phase: 3.3 },
  ];

  return (
    <svg
      width={220}
      height={180}
      viewBox="-110 -90 220 180"
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
        pointerEvents: "none",
        zIndex: 9,
        overflow: "visible",
      }}
    >
      {/* Subtle minimal message-ping bubble outline */}
      <rect
        x={18}
        y={-82}
        width={48}
        height={24}
        rx={12}
        fill="rgba(15, 23, 42, 0.85)"
        stroke={color}
        strokeWidth={1.5}
        strokeOpacity={0.75}
      />
      <circle cx={32} cy={-70} r={2.3} fill={color} opacity={0.45 + 0.55 * Math.max(0, Math.sin(frame * 0.2))} />
      <circle cx={42} cy={-70} r={2.3} fill={color} opacity={0.45 + 0.55 * Math.max(0, Math.sin(frame * 0.2 - 0.9))} />
      <circle cx={52} cy={-70} r={2.3} fill={color} opacity={0.45 + 0.55 * Math.max(0, Math.sin(frame * 0.2 - 1.8))} />

      {/* Falling glowing breadcrumb shards */}
      {crumbs.map((c, idx) => {
        const bob = Math.sin(frame * 0.14 + c.phase) * 4;
        const glow = 0.65 + 0.35 * Math.sin(frame * 0.22 + c.phase);
        return (
          <g key={idx} transform={`translate(${c.dx}, ${c.dy + bob})`}>
            <polygon
              points={`0,${-c.r} ${c.r * 0.85},0 0,${c.r} ${-c.r * 0.85},0`}
              fill="#FEF08A"
              stroke={color}
              strokeWidth={1.4}
              opacity={glow}
            />
          </g>
        );
      })}
    </svg>
  );
};

export interface TactileQueueBadgeProps {
  startFrame: number;
  endFrame: number;
  label?: string;
  accentColor?: string;
}

/**
 * V2.9 Corner Queue Indicator ("توی صف"):
 * Appears in the upper-right HUD safe zone when the script mentions waiting in a queue.
 */
export const TactileQueueBadge: React.FC<TactileQueueBadgeProps> = ({
  startFrame,
  endFrame,
  label = "در صفِ انتظار",
  accentColor = "#EF4444",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame || frame > endFrame) return null;

  const localFrame = frame - startFrame;
  const enter = spring({ frame: localFrame, fps, config: { damping: 15, stiffness: 200 } });
  const exit = interpolate(frame, [endFrame - 10, endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.26);

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: 230,
        right: 64,
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "12px 18px",
        borderRadius: 18,
        background: "rgba(9, 13, 22, 0.88)",
        border: `1.5px solid ${accentColor}88`,
        boxShadow: `0 12px 28px rgba(0,0,0,0.72), 0 0 20px ${accentColor}26`,
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [-14, 0])}px)`,
        zIndex: 36,
      }}
    >
      {/* Minimalist 4-person queue icon with active waiting slot */}
      <svg width="78" height="30" viewBox="0 0 78 30" fill="none">
        {[0, 1, 2, 3].map((slot) => {
          const cx = 12 + slot * 18;
          const isYou = slot === 2;
          const isFront = slot === 0;
          return (
            <g key={slot} opacity={isYou ? pulse : isFront ? 0.9 : 0.35}>
              <circle
                cx={cx}
                cy={9}
                r={isYou ? 4.4 : 3.6}
                fill={isYou ? accentColor : isFront ? "#FBBF24" : "#94A3B8"}
              />
              <path
                d={`M ${cx - 5.5} 25 C ${cx - 5.5} 18, ${cx + 5.5} 18, ${cx + 5.5} 25`}
                stroke={isYou ? accentColor : isFront ? "#FBBF24" : "#94A3B8"}
                strokeWidth={isYou ? 2.2 : 1.7}
                strokeLinecap="round"
              />
            </g>
          );
        })}
      </svg>
      <span
        style={{
          fontFamily: "'VazirmatnLocal', sans-serif",
          fontSize: 22,
          fontWeight: 800,
          color: "#F8FAFC",
        }}
      >
        {label}
      </span>
    </div>
  );
};

export interface TactileHourglassBadgeProps {
  startFrame: number;
  endFrame: number;
  label?: string;
  accentColor?: string;
  topPx?: number;
  leftPx?: number;
}

/**
 * V2.9 Corner Hourglass / Sunk-Time Indicator:
 * Minimalist rotating/draining hourglass badge for time-loss & procrastination beats.
 */
export const TactileHourglassBadge: React.FC<TactileHourglassBadgeProps> = ({
  startFrame,
  endFrame,
  label = "زمانِ تلف‌شده",
  accentColor = "#F59E0B",
  topPx = 230,
  leftPx = 64,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame || frame > endFrame) return null;

  const localFrame = frame - startFrame;
  const enter = spring({ frame: localFrame, fps, config: { damping: 15, stiffness: 200 } });
  const exit = interpolate(frame, [endFrame - 10, endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sandLevel = interpolate(frame, [startFrame, endFrame], [1, 0.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: topPx,
        left: leftPx,
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 16px",
        borderRadius: 16,
        background: "rgba(9, 13, 22, 0.88)",
        border: `1.5px solid ${accentColor}88`,
        boxShadow: `0 12px 26px rgba(0,0,0,0.72)`,
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [-12, 0])}px)`,
        zIndex: 36,
      }}
    >
      <svg width="24" height="28" viewBox="0 0 24 28" fill="none">
        <path d="M5 3 H19 L13.5 13.5 L19 25 H5 L10.5 13.5 Z" stroke={accentColor} strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points={`7,${11 - sandLevel * 5} 17,${11 - sandLevel * 5} 12,13`} fill={accentColor} opacity={0.85} />
        <polygon points={`7,23 17,23 12,${23 - (1 - sandLevel) * 6}`} fill="#FEF08A" opacity={0.9} />
      </svg>
      <span
        style={{
          fontFamily: "'VazirmatnLocal', sans-serif",
          fontSize: 22,
          fontWeight: 800,
          color: "#F8FAFC",
        }}
      >
        {label}
      </span>
    </div>
  );
};

export interface TactileReadReceiptBadgeProps {
  startFrame: number;
  endFrame: number;
  timeText?: string;
  seen?: boolean;
  accentColor?: string;
  topPx?: number;
  rightPx?: number;
}

/**
 * V2.9 Read Receipt ("Seen") Badge:
 * Crisp double-tick read receipt badge for ghosting / ignored message beats.
 */
export const TactileReadReceiptBadge: React.FC<TactileReadReceiptBadgeProps> = ({
  startFrame,
  endFrame,
  timeText = "۰۲:۱۴ ق.ظ",
  seen = true,
  accentColor = "#38BDF8",
  topPx = 230,
  rightPx = 64,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame || frame > endFrame) return null;

  const localFrame = frame - startFrame;
  const enter = spring({ frame: localFrame, fps, config: { damping: 15, stiffness: 210 } });
  const exit = interpolate(frame, [endFrame - 10, endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: topPx,
        right: rightPx,
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 16px",
        borderRadius: 16,
        background: "rgba(9, 13, 22, 0.88)",
        border: `1.5px solid ${accentColor}77`,
        boxShadow: "0 12px 26px rgba(0,0,0,0.72)",
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [-12, 0])}px)`,
        zIndex: 36,
      }}
    >
      <svg width="26" height="18" viewBox="0 0 26 18" fill="none">
        <path d="M2 9 L7 14 L16 4" stroke={seen ? accentColor : "#94A3B8"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 9 L14 14 L23 4" stroke={seen ? accentColor : "#94A3B8"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span
        style={{
          fontFamily: "'VazirmatnLocal', sans-serif",
          fontSize: 21,
          fontWeight: 700,
          color: "#E2E8F0",
        }}
      >
        {seen ? `دیده شد • ${timeText}` : `ارسال شد • ${timeText}`}
      </span>
    </div>
  );
};

export interface TactileBoundaryWallProps {
  x: number;
  y?: number;
  height?: number;
  color?: string;
  opacity?: number;
}

/**
 * V2.9 Luminous Boundary Line:
 * Clean vertical shield/boundary between the actor and a distant figure.
 */
export const TactileBoundaryWall: React.FC<TactileBoundaryWallProps> = ({
  x,
  y = 480,
  height = 680,
  color = "#FBBF24",
  opacity = 0.85,
}) => {
  if (opacity <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 4,
        height,
        transform: "translateX(-50%)",
        borderRadius: 999,
        background: `linear-gradient(180deg, transparent 0%, ${color} 20%, ${color} 80%, transparent 100%)`,
        boxShadow: `0 0 18px ${color}88`,
        opacity,
        pointerEvents: "none",
        zIndex: 13,
      }}
    />
  );
};

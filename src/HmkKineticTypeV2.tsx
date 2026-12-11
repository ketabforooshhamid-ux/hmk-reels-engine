import React from "react";
import { interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export const HMK_V2_FONT_CSS = `
@font-face {
  font-family: 'VazirmatnLocal';
  src: url('${staticFile("fonts/Vazirmatn-Regular.woff2")}') format('woff2');
  font-weight: 400;
  font-style: normal;
}
@font-face {
  font-family: 'VazirmatnLocal';
  src: url('${staticFile("fonts/Vazirmatn-Bold.woff2")}') format('woff2');
  font-weight: 700;
  font-style: normal;
}
@font-face {
  font-family: 'VazirmatnLocal';
  src: url('${staticFile("fonts/Vazirmatn-ExtraBold.woff2")}') format('woff2');
  font-weight: 800;
  font-style: normal;
}
`;

export const HMK_V2_FONT = "'VazirmatnLocal', sans-serif";

export type CalloutPlacement =
  | "top-center"
  | "upper-left"
  | "upper-right"
  | "lower-third";

const PLACEMENT_STYLES: Record<CalloutPlacement, React.CSSProperties> = {
  "top-center": {
    top: 150,
    left: 64,
    right: 64,
    alignItems: "center",
    textAlign: "center",
  },
  "upper-left": {
    top: 185,
    left: 64,
    right: 220,
    alignItems: "flex-start",
    textAlign: "right",
  },
  "upper-right": {
    top: 185,
    left: 220,
    right: 64,
    alignItems: "flex-end",
    textAlign: "right",
  },
  "lower-third": {
    bottom: 240,
    left: 64,
    right: 64,
    alignItems: "center",
    textAlign: "center",
  },
};

/**
 * V1 Signature Callout Box (exact match to Screenshot_20261210_173421_Gallery.jpg):
 * Dark glassmorphic card with 5px right accent bar, 54px bold white headline, and 30px colored subtitle.
 */
export const HmkKineticCallout: React.FC<{
  title: string;
  subtitle?: string;
  placement?: CalloutPlacement;
  accentColor?: string;
  durationInFrames?: number;
  startFrame?: number;
  endFrame?: number;
  topPx?: number;
}> = ({
  title,
  subtitle,
  placement = "upper-left",
  accentColor = "#FBBF24",
  durationInFrames = 90,
  startFrame = 0,
  endFrame,
  topPx,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const effectiveEnd = endFrame ?? startFrame + durationInFrames;
  if (frame < startFrame || frame > effectiveEnd) {
    return null;
  }

  const localFrame = frame - startFrame;
  const localDuration = effectiveEnd - startFrame;

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 165, mass: 0.9 },
  });
  const exit = interpolate(
    localFrame,
    [Math.max(1, localDuration - 10), localDuration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const slideY = interpolate(enter, [0, 1], [22, 0]);
  const placementStyle = PLACEMENT_STYLES[placement];

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        display: "flex",
        flexDirection: "column",
        gap: 10,
        opacity: enter * exit,
        transform: `translateY(${slideY}px)`,
        padding: "18px 26px",
        borderRadius: 20,
        background: "rgba(9, 13, 22, 0.64)",
        borderRight: `5px solid ${accentColor}`,
        boxShadow: `0 16px 38px rgba(0,0,0,0.72), 0 0 28px ${accentColor}22`,
        zIndex: 35,
        ...placementStyle,
        ...(topPx !== undefined ? { top: topPx } : {}),
      }}
    >
      <div
        style={{
          fontFamily: HMK_V2_FONT,
          fontSize: 54,
          lineHeight: 1.25,
          fontWeight: 800,
          color: "#F8FAFC",
          textShadow: `0 6px 20px rgba(0,0,0,0.95), 0 0 22px ${accentColor}40`,
        }}
      >
        {title}
      </div>
      {subtitle && (
        <div
          style={{
            fontFamily: HMK_V2_FONT,
            fontSize: 30,
            fontWeight: 700,
            color: accentColor,
            textShadow: "0 4px 14px rgba(0,0,0,0.95)",
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};

/** V1 Signature 0-2s Hook Banner */
export const HmkHookBanner: React.FC<{
  headline: string;
  accentWord?: string;
  subline?: string;
  accentColor?: string;
  durationInFrames?: number;
}> = ({
  headline,
  accentWord,
  subline,
  accentColor = "#FBBF24",
  durationInFrames = 60,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 190, mass: 0.8 },
  });
  const exit = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const y = interpolate(enter, [0, 1], [34, 0]);
  const scale = interpolate(enter, [0, 1], [0.94, 1]);
  const parts = accentWord ? headline.split(accentWord) : [headline];

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: 155,
        left: 56,
        right: 56,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 14,
        opacity: enter * exit,
        transform: `translateY(${y}px) scale(${scale})`,
        padding: "24px 28px",
        borderRadius: 24,
        background:
          "linear-gradient(180deg, rgba(15, 23, 42, 0.72) 0%, rgba(5, 7, 11, 0.45) 100%)",
        border: "1px solid rgba(255, 255, 255, 0.12)",
        boxShadow: `0 22px 48px rgba(0, 0, 0, 0.78), 0 0 36px ${accentColor}26`,
        zIndex: 35,
      }}
    >
      <div
        style={{
          fontFamily: HMK_V2_FONT,
          fontSize: 64,
          lineHeight: 1.25,
          fontWeight: 800,
          color: "#F8FAFC",
          textShadow: `0 6px 24px rgba(0,0,0,0.95), 0 0 26px ${accentColor}44`,
        }}
      >
        {accentWord && parts.length > 1 ? (
          <>
            {parts[0]}
            <span
              style={{
                color: accentColor,
                textShadow: `0 4px 22px ${accentColor}88, 0 6px 24px rgba(0,0,0,0.95)`,
              }}
            >
              {accentWord}
            </span>
            {parts.slice(1).join(accentWord)}
          </>
        ) : (
          headline
        )}
      </div>

      {subline && (
        <div
          style={{
            fontFamily: HMK_V2_FONT,
            fontSize: 34,
            fontWeight: 700,
            color: "#CBD5E1",
            textShadow: "0 4px 16px rgba(0,0,0,0.95)",
          }}
        >
          {subline}
        </div>
      )}
    </div>
  );
};

/** Mode 1: Fast 0-2s Hook Punch (1-3 words, spring overshoot) */
export const HookPunch: React.FC<{
  text: string;
  accentColor?: string;
  durationInFrames: number;
}> = ({ text, accentColor = "#FBBF24", durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 12, stiffness: 210, mass: 0.75 } });
  const exit = interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: 175,
        width: "100%",
        display: "flex",
        justifyContent: "center",
        opacity: s * exit,
        transform: `scale(${interpolate(s, [0, 1], [1.18, 1])})`,
      }}
    >
      <div
        style={{
          fontFamily: HMK_V2_FONT,
          fontSize: 82,
          fontWeight: 800,
          color: "#F8FAFC",
          textShadow: `0 10px 30px rgba(0,0,0,0.95), 0 0 36px ${accentColor}88`,
        }}
      >
        {text}
      </div>
    </div>
  );
};

/** Mode 2: Giant Depth-Layered Word placed BEHIND the Actor Silhouette */
export const DepthLayeredWord: React.FC<{
  word: string;
  color?: string;
  top?: number;
}> = ({ word, color = "#94A3B8", top = 460 }) => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [0, 12], [0, 0.26], { extrapolateRight: "clamp" });

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top,
        width: "100%",
        textAlign: "center",
        fontFamily: HMK_V2_FONT,
        fontSize: 165,
        fontWeight: 800,
        color,
        opacity: op,
        letterSpacing: -2,
        textShadow: `0 0 50px ${color}44`,
        pointerEvents: "none",
      }}
    >
      {word}
    </div>
  );
};

/** Mode 3: Glassmorphic Shard Tag (moves dynamically in space) */
export const GlassShardTag: React.FC<{
  text: string;
  accentColor?: string;
  top?: number;
  left?: number;
  durationInFrames: number;
}> = ({ text, accentColor = "#F87171", top = 260, left = 90, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 170 } });
  const exit = interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const drift = Math.sin(frame * 0.08) * 10;

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: top + drift,
        left,
        padding: "16px 32px",
        borderRadius: 18,
        background: "rgba(9, 13, 22, 0.64)",
        borderRight: `5px solid ${accentColor}`,
        boxShadow: `0 16px 38px rgba(0,0,0,0.72), 0 0 28px ${accentColor}22`,
        opacity: enter * exit,
        transform: `translateX(${interpolate(enter, [0, 1], [-40, 0])}px)`,
      }}
    >
      <span
        style={{
          fontFamily: HMK_V2_FONT,
          fontSize: 48,
          fontWeight: 800,
          color: "#F8FAFC",
          textShadow: "0 4px 16px rgba(0,0,0,0.95)",
        }}
      >
        {text}
      </span>
    </div>
  );
};

/** Mode 4: Negative-Space Slam (1-2 bold words right next to actor's gesture) */
export const NegativeSpaceSlam: React.FC<{
  text: string;
  accentColor?: string;
  top: number;
  right?: number;
  left?: number;
  durationInFrames: number;
}> = ({ text, accentColor = "#FBBF24", top, right, left, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 15, stiffness: 200 } });
  const exit = interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top,
        right,
        left,
        opacity: s * exit,
        transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
      }}
    >
      <div
        style={{
          fontFamily: HMK_V2_FONT,
          fontSize: 64,
          fontWeight: 800,
          color: accentColor,
          textShadow: `0 8px 24px rgba(0,0,0,0.98), 0 0 30px ${accentColor}66`,
        }}
      >
        {text}
      </div>
    </div>
  );
};

/** Mode 5: Minimal Lower-Third */
export const MinimalLowerThird: React.FC<{
  text: string;
  accentColor?: string;
}> = ({ text, accentColor = "#FDE68A" }) => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        bottom: 220,
        width: "100%",
        textAlign: "center",
        opacity: op,
      }}
    >
      <span
        style={{
          fontFamily: HMK_V2_FONT,
          fontSize: 44,
          fontWeight: 700,
          color: accentColor,
          textShadow: "0 6px 20px rgba(0,0,0,0.95)",
        }}
      >
        {text}
      </span>
    </div>
  );
};

export const HmkBrandBadgeV2: React.FC<{
  position?: "top-left" | "bottom-center";
  glow?: boolean;
}> = ({ position = "bottom-center", glow = false }) => {
  const pos: React.CSSProperties =
    position === "top-left"
      ? { top: 68, left: 56 }
      : { bottom: 112, left: "50%", transform: "translateX(-50%)" };

  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 22px",
        borderRadius: 999,
        background: "rgba(9, 13, 22, 0.72)",
        border: "1px solid rgba(251, 191, 36, 0.45)",
        boxShadow: glow
          ? "0 0 32px rgba(251, 191, 36, 0.55), 0 8px 24px rgba(0,0,0,0.85)"
          : "0 8px 20px rgba(0,0,0,0.8)",
        ...pos,
      }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="#FBBF24" strokeWidth="2" />
        <polygon points="12,5 14.5,12 12,19 9.5,12" fill="#FBBF24" />
      </svg>
      <span
        style={{
          fontFamily: HMK_V2_FONT,
          fontSize: 26,
          fontWeight: 700,
          color: "#FDE68A",
        }}
      >
        hamidhmk.ir
      </span>
    </div>
  );
};

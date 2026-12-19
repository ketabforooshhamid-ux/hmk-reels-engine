import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { HMK_V4_PALETTE as P } from "../palette";
import { MOTION_CURVES, MOTION_SPRINGS, MOTION_TIMING } from "./motionTokens";

export type DepthCardTone =
  | "linen"
  | "paper"
  | "accentGold"
  | "accentCoral"
  | "accentTeal";

export interface DepthCardV4Props {
  children: React.ReactNode;
  enterFrame?: number;
  exitFrame?: number;
  tone?: DepthCardTone;
  elevation?: "soft" | "medium";
  padding?: number;
  borderRadius?: number;
  width?: number | string;
  direction?: "rtl" | "ltr";
  style?: React.CSSProperties;
}

const TONE_STYLES: Record<
  DepthCardTone,
  { background: string; borderColor: string; accentEdge: string }
> = {
  linen: {
    background: "rgba(255, 250, 241, 0.92)",
    borderColor: "rgba(30, 36, 48, 0.12)",
    accentEdge: P.brass,
  },
  paper: {
    background: P.cardBg,
    borderColor: P.cardBorder,
    accentEdge: P.ink,
  },
  accentGold: {
    background: "rgba(254, 247, 224, 0.94)",
    borderColor: "rgba(180, 83, 9, 0.22)",
    accentEdge: P.goldDeep,
  },
  accentCoral: {
    background: "rgba(254, 240, 236, 0.94)",
    borderColor: "rgba(185, 56, 41, 0.22)",
    accentEdge: P.coralDeep,
  },
  accentTeal: {
    background: "rgba(232, 251, 246, 0.94)",
    borderColor: "rgba(15, 118, 110, 0.22)",
    accentEdge: P.tealDeep,
  },
};

export const DepthCardV4: React.FC<DepthCardV4Props> = ({
  children,
  enterFrame = 0,
  exitFrame,
  tone = "linen",
  elevation = "soft",
  padding = 28,
  borderRadius = 24,
  width = "100%",
  direction = "rtl",
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - enterFrame;

  const enterSpring = spring({
    frame: Math.max(0, localFrame),
    fps,
    config: MOTION_SPRINGS.editorial,
  });

  const anticipationDip = interpolate(
    localFrame,
    [-MOTION_TIMING.anticipationFrames, 0],
    [0.985, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: MOTION_CURVES.anticipation,
    },
  );

  const exitProgress =
    typeof exitFrame === "number"
      ? interpolate(
          frame,
          [exitFrame - MOTION_TIMING.exitFrames, exitFrame],
          [0, 1],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: MOTION_CURVES.exit,
          },
        )
      : 0;

  const translateY =
    interpolate(enterSpring, [0, 1], [34, 0]) +
    interpolate(exitProgress, [0, 1], [0, -24]);

  const scale =
    (localFrame < 0 ? anticipationDip : interpolate(enterSpring, [0, 1], [0.94, 1])) *
    interpolate(exitProgress, [0, 1], [1, 0.96]);

  const opacity =
    interpolate(enterSpring, [0, 0.35], [0, 1], { extrapolateRight: "clamp" }) *
    (1 - exitProgress);

  if (opacity <= 0.005) {
    return null;
  }

  const palette = TONE_STYLES[tone];
  const shadow =
    elevation === "medium"
      ? "0 20px 44px rgba(30, 36, 48, 0.13), 0 6px 14px rgba(30, 36, 48, 0.06)"
      : P.cardShadow;

  return (
    <div
      dir={direction}
      style={{
        width,
        padding,
        borderRadius,
        backgroundColor: palette.background,
        border: `1.5px solid ${palette.borderColor}`,
        boxShadow: shadow,
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        opacity,
        transform: `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
        transformOrigin: direction === "rtl" ? "right center" : "left center",
        boxSizing: "border-box",
        color: P.ink,
        willChange: "transform, opacity",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

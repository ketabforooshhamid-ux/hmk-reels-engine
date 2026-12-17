import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { HMK_FONT_FAMILY, HMK_SAFE_ZONES, HMK_TYPE_SCALE } from "../../shared/brandTokens";
import { HMK_SPRING } from "../../shared/motionTokens";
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

/**
 * Bold, eye-catching frosted callout pill with dynamic active zoom-in/out pop.
 */
export const V4MotionCallout: React.FC<V4MotionCalloutProps> = ({
  text,
  localFrame,
  sceneDuration,
  palette,
  isNight = false,
  topPx = HMK_SAFE_ZONES.contentTopMinPx,
  rightPx = HMK_SAFE_ZONES.calloutHorizontalInsetPx,
}) => {
  const { fps } = useVideoConfig();
  const enterFrame = Math.max(0, localFrame - 4);
  const pop = spring({
    frame: enterFrame,
    fps,
    config: HMK_SPRING.cardOvershoot,
  });

  const fadeIn = interpolate(localFrame, [4, 12], [0, 1], {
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

  // Eye-catching spring overshoot pop + active breathing scale pulse
  const enterScale = interpolate(pop, [0, 0.72, 1], [0.84, 1.09, 1.02]);
  const breatheScale = 1 + 0.022 * Math.sin(enterFrame * 0.16);
  const scale = enterScale * breatheScale;
  const translateY = interpolate(pop, [0, 1], [22, 0]);
  const shimmerPct = interpolate(localFrame, [8, 44], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dotPulse = 1 + 0.22 * Math.sin(localFrame * 0.18);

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
          gap: 18,
          maxWidth: 960,
          background: isNight
            ? "rgba(22, 28, 38, 0.84)"
            : "rgba(255, 246, 220, 0.90)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: isNight
            ? "2px solid rgba(246, 196, 83, 0.62)"
            : "1.5px solid rgba(217, 138, 43, 0.34)",
          borderRadius: 28,
          padding: "22px 34px 24px 34px",
          boxShadow: isNight
            ? "0 20px 44px rgba(0, 0, 0, 0.42)"
            : "0 22px 48px rgba(120, 82, 34, 0.20), 0 4px 12px rgba(35, 26, 22, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.72)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: 10,
            alignSelf: "stretch",
            borderRadius: 8,
            backgroundColor: palette.sunlitOchre,
            boxShadow: "0 0 14px rgba(246, 196, 83, 0.65)",
            flexShrink: 0,
          }}
        />
        <div
          style={{
            width: 13,
            height: 13,
            borderRadius: "50%",
            backgroundColor: isNight ? palette.warmHoney : palette.terracotta,
            transform: `scale(${dotPulse})`,
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: HMK_FONT_FAMILY,
            fontSize: isNight ? HMK_TYPE_SCALE.calloutNightPx : HMK_TYPE_SCALE.calloutPx,
            fontWeight: 900,
            lineHeight: 1.38,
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
            height: 4.5,
            width: `${shimmerPct}%`,
            background: `linear-gradient(90deg, ${palette.warmHoney}, ${palette.sunlitOchre})`,
            opacity: 0.95,
          }}
        />
      </div>
    </div>
  );
};

import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { HMK_V4_PALETTE as P } from "../palette";
import {
  MOTION_CURVES,
  MOTION_SPRINGS,
  MOTION_TIMING,
  REELS_SAFE_ZONE,
} from "./motionTokens";

export interface SubtitleRhythmProps {
  text: string;
  startFrame: number;
  durationFrames: number;
  accentColor?: string;
  fontSize?: number;
  fontFamily?: string;
  bottomOffset?: number;
  style?: React.CSSProperties;
}

export const SubtitleRhythm: React.FC<SubtitleRhythmProps> = ({
  text,
  startFrame,
  durationFrames,
  accentColor = P.goldDeep,
  fontSize = 44,
  fontFamily = "'Vazirmatn', 'IRANSansX', system-ui, sans-serif",
  bottomOffset = REELS_SAFE_ZONE.subtitleBottom,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const endFrame = startFrame + Math.max(1, durationFrames);

  if (frame < startFrame || frame > endFrame) {
    return null;
  }

  const localFrame = frame - startFrame;
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return null;
  }

  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: MOTION_SPRINGS.snappy,
  });

  const exitProgress = interpolate(
    frame,
    [endFrame - Math.min(8, Math.floor(durationFrames * 0.2)), endFrame],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: MOTION_CURVES.exit,
    },
  );

  const containerOpacity =
    interpolate(enterSpring, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }) *
    (1 - exitProgress);

  const containerY =
    interpolate(enterSpring, [0, 1], [18, 0]) +
    interpolate(exitProgress, [0, 1], [0, -10]);

  const activeWordSpan = Math.max(
    1,
    (durationFrames - MOTION_TIMING.exitFrames * 0.5) / words.length,
  );
  const activeIndex = Math.min(
    words.length - 1,
    Math.max(0, Math.floor(localFrame / activeWordSpan)),
  );

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        bottom: bottomOffset,
        left: REELS_SAFE_ZONE.left,
        right: REELS_SAFE_ZONE.right,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 30,
        opacity: containerOpacity,
        transform: `translate3d(0, ${containerY.toFixed(2)}px, 0)`,
        ...style,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px 14px",
          padding: "14px 26px",
          borderRadius: 20,
          backgroundColor: "rgba(255, 250, 241, 0.92)",
          border: `1.5px solid ${P.cardBorder}`,
          boxShadow: "0 14px 30px rgba(30, 36, 48, 0.12)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          fontFamily,
          fontSize,
          fontWeight: 800,
          lineHeight: 1.35,
          textAlign: "center",
          maxWidth: REELS_SAFE_ZONE.contentWidth,
        }}
      >
        {words.map((word, index) => {
          const isCurrent = index === activeIndex;
          const isPast = index < activeIndex;
          const wordSpring = spring({
            frame: Math.max(0, localFrame - index * 2),
            fps,
            config: MOTION_SPRINGS.gentle,
          });
          const wordY = interpolate(wordSpring, [0, 1], [10, 0]);
          const wordScale = isCurrent ? 1.05 : 1.0;

          return (
            <span
              key={`${word}-${index}`}
              style={{
                display: "inline-block",
                color: isCurrent ? accentColor : isPast ? P.ink : P.inkMuted,
                transform: `translate3d(0, ${wordY.toFixed(2)}px, 0) scale(${wordScale})`,
                willChange: "transform",
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
};

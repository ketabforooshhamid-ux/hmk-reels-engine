import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { V34_PALETTE } from "./styleV34";

export interface V34BeatCardSpec {
  startCue: number;
  endCue: number;
  badge: string;
  title: string;
  exampleText: string;
  accent: string;
  leftPropLabel?: string;
  rightPropLabel?: string;
}

interface V34EditorialPropsStageProps {
  cards: V34BeatCardSpec[];
  cues: { startSec: number; endSec: number; text: string }[];
  fps: number;
  leadFrames?: number;
}

export const V34EditorialPropsStage: React.FC<V34EditorialPropsStageProps> = ({
  cards,
  cues,
  fps,
  leadFrames = 5,
}) => {
  const frame = useCurrentFrame();

  const resolved = cards.map((card) => {
    const startFrame = Math.max(
      0,
      Math.round(cues[card.startCue].startSec * fps) - leadFrames
    );
    const endFrame = Math.round(cues[card.endCue].endSec * fps) - 2;
    return { ...card, startFrame, endFrame };
  });

  const active = resolved.find((c) => frame >= c.startFrame && frame <= c.endFrame);
  if (!active) return null;

  const local = frame - active.startFrame;
  const span = Math.max(1, active.endFrame - active.startFrame);
  const enter = interpolate(local, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const exit = interpolate(local, [span - 6, span], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(enter, exit);
  const slideY = interpolate(enter, [0, 1], [-16, 0]);
  const floatOffset = Math.sin(frame * 0.08) * 5;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity }}>
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: 194,
          left: 102,
          right: 102,
          transform: `translateY(${slideY}px)`,
          padding: "20px 26px",
          borderRadius: 20,
          background: V34_PALETTE.warmWhite,
          border: `2.5px solid ${V34_PALETTE.espressoInk}`,
          boxShadow: `7px 7px 0px ${V34_PALETTE.espressoInk}`,
          fontFamily: "VazirmatnLocal, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "4px 14px",
            borderRadius: 999,
            background: active.accent,
            border: `1.5px solid ${V34_PALETTE.espressoInk}`,
            color: V34_PALETTE.warmWhite,
            fontSize: 21,
            fontWeight: 800,
            marginBottom: 10,
          }}
        >
          {active.badge}
        </div>
        <div
          style={{
            fontSize: 32,
            fontWeight: 900,
            color: V34_PALETTE.espressoInk,
            lineHeight: 1.35,
            marginBottom: 6,
          }}
        >
          {active.title}
        </div>
        <div
          style={{
            fontSize: 24,
            fontWeight: 600,
            color: V34_PALETTE.espressoSoft,
            lineHeight: 1.45,
          }}
        >
          {active.exampleText}
        </div>
      </div>

      {active.leftPropLabel && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 635 + floatOffset,
            left: 44,
            padding: "12px 18px",
            borderRadius: 14,
            background: V34_PALETTE.warmHoney,
            border: `2px solid ${V34_PALETTE.espressoInk}`,
            boxShadow: `4px 4px 0px ${V34_PALETTE.espressoInk}`,
            transform: "rotate(-3deg)",
            color: V34_PALETTE.espressoInk,
            fontFamily: "VazirmatnLocal, system-ui, sans-serif",
            fontSize: 22,
            fontWeight: 800,
          }}
        >
          {active.leftPropLabel}
        </div>
      )}

      {active.rightPropLabel && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 705 - floatOffset,
            right: 44,
            padding: "12px 18px",
            borderRadius: 14,
            background: V34_PALETTE.terracotta,
            border: `2px solid ${V34_PALETTE.espressoInk}`,
            boxShadow: `4px 4px 0px ${V34_PALETTE.espressoInk}`,
            transform: "rotate(2.5deg)",
            color: V34_PALETTE.warmWhite,
            fontFamily: "VazirmatnLocal, system-ui, sans-serif",
            fontSize: 22,
            fontWeight: 800,
          }}
        >
          {active.rightPropLabel}
        </div>
      )}
    </div>
  );
};

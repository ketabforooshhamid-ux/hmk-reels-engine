import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { V4CaptionCue, V4PaletteConfig } from "../types";

interface V4CaptionTrackProps {
  cues: V4CaptionCue[];
  palette: V4PaletteConfig;
  bottomOffsetPx?: number;
}

const SPEAKER_LABELS: Record<"narrator" | "mina" | "arash", string> = {
  narrator: "",
  mina: "مینا",
  arash: "آرش",
};

export const V4CaptionTrack: React.FC<V4CaptionTrackProps> = ({
  cues,
  palette,
  bottomOffsetPx = 390,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeCue = cues.find(
    (c) => currentSec >= c.startSec && currentSec <= c.endSec
  );

  if (!activeCue) {
    return null;
  }

  const localFrame = Math.max(0, Math.round((currentSec - activeCue.startSec) * fps));
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 13, stiffness: 340, mass: 0.55 },
  });

  const fadeOutStart = Math.max(activeCue.startSec, activeCue.endSec - 0.12);
  const exitOpacity = interpolate(
    currentSec,
    [fadeOutStart, activeCue.endSec],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const opacity = Math.min(
    interpolate(enter, [0, 0.35], [0, 1], { extrapolateRight: "clamp" }),
    exitOpacity
  );
  const translateY = interpolate(enter, [0, 1], [18, 0]);
  const scale = interpolate(enter, [0, 0.68, 1], [0.9, 1.025, 1]);
  const speakerLabel = SPEAKER_LABELS[activeCue.speaker];
  const isEmphasis = Boolean(activeCue.emphasis);

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 112,
        bottom: bottomOffsetPx,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 50,
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        transformOrigin: "center bottom",
      }}
    >
      {speakerLabel && (
        <div
          dir="rtl"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontFamily: "'VazirmatnLocal', 'Vazirmatn', sans-serif",
            fontSize: 27,
            fontWeight: 800,
            color: palette.goldenCream,
            background:
              activeCue.speaker === "arash" ? palette.sageSlate : palette.terracotta,
            border: "1.5px solid rgba(255, 246, 210, 0.38)",
            padding: "5px 18px",
            borderRadius: 14,
            marginBottom: 10,
            boxShadow: "0 6px 16px rgba(20, 15, 12, 0.32)",
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: palette.warmHoney,
              display: "inline-block",
            }}
          />
          {speakerLabel}
        </div>
      )}
      <div
        dir="rtl"
        style={{
          display: "flex",
          alignItems: "stretch",
          gap: isEmphasis ? 14 : 0,
          fontFamily: "'VazirmatnLocal', 'Vazirmatn', sans-serif",
          fontSize: isEmphasis ? 46 : 44,
          fontWeight: 800,
          lineHeight: 1.45,
          textAlign: "center",
          color: isEmphasis ? "#FFF9E8" : palette.goldenCream,
          background: isEmphasis
            ? "linear-gradient(135deg, rgba(35, 26, 22, 0.95) 0%, rgba(62, 40, 24, 0.94) 100%)"
            : "rgba(35, 26, 22, 0.91)",
          border: isEmphasis
            ? `2.5px solid ${palette.sunlitOchre}`
            : "1.5px solid rgba(251, 225, 146, 0.45)",
          borderRadius: 22,
          padding: "15px 28px",
          textShadow: "0 2px 8px rgba(0, 0, 0, 0.45)",
          boxShadow: isEmphasis
            ? "0 14px 36px rgba(20, 15, 12, 0.42), 0 0 24px rgba(246, 196, 83, 0.25)"
            : "0 12px 30px rgba(20, 15, 12, 0.32)",
        }}
      >
        {isEmphasis && (
          <div
            style={{
              width: 6,
              borderRadius: 4,
              backgroundColor: palette.sunlitOchre,
              boxShadow: "0 0 12px rgba(246, 196, 83, 0.7)",
              flexShrink: 0,
            }}
          />
        )}
        <span>{activeCue.text}</span>
      </div>
    </div>
  );
};

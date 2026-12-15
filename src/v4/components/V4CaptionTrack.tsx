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
    config: { damping: 16, stiffness: 260, mass: 0.65 },
  });

  const fadeOutStart = Math.max(activeCue.startSec, activeCue.endSec - 0.12);
  const exitOpacity = interpolate(
    currentSec,
    [fadeOutStart, activeCue.endSec],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const opacity = Math.min(enter, exitOpacity);
  const translateY = interpolate(enter, [0, 1], [12, 0]);
  const speakerLabel = SPEAKER_LABELS[activeCue.speaker];

  return (
    <div
      style={{
        position: "absolute",
        left: 68,
        right: 120,
        bottom: bottomOffsetPx,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 50,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      {speakerLabel && (
        <div
          dir="rtl"
          style={{
            fontFamily: "'VazirmatnLocal', 'Vazirmatn', sans-serif",
            fontSize: 26,
            fontWeight: 700,
            color: palette.goldenCream,
            background:
              activeCue.speaker === "arash" ? palette.sageSlate : palette.terracotta,
            padding: "4px 16px",
            borderRadius: 12,
            marginBottom: 8,
            boxShadow: "0 4px 12px rgba(35, 26, 22, 0.25)",
          }}
        >
          {speakerLabel}
        </div>
      )}
      <div
        dir="rtl"
        style={{
          fontFamily: "'VazirmatnLocal', 'Vazirmatn', sans-serif",
          fontSize: 44,
          fontWeight: 800,
          lineHeight: 1.45,
          textAlign: "center",
          color: palette.goldenCream,
          background: "rgba(35, 26, 22, 0.88)",
          border: activeCue.emphasis
            ? `2px solid ${palette.sunlitOchre}`
            : "1px solid rgba(251, 225, 146, 0.35)",
          borderRadius: 20,
          padding: "14px 26px",
          boxShadow: "0 12px 30px rgba(35, 26, 22, 0.28)",
        }}
      >
        {activeCue.text}
      </div>
    </div>
  );
};

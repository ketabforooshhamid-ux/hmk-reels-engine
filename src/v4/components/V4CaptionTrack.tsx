import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { HMK_FONT_FAMILY, HMK_SAFE_ZONES, HMK_TYPE_SCALE } from "../../shared/brandTokens";
import { HMK_SPRING } from "../../shared/motionTokens";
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

/**
 * Bold, mobile-first Persian caption bar with IG Reels / YT Shorts safe-zone margins
 * (equal left/right inset clears the right-side icon rail while staying balanced).
 */
export const V4CaptionTrack: React.FC<V4CaptionTrackProps> = ({
  cues,
  palette,
  bottomOffsetPx = HMK_SAFE_ZONES.subtitleBottomPx,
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
    config: HMK_SPRING.wordPop,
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
  const translateY = interpolate(enter, [0, 1], [24, 0]);
  const enterScale = interpolate(enter, [0, 0.65, 1], [0.86, 1.07, 1.0]);
  const breathe = 1 + 0.014 * Math.sin(localFrame * 0.18);
  const scale = enterScale * breathe;
  const speakerLabel = SPEAKER_LABELS[activeCue.speaker];
  const isEmphasis = Boolean(activeCue.emphasis);

  return (
    <div
      style={{
        position: "absolute",
        left: HMK_SAFE_ZONES.captionHorizontalInsetPx,
        right: HMK_SAFE_ZONES.captionHorizontalInsetPx,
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
            gap: 10,
            fontFamily: HMK_FONT_FAMILY,
            fontSize: HMK_TYPE_SCALE.speakerBadgePx,
            fontWeight: 900,
            color: palette.goldenCream,
            background:
              activeCue.speaker === "arash" ? palette.sageSlate : palette.terracotta,
            border: "2px solid rgba(255, 246, 210, 0.45)",
            padding: "6px 22px",
            borderRadius: 16,
            marginBottom: 10,
            boxShadow: "0 8px 20px rgba(20, 15, 12, 0.36)",
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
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
          fontFamily: HMK_FONT_FAMILY,
          fontSize: isEmphasis ? HMK_TYPE_SCALE.captionEmphasisPx : HMK_TYPE_SCALE.captionPx,
          fontWeight: 900,
          lineHeight: 1.44,
          textAlign: "center",
          textWrap: "balance",
          color: isEmphasis ? "#FFF9E8" : palette.goldenCream,
          background: isEmphasis
            ? "linear-gradient(135deg, rgba(35, 26, 22, 0.96) 0%, rgba(62, 40, 24, 0.95) 100%)"
            : "rgba(35, 26, 22, 0.92)",
          border: isEmphasis
            ? `3px solid ${palette.sunlitOchre}`
            : "2px solid rgba(251, 225, 146, 0.50)",
          borderRadius: 26,
          padding: "16px 30px",
          textShadow: "0 3px 10px rgba(0, 0, 0, 0.48)",
          boxShadow: isEmphasis
            ? "0 18px 42px rgba(20, 15, 12, 0.48), 0 0 28px rgba(246, 196, 83, 0.30)"
            : "0 14px 36px rgba(20, 15, 12, 0.36)",
        }}
      >
        {isEmphasis && (
          <div
            style={{
              width: 7,
              borderRadius: 4,
              backgroundColor: palette.sunlitOchre,
              boxShadow: "0 0 14px rgba(246, 196, 83, 0.78)",
              flexShrink: 0,
            }}
          />
        )}
        <span>{activeCue.text}</span>
      </div>
    </div>
  );
};

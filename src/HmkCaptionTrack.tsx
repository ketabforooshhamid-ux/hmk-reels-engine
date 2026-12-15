import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface CaptionCue {
  startSec: number;
  endSec: number;
  text: string;
  emphasis?: boolean;
  xOffsetPx?: number;
  topPx?: number;
}

interface HmkCaptionTrackProps {
  cues: CaptionCue[];
  audioEnvelope?: number[];
  fontFamily?: string;
  bottomOffsetPx?: number;
  theme?: "dark" | "v34_editorial";
}

export const HmkCaptionTrack: React.FC<HmkCaptionTrackProps> = ({
  cues,
  audioEnvelope,
  fontFamily = "'VazirmatnLocal', 'Vazirmatn', sans-serif",
  bottomOffsetPx = 445,
  theme = "dark",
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

  const fadeOutStart = Math.max(activeCue.startSec, activeCue.endSec - 0.1);
  const exitOpacity = interpolate(
    currentSec,
    [fadeOutStart, activeCue.endSec],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const opacity = Math.min(enter, exitOpacity);
  const translateY = interpolate(enter, [0, 1], [16, 0]);
  const scale = interpolate(enter, [0, 1], [0.95, 1]);

  const voiceEnergy = audioEnvelope ? (audioEnvelope[frame] ?? 0.35) : 0.4;

  const words = activeCue.text.trim().split(/\s+/);
  const duration = Math.max(0.2, activeCue.endSec - activeCue.startSec);
  const progress = Math.max(
    0,
    Math.min(1, (currentSec - activeCue.startSec) / (duration * 0.92))
  );
  const activeWordIdx = Math.min(
    words.length - 1,
    Math.floor(progress * words.length)
  );

  return (
    <div
      style={{
        position: 'absolute',
        left: 60 + (activeCue.xOffsetPx ?? 0),
        right: 135 - (activeCue.xOffsetPx ?? 0),
        ...(activeCue.topPx !== undefined ? { top: activeCue.topPx } : { bottom: bottomOffsetPx }),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        zIndex: 40,
      }}
    >
      <div
        dir="rtl"
        style={{
          fontFamily,
          fontSize: 48,
          fontWeight: 800,
          lineHeight: 1.45,
          textAlign: 'center',
          background: theme === "v34_editorial" ? 'rgba(35, 26, 22, 0.94)' : 'rgba(7, 10, 18, 0.90)',
          border: theme === "v34_editorial"
            ? (activeCue.emphasis ? '2px solid #F6C453' : '1.5px solid rgba(251, 225, 146, 0.42)')
            : (activeCue.emphasis ? '1.5px solid rgba(251, 191, 36, 0.52)' : '1px solid rgba(148, 163, 184, 0.24)'),
          borderRight: theme === "v34_editorial"
            ? (activeCue.emphasis ? '6px solid #F6C453' : '5px solid #C86D51')
            : (activeCue.emphasis ? '5px solid #FBBF24' : '4px solid rgba(251, 191, 36, 0.65)'),
          borderRadius: 20,
          padding: '14px 26px',
          boxShadow: theme === "v34_editorial" ? '0 14px 32px rgba(35, 26, 22, 0.35)' : '0 14px 30px rgba(0, 0, 0, 0.72)',
          opacity,
          transform: `translateY(${translateY}px) scale(${scale})`,
          maxWidth: '96%',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '0 12px',
        }}
      >
        {words.map((word, idx) => {
          const isCurrent = idx === activeWordIdx;
          const isSpoken = idx < activeWordIdx;
          const wordColor = isCurrent
            ? '#FBBF24'
            : isSpoken
            ? activeCue.emphasis
              ? '#FDE68A'
              : '#F8FAFC'
            : 'rgba(226, 232, 240, 0.56)';

          const glowAlpha = Math.min(0.85, 0.4 + voiceEnergy * 0.45);
          return (
            <span
              key={`${idx}-${word}`}
              style={{
                display: 'inline-block',
                color: wordColor,
                transform: isCurrent
                  ? `scale(${1.05 + voiceEnergy * 0.05})`
                  : 'scale(1)',
                textShadow: isCurrent
                  ? `0 0 14px rgba(251, 191, 36, ${glowAlpha})`
                  : 'none',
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

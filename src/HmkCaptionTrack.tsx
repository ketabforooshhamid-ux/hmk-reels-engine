import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface CaptionCue {
  startSec: number;
  endSec: number;
  text: string;
  emphasis?: boolean;
}

interface HmkCaptionTrackProps {
  cues: CaptionCue[];
  fontFamily?: string;
  bottomOffsetPx?: number;
}

export const HmkCaptionTrack: React.FC<HmkCaptionTrackProps> = ({
  cues,
  fontFamily = "'VazirmatnLocal', 'Vazirmatn', sans-serif",
  bottomOffsetPx = 410,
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
    config: { damping: 18, stiffness: 220, mass: 0.7 },
  });

  const fadeOutStart = Math.max(activeCue.startSec, activeCue.endSec - 0.12);
  const exitOpacity = interpolate(
    currentSec,
    [fadeOutStart, activeCue.endSec],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const opacity = Math.min(enter, exitOpacity);
  const translateY = interpolate(enter, [0, 1], [14, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        left: 64,
        right: 120,
        bottom: bottomOffsetPx,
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
          fontWeight: activeCue.emphasis ? 800 : 700,
          lineHeight: 1.45,
          textAlign: 'center',
          color: activeCue.emphasis ? '#FBBF24' : '#F8FAFC',
          background: 'rgba(9, 13, 22, 0.78)',
          backdropFilter: 'blur(12px)',
          border: activeCue.emphasis
            ? '1px solid rgba(251, 191, 36, 0.45)'
            : '1px solid rgba(148, 163, 184, 0.22)',
          borderRight: activeCue.emphasis
            ? '5px solid #FBBF24'
            : '4px solid rgba(251, 191, 36, 0.6)',
          borderRadius: 20,
          padding: '14px 28px',
          boxShadow: '0 16px 38px rgba(0, 0, 0, 0.65)',
          opacity,
          transform: `translateY(${translateY}px)`,
          maxWidth: '96%',
        }}
      >
        {activeCue.text}
      </div>
    </div>
  );
};

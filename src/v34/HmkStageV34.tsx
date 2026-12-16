import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ActorEmotion, ActorV2Keyframe } from "../HmkActorRigV2";
import { HMK_CHARACTER_DNA } from "../shared/characterDNA";
import { V34_EMOTION_ATMOSPHERE, V34_PALETTE } from "./styleV34";

interface HmkStageV34Props {
  actorKeyframes: ActorV2Keyframe[];
  children?: React.ReactNode;
}

function getActiveEmotion(
  frame: number,
  keyframes: ActorV2Keyframe[]
): ActorEmotion {
  const sorted = [...keyframes].sort((a, b) => a.frame - b.frame);
  let active: ActorEmotion = sorted[0]?.emotion ?? "neutral";
  for (const kf of sorted) {
    if (frame >= kf.frame) active = kf.emotion;
  }
  return active;
}

const DUST_MOTES = Array.from({ length: 14 }, (_, i) => ({
  seed: (i * 137.5) % 100,
  baseX: 110 + ((i * 193) % 860),
  baseY: 160 + ((i * 251) % 1360),
  r: 2.4 + (i % 3) * 1.3,
}));

export const HmkStageV34: React.FC<HmkStageV34Props> = ({
  actorKeyframes,
  children,
}) => {
  const frame = useCurrentFrame();
  const emotion = getActiveEmotion(frame, actorKeyframes);
  const atmo = V34_EMOTION_ATMOSPHERE[emotion];
  if (!atmo) {
    throw new Error("V4 Studio atmosphere is not registered for actor emotion: " + String(emotion));
  }
  const { compass } = HMK_CHARACTER_DNA;
  const compassRot = frame * compass.rotationPerFrame;
  const sunPulse = 0.58 + 0.08 * Math.sin(frame * 0.06);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 34%, ${V34_PALETTE.warmWhite} 0%, ${V34_PALETTE.goldenCream} 46%, ${V34_PALETTE.warmHoney} 100%)`,
        overflow: "hidden",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <linearGradient id="v34Sunbeam" x1="0%" y1="0%" x2="85%" y2="85%">
            <stop offset="0%" stopColor={V34_PALETTE.warmWhite} stopOpacity={0.62} />
            <stop offset="52%" stopColor={V34_PALETTE.warmHoney} stopOpacity={0.22} />
            <stop offset="100%" stopColor={V34_PALETTE.sunlitOchre} stopOpacity={0} />
          </linearGradient>
          <radialGradient id="v34FloorGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={atmo.accent} stopOpacity={0.32} />
            <stop offset="70%" stopColor={V34_PALETTE.warmHoney} stopOpacity={0.1} />
            <stop offset="100%" stopColor={V34_PALETTE.goldenCream} stopOpacity={0} />
          </radialGradient>
        </defs>

        <g opacity={sunPulse}>
          <polygon points="0,0 500,0 1080,1180 1080,1740 0,660" fill="url(#v34Sunbeam)" />
          <polygon points="90,0 320,0 1080,1450 960,1620" fill="url(#v34Sunbeam)" opacity={0.45} />
        </g>

        <line
          x1={compass.centerX}
          y1={120}
          x2={compass.centerX}
          y2={1780}
          stroke="rgba(35, 26, 22, 0.06)"
          strokeWidth={1.5}
          strokeDasharray="8 10"
        />
        <line
          x1={90}
          y1={985}
          x2={990}
          y2={985}
          stroke="rgba(35, 26, 22, 0.07)"
          strokeWidth={1.5}
        />

        <g transform={`translate(${compass.centerX}, ${compass.centerY}) rotate(${compassRot})`}>
          <circle cx={0} cy={0} r={compass.outerRadiusPx} fill="none" stroke={atmo.ringStroke} strokeWidth={1.6} />
          <circle
            cx={0}
            cy={0}
            r={compass.innerRadiusPx}
            fill="none"
            stroke="rgba(35, 26, 22, 0.1)"
            strokeWidth={1.2}
            strokeDasharray="6 8"
          />
          {Array.from({ length: 24 }, (_, idx) => {
            const ang = (idx * 15 * Math.PI) / 180;
            const isMajor = idx % 6 === 0;
            const r1 = isMajor ? compass.innerRadiusPx - 17 : compass.innerRadiusPx - 5;
            const r2 = isMajor ? compass.outerRadiusPx + 16 : compass.outerRadiusPx;
            return (
              <line
                key={idx}
                x1={Math.cos(ang) * r1}
                y1={Math.sin(ang) * r1}
                x2={Math.cos(ang) * r2}
                y2={Math.sin(ang) * r2}
                stroke={isMajor ? "rgba(35, 26, 22, 0.25)" : "rgba(35, 26, 22, 0.12)"}
                strokeWidth={isMajor ? 2 : 1}
              />
            );
          })}
        </g>

        <ellipse cx={compass.centerX} cy={1125} rx={300} ry={58} fill="url(#v34FloorGlow)" />
        <ellipse
          cx={compass.centerX}
          cy={1125}
          rx={245}
          ry={38}
          fill="none"
          stroke="rgba(35, 26, 22, 0.16)"
          strokeWidth={1.5}
        />

        {DUST_MOTES.map((m, idx) => {
          const dx = Math.sin(frame * 0.018 + m.seed) * 18;
          const dy = Math.cos(frame * 0.014 + m.seed * 0.7) * 24 - ((frame * 0.25) % 90);
          const op = interpolate(Math.sin(frame * 0.04 + m.seed), [-1, 1], [0.2, 0.65]);
          return (
            <circle
              key={idx}
              cx={m.baseX + dx}
              cy={((m.baseY + dy + 1920) % 1620) + 140}
              r={m.r}
              fill={V34_PALETTE.sunlitOchre}
              opacity={op}
            />
          );
        })}
      </svg>

      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `radial-gradient(ellipse at 50% 44%, rgba(${atmo.washRgb}, ${atmo.washOpacity}) 0%, transparent 62%, rgba(35, 26, 22, 0.18) 100%)`,
        }}
      />
      {children}
    </AbsoluteFill>
  );
};

import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { ActorEmotion, ActorV2Keyframe } from "./HmkActorRigV2";

export interface CameraCut {
  startFrame: number;
  endFrame: number;
  zoomFrom: number;
  zoomTo: number;
  panXFrom?: number;
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  tiltDeg?: number;
  glassWallGap?: number; // px from center; omit or >= 700 for clean open void
}

export interface HmkSceneStageV2Props {
  cameraCuts: CameraCut[];
  actorKeyframes: ActorV2Keyframe[];
  backgroundLayer?: React.ReactNode; // For Depth-Layered Text behind actor
  children?: React.ReactNode;
}

const LIGHT_MAP: Record<
  ActorEmotion,
  { eventRgb: string; eventOpacity: number; ambientRgb: string }
> = {
  neutral: {
    eventRgb: "148, 163, 184", // Minimal cool slate with deep cosmic spotlight
    eventOpacity: 0.14,
    ambientRgb: "10, 16, 28",
  },
  depressed: {
    eventRgb: "37, 99, 235", // Deep emotional blue
    eventOpacity: 0.24,
    ambientRgb: "8, 18, 44", // Dark cold abyss
  },
  numb: {
    eventRgb: "14, 165, 233", // Frost cyan-blue
    eventOpacity: 0.16,
    ambientRgb: "6, 15, 32",
  },
  anxious: {
    eventRgb: "245, 158, 11", // Anxiety = Yellow/Amber!
    eventOpacity: 0.36,
    ambientRgb: "26, 18, 6",
  },
  angry: {
    eventRgb: "220, 38, 38",
    eventOpacity: 0.5,
    ambientRgb: "42, 10, 14",
  },
  explaining: {
    eventRgb: "245, 158, 11",
    eventOpacity: 0.32,
    ambientRgb: "20, 27, 45",
  },
  clarity: {
    eventRgb: "251, 191, 36",
    eventOpacity: 0.5,
    ambientRgb: "26, 32, 46",
  },
};

function getEmotion(frame: number, keyframes: ActorV2Keyframe[]): ActorEmotion {
  const sorted = [...keyframes].sort((a, b) => a.frame - b.frame);
  let active: ActorEmotion = sorted[0]?.emotion ?? "neutral";
  for (const kf of sorted) {
    if (frame >= kf.frame) active = kf.emotion;
  }
  return active;
}

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: ((i * 193) % 980) + 50,
  y: ((i * 317) % 1700) + 110,
  size: 2.2 + (i % 4) * 1.2,
  speedY: 0.35 + (i % 5) * 0.2,
  phase: i * 0.85,
}));

export const HmkSceneStageV2: React.FC<HmkSceneStageV2Props> = ({
  cameraCuts,
  actorKeyframes,
  backgroundLayer,
  children,
}) => {
  const frame = useCurrentFrame();
  const emotion = getEmotion(frame, actorKeyframes);
  const light = LIGHT_MAP[emotion];

  const cut =
    cameraCuts.find((c) => frame >= c.startFrame && frame < c.endFrame) ??
    cameraCuts[cameraCuts.length - 1];

  const span = Math.max(1, cut.endFrame - cut.startFrame);
  const t = interpolate(frame - cut.startFrame, [0, span], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  const zoom = cut.zoomFrom + (cut.zoomTo - cut.zoomFrom) * t;
  const panX =
    (cut.panXFrom ?? 0) + ((cut.panXTo ?? 0) - (cut.panXFrom ?? 0)) * t;
  const panY =
    (cut.panYFrom ?? 0) + ((cut.panYTo ?? 0) - (cut.panYFrom ?? 0)) * t;
  const tilt = cut.tiltDeg ?? 0;

  const showGlassWalls =
    cut.glassWallGap !== undefined && cut.glassWallGap < 500;
  const wallGap = cut.glassWallGap ?? 900;
  const wallOpacity =
    emotion === "clarity" ? 0.14 : emotion === "anxious" || emotion === "angry" ? 0.56 : 0.3;
  const pulse =
    emotion === "anxious" || emotion === "angry"
      ? 0.08 * Math.sin(frame * 0.55)
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#04060A", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `translate(${panX}px, ${panY}px) scale(${zoom}) rotate(${tilt}deg)`,
          transformOrigin: "50% 42%",
        }}
      >
        {/* Restored Cosmic Compass & Top-Right Volumetric Spotlight Atmosphere (Zero human silhouettes!) */}
        <Img
          src={staticFile("compass_atmosphere_v23.jpg")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.52,
            mixBlendMode: "screen",
            pointerEvents: "none",
          }}
        />
        {/* Clean Procedural Compass Grid */}
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, opacity: 0.14, pointerEvents: "none" }}
        >
          <g transform={`translate(540, 465) rotate(${frame * 0.06})`}>
            <circle cx="0" cy="0" r="360" fill="none" stroke={`rgb(${light.eventRgb})`} strokeWidth="1" strokeDasharray="4 14" />
            <circle cx="0" cy="0" r="490" fill="none" stroke="#94A3B8" strokeWidth="0.8" strokeDasharray="12 24" />
            <line x1="-540" y1="0" x2="540" y2="0" stroke="#475569" strokeWidth="0.6" opacity="0.4" />
            <line x1="0" y1="-540" x2="0" y2="540" stroke="#475569" strokeWidth="0.6" opacity="0.4" />
          </g>
        </svg>

        {/* Ambient Wash */}
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at 50% 24%, rgba(${light.ambientRgb}, 0.72) 0%, rgba(4, 6, 10, 0.95) 72%, #04060A 100%)`,
          }}
        />

        {/* Event Bloom centered on Heart (y=465 -> ~24.2% or ~45% depending on framing) */}
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 28%, rgba(${light.eventRgb}, ${
              light.eventOpacity + pulse
            }) 0%, rgba(${light.eventRgb}, ${(light.eventOpacity + pulse) * 0.28}) 28%, transparent 62%)`,
            mixBlendMode: "screen",
          }}
        />

        {/* Depth-Layered Typography / Props Behind Actor */}
        {backgroundLayer && <AbsoluteFill>{backgroundLayer}</AbsoluteFill>}

        {/* Reactive Floor Ripple centered under x=540 */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 830,
            width: emotion === "clarity" ? 860 : 580,
            height: 110,
            transform: "translateX(-50%)",
            borderRadius: "50%",
            border:
              emotion === "anxious" || emotion === "angry"
                ? `2px solid rgba(239, 68, 68, ${0.42 + pulse * 2})`
                : emotion === "depressed" || emotion === "numb"
                ? `1.5px solid rgba(${light.eventRgb}, 0.35)`
                : emotion === "clarity"
                ? "2px solid rgba(251, 191, 36, 0.5)"
                : "1px solid rgba(148, 163, 184, 0.2)",
            boxShadow:
              emotion === "anxious" || emotion === "angry"
                ? "0 0 36px rgba(239, 68, 68, 0.3)"
                : emotion === "depressed"
                ? "0 0 40px rgba(37, 99, 235, 0.25)"
                : emotion === "clarity"
                ? "0 0 60px rgba(251, 191, 36, 0.3)"
                : "none",
          }}
        />

        {/* Optional Glassmorphic Corridor Walls */}
        {showGlassWalls && (
          <>
            <div
              style={{
                position: "absolute",
                top: 220,
                bottom: 220,
                left: 540 - wallGap - 220,
                width: 220,
                borderRadius: 28,
                background:
                  "linear-gradient(90deg, rgba(15,23,42,0.12) 0%, rgba(148,163,184,0.14) 100%)",
                borderRight: `2px solid rgba(${light.eventRgb}, ${wallOpacity})`,
                boxShadow: `12px 0 38px rgba(${light.eventRgb}, ${wallOpacity * 0.35})`,
                opacity: wallOpacity,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 220,
                bottom: 220,
                left: 540 + wallGap,
                width: 220,
                borderRadius: 28,
                background:
                  "linear-gradient(270deg, rgba(15,23,42,0.12) 0%, rgba(148,163,184,0.14) 100%)",
                borderLeft: `2px solid rgba(${light.eventRgb}, ${wallOpacity})`,
                boxShadow: `-12px 0 38px rgba(${light.eventRgb}, ${wallOpacity * 0.35})`,
                opacity: wallOpacity,
              }}
            />
          </>
        )}

        {/* Foreground Actor & Visual Props */}
        <AbsoluteFill>{children}</AbsoluteFill>

        {/* Depth Dust Particles */}
        <AbsoluteFill style={{ pointerEvents: "none" }}>
          {PARTICLES.map((p) => {
            const dir = emotion === "depressed" || emotion === "numb" ? 1 : -1;
            const py = (p.y + dir * frame * p.speedY + 1920) % 1920;
            const px = p.x + Math.sin(frame * 0.045 + p.phase) * 16;
            return (
              <div
                key={p.id}
                style={{
                  position: "absolute",
                  left: px,
                  top: py,
                  width: p.size,
                  height: p.size,
                  borderRadius: "50%",
                  backgroundColor:
                    emotion === "anxious" || emotion === "angry"
                      ? "#FCA5A5"
                      : emotion === "depressed" || emotion === "numb"
                      ? "#93C5FD"
                      : emotion === "clarity"
                      ? "#FDE68A"
                      : "#CBD5E1",
                  opacity: 0.25,
                }}
              />
            );
          })}
        </AbsoluteFill>
      </AbsoluteFill>

      {/* Vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(circle at 50% 50%, transparent 44%, rgba(2, 4, 8, 0.82) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

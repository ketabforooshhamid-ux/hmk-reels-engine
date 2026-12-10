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
  glassWallGap?: number; // px from center; smaller = claustrophobic cage
}

export interface HmkSceneStageV2Props {
  cameraCuts: CameraCut[];
  actorKeyframes: ActorV2Keyframe[];
  backgroundLayer?: React.ReactNode; // For Depth-Layered Text behind actor!
  children?: React.ReactNode;
}

const LIGHT_MAP: Record<
  ActorEmotion,
  { eventRgb: string; eventOpacity: number; ambientRgb: string }
> = {
  depressed: { eventRgb: "71, 85, 105", eventOpacity: 0.22, ambientRgb: "15, 23, 42" },
  anxious: { eventRgb: "239, 68, 68", eventOpacity: 0.46, ambientRgb: "35, 12, 18" },
  explaining: { eventRgb: "245, 158, 11", eventOpacity: 0.34, ambientRgb: "20, 27, 45" },
  clarity: { eventRgb: "251, 191, 36", eventOpacity: 0.52, ambientRgb: "26, 32, 46" },
};

function getEmotion(frame: number, keyframes: ActorV2Keyframe[]): ActorEmotion {
  const sorted = [...keyframes].sort((a, b) => a.frame - b.frame);
  let active: ActorEmotion = sorted[0]?.emotion ?? "explaining";
  for (const kf of sorted) {
    if (frame >= kf.frame) active = kf.emotion;
  }
  return active;
}

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: ((i * 193) % 980) + 50,
  y: ((i * 317) % 1700) + 110,
  size: 2.5 + (i % 4) * 1.4,
  speedY: 0.4 + (i % 5) * 0.22,
  phase: i * 0.85,
}));

export const HmkSceneStageV2: React.FC<HmkSceneStageV2Props> = ({
  cameraCuts,
  actorKeyframes: ActorV2Keyframe[],
  backgroundLayer,
  children,
}) => {
  const frame = useCurrentFrame();
  const emotion = getEmotion(frame, actorKeyframes);
  const light = LIGHT_MAP[emotion];

  // Active hard-cut camera segment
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
  const panX = (cut.panXFrom ?? 0) + ((cut.panXTo ?? 0) - (cut.panXFrom ?? 0)) * t;
  const panY = (cut.panYFrom ?? 0) + ((cut.panYTo ?? 0) - (cut.panYFrom ?? 0)) * t;
  const tilt = cut.tiltDeg ?? 0;

  // Reactive Glassmorphic Cage Walls
  const wallGap = cut.glassWallGap ?? (emotion === "anxious" ? 190 : emotion === "clarity" ? 560 : 380);
  const wallOpacity = emotion === "clarity" ? 0.14 : emotion === "anxious" ? 0.62 : 0.34;
  const pulse = emotion === "anxious" ? 0.09 * Math.sin(frame * 0.55) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#04060A", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `translate(${panX}px, ${panY}px) scale(${zoom}) rotate(${tilt}deg)`,
          transformOrigin: "50% 52%",
        }}
      >
        {/* Hybrid Compass Texture */}
        <AbsoluteFill
          style={{
            opacity: 0.2,
            transform: `scale(1.18) rotate(${frame * 0.05}deg)`,
            filter: "contrast(1.15) saturate(0.8)",
          }}
        >
          <Img
            src={staticFile("assets/compass_base.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </AbsoluteFill>

        {/* Ambient Wash */}
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at 50% 24%, rgba(${light.ambientRgb}, 0.74) 0%, rgba(4, 6, 10, 0.94) 74%, #04060A 100%)`0,
          }}
        />

        {/* Event Bloom */}
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 53%, rgba(${light.eventRgb}, $t
              light.eventOpacity + pulse
            }) 0%, rgba(${light.eventRgb}, ${(light.eventOpacity + pulse) * 0.3}) 30%, transparent 65%)`,
            mixBlendMode: "screen",
          }}
        />

        {/* Depth-Layered Typography / Props Behind Actor */}
        {backgroundLayer && <AbsoluteFill>{backgroundLayer}</AbsoluteFill>}

        {/* Reactive Floor Ripples (Crimson cracks on anxiety / Gold bloom on clarity) */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 240,
            width: emotion === "clarity" ? 900 : 620,
            height: 120,
            transform: "translateX(-50%)",
            borderRadius: "50%",
            border:
              emotion === "anxious"
                ? `2px solid rgba(239, 68, 68, ${ 0.45 + pulse * 2})`
                : emotion === "clarity"
                ? "2px solid rgba(251, 191, 36, 0.55)"
                : "1px solid rgba(148, 163, 184, 0.2)",
            boxShadow:
              emotion === "anxious"
                ? "0 0 40px rgba(239, 68, 68, 0.35)"
                : emotion === "clarity"
                ? "0 0 65px rgba(251, 191, 36, 0.35)"
                : "none",
          }}
        />

        {/* Reactive Glassmorphic Corridor Walls */}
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

        {/* Foreground Actor & Visual Props */}
        <AbsoluteFill>{children}</AbsoluteFill>

        {/* Depth Dust Particles */}
        <AbsoluteFill style={{ pointerEvents: "none" }}>
          {PARTICLES.map((p) => {
            const py = (p.y - frame * p.speedY + 1920) % 1920;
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
                    emotion === "anxious"
                      ? "#FCA5A5"
                      : emotion === "clarity"
                      ? "#FDE68A"
                      : "#CBD5E1",
                  opacity: 0.28,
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
            "radial-gradient(circle at 50% 50%, transparent 46%, rgba(2, 4, 8, 0.78) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

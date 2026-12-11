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
  blurBackdropPx?: number; // V2.5/2.6 shallow Depth-of-Field blur on compass/backdrop
  hardCut?: boolean; // V2.5/2.6 instant snap cut (no easing)
}

/**
 * Narrative Cinematography Presets (Story-Driven Camera Grammar V2.6):
 * Every camera move must serve the psychological beat, never random zoom.
 */
export const NARRATIVE_CAMERA = {
  /** 0-3s Hook: Steady intimate lock on heart & brow in dark void with soft DOF */
  hookLock: (startFrame: number, endFrame: number): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 1.04,
    zoomTo: 1.08,
    panYFrom: -8,
    panYTo: -4,
    tiltDeg: 0,
    blurBackdropPx: 1.6,
  }),
  /** Downcast / Depressed: Slow downward weight & subtle isolation push */
  downcastWeight: (startFrame: number, endFrame: number): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 1.02,
    zoomTo: 1.08,
    panYFrom: 0,
    panYTo: 22,
    tiltDeg: 0.6,
    blurBackdropPx: 1.2,
  }),
  /** V2.6 Over-the-Shoulder toward Corner Prop: frames actor + external prop together */
  overShoulderProp: (
    startFrame: number,
    endFrame: number,
    propSide: "left" | "right" = "right"
  ): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 1.15,
    zoomTo: 1.2,
    panXFrom: propSide === "right" ? -85 : 85,
    panXTo: propSide === "right" ? -108 : 108,
    panYFrom: -14,
    panYTo: -22,
    tiltDeg: propSide === "right" ? 0.7 : -0.7,
    blurBackdropPx: 3.6,
  }),
  /** Anxious / Pressure: Claustrophobic tight punch-in with Dutch tilt + shallow DOF */
  claustrophobicPressure: (startFrame: number, endFrame: number): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 1.12,
    zoomTo: 1.22,
    panYFrom: 6,
    panYTo: -22,
    tiltDeg: -1.4,
    blurBackdropPx: 3.2,
  }),
  /** Explaining / Reframing: Medium horizontal pan tracking actor turn & hand gestures */
  explainingPan: (startFrame: number, endFrame: number, dir: 1 | -1 = 1): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 1.08,
    zoomTo: 1.03,
    panXFrom: -18 * dir,
    panXTo: 18 * dir,
    panYFrom: -6,
    panYTo: 0,
    tiltDeg: 0.4 * dir,
    blurBackdropPx: 1.0,
  }),
  /** Clarity / Release: Wide pull-back opening negative space around the actor */
  clarityRelease: (startFrame: number, endFrame: number): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 1.02,
    zoomTo: 0.94,
    panXFrom: 0,
    panXTo: 0,
    panYFrom: -4,
    panYTo: 12,
    tiltDeg: 0,
    glassWallGap: 800,
    blurBackdropPx: 0,
  }),
  /** V2.6 Low-Angle Release: Heroic grounded upward framing for moments of boundary/power */
  lowAngleRelease: (startFrame: number, endFrame: number): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 0.99,
    zoomTo: 0.91,
    panXFrom: 0,
    panXTo: 0,
    panYFrom: -28,
    panYTo: -46,
    tiltDeg: 0,
    glassWallGap: 850,
    blurBackdropPx: 0,
  }),
};

export interface SceneLightSource {
  x: number;
  y: number;
  color: string; // hex e.g. "#EF4444"
  intensity: number; // 0..1
  radius?: number;
}

export interface HmkSceneStageV2Props {
  cameraCuts: CameraCut[];
  actorKeyframes: ActorV2Keyframe[];
  backgroundLayer?: React.ReactNode; // For Depth-Layered Text behind actor
  showCompassBackdrop?: boolean;
  lightSources?: SceneLightSource[];
  children?: React.ReactNode;
}

const LIGHT_MAP: Record<
  ActorEmotion,
  { eventRgb: string; eventOpacity: number; ambientRgb: string }
> = {
  neutral: {
    eventRgb: "245, 158, 11", // V2.6: Warm candle-yellow environmental reflection
    eventOpacity: 0.24,
    ambientRgb: "22, 16, 10",
  },
  depressed: {
    eventRgb: "37, 99, 235", // Deep emotional blue (ONLY for genuine depression)
    eventOpacity: 0.22,
    ambientRgb: "8, 18, 44",
  },
  numb: {
    eventRgb: "14, 165, 233", // Frost cyan-blue
    eventOpacity: 0.15,
    ambientRgb: "6, 15, 32",
  },
  anxious: {
    eventRgb: "239, 68, 68", // Anxiety = Rich Crimson Wash
    eventOpacity: 0.56,
    ambientRgb: "56, 16, 20",
  },
  angry: {
    eventRgb: "220, 38, 38", // Anger = Deep Red
    eventOpacity: 0.5,
    ambientRgb: "42, 10, 14",
  },
  explaining: {
    eventRgb: "251, 191, 36", // Explaining/Understanding = Warm Yellow/Gold
    eventOpacity: 0.44,
    ambientRgb: "40, 30, 12",
  },
  clarity: {
    eventRgb: "251, 191, 36", // Calm & Clarity = Bright Yellow/Gold
    eventOpacity: 0.56,
    ambientRgb: "48, 36, 14",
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

const PARTICLES = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  x: ((i * 193) % 980) + 50,
  y: ((i * 317) % 1700) + 110,
  size: 2.4 + (i % 4) * 1.3,
  speedY: 0.35 + (i % 5) * 0.2,
  phase: i * 0.85,
}));

export const HmkSceneStageV2: React.FC<HmkSceneStageV2Props> = ({
  cameraCuts,
  actorKeyframes,
  backgroundLayer,
  showCompassBackdrop = true,
  lightSources = [],
  children,
}) => {
  const frame = useCurrentFrame();
  const emotion = getEmotion(frame, actorKeyframes);
  const light = LIGHT_MAP[emotion];

  const cut =
    cameraCuts.find((c) => frame >= c.startFrame && frame < c.endFrame) ??
    cameraCuts[cameraCuts.length - 1];

  const span = Math.max(1, cut.endFrame - cut.startFrame);
  const t = cut.hardCut
    ? 1
    : interpolate(frame - cut.startFrame, [0, span], [0, 1], {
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
  const backdropBlur = cut.blurBackdropPx ?? 0;

  const showGlassWalls =
    cut.glassWallGap !== undefined && cut.glassWallGap < 500;
  const wallGap = cut.glassWallGap ?? 900;
  const wallOpacity =
    emotion === "clarity" ? 0.14 : emotion === "anxious" || emotion === "angry" ? 0.56 : 0.3;

  // V2.6 Organic candle flicker & emotional pulse synced with heart
  const candleWave =
    0.58 +
    0.26 * Math.sin(frame * 0.16) +
    0.12 * Math.sin(frame * 0.41 + 1.3) +
    0.06 * Math.cos(frame * 0.73);
  const pulse =
    emotion === "anxious" || emotion === "angry"
      ? 0.09 * Math.sin(frame * 0.55)
      : (candleWave - 0.58) * 0.22;

  // V2.8 Brand Hook Signature: 0-2.5s subtle compass iris alignment
  const hookSigRot = interpolate(frame, [0, 75], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const isAnxiousOrAngry = emotion === "anxious" || emotion === "angry";
  const isClarityOrExplain = emotion === "clarity" || emotion === "explaining";
  const hookSigOpacity = isAnxiousOrAngry
    ? 0.56 + 0.10 * Math.sin(frame * 0.35)
    : isClarityOrExplain
    ? 0.62
    : interpolate(frame, [0, 20, 75, 95], [0.36, 0.54, 0.44, 0.38], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const compassJitter = isAnxiousOrAngry ? Math.sin(frame * 0.42) * 14 + Math.cos(frame * 0.9) * 5 : 0;
  const compassRot = (isClarityOrExplain ? frame * 0.08 : frame * 0.14) + hookSigRot + compassJitter;
  const counterCompassRot = -frame * 0.11 - hookSigRot * 0.7;
  const needleRot = isAnxiousOrAngry
    ? Math.sin(frame * 0.55) * 32 + Math.cos(frame * 1.1) * 12
    : isClarityOrExplain
    ? 0
    : Math.sin(frame * 0.08) * 6;
  const compassScale = isAnxiousOrAngry
    ? 0.72 + Math.sin(frame * 0.28) * 0.025
    : emotion === "depressed" || emotion === "numb"
    ? 0.79
    : emotion === "clarity"
    ? 1.24
    : emotion === "explaining"
    ? 1.06
    : 0.94;
  const vignetteRadius =
    emotion === "anxious" || emotion === "angry"
      ? 38 + Math.sin(frame * 0.55) * 2
      : emotion === "clarity"
      ? 52
      : 44;

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `translate(${panX}px, ${panY}px) scale(${zoom}) rotate(${tilt}deg)`,
          transformOrigin: "50% 42%",
        }}
      >
        {/* Depth-of-Field Background Stack with 0.58x Depth Parallax */}
        <AbsoluteFill
          style={{
            opacity: backdropBlur > 2 ? 0.72 : 1,
            transform: `translate(${-panX * 0.42}px, ${-panY * 0.42}px)`,
            pointerEvents: "none",
          }}
        >
          {/* V1 3D Orbital Compass Backdrop */}
          {showCompassBackdrop && (
            <AbsoluteFill
              style={{
                opacity: isClarityOrExplain ? 0.46 : isAnxiousOrAngry ? 0.36 : 0.34,
                transform: `scale(${isAnxiousOrAngry ? 1.21 + Math.sin(frame * 0.32) * 0.025 : 1.18}) rotate(${compassRot * 0.65}deg)`,
                filter: "contrast(1.22) saturate(0.95)",
              }}
            >
              <Img
                src={staticFile("assets/compass_base.jpg")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </AbsoluteFill>
          )}

          {/* V2.3 Top-Right Cosmic Spotlight Layer */}
          <Img
            src={staticFile("compass_atmosphere_v23.jpg")}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.24,
              mixBlendMode: "screen",
            }}
          />

          {/* V2.9.2 Dynamic Multi-Ring Procedural Compasses */}
          <svg
            width={1080}
            height={1920}
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0, opacity: hookSigOpacity }}
          >
            <g transform={`translate(540, 620) scale(${compassScale}) rotate(${compassRot})`}>
              <circle cx="0" cy="0" r="350" fill="none" stroke={`rgb(${light.eventRgb})`} strokeWidth="2.0" strokeDasharray="6 10" opacity="0.85" />
              <circle cx="0" cy="0" r="430" fill="none" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="16 14" opacity="0.6" />
              {Array.from({ length: 36 }).map((_, idx) => {
                const deg = idx * 10;
                const isMajor = idx % 9 === 0;
                const rIn = isMajor ? 332 : 342;
                const rOut = isMajor ? 368 : 356;
                return (
                  <line
                    key={idx}
                    x1={0}
                    y1={-rIn}
                    x2={0}
                    y2={-rOut}
                    stroke={isMajor ? `rgb(${light.eventRgb})` : "#94A3B8"}
                    strokeWidth={isMajor ? 2.6 : 1.1}
                    opacity={isMajor ? 0.92 : 0.55}
                    transform={`rotate(${deg})`}
                  />
                );
              })}
              {/* Cardinal N/E/S/W diamonds */}
              {[0, 90, 180, 270].map((deg) => (
                <polygon
                  key={deg}
                  points="0,-384 7,-372 0,-360 -7,-372"
                  fill={`rgb(${light.eventRgb})`}
                  opacity="0.9"
                  transform={`rotate(${deg})`}
                />
              ))}
              <line x1="-540" y1="0" x2="540" y2="0" stroke="#64748B" strokeWidth="0.9" opacity="0.45" />
              <line x1="0" y1="-540" x2="0" y2="540" stroke="#64748B" strokeWidth="0.9" opacity="0.45" />
            </g>

            {/* Counter-rotating outer compass ring */}
            <g transform={`translate(540, 620) scale(${compassScale}) rotate(${counterCompassRot})`}>
              <circle cx="0" cy="0" r="520" fill="none" stroke={`rgb(${light.eventRgb})`} strokeWidth="1.5" strokeDasharray="20 18" opacity="0.45" />
              <circle cx="0" cy="0" r="245" fill="none" stroke="#E2E8F0" strokeWidth="1.2" strokeDasharray="3 9" opacity="0.45" />
            </g>

            {/* Reactive inner compass needle (jitters on anxiety, locks north on clarity) */}
            <g transform={`translate(540, 620) scale(${compassScale}) rotate(${needleRot})`}>
              <polygon points="0,-290 6,-240 0,-252 -6,-240" fill={`rgb(${light.eventRgb})`} opacity="0.85" />
              <polygon points="0,290 5,240 0,252 -5,240" fill="#94A3B8" opacity="0.55" />
            </g>
          </svg>
        </AbsoluteFill>

        {/* Ambient Environmental Wash (60%+ dark void preserved) */}
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at 50% 25%, rgba(${light.ambientRgb}, 0.72) 0%, rgba(5, 7, 11, 0.92) 72%, #05070B 100%)`,
          }}
        />

        {/* V2.6 Overhead Volumetric Cone with subtle 12% emotion tint */}
        <AbsoluteFill
          style={{
            background: `conic-gradient(from 168deg at 50% -8%, rgba(${light.eventRgb}, 0.08) 0deg, rgba(226, 232, 240, 0.10) 10deg, rgba(226, 232, 240, 0.02) 26deg, transparent 48deg, transparent 312deg, rgba(226, 232, 240, 0.02) 334deg, rgba(${light.eventRgb}, 0.08) 360deg)`,
            mixBlendMode: "screen",
            pointerEvents: "none",
          }}
        />

        {/* V2.6 Environmental Heart Bloom & Stage Bounce */}
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 42%, rgba(${light.eventRgb}, ${
              Math.max(0.08, light.eventOpacity + pulse)
            }) 0%, rgba(${light.eventRgb}, ${Math.max(0.04, (light.eventOpacity + pulse) * 0.42)}) 38%, transparent 76%)`,
            mixBlendMode: "screen",
            pointerEvents: "none",
          }}
        />

        {/* Depth-Layered Typography / Props Behind Actor */}
        {backgroundLayer && <AbsoluteFill>{backgroundLayer}</AbsoluteFill>}

        {/* V2.6 Floor Pool: Heart Light Reflection on Stage Floor */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 845,
            width: emotion === "clarity" ? 760 : 480,
            height: 92,
            transform: "translateX(-50%)",
            borderRadius: "50%",
            background: `radial-gradient(ellipse at center, rgba(${light.eventRgb}, ${
              Math.max(0.08, (light.eventOpacity + pulse) * 0.55)
            }) 0%, transparent 72%)`,
            mixBlendMode: "screen",
            pointerEvents: "none",
          }}
        />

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
                ? `2px solid rgba(239, 68, 68, ${0.46 + pulse * 2})`
                : emotion === "depressed" || emotion === "numb"
                ? `1.5px solid rgba(${light.eventRgb}, 0.38)`
                : emotion === "clarity" || emotion === "explaining"
                ? "2px solid rgba(251, 191, 36, 0.52)"
                : `1.2px solid rgba(245, 158, 11, ${0.22 + Math.max(0, pulse)})`,
            boxShadow:
              emotion === "anxious" || emotion === "angry"
                ? "0 0 36px rgba(239, 68, 68, 0.35)"
                : emotion === "depressed"
                ? "0 0 40px rgba(37, 99, 235, 0.28)"
                : emotion === "clarity" || emotion === "explaining"
                ? "0 0 60px rgba(251, 191, 36, 0.32)"
                : "0 0 28px rgba(245, 158, 11, 0.16)",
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

        {/* Dynamic Light & Cast Shadow Propagation from Active Scene Elements */}
        {lightSources.map((ls, i) => {
          const r = ls.radius ?? 460;
          const dx = 540 - ls.x;
          const shadowX = 540 + dx * 0.32;
          const alpha = Math.max(0, Math.min(0.45, ls.intensity * 0.34));
          return (
            <React.Fragment key={i}>
              <div
                style={{
                  position: "absolute",
                  left: ls.x - r,
                  top: ls.y - r,
                  width: r * 2,
                  height: r * 2,
                  borderRadius: "50%",
                  background: `radial-gradient(circle, ${ls.color} 0%, transparent 70%)`,
                  opacity: alpha,
                  mixBlendMode: "screen",
                  pointerEvents: "none",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: shadowX - 180,
                  bottom: 825,
                  width: 360,
                  height: 68,
                  borderRadius: "50%",
                  background: "radial-gradient(ellipse, rgba(2,4,8,0.82) 0%, transparent 72%)",
                  opacity: Math.min(0.75, ls.intensity * 0.65),
                  pointerEvents: "none",
                }}
              />
            </React.Fragment>
          );
        })}

        {/* Foreground Actor & Visual Props */}
        <AbsoluteFill>{children}</AbsoluteFill>

        {/* V1 Luminous Depth Dust Particles */}
        <AbsoluteFill style={{ pointerEvents: "none" }}>
          {PARTICLES.map((p) => {
            const dir = emotion === "depressed" || emotion === "numb" ? 1 : -1;
            const py = (p.y + dir * frame * p.speedY + 1920) % 1920;
            const px = p.x + Math.sin(frame * 0.045 + p.phase) * 16;
            const op = 0.22 + 0.22 * Math.sin(frame * 0.07 + p.phase);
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
                      : emotion === "clarity" || emotion === "explaining"
                      ? "#FDE68A"
                      : p.id % 3 === 0
                      ? "#FDE68A"
                      : "#CBD5E1",
                  opacity: Math.max(0.08, op),
                  
                }}
              />
            );
          })}
        </AbsoluteFill>
      </AbsoluteFill>

      {/* Breathing Mood Vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background: `radial-gradient(circle at 50% 50%, transparent ${vignetteRadius}%, rgba(2, 4, 8, 0.84) 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};

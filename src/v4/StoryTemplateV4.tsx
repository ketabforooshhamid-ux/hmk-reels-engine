import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EpisodeV4, ShotV4 } from "./schema";
import { RiggedHeroV4 } from "./RiggedHeroV4";
import { HMK_V4_PALETTE } from "./palette";
import { KineticStatPopup, type KineticStatPopupProps } from "./components";

const ACCENT_MAP = {
  gold: HMK_V4_PALETTE.gold,
  coral: HMK_V4_PALETTE.coral,
  teal: HMK_V4_PALETTE.teal,
} as const;

const TopDownScene: React.FC<{
  shot: ShotV4;
  localFrame: number;
  fps: number;
  accentColor: string;
}> = ({ shot, localFrame, fps, accentColor }) => {
  const pulse = Math.sin((localFrame / fps) * 3.0) * 8;
  const radius = interpolate(
    spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 110 } }),
    [0, 1],
    [120, 260]
  );

  return (
    <svg width="1080" height="1200" viewBox="0 0 1080 1200">
      {/* Subtle architectural floor grid */}
      <rect width="1080" height="1200" fill="transparent" />
      {[200, 400, 600, 800, 1000].map((y) => (
        <line
          key={`h-${y}`}
          x1={80}
          y1={y}
          x2={1000}
          y2={y}
          stroke="rgba(30,36,48,0.06)"
          strokeWidth={2}
        />
      ))}

      {/* Boundary / Distance Circle */}
      <circle
        cx={540}
        cy={600}
        r={radius + pulse * 0.4}
        fill={`${accentColor}14`}
        stroke={accentColor}
        strokeWidth={6}
        strokeDasharray="18 12"
      />

      {/* Distance Ruler */}
      <line x1={320} y1={600} x2={760} y2={600} stroke={HMK_V4_PALETTE.ink} strokeWidth={4} />
      <polygon points="320,600 342,588 342,612" fill={HMK_V4_PALETTE.ink} />
      <polygon points="760,600 738,588 738,612" fill={HMK_V4_PALETTE.ink} />

      {shot.propLabel && (
        <g transform="translate(540, 540)">
          <rect x={-140} y={-28} width={280} height={54} rx={27} fill={HMK_V4_PALETTE.ink} />
          <text
            x={0}
            y={8}
            textAnchor="middle"
            fill="#FFF9F0"
            fontSize={30}
            fontWeight={800}
            fontFamily="Vazirmatn, Tahoma, sans-serif"
          >
            {shot.propLabel}
          </text>
        </g>
      )}

      {/* Hero top-down silhouette */}
      <g transform="translate(300, 600)">
        <circle r={68} fill="#243044" />
        <circle r={42} fill="#F1C7A3" />
        <circle cx={-12} cy={-8} r={10} fill={HMK_V4_PALETTE.gold} opacity={0.9} />
        <text
          y={112}
          textAnchor="middle"
          fill={HMK_V4_PALETTE.ink}
          fontSize={30}
          fontWeight={800}
          fontFamily="Vazirmatn, Tahoma, sans-serif"
        >
          من
        </text>
      </g>

      {/* Partner top-down silhouette */}
      <g transform="translate(780, 600)">
        <circle r={64} fill="#5D6978" />
        <circle r={39} fill="#E5B996" />
        <text
          y={112}
          textAnchor="middle"
          fill={HMK_V4_PALETTE.inkMuted}
          fontSize={30}
          fontWeight={700}
          fontFamily="Vazirmatn, Tahoma, sans-serif"
        >
          سکوت
        </text>
      </g>
    </svg>
  );
};

const ScenePropOverlay: React.FC<{
  shot: ShotV4;
  localFrame: number;
  fps: number;
  accentColor: string;
}> = ({ shot, localFrame, fps, accentColor }) => {
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  if (shot.prop === "glass_wall") {
    return (
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "12%",
          bottom: "10%",
          width: 18,
          marginLeft: -9,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.85), rgba(148,163,184,0.35), rgba(255,255,255,0.80))",
          border: "2px solid rgba(255,255,255,0.9)",
          boxShadow: "0 0 36px rgba(14,165,233,0.35)",
          borderRadius: 12,
          transform: `scaleY(${enter})`,
        }}
      >
        {shot.propLabel && (
          <div
            style={{
              position: "absolute",
              top: 28,
              left: "50%",
              transform: "translateX(-50%)",
              whiteSpace: "nowrap",
              background: HMK_V4_PALETTE.ink,
              color: "#FFF9F0",
              padding: "10px 26px",
              borderRadius: 999,
              fontSize: 30,
              fontWeight: 800,
              fontFamily: "Vazirmatn, Tahoma, sans-serif",
            }}
          >
            {shot.propLabel}
          </div>
        )}
      </div>
    );
  }

  if (shot.prop === "distance_ruler") {
    return (
      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 210,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scaleX(${enter})`,
        }}
      >
        <div
          style={{
            background: HMK_V4_PALETTE.ink,
            color: "#FFF9F0",
            padding: "8px 26px",
            borderRadius: 999,
            fontSize: 32,
            fontWeight: 800,
            marginBottom: 12,
            fontFamily: "Vazirmatn, Tahoma, sans-serif",
          }}
        >
          {shot.propLabel || "فاصله سکوت"}
        </div>
        <div
          style={{
            width: "100%",
            height: 6,
            background: accentColor,
            borderRadius: 999,
            position: "relative",
          }}
        />
      </div>
    );
  }

  if (shot.prop === "heavy_weight") {
    return (
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 220,
          transform: `translateX(-50%) translateY(${(1 - enter) * -90}px)`,
          background: "#1E2430",
          color: "#FFF9F0",
          padding: "20px 38px",
          borderRadius: 24,
          boxShadow: "0 20px 44px rgba(30,36,48,0.22)",
          fontSize: 36,
          fontWeight: 900,
          fontFamily: "Vazirmatn, Tahoma, sans-serif",
        }}
      >
        {shot.propLabel || "سنگینی سکوت"}
      </div>
    );
  }

  if (shot.prop === "clock_pulse") {
    const minutes = Math.min(5, Math.floor(1 + (localFrame / fps) * 2.1));
    return (
      <div
        style={{
          position: "absolute",
          top: 190,
          right: 88,
          background: "rgba(255,252,247,0.94)",
          border: `3px solid ${accentColor}`,
          borderRadius: 999,
          padding: "14px 30px",
          fontSize: 34,
          fontWeight: 900,
          color: HMK_V4_PALETTE.ink,
          boxShadow: HMK_V4_PALETTE.cardShadow,
          fontFamily: "Vazirmatn, Tahoma, sans-serif",
          transform: `scale(${enter})`,
        }}
      >
        {shot.propLabel || `${minutes} دقیقه گذشت...`}
      </div>
    );
  }

  if (shot.prop === "fridge_tea") {
    return (
      <div
        style={{
          position: "absolute",
          right: 76,
          top: 260,
          width: 210,
          height: 360,
          borderRadius: 24,
          background: "#E8EEF5",
          border: "4px solid #CBD5E1",
          boxShadow: "0 18px 36px rgba(30,36,48,0.12)",
          transform: `translateY(${(1 - enter) * 40}px)`,
        }}
      >
        <div
          style={{
            height: 118,
            borderBottom: "4px solid #CBD5E1",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 20,
              top: 38,
              width: 10,
              height: 44,
              borderRadius: 6,
              background: "#64748B",
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: 20,
            top: 148,
            width: 10,
            height: 82,
            borderRadius: 6,
            background: "#64748B",
          }}
        />
        {/* Warm tea cup icon */}
        <div
          style={{
            position: "absolute",
            left: -76,
            bottom: 24,
            background: HMK_V4_PALETTE.goldSoft,
            border: `3px solid ${HMK_V4_PALETTE.gold}`,
            borderRadius: 18,
            padding: "10px 18px",
            fontSize: 32,
          }}
        >
          ☕
        </div>
      </div>
    );
  }

  return null;
};

export type StoryTemplateV4Props = EpisodeV4 & {
  /** Optional Track B kinetic stat/chart popup overlay hook */
  statPopup?: Omit<KineticStatPopupProps, "placement">;
};

export const StoryTemplateV4: React.FC<StoryTemplateV4Props> = (episode) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  // Locate active shot + previous shot for smooth pose/transition blending
  const shotIndex = Math.max(
    0,
    episode.shots.findIndex((s) => currentSec >= s.startSec && currentSec < s.endSec)
  );
  const activeShot =
    shotIndex >= 0 ? episode.shots[shotIndex] : episode.shots[episode.shots.length - 1];
  const prevShot = shotIndex > 0 ? episode.shots[shotIndex - 1] : undefined;

  const shotStartFrame = Math.round(activeShot.startSec * fps);
  const shotEndFrame = Math.round(activeShot.endSec * fps);
  const localFrame = Math.max(0, frame - shotStartFrame);
  const shotLen = Math.max(1, shotEndFrame - shotStartFrame);

  const isCtaPhase = currentSec >= episode.totalSec - 3.2;
  const accentColor = ACCENT_MAP[activeShot.accent];

  // Enforce Samurai Benchmark character scale rules (>= 45%, hook >= 65%)
  const enforcedPct = Math.max(45, activeShot.heroHeightPct);
  const heroHeightPx = Math.round((1920 * enforcedPct) / 100);

  // Subtle living Ken Burns drift inside every shot (eliminates frozen frames)
  const driftZoom = interpolate(localFrame, [0, shotLen], [1.0, 1.055], {
    extrapolateRight: "clamp",
  });
  const driftX =
    activeShot.camera === "closeup"
      ? 0
      : interpolate(localFrame, [0, shotLen], [-14, 14], { extrapolateRight: "clamp" });

  // Soft cut flash / settle
  const cutPop = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 160 },
  });

  // Progress bar across top
  const progressPct = Math.min(100, (currentSec / episode.totalSec) * 100);

  return (
    <AbsoluteFill
      dir="rtl"
      style={{
        background: `linear-gradient(180deg, ${HMK_V4_PALETTE.bgTop} 0%, ${HMK_V4_PALETTE.bgBottom} 100%)`,
        fontFamily: "Vazirmatn, Tahoma, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Optional audio track when muxed inside Remotion */}
      {episode.audioFile && <Audio src={staticFile(episode.audioFile)} />}

      {/* Subtle Warm Editorial Dot Grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${HMK_V4_PALETTE.gridDot} 2px, transparent 2px)`,
          backgroundSize: "42px 42px",
          opacity: 0.9,
        }}
      />

      {/* Layered Atmospheric Editorial Depth (background parallax arches, daylight shafts, subtle dust motes) */}
      <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
        {/* Back architectural arch silhouettes (subtle parallax) */}
        <div
          style={{
            position: "absolute",
            top: 150,
            left: -60 + driftX * -0.45,
            width: 460,
            height: 1180,
            borderRadius: "240px 240px 0 0",
            background: "rgba(217, 164, 65, 0.065)",
            border: "1.5px solid rgba(30, 36, 48, 0.05)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 230,
            right: -80 + driftX * -0.3,
            width: 520,
            height: 1120,
            borderRadius: "260px 260px 0 0",
            background: "rgba(30, 36, 48, 0.035)",
            border: "1.5px solid rgba(30, 36, 48, 0.04)",
          }}
        />

        {/* Soft diagonal daylight shafts */}
        <div
          style={{
            position: "absolute",
            top: -120,
            right: 80 + driftX * 0.35,
            width: 240,
            height: 1650,
            background:
              "linear-gradient(180deg, rgba(255, 248, 224, 0.24) 0%, rgba(255, 248, 224, 0.04) 68%, transparent 100%)",
            transform: "rotate(-16deg)",
            transformOrigin: "top center",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -80,
            left: 140 + driftX * 0.2,
            width: 140,
            height: 1500,
            background:
              "linear-gradient(180deg, rgba(255, 248, 224, 0.16) 0%, rgba(255, 248, 224, 0.02) 65%, transparent 100%)",
            transform: "rotate(-14deg)",
            transformOrigin: "top center",
          }}
        />

        {/* Subtle drifting ambient particles */}
        {[
          { x: 140, baseY: 420, r: 5, s: 14, o: 0.22 },
          { x: 310, baseY: 680, r: 3.5, s: 10, o: 0.18 },
          { x: 520, baseY: 360, r: 4.5, s: 12, o: 0.16 },
          { x: 760, baseY: 590, r: 6, s: 16, o: 0.2 },
          { x: 910, baseY: 470, r: 4, s: 11, o: 0.18 },
          { x: 240, baseY: 1060, r: 4, s: 9, o: 0.15 },
          { x: 840, baseY: 980, r: 5, s: 13, o: 0.17 },
        ].map((p, idx) => {
          const py = p.baseY - ((currentSec * p.s + idx * 45) % 240);
          const px = p.x + Math.sin(currentSec * 0.7 + idx) * 14 + driftX * -0.2;
          return (
            <div
              key={`mote-${idx}`}
              style={{
                position: "absolute",
                left: px,
                top: py,
                width: p.r * 2,
                height: p.r * 2,
                borderRadius: "50%",
                background: idx % 2 === 0 ? HMK_V4_PALETTE.gold : HMK_V4_PALETTE.brass,
                opacity: p.o,
              }}
            />
          );
        })}

        {/* Grounded warm floor horizon band */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 410,
            background:
              "linear-gradient(180deg, rgba(217, 196, 169, 0.0) 0%, rgba(217, 196, 169, 0.34) 22%, rgba(206, 184, 156, 0.44) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 72,
            right: 72,
            bottom: 392,
            height: 2,
            background: "rgba(30, 36, 48, 0.07)",
          }}
        />
      </AbsoluteFill>

      {/* Top Story Progress Bar */}
      <div
        style={{
          position: "absolute",
          top: 58,
          left: 60,
          right: 60,
          height: 8,
          borderRadius: 999,
          background: "rgba(30,36,48,0.10)",
          overflow: "hidden",
          zIndex: 30,
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            background: accentColor,
            borderRadius: 999,
          }}
        />
      </div>

      {/* Subtle Topic Badge Top-Right */}
      {!isCtaPhase && (
        <div
          style={{
            position: "absolute",
            top: 90,
            right: 64,
            background: "rgba(255,252,247,0.88)",
            border: `2px solid ${HMK_V4_PALETTE.cardBorder}`,
            borderRadius: 999,
            padding: "10px 26px",
            fontSize: 28,
            fontWeight: 800,
            color: HMK_V4_PALETTE.ink,
            zIndex: 25,
          }}
        >
          {episode.topic}
        </div>
      )}

      {/* === MAIN ILLUSTRATED 4:5 STAGE === */}
      {!isCtaPhase ? (
        <AbsoluteFill
          style={{
            top: 120,
            bottom: 310,
            overflow: "hidden",
            transform: `scale(${driftZoom}) translateX(${driftX}px)`,
            transformOrigin: "50% 62%",
            opacity: interpolate(cutPop, [0, 1], [0.82, 1]),
          }}
        >
          <ScenePropOverlay
            shot={activeShot}
            localFrame={localFrame}
            fps={fps}
            accentColor={accentColor}
          />

          {activeShot.camera === "top_down" ? (
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%" }}>
              <TopDownScene
                shot={activeShot}
                localFrame={localFrame}
                fps={fps}
                accentColor={accentColor}
              />
            </div>
          ) : activeShot.camera === "two_shot" || activeShot.camera === "side_split" ? (
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                justifyContent: "center",
                gap: 64,
                alignItems: "flex-end",
                padding: "0 36px 110px 36px",
              }}
            >
              <RiggedHeroV4
                pose={activeShot.heroPose}
                previousPose={prevShot?.heroPose}
                shotLocalFrame={localFrame}
                globalFrame={frame}
                fps={fps}
                variant="hero"
                heightPx={Math.round(heroHeightPx * 0.72)}
                accentColor={accentColor}
              />
              <RiggedHeroV4
                pose={activeShot.partnerPose || "silent_turn"}
                previousPose={prevShot?.partnerPose}
                shotLocalFrame={localFrame}
                globalFrame={frame}
                fps={fps}
                variant="partner"
                heightPx={Math.round(heroHeightPx * 0.68)}
                accentColor="#94A3B8"
              />
            </div>
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                justifyContent: activeShot.camera === "over_shoulder" ? "flex-start" : "center",
                alignItems: "flex-end",
                paddingBottom: activeShot.camera === "closeup" ? 60 : 100,
                paddingLeft: activeShot.camera === "over_shoulder" ? 60 : 0,
              }}
            >
              <RiggedHeroV4
                pose={activeShot.heroPose}
                previousPose={prevShot?.heroPose}
                shotLocalFrame={localFrame}
                globalFrame={frame}
                fps={fps}
                variant="hero"
                heightPx={heroHeightPx}
                accentColor={accentColor}
              />
            </div>
          )}
        </AbsoluteFill>
      ) : (
        /* === CLEAN END CTA (Strictly after story ends) === */
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 80px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              background: HMK_V4_PALETTE.cardBg,
              border: `3px solid ${HMK_V4_PALETTE.gold}`,
              borderRadius: 42,
              padding: "64px 52px",
              boxShadow: HMK_V4_PALETTE.cardShadow,
              transform: `scale(${cutPop})`,
            }}
          >
            <div
              style={{
                fontSize: 48,
                fontWeight: 900,
                color: HMK_V4_PALETTE.ink,
                lineHeight: 1.45,
                marginBottom: 24,
              }}
            >
              {episode.ctaTitle}
            </div>
            <div
              style={{
                display: "inline-block",
                background: HMK_V4_PALETTE.ink,
                color: HMK_V4_PALETTE.gold,
                padding: "16px 40px",
                borderRadius: 999,
                fontSize: 38,
                fontWeight: 800,
                direction: "ltr",
              }}
            >
              {episode.ctaHandle}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Optional Track B Kinetic Stat / Chart Popup Integration Hook */}
      {!isCtaPhase && episode.statPopup && (
        <KineticStatPopup {...episode.statPopup} placement="top" />
      )}

      {/* === CLEAN 2-4 WORD BOTTOM SUBTITLE (Modeled on Samurai Reference) === */}
      {!isCtaPhase && activeShot.subtitle && (
        <div
          style={{
            position: "absolute",
            left: 56,
            right: 56,
            bottom: 138,
            display: "flex",
            justifyContent: "center",
            zIndex: 40,
          }}
        >
          <div
            style={{
              background: "rgba(30, 36, 48, 0.90)",
              color: "#FFFFFF",
              padding: "18px 38px",
              borderRadius: 22,
              fontSize: 52,
              fontWeight: 900,
              letterSpacing: -0.4,
              lineHeight: 1.25,
              textAlign: "center",
              boxShadow: "0 14px 30px rgba(30,36,48,0.22)",
              transform: `translateY(${(1 - Math.min(1, cutPop)) * 18}px)`,
            }}
          >
            {activeShot.subtitle}
          </div>
        </div>
      )}

      {/* Minimal Bottom Signature */}
      <div
        style={{
          position: "absolute",
          bottom: 58,
          left: 0,
          right: 0,
          textAlign: "center",
          fontSize: 26,
          fontWeight: 700,
          color: HMK_V4_PALETTE.inkMuted,
          opacity: 0.78,
        }}
      >
        حمید کتابفروش • hamidhmk.ir
      </div>
    </AbsoluteFill>
  );
};

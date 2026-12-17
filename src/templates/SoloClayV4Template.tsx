import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { HMK_BRAND_PALETTE, HMK_SAFE_ZONES } from "../shared/brandTokens";
import {
  HMK_EASING,
  HMK_SPRING,
  seededNoise,
  stepStopMotionFrame,
} from "../shared/motionTokens";

const FONT_STACK = "'Vazirmatn', 'VazirmatnLocal', sans-serif";

export type ClayPoseName = "explaining" | "concern" | "clarity";

export interface ClayPoseSegment {
  pose: ClayPoseName;
  startSec: number;
  endSec: number;
}

export interface ClayCaptionCue {
  startSec: number;
  endSec: number;
  before?: string;
  highlight?: string;
  after?: string;
}

export interface ClaySignItem {
  numberFa: string;
  title: string;
  detail: string;
  startSec: number;
  endSec: number;
}

export interface ClayComparisonSpec {
  startSec: number;
  endSec: number;
  heading: string;
  leftTitle: string;
  leftBody: string;
  rightTitle: string;
  rightBody: string;
  leftFocusSec?: [number, number];
  rightFocusSec?: [number, number];
}

export interface SoloClayV4Spec {
  brandHandle?: string;
  coverPill: string;
  coverTitle: string;
  coverSubtitle: string;
  totalFrames: number;
  fps: number;
  audioEnvelope: number[];
  poseImages?: Record<ClayPoseName, string>;
  poses: ClayPoseSegment[];
  comparison: ClayComparisonSpec;
  signsHeader: string;
  signs: ClaySignItem[];
  rescuerBadge: string;
  rescuerQuestion: string;
  rescuerStartSec: number;
  rescuerEndSec: number;
  captions: ClayCaptionCue[];
}

const DEFAULT_POSES: Record<ClayPoseName, string> = {
  explaining: "assets/clay_cat_916_explaining.jpg",
  concern: "assets/clay_cat_916_concern.jpg",
  clarity: "assets/clay_cat_916_clarity.jpg",
};

/** Clay-tactile surface: double soft shadow + subtle inner highlight (no glassmorphism blur) */
const CLAY_CARD_STYLE: React.CSSProperties = {
  background: HMK_BRAND_PALETTE.goldenCream,
  border: "2px solid rgba(35, 26, 22, 0.10)",
  boxShadow:
    "0 14px 30px rgba(84, 58, 28, 0.14), 0 4px 10px rgba(35, 26, 22, 0.08), inset 0 2px 0 rgba(255, 255, 255, 0.72)",
  borderRadius: 28,
  fontFamily: FONT_STACK,
  direction: "rtl",
};

const LOCKED_FONT_CSS = `
@font-face {
  font-family: 'Vazirmatn';
  src: url('${staticFile("fonts/Vazirmatn-Regular.woff2")}') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: 'Vazirmatn';
  src: url('${staticFile("fonts/Vazirmatn-Bold.woff2")}') format('woff2');
  font-weight: 600 700;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: 'Vazirmatn';
  src: url('${staticFile("fonts/Vazirmatn-ExtraBold.woff2")}') format('woff2');
  font-weight: 800 900;
  font-style: normal;
  font-display: block;
}
`;

function getSmoothRms(env: number[], frame: number, window = 5): number {
  if (!env.length) return 0;
  let sum = 0;
  let count = 0;
  for (let i = Math.max(0, frame - window); i <= Math.min(env.length - 1, frame + 1); i++) {
    sum += env[i] ?? 0;
    count++;
  }
  return count > 0 ? sum / count : 0;
}

/**
 * Stop-motion clay character stage:
 * - Stepped on 2s (Math.floor(frame/2)*2) with deterministic 1.5px jitter
 * - Hard pose cut on the beat + 3-frame squash before switch (no ghosting crossfade)
 * - Readable RMS-driven bounce + smooth cameraRig zoom 1.0 -> 1.08 on pivot
 */
const StopMotionClayStage: React.FC<{
  frame: number;
  totalFrames: number;
  fps: number;
  env: number[];
  poses: ClayPoseSegment[];
  poseImages: Record<ClayPoseName, string>;
}> = ({ frame, totalFrames, fps, env, poses, poseImages }) => {
  const steppedFrame = stepStopMotionFrame(frame, 2);
  const sec = frame / fps;
  const smoothRms = getSmoothRms(env, steppedFrame, 5);

  const activeIdx = Math.max(
    0,
    poses.findIndex((p) => sec >= p.startSec && sec < p.endSec)
  );
  const currentPose = poses[activeIdx] ?? poses[poses.length - 1];
  const poseStartFrame = Math.round(currentPose.startSec * fps);
  const framesSinceCut = frame - poseStartFrame;

  // 3-frame squash on pose switch (hard cut, zero double-image ghosting)
  const cutSquashX =
    activeIdx > 0 && framesSinceCut >= 0 && framesSinceCut < 4
      ? interpolate(framesSinceCut, [0, 1, 3], [1.07, 1.04, 1.0], { extrapolateRight: "clamp" })
      : 1;
  const cutSquashY =
    activeIdx > 0 && framesSinceCut >= 0 && framesSinceCut < 4
      ? interpolate(framesSinceCut, [0, 1, 3], [0.92, 0.96, 1.0], { extrapolateRight: "clamp" })
      : 1;

  // Opening 0-0.5s subtle head-turn pop toward viewer
  const introTurn = spring({
    frame,
    fps,
    config: HMK_SPRING.wordPop,
  });
  const introScale = interpolate(introTurn, [0, 1], [1.05, 1.0]);

  // Camera rig: slow push 1.0 -> 1.08 into emotional pivot, release at end
  const pivotFrame = Math.round(totalFrames * 0.62);
  const cameraZoom =
    frame <= pivotFrame
      ? interpolate(frame, [0, pivotFrame], [1.0, 1.08], {
          easing: HMK_EASING.cameraPush,
          extrapolateRight: "clamp",
        })
      : interpolate(frame, [pivotFrame, totalFrames], [1.08, 1.01], {
          easing: HMK_EASING.cameraPush,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // Readable stop-motion bounce driven by voice RMS + deterministic 1.5px jitter
  const voiceBounce = Math.min(1, smoothRms * 1.8);
  const jitterX = seededNoise(steppedFrame * 0.73) * 1.5;
  const jitterY = seededNoise(steppedFrame * 1.19) * 1.2;
  const scaleX = cameraZoom * introScale * cutSquashX * (1 + voiceBounce * 0.025);
  const scaleY = cameraZoom * introScale * cutSquashY * (1 - voiceBounce * 0.018);
  const translateY = -voiceBounce * 10 + jitterY;
  const tiltDeg = seededNoise(steppedFrame * 0.41) * 0.7;

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        backgroundColor: HMK_BRAND_PALETTE.studioWallLight,
      }}
    >
      <img
        src={staticFile(poseImages[currentPose.pose])}
        alt={currentPose.pose}
        style={{
          position: "absolute",
          inset: 0,
          width: HMK_SAFE_ZONES.width,
          height: HMK_SAFE_ZONES.height,
          objectFit: "cover",
          objectPosition: "center 48%",
          transformOrigin: "50% 62%",
          transform: `translate(${jitterX}px, ${translateY}px) scale(${scaleX}, ${scaleY}) rotate(${tiltDeg}deg)`,
        }}
      />

      {/* Subtle warm paper grain overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.06,
          backgroundImage:
            "radial-gradient(rgba(35,26,22,0.5) 1px, transparent 0)",
          backgroundSize: "14px 14px",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

/** Locked top-left brand pill (clears Instagram top-right '+' button) */
const BrandPill: React.FC<{ handle: string }> = ({ handle }) => (
  <div
    style={{
      position: "absolute",
      top: HMK_SAFE_ZONES.brandPillTopPx,
      left: HMK_SAFE_ZONES.brandPillLeftPx,
      padding: "10px 24px",
      borderRadius: 999,
      background: "rgba(35, 26, 22, 0.88)",
      boxShadow: "0 8px 18px rgba(35, 26, 22, 0.16)",
      display: "flex",
      alignItems: "center",
      gap: 10,
      direction: "ltr",
      fontFamily: FONT_STACK,
    }}
  >
    <span
      style={{
        width: 9,
        height: 9,
        borderRadius: "50%",
        background: HMK_BRAND_PALETTE.clarityGold,
      }}
    />
    <span
      style={{
        fontSize: 22,
        fontWeight: 800,
        letterSpacing: "0.06em",
        color: HMK_BRAND_PALETTE.goldenCream,
      }}
    >
      {handle}
    </span>
  </div>
);

/** 0-0.5s word-by-word pop hook headline */
const OpeningPopHook: React.FC<{ text: string; fps: number }> = ({ text, fps }) => {
  const frame = useCurrentFrame();
  if (frame > Math.round(fps * 2.8)) return null;
  const words = text.split(/\s+/).filter(Boolean);
  const exit = interpolate(frame, [Math.round(fps * 2.3), Math.round(fps * 2.8)], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: HMK_SAFE_ZONES.contentTopMinPx,
        left: 60,
        right: HMK_SAFE_ZONES.rightMarginPx,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "8px 12px",
        direction: "rtl",
        opacity: exit,
        fontFamily: FONT_STACK,
      }}
    >
      {words.map((word, idx) => {
        const pop = spring({
          frame: frame - idx * 2,
          fps,
          config: HMK_SPRING.wordPop,
        });
        const scale = interpolate(pop, [0, 1], [0.7, 1.0]);
        return (
          <span
            key={`${word}-${idx}`}
            style={{
              display: "inline-block",
              padding: "6px 16px",
              borderRadius: 14,
              background:
                idx % 2 === 0
                  ? HMK_BRAND_PALETTE.espressoInk
                  : HMK_BRAND_PALETTE.terracotta,
              color: HMK_BRAND_PALETTE.goldenCream,
              fontSize: 40,
              fontWeight: 900,
              transform: `scale(${scale})`,
              boxShadow: "0 8px 18px rgba(35, 26, 22, 0.22)",
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

/** Snappy overshoot comparison card (single-focus hierarchy, clay shadows) */
const ActiveComparisonCard: React.FC<{
  spec: ClayComparisonSpec;
  fps: number;
}> = ({ spec, fps }) => {
  const frame = useCurrentFrame();
  const startF = Math.round(spec.startSec * fps);
  const endF = Math.round(spec.endSec * fps);
  if (frame < startF || frame > endF) return null;

  const sec = frame / fps;
  const enter = spring({
    frame: frame - startF,
    fps,
    config: HMK_SPRING.cardOvershoot,
  });
  const exit = interpolate(frame, [endF - 8, endF], [1, 0], {
    easing: HMK_EASING.quickExit,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardScale = interpolate(enter, [0, 1], [0.84, 1.0]);

  const leftActive =
    spec.leftFocusSec && sec >= spec.leftFocusSec[0] && sec <= spec.leftFocusSec[1];
  const rightActive =
    spec.rightFocusSec && sec >= spec.rightFocusSec[0] && sec <= spec.rightFocusSec[1];

  return (
    <div
      style={{
        ...CLAY_CARD_STYLE,
        position: "absolute",
        top: HMK_SAFE_ZONES.contentTopMinPx,
        left: 48,
        right: HMK_SAFE_ZONES.rightMarginPx,
        padding: "24px 26px",
        opacity: Math.min(1, enter) * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [22, 0])}px) scale(${cardScale})`,
      }}
    >
      <div
        style={{
          fontSize: 30,
          fontWeight: 900,
          color: HMK_BRAND_PALETTE.espressoInk,
          textAlign: "center",
          marginBottom: 14,
        }}
      >
        {spec.heading}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div
          style={{
            background: leftActive ? "rgba(201, 104, 70, 0.22)" : "rgba(201, 104, 70, 0.10)",
            border: leftActive
              ? `2px solid ${HMK_BRAND_PALETTE.terracotta}`
              : "1.5px solid rgba(201, 104, 70, 0.25)",
            borderRadius: 20,
            padding: "16px 14px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 900, color: HMK_BRAND_PALETTE.dangerRust }}>
            {spec.leftTitle}
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: HMK_BRAND_PALETTE.espressoSoft,
              marginTop: 6,
            }}
          >
            {spec.leftBody}
          </div>
        </div>
        <div
          style={{
            background: rightActive ? "rgba(230, 184, 76, 0.36)" : "rgba(230, 184, 76, 0.16)",
            border: rightActive
              ? `2px solid ${HMK_BRAND_PALETTE.clarityGold}`
              : "1.5px solid rgba(230, 184, 76, 0.35)",
            borderRadius: 20,
            padding: "16px 14px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 900, color: HMK_BRAND_PALETTE.espressoInk }}>
            {spec.rightTitle}
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: HMK_BRAND_PALETTE.espressoSoft,
              marginTop: 6,
            }}
          >
            {spec.rightBody}
          </div>
        </div>
      </div>
    </div>
  );
};

/** Snappy overshoot sign card (no distracting idle pulse) */
const ActiveSignCard: React.FC<{
  header: string;
  item: ClaySignItem;
  fps: number;
}> = ({ header, item, fps }) => {
  const frame = useCurrentFrame();
  const startF = Math.round(item.startSec * fps);
  const endF = Math.round(item.endSec * fps);
  if (frame < startF || frame > endF) return null;

  const enter = spring({
    frame: frame - startF,
    fps,
    config: HMK_SPRING.cardOvershoot,
  });
  const exit = interpolate(frame, [endF - 8, endF], [1, 0], {
    easing: HMK_EASING.quickExit,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardScale = interpolate(enter, [0, 1], [0.84, 1.0]);

  return (
    <div
      style={{
        ...CLAY_CARD_STYLE,
        position: "absolute",
        top: HMK_SAFE_ZONES.contentTopMinPx,
        left: 60,
        right: HMK_SAFE_ZONES.rightMarginPx,
        padding: "22px 26px",
        opacity: Math.min(1, enter) * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [20, 0])}px) scale(${cardScale})`,
      }}
    >
      <div
        style={{
          fontSize: 22,
          fontWeight: 800,
          color: HMK_BRAND_PALETTE.terracotta,
          textAlign: "center",
          marginBottom: 12,
        }}
      >
        {header}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            width: 78,
            height: 78,
            borderRadius: 20,
            background: HMK_BRAND_PALETTE.clarityGold,
            color: HMK_BRAND_PALETTE.espressoInk,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 38,
            fontWeight: 900,
            flexShrink: 0,
            boxShadow: "0 8px 18px rgba(230, 184, 76, 0.32)",
          }}
        >
          {item.numberFa}
        </div>
        <div>
          <div style={{ fontSize: 34, fontWeight: 900, color: HMK_BRAND_PALETTE.espressoInk }}>
            {item.title}
          </div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 700,
              color: HMK_BRAND_PALETTE.espressoSoft,
              marginTop: 4,
            }}
          >
            {item.detail}
          </div>
        </div>
      </div>
    </div>
  );
};

/** Calm single-question therapeutic rescuer card */
const ActiveRescuerCard: React.FC<{
  badge: string;
  question: string;
  startSec: number;
  endSec: number;
  fps: number;
}> = ({ badge, question, startSec, endSec, fps }) => {
  const frame = useCurrentFrame();
  const startF = Math.round(startSec * fps);
  const endF = Math.round(endSec * fps);
  if (frame < startF || frame > endF) return null;

  const enter = spring({
    frame: frame - startF,
    fps,
    config: HMK_SPRING.calmSettle,
  });

  return (
    <div
      style={{
        ...CLAY_CARD_STYLE,
        position: "absolute",
        top: HMK_SAFE_ZONES.contentTopMinPx,
        left: 60,
        right: HMK_SAFE_ZONES.rightMarginPx,
        padding: "26px 28px",
        textAlign: "center",
        opacity: Math.min(1, enter),
        transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px)`,
      }}
    >
      <div
        style={{
          display: "inline-block",
          padding: "8px 20px",
          borderRadius: 999,
          background: "rgba(230, 184, 76, 0.35)",
          color: HMK_BRAND_PALETTE.espressoInk,
          fontSize: 22,
          fontWeight: 800,
          marginBottom: 14,
        }}
      >
        {badge}
      </div>
      <div
        style={{
          fontSize: 40,
          fontWeight: 900,
          color: HMK_BRAND_PALETTE.espressoInk,
          lineHeight: 1.45,
        }}
      >
        {question}
      </div>
    </div>
  );
};

/** Clean high-contrast captions inside locked bottom safe zone (290px) */
const ActiveWordCaptions: React.FC<{ cues: ClayCaptionCue[]; fps: number }> = ({
  cues,
  fps,
}) => {
  const frame = useCurrentFrame();
  const sec = frame / fps;
  const cue = cues.find((c) => sec >= c.startSec && sec <= c.endSec);
  if (!cue) return null;

  const pop = spring({
    frame: frame - Math.round(cue.startSec * fps),
    fps,
    config: HMK_SPRING.wordPop,
  });
  const wordScale = interpolate(pop, [0, 1], [0.88, 1.0]);

  return (
    <div
      style={{
        position: "absolute",
        bottom: HMK_SAFE_ZONES.subtitleBottomPx,
        left: 60,
        right: HMK_SAFE_ZONES.rightMarginPx,
        textAlign: "center",
        direction: "rtl",
        fontFamily: FONT_STACK,
        fontSize: 46,
        fontWeight: 900,
        lineHeight: 1.52,
        color: HMK_BRAND_PALETTE.espressoInk,
        textShadow: "0 2px 14px rgba(255, 246, 220, 0.96)",
      }}
    >
      {cue.before ? <span>{cue.before}</span> : null}
      {cue.highlight ? (
        <span
          style={{
            display: "inline-block",
            background: HMK_BRAND_PALETTE.clarityGold,
            color: HMK_BRAND_PALETTE.espressoInk,
            padding: "4px 14px",
            borderRadius: 12,
            margin: "0 4px",
            transform: `scale(${wordScale})`,
            boxShadow: "0 6px 14px rgba(230, 184, 76, 0.28)",
          }}
        >
          {cue.highlight}
        </span>
      ) : null}
      {cue.after ? <span>{cue.after}</span> : null}
    </div>
  );
};

export const SoloClayV4Template: React.FC<{ spec: SoloClayV4Spec }> = ({ spec }) => {
  const frame = useCurrentFrame();
  const handle = spec.brandHandle ?? "HAMIDHMK.IR";
  const poseImages = spec.poseImages ?? DEFAULT_POSES;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: HMK_BRAND_PALETTE.studioWallLight,
        fontFamily: FONT_STACK,
        overflow: "hidden",
      }}
    >
      <style>{LOCKED_FONT_CSS}</style>

      <StopMotionClayStage
        frame={frame}
        totalFrames={spec.totalFrames}
        fps={spec.fps}
        env={spec.audioEnvelope}
        poses={spec.poses}
        poseImages={poseImages}
      />

      <BrandPill handle={handle} />
      <OpeningPopHook text={spec.coverTitle} fps={spec.fps} />
      <ActiveComparisonCard spec={spec.comparison} fps={spec.fps} />

      {spec.signs.map((item) => (
        <ActiveSignCard
          key={item.numberFa}
          header={spec.signsHeader}
          item={item}
          fps={spec.fps}
        />
      ))}

      <ActiveRescuerCard
        badge={spec.rescuerBadge}
        question={spec.rescuerQuestion}
        startSec={spec.rescuerStartSec}
        endSec={spec.rescuerEndSec}
        fps={spec.fps}
      />

      <ActiveWordCaptions cues={spec.captions} fps={spec.fps} />

      {/* Progress bar inside clear safe margin */}
      <div
        style={{
          position: "absolute",
          bottom: 24,
          left: 56,
          right: 56,
          height: 6,
          borderRadius: 999,
          background: "rgba(35, 26, 22, 0.14)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${(frame / Math.max(1, spec.totalFrames)) * 100}%`,
            borderRadius: 999,
            background: HMK_BRAND_PALETTE.terracotta,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

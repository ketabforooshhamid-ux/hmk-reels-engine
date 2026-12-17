import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/** Locked V4 Studio Daytime Palette */
export const CLAY_V4_PALETTE = {
  paperBase: "#F3E8D2",
  goldenCream: "#FFF6DC",
  warmHoney: "#FBE192",
  sunlitOchre: "#F6C453",
  amberShadow: "#D98A2B",
  espressoInk: "#231A16",
  espressoSoft: "#4A3B33",
  terracotta: "#C86D51",
  terracottaDeep: "#9C462C",
  sageSlate: "#4E6166",
} as const;

/** Dual-registered local Vazirmatn so every component & child resolves identically */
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
@font-face {
  font-family: 'VazirmatnLocal';
  src: url('${staticFile("fonts/Vazirmatn-Regular.woff2")}') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: 'VazirmatnLocal';
  src: url('${staticFile("fonts/Vazirmatn-Bold.woff2")}') format('woff2');
  font-weight: 600 700;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: 'VazirmatnLocal';
  src: url('${staticFile("fonts/Vazirmatn-ExtraBold.woff2")}') format('woff2');
  font-weight: 800 900;
  font-style: normal;
  font-display: block;
}
`;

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

const GLASS_CARD: React.CSSProperties = {
  background: "rgba(255, 246, 220, 0.78)",
  backdropFilter: "blur(14px)",
  WebkitBackdropFilter: "blur(14px)",
  border: "1px solid rgba(35, 26, 22, 0.11)",
  boxShadow:
    "0 20px 46px rgba(120, 82, 34, 0.13), 0 3px 10px rgba(35, 26, 22, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.65)",
  borderRadius: 28,
  fontFamily: FONT_STACK,
  direction: "rtl",
};

function getSmoothRms(env: number[], frame: number, window = 6): number {
  if (!env.length) return 0;
  let sum = 0;
  let count = 0;
  for (let i = Math.max(0, frame - window); i <= Math.min(env.length - 1, frame + 2); i++) {
    sum += env[i] ?? 0;
    count++;
  }
  return count > 0 ? sum / count : 0;
}

const SmoothClayStage: React.FC<{
  frame: number;
  fps: number;
  env: number[];
  poses: ClayPoseSegment[];
  poseImages: Record<ClayPoseName, string>;
}> = ({ frame, fps, env, poses, poseImages }) => {
  const sec = frame / fps;
  const smoothRms = getSmoothRms(env, frame, 7);

  const activeIdx = Math.max(
    0,
    poses.findIndex((p) => sec >= p.startSec && sec < p.endSec)
  );
  const currentPose = poses[activeIdx] ?? poses[poses.length - 1];
  const prevPose = activeIdx > 0 ? poses[activeIdx - 1] : null;
  const framesSinceSwitch = Math.max(0, frame - Math.round(currentPose.startSec * fps));
  const fade = prevPose
    ? interpolate(framesSinceSwitch, [0, 18], [0, 1], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  const breathScale = 1 + Math.sin(frame * 0.042) * 0.011 + smoothRms * 0.014;
  const breathY = Math.sin(frame * 0.042) * -3.5 - smoothRms * 2.8;
  const gentleTilt = Math.sin(frame * 0.025) * 0.45;

  const imgStyleBase: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    width: 1080,
    height: 1920,
    objectFit: "cover",
    objectPosition: "center 48%",
    transformOrigin: "50% 62%",
    transform: `translateY(${breathY}px) scale(${breathScale}) rotate(${gentleTilt}deg)`,
    willChange: "transform, opacity",
  };

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: CLAY_V4_PALETTE.paperBase }}>
      {prevPose && fade < 1 ? (
        <img src={staticFile(poseImages[prevPose.pose])} alt={prevPose.pose} style={{ ...imgStyleBase, opacity: 1 - fade }} />
      ) : null}
      <img src={staticFile(poseImages[currentPose.pose])} alt={currentPose.pose} style={{ ...imgStyleBase, opacity: fade }} />

      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "52%",
          width: 340,
          height: 340,
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(246,196,83,0.22) 0%, rgba(251,225,146,0.08) 45%, rgba(243,232,210,0) 75%)",
          opacity: 0.45 + smoothRms * 0.48,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(243,232,210,0.42) 0%, rgba(243,232,210,0) 24%, rgba(243,232,210,0) 76%, rgba(243,232,210,0.46) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

const BrandPill: React.FC<{ handle: string }> = ({ handle }) => (
  <div
    style={{
      position: "absolute",
      top: 90,
      left: "50%",
      transform: "translateX(-50%)",
      padding: "10px 26px",
      borderRadius: 999,
      background: "rgba(255, 246, 220, 0.78)",
      backdropFilter: "blur(10px)",
      border: "1px solid rgba(35, 26, 22, 0.10)",
      boxShadow: "0 8px 20px rgba(120, 82, 34, 0.08)",
      display: "flex",
      alignItems: "center",
      gap: 10,
      direction: "ltr",
      fontFamily: FONT_STACK,
    }}
  >
    <span style={{ width: 9, height: 9, borderRadius: "50%", background: CLAY_V4_PALETTE.terracotta }} />
    <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: "0.06em", color: CLAY_V4_PALETTE.espressoInk }}>
      {handle}
    </span>
  </div>
);

const ActiveComparisonCard: React.FC<{ spec: ClayComparisonSpec; fps: number }> = ({ spec, fps }) => {
  const frame = useCurrentFrame();
  const startF = Math.round(spec.startSec * fps);
  const endF = Math.round(spec.endSec * fps);
  if (frame < startF || frame > endF) return null;

  const sec = frame / fps;
  const enter = spring({ frame: frame - startF, fps, config: { damping: 16, stiffness: 200, mass: 0.78 } });
  const exit = interpolate(frame, [endF - 10, endF], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cardScale = interpolate(enter, [0, 1], [0.95, 1]) + Math.sin(frame * 0.06) * 0.004;

  const leftActive = spec.leftFocusSec && sec >= spec.leftFocusSec[0] && sec <= spec.leftFocusSec[1];
  const rightActive = spec.rightFocusSec && sec >= spec.rightFocusSec[0] && sec <= spec.rightFocusSec[1];
  const leftScale = leftActive ? 1.045 + Math.sin(frame * 0.14) * 0.012 : rightActive ? 0.96 : 1;
  const rightScale = rightActive ? 1.045 + Math.sin(frame * 0.14) * 0.012 : leftActive ? 0.96 : 1;

  return (
    <div
      style={{
        ...GLASS_CARD,
        position: "absolute",
        top: 192,
        left: 64,
        right: 64,
        padding: "24px 26px",
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [16, 0])}px) scale(${cardScale})`,
      }}
    >
      <div style={{ fontSize: 26, fontWeight: 800, color: CLAY_V4_PALETTE.espressoInk, textAlign: "center", marginBottom: 16 }}>
        {spec.heading}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div
          style={{
            background: leftActive ? "rgba(200, 109, 81, 0.24)" : "rgba(200, 109, 81, 0.13)",
            border: leftActive ? "1.5px solid rgba(200, 109, 81, 0.55)" : "1px solid rgba(200, 109, 81, 0.25)",
            borderRadius: 20,
            padding: "16px 14px",
            textAlign: "center",
            transform: `scale(${leftScale})`,
            boxShadow: leftActive ? "0 12px 24px rgba(156, 70, 44, 0.14)" : "none",
          }}
        >
          <div style={{ fontSize: 25, fontWeight: 900, color: CLAY_V4_PALETTE.terracottaDeep, marginBottom: 6 }}>{spec.leftTitle}</div>
          <div style={{ fontSize: 21, fontWeight: 600, color: CLAY_V4_PALETTE.espressoSoft, lineHeight: 1.48 }}>{spec.leftBody}</div>
        </div>
        <div
          style={{
            background: rightActive ? "rgba(246, 196, 83, 0.42)" : "rgba(246, 196, 83, 0.22)",
            border: rightActive ? "1.5px solid rgba(217, 138, 43, 0.65)" : "1px solid rgba(217, 138, 43, 0.34)",
            borderRadius: 20,
            padding: "16px 14px",
            textAlign: "center",
            transform: `scale(${rightScale})`,
            boxShadow: rightActive ? "0 12px 24px rgba(217, 138, 43, 0.18)" : "none",
          }}
        >
          <div style={{ fontSize: 25, fontWeight: 900, color: CLAY_V4_PALETTE.espressoInk, marginBottom: 6 }}>{spec.rightTitle}</div>
          <div style={{ fontSize: 21, fontWeight: 600, color: CLAY_V4_PALETTE.espressoSoft, lineHeight: 1.48 }}>{spec.rightBody}</div>
        </div>
      </div>
    </div>
  );
};

const ActiveSignCard: React.FC<{ header: string; item: ClaySignItem; fps: number }> = ({ header, item, fps }) => {
  const frame = useCurrentFrame();
  const startF = Math.round(item.startSec * fps);
  const endF = Math.round(item.endSec * fps);
  if (frame < startF || frame > endF) return null;

  const enter = spring({ frame: frame - startF, fps, config: { damping: 14, stiffness: 220, mass: 0.7 } });
  const exit = interpolate(frame, [endF - 8, endF], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pulse = 1 + Math.sin((frame - startF) * 0.14) * 0.016;
  const badgePop = interpolate(enter, [0, 1], [0.75, 1.0]) * (1 + Math.sin((frame - startF) * 0.18) * 0.045);

  return (
    <div
      style={{
        ...GLASS_CARD,
        position: "absolute",
        top: 192,
        left: 68,
        right: 68,
        padding: "24px 30px",
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [16, 0])}px) scale(${pulse})`,
      }}
    >
      <div style={{ fontSize: 22, fontWeight: 800, color: CLAY_V4_PALETTE.terracotta, textAlign: "center", marginBottom: 14 }}>
        {header}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 22,
            background: CLAY_V4_PALETTE.sunlitOchre,
            color: CLAY_V4_PALETTE.espressoInk,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 40,
            fontWeight: 900,
            flexShrink: 0,
            transform: `scale(${badgePop})`,
            boxShadow: "0 10px 24px rgba(217, 138, 43, 0.30)",
          }}
        >
          {item.numberFa}
        </div>
        <div>
          <div style={{ fontSize: 33, fontWeight: 900, color: CLAY_V4_PALETTE.espressoInk, lineHeight: 1.32 }}>{item.title}</div>
          <div style={{ fontSize: 23, fontWeight: 600, color: CLAY_V4_PALETTE.espressoSoft, marginTop: 6, lineHeight: 1.45 }}>{item.detail}</div>
        </div>
      </div>
    </div>
  );
};

const ActiveRescuerCard: React.FC<{ badge: string; question: string; startSec: number; endSec: number; fps: number }> = ({
  badge,
  question,
  startSec,
  endSec,
  fps,
}) => {
  const frame = useCurrentFrame();
  const startF = Math.round(startSec * fps);
  const endF = Math.round(endSec * fps);
  if (frame < startF || frame > endF) return null;

  const enter = spring({ frame: frame - startF, fps, config: { damping: 15, stiffness: 195, mass: 0.78 } });
  const breathe = 1 + Math.sin((frame - startF) * 0.11) * 0.015;

  return (
    <div
      style={{
        ...GLASS_CARD,
        position: "absolute",
        top: 192,
        left: 68,
        right: 68,
        padding: "28px 32px",
        textAlign: "center",
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px) scale(${breathe})`,
      }}
    >
      <div
        style={{
          display: "inline-block",
          padding: "8px 22px",
          borderRadius: 999,
          background: "rgba(246, 196, 83, 0.42)",
          color: CLAY_V4_PALETTE.espressoInk,
          fontSize: 22,
          fontWeight: 800,
          marginBottom: 16,
        }}
      >
        {badge}
      </div>
      <div style={{ fontSize: 38, fontWeight: 900, color: CLAY_V4_PALETTE.espressoInk, lineHeight: 1.46 }}>{question}</div>
    </div>
  );
};

const ActiveWordCaptions: React.FC<{ cues: ClayCaptionCue[]; fps: number }> = ({ cues, fps }) => {
  const frame = useCurrentFrame();
  const sec = frame / fps;
  const cue = cues.find((c) => sec >= c.startSec && sec <= c.endSec);
  if (!cue) return null;

  const cueStartF = Math.round(cue.startSec * fps);
  const pop = spring({ frame: frame - cueStartF, fps, config: { damping: 13, stiffness: 260, mass: 0.6 } });
  const wordScale = interpolate(pop, [0, 1], [0.88, 1.04]) + Math.sin((frame - cueStartF) * 0.22) * 0.024;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 265,
        left: 68,
        right: 68,
        textAlign: "center",
        direction: "rtl",
        fontFamily: FONT_STACK,
        fontSize: 44,
        fontWeight: 900,
        lineHeight: 1.56,
        color: CLAY_V4_PALETTE.espressoInk,
        textShadow: "0 2px 16px rgba(255, 246, 220, 0.96)",
      }}
    >
      {cue.before ? <span>{cue.before}</span> : null}
      {cue.highlight ? (
        <span
          style={{
            display: "inline-block",
            background: CLAY_V4_PALETTE.sunlitOchre,
            color: CLAY_V4_PALETTE.espressoInk,
            padding: "4px 16px 6px 16px",
            borderRadius: 14,
            margin: "0 4px",
            transform: `scale(${wordScale})`,
            transformOrigin: "center center",
            boxShadow: "0 8px 20px rgba(217, 138, 43, 0.28)",
          }}
        >
          {cue.highlight}
        </span>
      ) : null}
      {cue.after ? <span>{cue.after}</span> : null}
    </div>
  );
};

const ClayUnifiedCover: React.FC<{ pill: string; title: string; subtitle: string; handle: string; coverImage: string }> = ({
  pill,
  title,
  subtitle,
  handle,
  coverImage,
}) => {
  const frame = useCurrentFrame();
  if (frame > 2) return null;

  return (
    <AbsoluteFill style={{ zIndex: 999, backgroundColor: CLAY_V4_PALETTE.paperBase }}>
      <img
        src={staticFile(coverImage)}
        alt="Cover background"
        style={{ position: "absolute", inset: 0, width: 1080, height: 1920, objectFit: "cover", objectPosition: "center 48%", filter: "blur(6px)", opacity: 0.45 }}
      />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 72px", fontFamily: FONT_STACK, direction: "rtl" }}>
        <div style={{ ...GLASS_CARD, width: "100%", padding: "60px 48px", textAlign: "center", borderRadius: 40 }}>
          <div style={{ display: "inline-block", padding: "11px 28px", borderRadius: 999, background: CLAY_V4_PALETTE.sunlitOchre, color: CLAY_V4_PALETTE.espressoInk, fontSize: 28, fontWeight: 800, marginBottom: 34, boxShadow: "0 8px 20px rgba(217, 138, 43, 0.25)" }}>
            {pill}
          </div>
          <div style={{ fontSize: 78, fontWeight: 900, color: CLAY_V4_PALETTE.espressoInk, lineHeight: 1.28, marginBottom: 24 }}>{title}</div>
          <div style={{ fontSize: 34, fontWeight: 700, color: CLAY_V4_PALETTE.espressoSoft, lineHeight: 1.55, marginBottom: 42 }}>{subtitle}</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: CLAY_V4_PALETTE.terracotta, letterSpacing: "0.08em", direction: "ltr" }}>{handle}</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const SoloClayV4Template: React.FC<{ spec: SoloClayV4Spec }> = ({ spec }) => {
  const frame = useCurrentFrame();
  const handle = spec.brandHandle ?? "HAMIDHMK.IR";
  const poseImages = spec.poseImages ?? DEFAULT_POSES;

  return (
    <AbsoluteFill style={{ backgroundColor: CLAY_V4_PALETTE.paperBase, fontFamily: FONT_STACK, overflow: "hidden" }}>
      <style>{LOCKED_FONT_CSS}</style>
      <SmoothClayStage frame={frame} fps={spec.fps} env={spec.audioEnvelope} poses={spec.poses} poseImages={poseImages} />
      <BrandPill handle={handle} />
      <ActiveComparisonCard spec={spec.comparison} fps={spec.fps} />
      {spec.signs.map((item) => (
        <ActiveSignCard key={item.numberFa} header={spec.signsHeader} item={item} fps={spec.fps} />
      ))}
      <ActiveRescuerCard
        badge={spec.rescuerBadge}
        question={spec.rescuerQuestion}
        startSec={spec.rescuerStartSec}
        endSec={spec.rescuerEndSec}
        fps={spec.fps}
      />
      <ActiveWordCaptions cues={spec.captions} fps={spec.fps} />
      <div style={{ position: "absolute", bottom: 0, left: 0, height: 6, width: `${(frame / spec.totalFrames) * 100}%`, background: CLAY_V4_PALETTE.terracotta }} />
      <ClayUnifiedCover pill={spec.coverPill} title={spec.coverTitle} subtitle={spec.coverSubtitle} handle={handle} coverImage={poseImages.explaining} />
    </AbsoluteFill>
  );
};

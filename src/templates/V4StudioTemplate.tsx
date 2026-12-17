import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { HmkFonts } from "../shared/HmkFonts";
import { HmkUnifiedCover } from "../shared/HmkUnifiedCover";
import { V4BrandWatermark } from "../v4/components/V4BrandWatermark";
import { V4CaptionTrack } from "../v4/components/V4CaptionTrack";
import { V4MotionCallout } from "../v4/components/V4MotionCallout";
import { V4PaperAtmosphere } from "../v4/components/V4PaperAtmosphere";
import { V4CaptionCue, V4PaletteConfig, V4ShotSize } from "../v4/types";
import { getAudioEnergyAtFrame } from "../v4/utils/audioSync";
import { V4StudioEpisodeSpec } from "./types";

const V4_STUDIO_PALETTE: V4PaletteConfig = {
  sunlitOchre: "#F6C453",
  warmHoney: "#FBE192",
  goldenCream: "#FFF6DC",
  amberShadow: "#D98A2B",
  espressoInk: "#231A16",
  terracotta: "#C86D51",
  sageSlate: "#4E6166",
  paperBase: "#F3E8D2",
};

const DEFAULT_SHOTS: V4ShotSize[] = [
  "WIDE_ASYMMETRIC",
  "COUCH_CONVERSATION",
  "NIGHT_PHONE_ROOM",
  "LOW_ANGLE_EXPANSION",
];

function mapSpeaker(raw: string): "narrator" | "mina" | "arash" {
  const s = (raw || "").toLowerCase();
  if (s === "mina" || s === "sara") return "mina";
  if (s === "arash" || s === "partner" || s === "critic") return "arash";
  return "narrator";
}

function sanitizeViewerLabel(text: string): string {
  return text
    .replace(/استودیو\s*V\d+/gi, "")
    .replace(/V\d+\s*STUDIO/gi, "")
    .replace(/Solo\s*Clay\s*V\d+/gi, "")
    .replace(/سولو\s*خمیری/gi, "")
    .replace(/\s*[•—–-]\s*[•—–-]\s*/g, " • ")
    .replace(/^[•—–\s-]+|[•—–\s-]+$/g, "")
    .trim();
}

const StopMotionSceneStage: React.FC<{
  imageSrc: string;
  prevImageSrc: string | null;
  fade: number;
  sceneIndex: number;
  progress: number;
  audioEnergy: number;
  isNight: boolean;
}> = ({ imageSrc, prevImageSrc, fade, sceneIndex, progress, audioEnergy, isNight }) => {
  const frame = useCurrentFrame();
  const eased = Easing.inOut(Easing.cubic)(progress);
  const camZoom =
    interpolate(eased, [0, 1], [1.0, 1.055]) + Math.min(0.006, audioEnergy * 0.008);
  const panDir = sceneIndex % 2 === 0 ? 1 : -1;
  const camPanX = interpolate(eased, [0, 1], [panDir * 10, -panDir * 10]);
  const camPanY = interpolate(eased, [0, 1], [0, -8]);
  const breath = Math.sin(frame * 0.036) * 1.6;

  const imgBase: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "center center",
    transformOrigin: "50% 54%",
    transform: `scale(${camZoom}) translate3d(${camPanX}px, ${camPanY + breath}px, 0)`,
    willChange: "transform, opacity",
  };

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: isNight ? "#1A2029" : "#F3E8D2" }}>
      {prevImageSrc && fade < 1 ? (
        <img src={staticFile(prevImageSrc)} alt="" style={{ ...imgBase, opacity: 1 - fade }} />
      ) : null}
      <img src={staticFile(imageSrc)} alt="" style={{ ...imgBase, opacity: fade }} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: isNight
            ? "linear-gradient(180deg, rgba(16,22,30,0.44) 0%, rgba(16,22,30,0) 24%, rgba(16,22,30,0) 70%, rgba(14,18,26,0.68) 100%)"
            : "linear-gradient(180deg, rgba(243,232,210,0.42) 0%, rgba(243,232,210,0) 22%, rgba(243,232,210,0) 72%, rgba(35,26,22,0.42) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

export const V4StudioTemplate: React.FC<{ spec: V4StudioEpisodeSpec }> = ({ spec }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const currentSec = frame / fps;
  const palette = V4_STUDIO_PALETTE;
  const env = spec.audioEnvelope ?? [];

  const shots =
    spec.shotSequence && spec.shotSequence.length > 0
      ? spec.shotSequence
      : DEFAULT_SHOTS;
  const images = spec.sceneImages ?? [];
  const sceneCount = Math.max(1, images.length > 0 ? images.length : shots.length);
  const framesPerScene = Math.max(45, Math.floor(durationInFrames / sceneCount));
  const sceneIndex = Math.min(sceneCount - 1, Math.floor(frame / framesPerScene));
  const sceneStart = sceneIndex * framesPerScene;
  const sceneEnd =
    sceneIndex === sceneCount - 1 ? durationInFrames : (sceneIndex + 1) * framesPerScene;
  const localFrame = frame - sceneStart;
  const sceneDuration = Math.max(1, sceneEnd - sceneStart);
  const progress = Math.min(1, Math.max(0, localFrame / sceneDuration));

  const fade =
    sceneIndex > 0
      ? interpolate(localFrame, [0, 22], [0, 1], {
          easing: Easing.inOut(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const shotSize = shots[Math.min(sceneIndex, shots.length - 1)] ?? "WIDE_ASYMMETRIC";
  const isNight = shotSize === "NIGHT_PHONE_ROOM" || shotSize === "CAR_INTERIOR_EVENING";

  const activeLine = spec.lines.find(
    (l) => currentSec >= l.startSec && currentSec <= l.endSec
  );
  const activeEnergy = getAudioEnergyAtFrame(env, frame, Boolean(activeLine));

  const captionCues: V4CaptionCue[] = spec.lines.map((l) => ({
    startSec: l.startSec,
    endSec: l.endSec,
    speaker: mapSpeaker(l.speaker),
    text: l.text,
    emphasis: l.emotion === "clarity" || l.emotion === "angry",
  }));

  const cleanSetting = sanitizeViewerLabel(spec.sceneSettingFa || spec.titleFa);
  const calloutText =
    sceneIndex === 0
      ? cleanSetting
      : sceneIndex === sceneCount - 1
        ? sanitizeViewerLabel(spec.bridgeBackFa || `${spec.ctaKeyword} رو کامنت کن`)
        : "";

  const currentImage = images[sceneIndex] ?? images[0] ?? "assets/clay_cat_916_explaining.jpg";
  const prevImage = sceneIndex > 0 ? (images[sceneIndex - 1] ?? null) : null;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isNight ? "#1A2029" : palette.paperBase,
        fontFamily: "'VazirmatnLocal', 'Vazirmatn', sans-serif",
      }}
    >
      <HmkFonts />
      {spec.audioFile ? <Audio src={staticFile(spec.audioFile)} /> : null}

      <StopMotionSceneStage
        imageSrc={currentImage}
        prevImageSrc={prevImage}
        fade={fade}
        sceneIndex={sceneIndex}
        progress={progress}
        audioEnergy={activeEnergy}
        isNight={isNight}
      />

      <V4PaperAtmosphere
        palette={palette}
        sunbeamOpacity={isNight ? 0.14 : 0.42}
        dustCount={12}
        vignetteStrength={isNight ? 0.34 : 0.16}
      />

      <V4BrandWatermark palette={palette} isNight={isNight} />

      {calloutText ? (
        <V4MotionCallout
          text={calloutText}
          localFrame={localFrame}
          sceneDuration={sceneDuration}
          palette={palette}
          isNight={isNight}
          topPx={195}
        />
      ) : null}

      <V4CaptionTrack cues={captionCues} palette={palette} bottomOffsetPx={310} />

      <div
        style={{
          position: "absolute",
          bottom: 24,
          left: 56,
          right: 56,
          height: 6,
          borderRadius: 999,
          background: isNight ? "rgba(255,246,220,0.22)" : "rgba(35,26,22,0.18)",
          overflow: "hidden",
          zIndex: 55,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${(frame / Math.max(1, durationInFrames)) * 100}%`,
            borderRadius: 999,
            background: palette.terracotta,
          }}
        />
      </div>

      <HmkUnifiedCover
        titleFa={spec.titleFa}
        trackLabelFa={`قسمت ${spec.partNumber} از ${spec.totalParts}`}
        subtitleFa={cleanSetting}
      />
    </AbsoluteFill>
  );
};

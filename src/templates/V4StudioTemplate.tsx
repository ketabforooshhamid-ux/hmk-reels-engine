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
import { V4Backgrounds, V4ForegroundProps } from "../v4/components/V4Backgrounds";
import { V4BrandWatermark } from "../v4/components/V4BrandWatermark";
import { V4CaptionTrack } from "../v4/components/V4CaptionTrack";
import { V4CharacterArash } from "../v4/components/V4CharacterArash";
import { V4CharacterMina } from "../v4/components/V4CharacterMina";
import { V4MotionCallout } from "../v4/components/V4MotionCallout";
import { V4ObserverCat } from "../v4/components/V4ObserverCat";
import { V4PaperAtmosphere } from "../v4/components/V4PaperAtmosphere";
import {
  V4CaptionCue,
  V4CharacterPose,
  V4HandGesture,
  V4PaletteConfig,
  V4ShotSize,
} from "../v4/types";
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
  "OTS_SPLIT_DEPTH",
  "LOW_ANGLE_EXPANSION",
];

function mapSpeaker(raw: string): "narrator" | "mina" | "arash" {
  const s = (raw || "").toLowerCase();
  if (s === "mina" || s === "sara") return "mina";
  if (s === "arash" || s === "partner" || s === "critic") return "arash";
  return "narrator";
}

function getCatWorldPlacement(shotSize: V4ShotSize): {
  x: number;
  y: number;
  scale: number;
  lookX: number;
} {
  switch (shotSize) {
    case "WIDE_ASYMMETRIC":
      return { x: 895, y: 1126, scale: 0.88, lookX: -0.7 };
    case "COUCH_CONVERSATION":
      return { x: 865, y: 1200, scale: 0.86, lookX: -0.65 };
    case "NIGHT_PHONE_ROOM":
      return { x: 880, y: 1210, scale: 0.88, lookX: -0.6 };
    case "CAR_INTERIOR_EVENING":
      return { x: 885, y: 1235, scale: 0.82, lookX: -0.6 };
    default:
      return { x: 845, y: 1245, scale: 1.05, lookX: -0.35 };
  }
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
  const sceneCount = shots.length;
  const framesPerScene = Math.max(45, Math.floor(durationInFrames / sceneCount));
  const sceneIndex = Math.min(sceneCount - 1, Math.floor(frame / framesPerScene));
  const sceneStart = sceneIndex * framesPerScene;
  const sceneEnd =
    sceneIndex === sceneCount - 1 ? durationInFrames : (sceneIndex + 1) * framesPerScene;
  const localFrame = frame - sceneStart;
  const sceneDuration = Math.max(1, sceneEnd - sceneStart);
  const progress = Math.min(1, Math.max(0, localFrame / sceneDuration));
  const eased = Easing.inOut(Easing.cubic)(progress);

  const shotSize = shots[sceneIndex];
  const isNight = shotSize === "NIGHT_PHONE_ROOM" || shotSize === "CAR_INTERIOR_EVENING";
  const catSpot = getCatWorldPlacement(shotSize);

  const camZoom = interpolate(eased, [0, 1], [1.0, sceneIndex % 2 === 0 ? 1.045 : 1.038]);
  const camPanX = interpolate(
    eased,
    [0, 1],
    [sceneIndex % 2 === 0 ? 8 : -8, sceneIndex % 2 === 0 ? -8 : 8]
  );
  const camPanY = interpolate(eased, [0, 1], [0, -5]);

  const activeLine = spec.lines.find(
    (l) => currentSec >= l.startSec && currentSec <= l.endSec
  );
  const activeSpeaker = activeLine ? mapSpeaker(activeLine.speaker) : "narrator";
  const minaSpeaking = activeSpeaker === "mina";
  const arashSpeaking = activeSpeaker === "arash";

  const minaEnergy = getAudioEnergyAtFrame(env, frame, minaSpeaking);
  const arashEnergy = getAudioEnergyAtFrame(env, frame, arashSpeaking);

  const blinkWave = Math.sin(frame * 0.08 + 1.2);
  const eyeOpen = blinkWave > 0.96 ? 0.12 : 0.94;
  const emotion = activeLine?.emotion ?? "neutral";

  const minaGesture: V4HandGesture =
    shotSize === "NIGHT_PHONE_ROOM"
      ? "phone_check"
      : emotion === "anxious" || emotion === "angry"
        ? "arms_crossed"
        : emotion === "clarity" || emotion === "explaining"
          ? "open_calm"
          : minaSpeaking
            ? "subtle_reach"
            : "mug_hold";

  const minaPose: V4CharacterPose = {
    x: shotSize === "OTS_SPLIT_DEPTH" ? 650 : 645,
    y: shotSize === "COUCH_CONVERSATION" ? 865 : 830,
    scale: shotSize === "ECU_COLLAGE" ? 1.14 : 1.04,
    headTiltDeg: minaSpeaking ? -3 : 1.5,
    spineLeanDeg: emotion === "depressed" ? 6 : minaSpeaking ? -1.8 : 0.8,
    gazeX: arashSpeaking ? -6 : 2,
    gazeY: 2,
    eyeOpen,
    browRaise: emotion === "anxious" ? 0.45 : emotion === "angry" ? -0.5 : 0.1,
    mouth: minaSpeaking ? "speaking_open" : emotion === "clarity" ? "soft_smile" : "closed",
    handGesture: minaGesture,
    warmthGlow: emotion === "clarity" ? 0.85 : 0.45,
  };

  const arashVisible =
    shotSize === "COUCH_CONVERSATION" ||
    shotSize === "OTS_SPLIT_DEPTH" ||
    shotSize === "WIDE_ASYMMETRIC" ||
    arashSpeaking;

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

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isNight ? "#1A2029" : palette.paperBase,
        fontFamily: "'VazirmatnLocal', 'Vazirmatn', sans-serif",
      }}
    >
      <HmkFonts />
      {spec.audioFile ? <Audio src={staticFile(spec.audioFile)} /> : null}

      <AbsoluteFill
        style={{
          transform: `scale(${camZoom}) translate3d(${camPanX}px, ${camPanY}px, 0)`,
          transformOrigin: "center center",
        }}
      >
        <V4Backgrounds shotSize={shotSize} palette={palette} localFrame={localFrame} />

        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 25 }}
        >
          {arashVisible ? (
            <V4CharacterArash
              x={shotSize === "OTS_SPLIT_DEPTH" ? 285 : 315}
              y={shotSize === "COUCH_CONVERSATION" ? 875 : 835}
              scale={shotSize === "OTS_SPLIT_DEPTH" ? 1.06 : 1.0}
              opacity={arashSpeaking ? 1 : 0.94}
              palette={palette}
              isSpeaking={arashSpeaking}
              audioEnergy={arashEnergy}
            />
          ) : null}

          <V4CharacterMina pose={minaPose} palette={palette} audioEnergy={minaEnergy} />
          <V4ForegroundProps shotSize={shotSize} palette={palette} />
          <V4ObserverCat
            x={catSpot.x}
            y={catSpot.y}
            scale={catSpot.scale}
            isNight={isNight}
            lookX={catSpot.lookX}
          />
        </svg>
      </AbsoluteFill>

      <V4PaperAtmosphere
        palette={palette}
        sunbeamOpacity={isNight ? 0.16 : 0.56}
        dustCount={14}
        vignetteStrength={isNight ? 0.34 : 0.18}
      />

      <V4BrandWatermark palette={palette} isNight={isNight} />

      {calloutText ? (
        <V4MotionCallout
          text={calloutText}
          localFrame={localFrame}
          sceneDuration={sceneDuration}
          palette={palette}
          isNight={isNight}
          topPx={220}
        />
      ) : null}

      <V4CaptionTrack cues={captionCues} palette={palette} bottomOffsetPx={370} />

      <HmkUnifiedCover
        titleFa={spec.titleFa}
        trackLabelFa={`قسمت ${spec.partNumber} از ${spec.totalParts}`}
        subtitleFa={cleanSetting}
      />
    </AbsoluteFill>
  );
};

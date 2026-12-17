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
import { V4Backgrounds } from "../v4/components/V4Backgrounds";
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

/** Per-scene grounded coordinates so the observer cat sits naturally IN the room corner */
function getCatScenePlacement(shotSize: V4ShotSize): {
  bottomPx: number;
  rightPx: number;
  sizePx: number;
} {
  switch (shotSize) {
    case "COUCH_CONVERSATION":
      return { bottomPx: 500, rightPx: 38, sizePx: 185 };
    case "OTS_SPLIT_DEPTH":
      return { bottomPx: 490, rightPx: 26, sizePx: 170 };
    case "NIGHT_PHONE_ROOM":
      return { bottomPx: 470, rightPx: 54, sizePx: 180 };
    case "CAR_INTERIOR_EVENING":
      return { bottomPx: 510, rightPx: 48, sizePx: 165 };
    default:
      return { bottomPx: 485, rightPx: 44, sizePx: 190 };
  }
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
  const catSpot = getCatScenePlacement(shotSize);

  const camZoom = interpolate(eased, [0, 1], [1.0, sceneIndex % 2 === 0 ? 1.05 : 1.04]);
  const camPanX = interpolate(
    eased,
    [0, 1],
    [sceneIndex % 2 === 0 ? 10 : -10, sceneIndex % 2 === 0 ? -10 : 10]
  );
  const camPanY = interpolate(eased, [0, 1], [0, -6]);

  const activeLine = spec.lines.find(
    (l) => currentSec >= l.startSec && currentSec <= l.endSec
  );
  const activeSpeaker = activeLine ? mapSpeaker(activeLine.speaker) : "narrator";
  const minaSpeaking = activeSpeaker === "mina";
  const arashSpeaking = activeSpeaker === "arash";

  const minaEnergy = getAudioEnergyAtFrame(env, frame, minaSpeaking);
  const arashEnergy = getAudioEnergyAtFrame(env, frame, arashSpeaking);

  const blinkWave = Math.sin(frame * 0.08 + 1.2);
  const eyeOpen = blinkWave > 0.96 ? 0.12 : 0.92;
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
    x: shotSize === "OTS_SPLIT_DEPTH" ? 640 : 620,
    y: shotSize === "COUCH_CONVERSATION" ? 860 : 835,
    scale: shotSize === "ECU_COLLAGE" ? 1.15 : 1.02,
    headTiltDeg: minaSpeaking ? -3 : 2,
    spineLeanDeg: emotion === "depressed" ? 8 : minaSpeaking ? -2 : 1,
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

  const calloutText =
    sceneIndex === 0
      ? spec.sceneSettingFa || spec.titleFa
      : sceneIndex === sceneCount - 1
        ? spec.bridgeBackFa || `${spec.ctaKeyword} رو کامنت کن`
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

      {/* Camera-transformed scene world: characters & observer cat move WITH the room */}
      <AbsoluteFill
        style={{
          transform: `scale(${camZoom}) translate3d(${camPanX}px, ${camPanY}px, 0)`,
          transformOrigin: "center center",
        }}
      >
        <V4Backgrounds shotSize={shotSize} palette={palette} localFrame={localFrame} />

        {/* Dedicated SVG stage for sculpted matte clay characters (<g> elements require <svg>) */}
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 25 }}
        >
          {arashVisible ? (
            <V4CharacterArash
              x={shotSize === "OTS_SPLIT_DEPTH" ? 260 : 300}
              y={shotSize === "COUCH_CONVERSATION" ? 870 : 845}
              scale={shotSize === "OTS_SPLIT_DEPTH" ? 1.05 : 0.96}
              opacity={arashSpeaking ? 1 : 0.9}
              palette={palette}
              isSpeaking={arashSpeaking}
              audioEnergy={arashEnergy}
            />
          ) : null}

          <V4CharacterMina pose={minaPose} palette={palette} audioEnergy={minaEnergy} />
        </svg>

        {/* Permanent passive observer cat grounded inside the scene corner */}
        <V4ObserverCat
          isNight={isNight}
          bottomPx={catSpot.bottomPx}
          rightPx={catSpot.rightPx}
          sizePx={catSpot.sizePx}
        />
      </AbsoluteFill>

      <V4PaperAtmosphere
        palette={palette}
        sunbeamOpacity={isNight ? 0.16 : 0.6}
        dustCount={14}
        vignetteStrength={isNight ? 0.35 : 0.2}
      />

      <V4BrandWatermark palette={palette} isNight={isNight} />

      {calloutText ? (
        <V4MotionCallout
          text={calloutText}
          localFrame={localFrame}
          sceneDuration={sceneDuration}
          palette={palette}
          isNight={isNight}
          topPx={205}
        />
      ) : null}

      <V4CaptionTrack cues={captionCues} palette={palette} bottomOffsetPx={370} />

      <HmkUnifiedCover
        titleFa={spec.titleFa}
        trackLabelFa={`استودیو V4 • قسمت ${spec.partNumber} از ${spec.totalParts}`}
        subtitleFa={spec.sceneSettingFa}
      />
    </AbsoluteFill>
  );
};

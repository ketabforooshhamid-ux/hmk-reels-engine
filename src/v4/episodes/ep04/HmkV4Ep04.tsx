import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { V4Backgrounds } from "../../components/V4Backgrounds";
import { V4BrandWatermark } from "../../components/V4BrandWatermark";
import { V4CaptionTrack } from "../../components/V4CaptionTrack";
import { V4CharacterArash } from "../../components/V4CharacterArash";
import { V4CharacterMina } from "../../components/V4CharacterMina";
import { V4MotionCallout } from "../../components/V4MotionCallout";
import { V4PaperAtmosphere } from "../../components/V4PaperAtmosphere";
import { V4CharacterPose } from "../../types";
import { getAudioEnergyAtFrame } from "../../utils/audioSync";
import audioEnvelope from "./audio_envelope.json";
import {
  V4_EP04_CAPTIONS,
  V4_EP04_DIALOGUE_LINES,
  V4_EP04_PALETTE,
  V4_EP04_SCENES,
} from "./config";

const V4_FONT_CSS = `
@font-face {
  font-family: 'VazirmatnLocal';
  src: url('${staticFile("fonts/Vazirmatn-Regular.woff2")}') format('woff2');
  font-weight: 400;
  font-style: normal;
}
@font-face {
  font-family: 'VazirmatnLocal';
  src: url('${staticFile("fonts/Vazirmatn-Bold.woff2")}') format('woff2');
  font-weight: 700;
  font-style: normal;
}
@font-face {
  font-family: 'VazirmatnLocal';
  src: url('${staticFile("fonts/Vazirmatn-ExtraBold.woff2")}') format('woff2');
  font-weight: 800;
  font-style: normal;
}
`;

export const HmkV4Ep04: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;
  const palette = V4_EP04_PALETTE;

  const activeScene =
    V4_EP04_SCENES.find((s) => frame >= s.startFrame && frame < s.endFrame) ??
    V4_EP04_SCENES[V4_EP04_SCENES.length - 1];

  const localFrame = frame - activeScene.startFrame;
  const sceneDuration = Math.max(1, activeScene.endFrame - activeScene.startFrame);
  const progress = Math.min(1, Math.max(0, localFrame / sceneDuration));

  const easedProgress = Easing.inOut(Easing.cubic)(progress);
  const camZoom = interpolate(
    easedProgress,
    [0, 1],
    [activeScene.camera.zoomFrom, activeScene.camera.zoomTo]
  );
  const camPanX = interpolate(
    easedProgress,
    [0, 1],
    [activeScene.camera.panXFrom, activeScene.camera.panXTo]
  );
  const camPanY = interpolate(
    easedProgress,
    [0, 1],
    [activeScene.camera.panYFrom, activeScene.camera.panYTo]
  );

  const enterFade = interpolate(localFrame, [0, 10], [0.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitWash = interpolate(
    localFrame,
    [sceneDuration - 10, sceneDuration],
    [0, 0.22],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const activeLine = V4_EP04_DIALOGUE_LINES.find(
    (l) => currentSec >= l.startSec && currentSec <= l.endSec
  );
  const minaSpeaking = activeLine?.speakerId === "mina";
  const arashSpeaking = activeLine?.speakerId === "arash";
  const minaAudioEnergy = getAudioEnergyAtFrame(
    audioEnvelope.envelope,
    frame,
    minaSpeaking
  );
  const arashAudioEnergy = getAudioEnergyAtFrame(
    audioEnvelope.envelope,
    frame,
    arashSpeaking
  );

  const isNight = activeScene.shotSize === "NIGHT_PHONE_ROOM";

  let minaPose: V4CharacterPose;
  if (activeScene.shotSize === "NIGHT_PHONE_ROOM") {
    minaPose = {
      x: 560,
      y: 830,
      scale: 1.08,
      headTiltDeg: 3,
      spineLeanDeg: 2,
      gazeX: 4,
      gazeY: 5,
      eyeOpen: 0.88,
      browRaise: 0.24,
      mouth: "tense",
      handGesture: "phone_check",
      warmthGlow: 0.3,
    };
  } else if (activeScene.shotSize === "COUCH_CONVERSATION") {
    const leanBack = interpolate(localFrame, [20, 160], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const isGuarded = !minaSpeaking && arashSpeaking;
    minaPose = {
      x: 730 + leanBack * 12,
      y: 815,
      scale: 1.04,
      headTiltDeg: isGuarded ? -4 : -2,
      spineLeanDeg: isGuarded ? 3 : -1,
      gazeX: -7,
      gazeY: 0,
      eyeOpen: 0.9,
      browRaise: isGuarded ? -0.14 : 0.2,
      mouth: minaSpeaking ? "speaking_open" : "tense",
      handGesture: isGuarded ? "arms_crossed" : "subtle_reach",
      warmthGlow: 0.42,
    };
  } else if (activeScene.shotSize === "ECU_COLLAGE") {
    const weight = interpolate(localFrame, [25, 160], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    minaPose = {
      x: 425,
      y: 790,
      scale: 2.35,
      headTiltDeg: interpolate(weight, [0, 1], [1.5, -3]),
      spineLeanDeg: 0,
      gazeX: 2,
      gazeY: 2.5 * weight,
      eyeOpen: interpolate(weight, [0, 1], [0.92, 0.74]),
      browRaise: -0.22 * weight,
      mouth: weight > 0.45 ? "tense" : "closed",
      handGesture: "lap_rest",
      warmthGlow: 0.36,
    };
  } else {
    const settle = interpolate(localFrame, [0, 60], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    minaPose = {
      x: 540,
      y: 800,
      scale: 1.24,
      headTiltDeg: interpolate(settle, [0, 1], [-2, 0]),
      spineLeanDeg: 0,
      gazeX: 0,
      gazeY: 0,
      eyeOpen: 0.96,
      browRaise: 0.18,
      mouth: minaSpeaking ? "speaking_open" : "soft_smile",
      handGesture: "open_calm",
      warmthGlow: 0.95,
    };
  }

  return (
    <AbsoluteFill style={{ backgroundColor: activeScene.dominantBgHex, overflow: "hidden" }}>
      <style>{V4_FONT_CSS}</style>

      <AbsoluteFill
        style={{
          transform: `translate(${camPanX}px, ${camPanY}px) scale(${camZoom})`,
          transformOrigin: "center center",
          opacity: enterFade,
        }}
      >
        <V4Backgrounds
          shotSize={activeScene.shotSize}
          palette={palette}
          localFrame={localFrame}
        />

        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0 }}
        >
          {activeScene.shotSize === "COUCH_CONVERSATION" && (
            <V4CharacterArash
              x={305}
              y={800}
              scale={1.06}
              opacity={0.98}
              palette={palette}
              isSpeaking={arashSpeaking}
              audioEnergy={arashAudioEnergy}
            />
          )}

          <V4CharacterMina
            pose={minaPose}
            palette={palette}
            audioEnergy={minaAudioEnergy}
          />
        </svg>

        <V4PaperAtmosphere
          palette={palette}
          sunbeamOpacity={activeScene.sunbeamOpacity}
          dustCount={12}
          vignetteStrength={isNight ? 0.28 : 0.18}
        />

        {exitWash > 0 && (
          <AbsoluteFill
            style={{
              backgroundColor: isNight ? "#1A1F28" : palette.goldenCream,
              opacity: exitWash,
              pointerEvents: "none",
            }}
          />
        )}
      </AbsoluteFill>

      {activeScene.motionGraphicTextFa && (
        <V4MotionCallout
          text={activeScene.motionGraphicTextFa}
          localFrame={localFrame}
          sceneDuration={sceneDuration}
          palette={palette}
          isNight={isNight}
          topPx={activeScene.shotSize === "ECU_COLLAGE" ? 268 : 220}
        />
      )}

      <V4BrandWatermark palette={palette} isNight={isNight} />

      <V4CaptionTrack
        cues={V4_EP04_CAPTIONS}
        palette={palette}
        bottomOffsetPx={390}
      />
    </AbsoluteFill>
  );
};

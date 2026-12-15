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
import { V4CaptionTrack } from "../../components/V4CaptionTrack";
import { V4CharacterArash } from "../../components/V4CharacterArash";
import { V4CharacterMina } from "../../components/V4CharacterMina";
import { V4PaperAtmosphere } from "../../components/V4PaperAtmosphere";
import { V4CharacterPose } from "../../types";
import {
  V4_EP02_CAPTIONS,
  V4_EP02_PALETTE,
  V4_EP02_SCENES,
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

export const HmkV4Ep02: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;
  const palette = V4_EP02_PALETTE;

  const activeScene =
    V4_EP02_SCENES.find((s) => frame >= s.startFrame && frame < s.endFrame) ??
    V4_EP02_SCENES[V4_EP02_SCENES.length - 1];

  const localFrame = frame - activeScene.startFrame;
  const sceneDuration = activeScene.endFrame - activeScene.startFrame;
  const progress = Math.min(1, Math.max(0, localFrame / sceneDuration));

  // Smooth cubic camera rig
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

  const enterFade = interpolate(localFrame, [0, 10], [0.35, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitWash = interpolate(
    localFrame,
    [sceneDuration - 10, sceneDuration],
    [0, 0.25],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Speaker active states synced to V4_EP02_DIALOGUE_LINES
  const minaSpeaking =
    (currentSec >= 8.5 && currentSec <= 12.2) ||
    (currentSec >= 27.4 && currentSec <= 30.8);
  const arashSpeaking = currentSec >= 12.7 && currentSec <= 16.4;
  const audioEnergy =
    minaSpeaking || arashSpeaking ? 0.55 + 0.35 * Math.sin(frame * 0.65) : 0;

  let minaPose: V4CharacterPose;
  if (activeScene.shotSize === "WIDE_ASYMMETRIC") {
    minaPose = {
      x: 685,
      y: 825,
      scale: 1.05,
      headTiltDeg: interpolate(progress, [0, 1], [-1, -4]),
      spineLeanDeg: 1.5,
      gazeX: -6,
      gazeY: 1,
      eyeOpen: 0.92,
      browRaise: 0.12,
      mouth: "closed",
      handGesture: "mug_hold",
      warmthGlow: 0.65,
    };
  } else if (activeScene.shotSize === "OTS_SPLIT_DEPTH") {
    const leanIn = interpolate(localFrame, [15, 140], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    minaPose = {
      x: 730 - leanIn * 18,
      y: 785,
      scale: 1.12,
      headTiltDeg: arashSpeaking ? 4 : -2,
      spineLeanDeg: minaSpeaking ? -3 : 2,
      gazeX: -8,
      gazeY: 0,
      eyeOpen: 0.94,
      browRaise: minaSpeaking ? 0.38 : 0.15,
      mouth: minaSpeaking ? "speaking_open" : "tense",
      handGesture: "lap_rest",
      warmthGlow: 0.45,
    };
  } else if (activeScene.shotSize === "ECU_COLLAGE") {
    const weight = interpolate(localFrame, [35, 140], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    minaPose = {
      x: 425,
      y: 790,
      scale: 2.35,
      headTiltDeg: interpolate(weight, [0, 1], [1.5, -2.5]),
      spineLeanDeg: 0,
      gazeX: 2,
      gazeY: 2.5 * weight,
      eyeOpen: interpolate(weight, [0, 1], [0.9, 0.74]),
      browRaise: -0.22 * weight,
      mouth: weight > 0.45 ? "tense" : "closed",
      handGesture: "lap_rest",
      warmthGlow: 0.35,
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

  const titleOpacity = interpolate(
    localFrame,
    [12, 30, sceneDuration - 18, sceneDuration],
    [0, 0.88, 0.88, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: palette.warmHoney, overflow: "hidden" }}>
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

        {activeScene.motionGraphicTextFa && (
          <div
            dir="rtl"
            style={{
              position: "absolute",
              top: activeScene.shotSize === "ECU_COLLAGE" ? 275 : 230,
              right: activeScene.shotSize === "WIDE_ASYMMETRIC" ? 95 : 90,
              fontFamily: "'VazirmatnLocal', 'Vazirmatn', sans-serif",
              fontSize: activeScene.shotSize === "WIDE_ASYMMETRIC" ? 42 : 34,
              fontWeight: 800,
              color: palette.espressoInk,
              opacity: titleOpacity,
              letterSpacing: 0,
              textAlign: "right",
            }}
          >
            {activeScene.motionGraphicTextFa}
          </div>
        )}

        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <V4CharacterMina
            pose={minaPose}
            palette={palette}
            audioEnergy={audioEnergy}
          />

          {activeScene.shotSize === "OTS_SPLIT_DEPTH" && (
            <V4CharacterArash
              x={250}
              y={910}
              scale={1.45}
              opacity={0.96}
              palette={palette}
              isSpeaking={arashSpeaking}
              foregroundBlurPx={arashSpeaking ? 0.6 : 1.2}
            />
          )}
        </svg>

        <V4PaperAtmosphere
          palette={palette}
          sunbeamOpacity={activeScene.sunbeamOpacity}
          dustCount={14}
          vignetteStrength={activeScene.shotSize === "ECU_COLLAGE" ? 0.28 : 0.18}
        />

        {exitWash > 0 && (
          <AbsoluteFill
            style={{
              backgroundColor: palette.goldenCream,
              opacity: exitWash,
              pointerEvents: "none",
            }}
          />
        )}
      </AbsoluteFill>

      <div
        style={{
          position: "absolute",
          top: 120,
          left: 72,
          fontFamily: "'VazirmatnLocal', sans-serif",
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: "0.14em",
          color: palette.espressoInk,
          opacity: 0.45,
          pointerEvents: "none",
        }}
      >
        HAMIDHMK.IR • V4
      </div>

      <V4CaptionTrack
        cues={V4_EP02_CAPTIONS}
        palette={palette}
        bottomOffsetPx={390}
      />
    </AbsoluteFill>
  );
};

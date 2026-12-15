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
  V4_EP01_CAPTIONS,
  V4_EP01_PALETTE,
  V4_EP01_SCENES,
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

export const HmkV4Ep01: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;
  const palette = V4_EP01_PALETTE;

  // Determine active scene
  const activeScene =
    V4_EP01_SCENES.find((s) => frame >= s.startFrame && frame < s.endFrame) ??
    V4_EP01_SCENES[V4_EP01_SCENES.length - 1];

  const localFrame = frame - activeScene.startFrame;
  const sceneDuration = activeScene.endFrame - activeScene.startFrame;
  const progress = Math.min(1, Math.max(0, localFrame / sceneDuration));

  // Smooth camera motion per scene
  const easedProgress = Easing.inOut(Easing.quad)(progress);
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

  // Subtle warm light-wash transition at scene boundaries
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

  // Speaker active states for mouth animation
  const arashSpeaking = currentSec >= 8.6 && currentSec <= 11.8;
  const minaSpeaking =
    (currentSec >= 12.3 && currentSec <= 15.2) ||
    (currentSec >= 27.6 && currentSec <= 30.8);
  const audioEnergy = minaSpeaking || arashSpeaking ? 0.55 + 0.35 * Math.sin(frame * 0.65) : 0;

  // Controlled, subtle acting pose per scene
  let minaPose: V4CharacterPose;
  if (activeScene.shotSize === "WIDE_ASYMMETRIC") {
    // Scene 1: Seated at right third, gazing gently toward empty chair on left
    minaPose = {
      x: 690,
      y: 825,
      scale: 1.05,
      headTiltDeg: interpolate(progress, [0, 1], [-2, -5]),
      spineLeanDeg: 1.5,
      gazeX: -6,
      gazeY: 1,
      eyeOpen: 0.92,
      browRaise: 0.15,
      mouth: "closed",
      handGesture: "mug_hold",
      warmthGlow: 0.7,
    };
  } else if (activeScene.shotSize === "OTS_SPLIT_DEPTH") {
    // Scene 2: Shrinking slightly as Arash speaks, polite forced smile
    const shrink = interpolate(localFrame, [30, 180], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    minaPose = {
      x: 725,
      y: 785 + shrink * 14,
      scale: 1.15 - shrink * 0.04,
      headTiltDeg: 3 + shrink * 3,
      spineLeanDeg: 2 + shrink * 3.5,
      gazeX: -7,
      gazeY: 0,
      eyeOpen: 0.86,
      browRaise: 0.35 * shrink,
      mouth: minaSpeaking ? "speaking_open" : "soft_smile",
      handGesture: "lap_rest",
      warmthGlow: 0.55 - shrink * 0.25,
    };
  } else if (activeScene.shotSize === "ECU_COLLAGE") {
    // Scene 3: Asymmetric ECU (upper-left rule of thirds), micro-hesitation then quiet weight
    const drop = interpolate(localFrame, [40, 140], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    minaPose = {
      x: 425,
      y: 790,
      scale: 2.35,
      headTiltDeg: interpolate(drop, [0, 1], [1.5, -2.5]),
      spineLeanDeg: 0,
      gazeX: 2,
      gazeY: 2.5 * drop,
      eyeOpen: interpolate(drop, [0, 1], [0.9, 0.72]),
      browRaise: -0.25 * drop,
      mouth: drop > 0.45 ? "tense" : "soft_smile",
      handGesture: "lap_rest",
      warmthGlow: 0.35,
    };
  } else {
    // Scene 4: Grounded, open warm expansion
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
      browRaise: 0.2,
      mouth: minaSpeaking ? "speaking_open" : "soft_smile",
      handGesture: "open_calm",
      warmthGlow: 0.95,
    };
  }

  // Integrated Motion Graphics Typography (placed directly in scene composition, not repetitive boxes)
  const titleOpacity = interpolate(localFrame, [12, 30, sceneDuration - 18, sceneDuration], [0, 0.88, 0.88, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: palette.warmHoney, overflow: "hidden" }}>
      <style>{V4_FONT_CSS}</style>

      {/* Camera-transformed Visual Stage */}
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

        {/* Integrated Scene Typography (Asymmetric per scene) */}
        {activeScene.motionGraphicTextFa && (
          <div
            dir="rtl"
            style={{
              position: "absolute",
              top: activeScene.shotSize === "ECU_COLLAGE" ? 260 : 230,
              right: activeScene.shotSize === "WIDE_ASYMMETRIC" ? 95 : 130,
              left: activeScene.shotSize === "ECU_COLLAGE" ? 360 : undefined,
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

        {/* Character SVG Layer */}
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <V4CharacterMina pose={minaPose} palette={palette} audioEnergy={audioEnergy} />

          {/* Arash appears in Scene 2 OTS foreground left */}
          {activeScene.shotSize === "OTS_SPLIT_DEPTH" && (
            <V4CharacterArash
              x={250}
              y={910}
              scale={1.45}
              opacity={0.94}
              palette={palette}
              isSpeaking={arashSpeaking}
              foregroundBlurPx={1.4}
            />
          )}
        </svg>

        <V4PaperAtmosphere
          palette={palette}
          sunbeamOpacity={activeScene.sunbeamOpacity}
          dustCount={14}
          vignetteStrength={activeScene.shotSize === "ECU_COLLAGE" ? 0.28 : 0.18}
        />

        {/* Warm transition wash */}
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

      {/* Subtle Studio Watermark (Top Safe Zone) */}
      <div
        style={{
          position: "absolute",
          top: 205,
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

      {/* Mandatory RTL Persian Subtitles (Safe Zone, outside camera transform) */}
      <V4CaptionTrack cues={V4_EP01_CAPTIONS} palette={palette} bottomOffsetPx={390} />
    </AbsoluteFill>
  );
};

import React from "react";
import { Composition } from "remotion";
import {
  VisualMetaphorReel,
  HMK_V4_PILOT_FPS,
  HMK_V4_PILOT_TOTAL_FRAMES,
} from "./VisualMetaphorReel";
import {
  HyperIndependenceReel,
  HMK_V4_KW002_FPS,
  HMK_V4_KW002_TOTAL_FRAMES,
} from "./HyperIndependenceReel";

export const V4Root: React.FC = () => {
  return (
    <>
      <Composition
        id="HmkV4-Editorial-Pilot"
        component={VisualMetaphorReel}
        durationInFrames={HMK_V4_PILOT_TOTAL_FRAMES}
        fps={HMK_V4_PILOT_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="HmkV4-HyperIndependence"
        component={HyperIndependenceReel}
        durationInFrames={HMK_V4_KW002_TOTAL_FRAMES}
        fps={HMK_V4_KW002_FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};

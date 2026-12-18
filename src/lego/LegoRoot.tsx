import React from "react";
import { Composition } from "remotion";
import {
  LegoSolo01Reel,
  LegoStory01Reel,
  LegoStory02Reel,
  LegoTrialV1V23HybridReel,
  LEGO_REEL_FPS,
  LEGO_REEL_TOTAL_FRAMES,
} from "./StorySoloReel";

export const LegoRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Lego-Trial-V1V23-Hybrid"
        component={LegoTrialV1V23HybridReel}
        durationInFrames={LEGO_REEL_TOTAL_FRAMES}
        fps={LEGO_REEL_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Lego-Story-01"
        component={LegoStory01Reel}
        durationInFrames={LEGO_REEL_TOTAL_FRAMES}
        fps={LEGO_REEL_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Lego-Solo-01"
        component={LegoSolo01Reel}
        durationInFrames={LEGO_REEL_TOTAL_FRAMES}
        fps={LEGO_REEL_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Lego-Story-02"
        component={LegoStory02Reel}
        durationInFrames={LEGO_REEL_TOTAL_FRAMES}
        fps={LEGO_REEL_FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};

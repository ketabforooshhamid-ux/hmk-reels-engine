import React from "react";
import { Composition } from "remotion";
import { ReelV34_Trial01, V34_FPS, V34_TOTAL_FRAMES } from "./ReelV34_Trial01";
import {
  ReelV34_Ep12_Deservingness,
  EP12_FPS,
  EP12_TOTAL_FRAMES,
} from "./ReelV34_Ep12_Deservingness";
import {
  ReelEp38_SilenceAnxiety_SoloClay,
  EP38_FPS,
  EP38_TOTAL_FRAMES,
} from "./ReelEp38_SilenceAnxiety_SoloClay";
import {
  LegoSolo01Reel,
  LegoStory01Reel,
  LegoStory02Reel,
  LEGO_REEL_FPS,
  LEGO_REEL_TOTAL_FRAMES,
} from "./lego/StorySoloReel";
import { SoloV34Template } from "./templates/SoloV34Template";
import { V4StudioTemplate } from "./templates/V4StudioTemplate";
import { SoloEpisodeSpec, V4StudioEpisodeSpec } from "./templates/types";
import episodesIndex from "../content/episodes_index.json";

const dynamicSolo = (episodesIndex as { solo?: SoloEpisodeSpec[] }).solo ?? [];
const dynamicV4Studio =
  (episodesIndex as { v4_studio?: V4StudioEpisodeSpec[] }).v4_studio ?? [];

export const RemotionRoot: React.FC = () => {
  return (
    <>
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
      <Composition
        id="Reel-V34-Trial01"
        component={ReelV34_Trial01}
        durationInFrames={V34_TOTAL_FRAMES}
        fps={V34_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel-V34-Ep12-Deservingness"
        component={ReelV34_Ep12_Deservingness}
        durationInFrames={EP12_TOTAL_FRAMES}
        fps={EP12_FPS}
        width={1080}
        height={1920}
      />
      {dynamicSolo.map((spec) => (
        <Composition
          key={spec.compositionId}
          id={spec.compositionId}
          component={SoloV34Template}
          defaultProps={{ spec }}
          durationInFrames={Math.max(90, Math.round(spec.durationSec * (spec.fps ?? 30)))}
          fps={spec.fps ?? 30}
          width={1080}
          height={1920}
        />
      ))}
      {dynamicV4Studio.map((spec) => (
        <Composition
          key={spec.compositionId}
          id={spec.compositionId}
          component={V4StudioTemplate}
          defaultProps={{ spec }}
          durationInFrames={Math.max(90, Math.round(spec.durationSec * (spec.fps ?? 30)))}
          fps={spec.fps ?? 30}
          width={1080}
          height={1920}
        />
      ))}
      <Composition
        id="SoloClay-V4-Ep38-SilenceAnxiety"
        component={ReelEp38_SilenceAnxiety_SoloClay}
        durationInFrames={EP38_TOTAL_FRAMES}
        fps={EP38_FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};

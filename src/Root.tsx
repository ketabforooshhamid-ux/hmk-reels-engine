import React from "react";
import { Composition } from "remotion";
import { ReelV34_Trial01, V34_FPS, V34_TOTAL_FRAMES } from "./ReelV34_Trial01";
import { ReelGPT6HumanTensionTrial, GPT6_FPS, GPT6_TOTAL_FRAMES } from "./GPT6HumanTensionTrial";
import {
  ReelV34_Ep12_Deservingness,
  EP12_FPS,
  EP12_TOTAL_FRAMES,
} from "./ReelV34_Ep12_Deservingness";
import { SoloV34Template } from "./templates/SoloV34Template";
import { StoryV4Template } from "./templates/StoryV4Template";
import { SoloEpisodeSpec, StoryEpisodeSpec } from "./templates/types";
import episodesIndex from "../content/episodes_index.json";

const dynamicSolo = ((episodesIndex as { solo: SoloEpisodeSpec[] }).solo ?? []).filter((spec) => spec.styleVersion === "adamak_v3_plus_v4");
const dynamicStory = ((episodesIndex as unknown as { story: StoryEpisodeSpec[] }).story ?? []).filter((spec) => spec.styleVersion === "bartermotion_v4");

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Reel-V34-Trial01"
        component={ReelV34_Trial01}
        durationInFrames={V34_TOTAL_FRAMES}
        fps={V34_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel-GPT6-HumanTension-01"
        component={ReelGPT6HumanTensionTrial}
        durationInFrames={GPT6_TOTAL_FRAMES}
        fps={GPT6_FPS}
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
      {dynamicStory.map((spec) => (
        <Composition
          key={spec.compositionId}
          id={spec.compositionId}
          component={StoryV4Template}
          defaultProps={{ spec }}
          durationInFrames={Math.max(90, Math.round(spec.durationSec * (spec.fps ?? 30)))}
          fps={spec.fps ?? 30}
          width={1080}
          height={1920}
        />
      ))}
    </>
  );
};

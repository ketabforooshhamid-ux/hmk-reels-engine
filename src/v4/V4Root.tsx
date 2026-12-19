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
import { StoryTemplateV4 } from "./StoryTemplateV4";
import { EpisodeV4 } from "./schema";
import kw003Data from "../../episodes/kw-003-stonewalling.json";
import kw004Data from "../../episodes/kw-004-workplace-anxiety.json";

const kw003Episode = kw003Data as EpisodeV4;
const kw004Episode = kw004Data as EpisodeV4;

export const V4Root: React.FC = () => {
  return (
    <>
      <Composition
        id="HmkV4-WorkplaceAnxiety"
        component={StoryTemplateV4}
        defaultProps={kw004Episode}
        durationInFrames={Math.round(kw004Episode.totalSec * kw004Episode.fps)}
        fps={kw004Episode.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="HmkV4-StoryTemplate"
        component={StoryTemplateV4}
        defaultProps={kw003Episode}
        durationInFrames={Math.round(kw003Episode.totalSec * kw003Episode.fps)}
        fps={kw003Episode.fps}
        width={1080}
        height={1920}
      />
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

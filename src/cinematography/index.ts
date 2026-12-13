import { CaptionCue } from "../HmkCaptionTrack";
import { StoryboardPlan } from "../storyboard/schema";
import { buildFramingProfiles } from "./cameraGrammar";
import { buildEditorialBeats } from "./editingRhythm";
import { compileSoundNarrativePlan } from "./soundNarrative";
import { CinematographyBundle, CinematographyBundleSchema } from "./types";

export * from "./types";
export * from "./cameraGrammar";
export * from "./editingRhythm";
export * from "./soundNarrative";
export * from "./visualEvents";

export function compileCinematographyBundle(
  plan: StoryboardPlan,
  cues: CaptionCue[]
): CinematographyBundle {
  const bundle: CinematographyBundle = {
    episodeRef: plan.episodeRef,
    fps: plan.fps,
    totalFrames: plan.totalFrames,
    framingProfiles: buildFramingProfiles(plan),
    editorialBeats: buildEditorialBeats(plan),
    soundPlan: compileSoundNarrativePlan(plan, cues),
  };

  return CinematographyBundleSchema.parse(bundle);
}

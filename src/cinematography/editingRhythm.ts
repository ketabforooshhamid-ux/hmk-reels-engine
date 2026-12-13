import { StoryboardPlan, StoryboardScene } from "../storyboard/schema";
import { EditorialBeat, PacingMode, TransitionKind } from "./types";

function inferPacingMode(
  scene: StoryboardScene,
  idx: number,
  total: number
): PacingMode {
  if (idx === 0) return "hook_punch";
  if (idx === total - 1) return "loop_bridge";
  if (scene.characterState.emotion === "clarity") return "release_expand";
  if (scene.characterState.emotion === "anxious") {
    return "tension_build";
  }
  return "breath_hold";
}

function inferTransition(mode: PacingMode): TransitionKind {
  switch (mode) {
    case "hook_punch":
      return "iris_compass";
    case "tension_build":
      return "dissolve";
    case "breath_hold":
      return "breath_pause";
    case "release_expand":
      return "light_wash";
    case "loop_bridge":
      return "iris_compass";
  }
}

/**
 * Compiles editorial pacing beats with V3.1 4-6 frame pre-cue lead
 * and end-of-reel loop bridge readiness.
 */
export function buildEditorialBeats(plan: StoryboardPlan): EditorialBeat[] {
  const total = plan.scenes.length;
  return plan.scenes.map((scene, idx) => {
    const startFrame = Math.round(scene.startSec * plan.fps);
    const endFrame = Math.max(startFrame + 15, Math.round(scene.endSec * plan.fps));
    const pacingMode = inferPacingMode(scene, idx, total);
    const transitionIn = inferTransition(pacingMode);

    return {
      sceneId: scene.sceneId,
      startFrame,
      endFrame,
      pacingMode,
      preCueLeadFrames: idx === 0 ? 4 : 5,
      transitionIn,
      transitionDurationFrames: pacingMode === "release_expand" ? 14 : 10,
      loopBridgeReady: idx === total - 1,
    };
  });
}

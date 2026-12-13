import { StoryboardPlan, StoryboardScene } from "../storyboard/schema";
import { ActingBehaviorId, ActingTimelineClip } from "./types";

function inferBehaviorForScene(scene: StoryboardScene): ActingBehaviorId {
  const emotion = scene.characterState.emotion;
  const goal = scene.narrativeGoal.toLowerCase();

  if (emotion === "anxious") {
    if (goal.includes("conflict") || goal.includes("split")) {
      return "self_conflict";
    }
    return "anxiety";
  }
  if (emotion === "clarity") return "calming";
  if (emotion === "sad") return "shame";
  if (emotion === "explaining") return "hesitation";
  return "submission";
}

/**
 * Compiles a validated Phase 2 StoryboardPlan into Phase 3 ActingTimelineClips
 * without mutating or breaking StoryboardPlan contracts.
 */
export function compileStoryboardActingClips(
  plan: StoryboardPlan
): ActingTimelineClip[] {
  return plan.scenes.map((scene) => {
    const startFrame = Math.round(scene.startSec * plan.fps);
    const endFrame = Math.max(startFrame + 15, Math.round(scene.endSec * plan.fps));
    const behavior = inferBehaviorForScene(scene);

    const hasHeavyProp = scene.props.some((p) =>
      p.toLowerCase().includes("sphere") || p.toLowerCase().includes("heavy")
    );
    const hasTether = scene.props.some((p) =>
      p.toLowerCase().includes("tether")
    );

    return {
      id: `acting-${scene.sceneId}`,
      behavior,
      temporal: {
        startFrame,
        endFrame,
        reactionDelayFrames: scene.index === 0 ? 0 : 4,
        attackFrames: 12,
        releaseFrames: 12,
        intensity: 0.85,
      },
      propInteraction: hasHeavyProp
        ? {
            propType: "heavy_weight",
            propX: 540,
            propY: 820,
            pullStrength: 0.65,
          }
        : hasTether
        ? {
            propType: "tether",
            propX: 780,
            propY: 560,
            pullStrength: 0.7,
          }
        : undefined,
    };
  });
}

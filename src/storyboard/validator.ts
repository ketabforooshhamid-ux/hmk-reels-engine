import { KnowledgeConcept } from "../knowledge/schema";
import { StoryboardPlan, StoryboardPlanSchema } from "./schema";

export interface StoryboardValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  metrics: {
    sceneCount: number;
    totalDurationSec: number;
    avgSceneDurationSec: number;
    maxKineticWords: number;
  };
}

export function validateStoryboard(
  input: unknown,
  knowledgeConcept?: KnowledgeConcept
): StoryboardValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const parsed = StoryboardPlanSchema.safeParse(input);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      errors.push(`Schema error at ${issue.path.join(".")}: ${issue.message}`);
    }
    return {
      valid: false,
      errors,
      warnings,
      metrics: {
        sceneCount: 0,
        totalDurationSec: 0,
        avgSceneDurationSec: 0,
        maxKineticWords: 0,
      },
    };
  }

  const plan: StoryboardPlan = parsed.data;
  let maxKineticWords = 0;

  // 1. Check scene index ordering and timeline continuity
  for (let i = 0; i < plan.scenes.length; i++) {
    const scene = plan.scenes[i];
    if (scene.index !== i) {
      errors.push(
        `Scene "${scene.sceneId}" has index ${scene.index}, expected ${i}.`
      );
    }
    if (scene.endSec <= scene.startSec) {
      errors.push(
        `Scene "${scene.sceneId}" has endSec (${scene.endSec}) <= startSec (${scene.startSec}).`
      );
    }
    const expectedDuration = Number((scene.endSec - scene.startSec).toFixed(2));
    if (Math.abs(scene.durationSec - expectedDuration) > 0.2) {
      errors.push(
        `Scene "${scene.sceneId}" durationSec (${scene.durationSec}) does not match endSec - startSec (${expectedDuration}).`
      );
    }
    if (i > 0) {
      const prev = plan.scenes[i - 1];
      if (scene.startSec < prev.endSec - 0.1) {
        errors.push(
          `Scene "${scene.sceneId}" overlaps previous scene "${prev.sceneId}" (${scene.startSec} < ${prev.endSec}).`
        );
      }
    }

    // 2. Dual-Channel kinetic punch text word cap (<= 4 words)
    const words = scene.subtitles.kineticPunchTextFa
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (words.length > maxKineticWords) {
      maxKineticWords = words.length;
    }
    if (words.length > 4) {
      errors.push(
        `Scene "${scene.sceneId}" kineticPunchTextFa exceeds 4-word Dual-Channel limit (${words.length} words).`
      );
    }

    // 3. Pattern-interrupt pacing advisory for long scenes
    if (scene.durationSec > 12) {
      warnings.push(
        `Scene "${scene.sceneId}" is ${scene.durationSec}s (>12s); ensure internal cue-anchored prop/motion beats preserve Pattern Interrupt pacing.`
      );
    }
  }

  // 4. Optional cross-phase knowledge traceability check
  if (knowledgeConcept) {
    if (plan.knowledgeConceptId !== knowledgeConcept.id) {
      errors.push(
        `Storyboard knowledgeConceptId "${plan.knowledgeConceptId}" does not match "${knowledgeConcept.id}".`
      );
    }
    const validNodes = new Set(
      knowledgeConcept.causalModel.nodes.map((n) => n.id)
    );
    const validMetaphors = new Set(
      knowledgeConcept.visualMetaphors.map((m) => m.id)
    );

    for (const scene of plan.scenes) {
      for (const nodeId of scene.knowledgeNodeIds) {
        if (!validNodes.has(nodeId)) {
          errors.push(
            `Scene "${scene.sceneId}" references unknown causal node "${nodeId}".`
          );
        }
      }
      for (const metaId of scene.metaphorIds) {
        if (!validMetaphors.has(metaId)) {
          errors.push(
            `Scene "${scene.sceneId}" references unknown visual metaphor "${metaId}".`
          );
        }
      }
    }
  }

  const totalSceneDuration = plan.scenes.reduce(
    (acc, s) => acc + s.durationSec,
    0
  );

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    metrics: {
      sceneCount: plan.scenes.length,
      totalDurationSec: plan.totalDurationSec,
      avgSceneDurationSec: Number(
        (totalSceneDuration / plan.scenes.length).toFixed(2)
      ),
      maxKineticWords,
    },
  };
}

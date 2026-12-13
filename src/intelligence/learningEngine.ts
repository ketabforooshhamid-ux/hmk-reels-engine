import { z } from "zod";
import { SkillRecord } from "./skillRegistry";

export const VideoPerformanceMetricsSchema = z.object({
  episodeRef: z.string().min(1),
  views: z.number().int().min(0),
  stopRatePct: z.number().min(0).max(100),
  avgRetentionPct: z.number().min(0).max(100),
  completionRatePct: z.number().min(0).max(100),
  rewatchRatePct: z.number().min(0).max(100),
  savesPer1k: z.number().min(0),
  sharesPer1k: z.number().min(0),
  commentQuestionDepthScore: z.number().min(0).max(100),
});

export type VideoPerformanceMetrics = z.infer<typeof VideoPerformanceMetricsSchema>;

export interface LearningEvaluationResult {
  compositeScore: number;
  recommendation: "PROMOTE_TO_ACCEPTED" | "KEEP_EXPERIMENTAL" | "ROLLBACK_RECOMMENDED";
  reasons: string[];
}

/**
 * Multi-dimensional video learning evaluator:
 * Views alone NEVER qualify a technique for promotion.
 * Evaluates stop-rate, retention, rewatch, saves/shares, and comment question depth.
 */
export function evaluateVideoPerformance(
  metrics: VideoPerformanceMetrics
): LearningEvaluationResult {
  const m = VideoPerformanceMetricsSchema.parse(metrics);
  const reasons: string[] = [];

  const compositeScore = Math.round(
    m.stopRatePct * 0.2 +
      m.avgRetentionPct * 0.25 +
      m.completionRatePct * 0.15 +
      m.rewatchRatePct * 0.15 +
      Math.min(100, m.savesPer1k * 2.5) * 0.1 +
      Math.min(100, m.sharesPer1k * 3) * 0.05 +
      m.commentQuestionDepthScore * 0.1
  );

  if (m.views > 5000 && m.avgRetentionPct < 35) {
    reasons.push("High views with low retention (<35%) does not indicate educational success.");
  }
  if (m.commentQuestionDepthScore >= 65) {
    reasons.push("Strong viewer self-reflection & deeper questions in comments.");
  }
  if (m.rewatchRatePct >= 15) {
    reasons.push("High rewatch rate indicates effective narrative loop.");
  }

  let recommendation: LearningEvaluationResult["recommendation"] = "KEEP_EXPERIMENTAL";
  if (compositeScore >= 68 && m.avgRetentionPct >= 45 && m.commentQuestionDepthScore >= 50) {
    recommendation = "PROMOTE_TO_ACCEPTED";
  } else if (compositeScore < 40 || m.avgRetentionPct < 28) {
    recommendation = "ROLLBACK_RECOMMENDED";
  }

  return { compositeScore, recommendation, reasons };
}

export function rollbackSkillChange(
  registry: SkillRecord[],
  skillId: string,
  reason: string
): SkillRecord[] {
  return registry.map((s) =>
    s.id === skillId
      ? { ...s, status: "rejected", ownerNote: `Rollback: ${reason}`, updatedAt: new Date().toISOString().slice(0, 10) }
      : s
  );
}

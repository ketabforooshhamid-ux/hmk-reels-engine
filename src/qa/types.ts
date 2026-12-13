import { z } from "zod";

export const QaAxisIdSchema = z.enum([
  "scientific_accuracy",
  "educational_clarity",
  "visual_communication",
  "acting_cinematography",
  "audio_captions",
  "technical_qa",
]);

export type QaAxisId = z.infer<typeof QaAxisIdSchema>;

export const QaAxisResultSchema = z.object({
  axis: QaAxisIdSchema,
  title: z.string().min(2),
  score: z.number().min(0).max(100),
  passed: z.boolean(),
  evidence: z.array(z.string()),
  criticalIssues: z.array(z.string()),
  nonCriticalIssues: z.array(z.string()),
  remediations: z.array(z.string()),
});

export type QaAxisResult = z.infer<typeof QaAxisResultSchema>;

export const HmkQualityAuditResultSchema = z.object({
  episodeRef: z.string().min(1),
  overallScore: z.number().min(0).max(100),
  criticalCount: z.number().int().min(0),
  nonCriticalCount: z.number().int().min(0),
  gateStatus: z.enum(["PASS", "BLOCKED"]),
  axes: z.array(QaAxisResultSchema).length(6),
});

export type HmkQualityAuditResult = z.infer<typeof HmkQualityAuditResultSchema>;

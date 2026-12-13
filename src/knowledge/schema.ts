import { z } from "zod";

export const EvidenceStrengthSchema = z.enum([
  "meta-analysis",
  "systematic-review",
  "rct",
  "longitudinal",
  "clinical-framework",
  "correlational",
  "theoretical",
]);

export type EvidenceStrength = z.infer<typeof EvidenceStrengthSchema>;

export const ScientificSourceSchema = z.object({
  id: z.string().min(2),
  citation: z.string().min(10),
  authors: z.string().min(2),
  year: z.number().int().min(1950).max(2030),
  studyType: z.string().min(3),
  evidenceStrength: EvidenceStrengthSchema,
  url: z.string().url(),
  notes: z.string().min(5),
});

export type ScientificSource = z.infer<typeof ScientificSourceSchema>;

export const ScientificClaimSchema = z.object({
  id: z.string().min(2),
  statement: z.string().min(15),
  evidenceStrength: EvidenceStrengthSchema,
  sourceIds: z.array(z.string().min(2)).min(1),
  uncertaintyNote: z.string().min(10),
});

export type ScientificClaim = z.infer<typeof ScientificClaimSchema>;

export const CausalNodeKindSchema = z.enum([
  "trigger",
  "appraisal",
  "emotion_nervous_system",
  "behavior",
  "short_term_relief",
  "long_term_cost",
  "intervention",
]);

export const CausalNodeSchema = z.object({
  id: z.string().min(2),
  label: z.string().min(3),
  labelFa: z.string().min(2),
  kind: CausalNodeKindSchema,
  description: z.string().min(10),
});

export type CausalNode = z.infer<typeof CausalNodeSchema>;

export const CausalEdgeSchema = z.object({
  id: z.string().min(2),
  from: z.string().min(2),
  to: z.string().min(2),
  mechanism: z.string().min(10),
  polarity: z.enum(["reinforcing", "inhibiting", "moderating"]),
  timescale: z.enum(["immediate", "hours", "chronic"]),
  sourceIds: z.array(z.string().min(2)).min(1),
});

export type CausalEdge = z.infer<typeof CausalEdgeSchema>;

export const HmkEmotionSchema = z.enum([
  "neutral",
  "anxious",
  "explaining",
  "clarity",
  "sad",
]);

export const HmkHandPoseSchema = z.enum([
  "open",
  "fist",
  "temple",
  "reach",
  "closed",
]);

export const VisualMetaphorMappingSchema = z.object({
  id: z.string().min(2),
  metaphorName: z.string().min(3),
  metaphorNameFa: z.string().min(2),
  targetConceptNodeId: z.string().min(2),
  visualDescription: z.string().min(15),
  hmkAssetMapping: z.object({
    backdropAsset: z.string().optional(),
    tactileProp: z.string().optional(),
    heartColorHex: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
    actorEmotion: HmkEmotionSchema,
    actorHandPose: HmkHandPoseSchema,
  }),
  isMetaphorNotLiteralFact: z.literal(true),
  metaphorLimitation: z.string().min(15),
});

export type VisualMetaphorMapping = z.infer<typeof VisualMetaphorMappingSchema>;

export const MisconceptionGuardSchema = z.object({
  id: z.string().min(2),
  commonMyth: z.string().min(10),
  evidenceBasedCorrection: z.string().min(15),
  sourceIds: z.array(z.string().min(2)).min(1),
});

export type MisconceptionGuard = z.infer<typeof MisconceptionGuardSchema>;

export const LearningObjectiveSchema = z.object({
  id: z.string().min(2),
  audienceOutcomeFa: z.string().min(10),
  audienceOutcomeEn: z.string().min(10),
  observableShift: z.string().min(10),
});

export type LearningObjective = z.infer<typeof LearningObjectiveSchema>;

export const NarrativeOpportunitySchema = z.object({
  hookAngleFa: z.string().min(10),
  hookAngleEn: z.string().min(10),
  openLoops: z.array(z.string().min(8)).min(2),
  muteTestVisualBeat: z.string().min(15),
  therapeuticRescuerQuestionFa: z.string().min(10),
  therapeuticRescuerQuestionEn: z.string().min(10),
});

export type NarrativeOpportunity = z.infer<typeof NarrativeOpportunitySchema>;

export const KnowledgeConceptSchema = z.object({
  id: z.string().min(2),
  episodeRef: z.string().min(2),
  titleFa: z.string().min(3),
  titleEn: z.string().min(3),
  domain: z.string().min(3),
  clinicalStatus: z.object({
    isFormalDiagnosis: z.boolean(),
    classificationNote: z.string().min(10),
  }),
  summaryFa: z.string().min(15),
  summaryEn: z.string().min(15),
  sources: z.array(ScientificSourceSchema).min(2),
  scientificClaims: z.array(ScientificClaimSchema).min(2),
  causalModel: z.object({
    nodes: z.array(CausalNodeSchema).min(3),
    edges: z.array(CausalEdgeSchema).min(2),
  }),
  visualMetaphors: z.array(VisualMetaphorMappingSchema).min(2),
  misconceptionGuards: z.array(MisconceptionGuardSchema).min(2),
  learningObjectives: z.array(LearningObjectiveSchema).min(2),
  narrativeOpportunities: NarrativeOpportunitySchema,
});

export type KnowledgeConcept = z.infer<typeof KnowledgeConceptSchema>;

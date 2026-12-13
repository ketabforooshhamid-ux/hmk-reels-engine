import { z } from "zod";
import { HandPose } from "../HmkActorRigV2";

export const ActingBehaviorIdSchema = z.enum([
  "hesitation",
  "anxiety",
  "shame",
  "anger",
  "avoidance",
  "submission",
  "self_conflict",
  "calming",
  "emotional_freeze",
]);

export type ActingBehaviorId = z.infer<typeof ActingBehaviorIdSchema>;

export const TemporalEnvelopeSchema = z.object({
  startFrame: z.number().int().min(0),
  endFrame: z.number().int().positive(),
  /** Frames to wait after startFrame before physical onset (cognitive/emotional reaction lag) */
  reactionDelayFrames: z.number().int().min(0).max(45).default(0),
  /** Frames for attack ramp into full behavior */
  attackFrames: z.number().int().min(1).max(60).default(10),
  /** Frames for organic release/settle out of behavior */
  releaseFrames: z.number().int().min(1).max(60).default(12),
  /** 0..1 intensity multiplier */
  intensity: z.number().min(0).max(1).default(1),
});

export type TemporalEnvelope = z.input<typeof TemporalEnvelopeSchema>;

export const DyadicBehaviorSpecSchema = z.object({
  mode: z.enum(["approach", "retreat", "avoid", "mirror", "desync"]),
  partnerStartX: z.number().min(0).max(1080),
  partnerStartY: z.number().min(0).max(1920),
  partnerEndX: z.number().min(0).max(1080),
  partnerEndY: z.number().min(0).max(1920),
  /** Secondary character lag in frames for desync / delayed response */
  desyncLagFrames: z.number().int().min(0).max(45).default(8),
  intensity: z.number().min(0).max(1).default(1),
});

export type DyadicBehaviorSpec = z.input<typeof DyadicBehaviorSpecSchema>;

export const PropInteractionSpecSchema = z.object({
  propType: z.enum(["tether", "mask", "heavy_weight", "barrier"]),
  propX: z.number().min(0).max(1080),
  propY: z.number().min(0).max(1920),
  pullStrength: z.number().min(0).max(1).default(0.6),
  impactFrame: z.number().int().min(0).optional(),
  isResisting: z.boolean().default(false),
});

export type PropInteractionSpec = z.input<typeof PropInteractionSpecSchema>;

export const ActingTimelineClipSchema = z.object({
  id: z.string().min(2),
  behavior: ActingBehaviorIdSchema,
  temporal: TemporalEnvelopeSchema,
  dyadic: DyadicBehaviorSpecSchema.optional(),
  propInteraction: PropInteractionSpecSchema.optional(),
});

export type ActingTimelineClip = z.input<typeof ActingTimelineClipSchema>;

export interface ActingPoseDelta {
  stageXOffset: number;
  stageYOffset: number;
  facingDegOffset: number;
  spineBendOffset: number;
  headPitchOffset: number;
  headRollDeg: number;
  shoulderAsymmetryDeg: number;
  browTiltOffset: number;
  browLiftOffset: number;
  eyeApertureScale: number;
  gazeXOffset: number;
  gazeYOffset: number;
  leftArmOffset: number;
  leftForearmOffset: number;
  rightArmOffset: number;
  rightForearmOffset: number;
  leftHandPose?: HandPose;
  rightHandPose?: HandPose;
  heartGlowMultiplier: number;
  breathRateMultiplier: number;
  tremorMultiplier: number;
  /** 0 = normal motion, 1 = complete somatic freeze */
  freezeFactor: number;
  dyadicSecondary?: {
    x: number;
    y: number;
    tiltDeg: number;
    opacity: number;
  };
}

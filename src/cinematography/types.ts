import { z } from "zod";
import { HmkEmotionSchema } from "../knowledge/schema";
import { ShotSizeSchema } from "../storyboard/schema";

export type HmkEmotion = z.infer<typeof HmkEmotionSchema>;

export const PacingModeSchema = z.enum([
  "hook_punch",
  "tension_build",
  "breath_hold",
  "release_expand",
  "loop_bridge",
]);

export type PacingMode = z.infer<typeof PacingModeSchema>;

export const TransitionKindSchema = z.enum([
  "dissolve",
  "iris_compass",
  "light_wash",
  "breath_pause",
]);

export type TransitionKind = z.infer<typeof TransitionKindSchema>;

export const FramingProfileSchema = z.object({
  sceneId: z.string().min(1),
  shotSize: ShotSizeSchema,
  emotion: HmkEmotionSchema,
  startFrame: z.number().int().min(0),
  endFrame: z.number().int().positive(),
  zoomFrom: z.number().min(0.88).max(1.25),
  zoomTo: z.number().min(0.88).max(1.25),
  panXFrom: z.number().min(-160).max(160),
  panXTo: z.number().min(-160).max(160),
  panYFrom: z.number().min(-120).max(120),
  panYTo: z.number().min(-120).max(120),
  tiltDeg: z.number().min(-4).max(4),
  blurBackdropPx: z.number().min(0).max(8),
  vignetteRadiusPct: z.number().min(30).max(65),
});

export type FramingProfile = z.infer<typeof FramingProfileSchema>;

export const EditorialBeatSchema = z.object({
  sceneId: z.string().min(1),
  startFrame: z.number().int().min(0),
  endFrame: z.number().int().positive(),
  pacingMode: PacingModeSchema,
  preCueLeadFrames: z.number().int().min(4).max(6),
  transitionIn: TransitionKindSchema,
  transitionDurationFrames: z.number().int().min(4).max(24),
  loopBridgeReady: z.boolean(),
});

export type EditorialBeat = z.infer<typeof EditorialBeatSchema>;

export const SfxKindSchema = z.enum([
  "ui_tick",
  "typing_dots",
  "lock_click",
  "whoosh",
  "clarity_chime",
]);

export type SfxKind = z.infer<typeof SfxKindSchema>;

export const SoundNarrativeEventSchema = z.object({
  cueIndex: z.number().int().min(1),
  type: SfxKindSchema,
  anchor: z.enum(["start", "mid", "end"]).default("start"),
  offsetSec: z.number().min(-0.5).max(0.5).default(0),
  gain: z.number().min(0.05).max(0.85),
  narrativeReason: z.string().min(4),
});

export type SoundNarrativeEvent = z.infer<typeof SoundNarrativeEventSchema>;

export const SilenceDropSchema = z.object({
  startSec: z.number().min(0),
  endSec: z.number().positive(),
  purpose: z.string().min(4),
});

export type SilenceDrop = z.infer<typeof SilenceDropSchema>;

export const SoundNarrativePlanSchema = z.object({
  fps: z.number().int().min(24).max(60),
  bpm: z.number().min(48).max(115),
  targetLufs: z.number().min(-16.5).max(-12.5),
  duckingDb: z.number().min(-8).max(-3),
  heartbeatBpmByScene: z.array(
    z.object({
      sceneId: z.string().min(1),
      bpm: z.number().min(48).max(115),
    })
  ),
  silenceDrops: z.array(SilenceDropSchema),
  events: z.array(SoundNarrativeEventSchema).min(1),
});

export type SoundNarrativePlan = z.infer<typeof SoundNarrativePlanSchema>;

export const CinematographyBundleSchema = z.object({
  episodeRef: z.string().min(1),
  fps: z.number().int().min(24).max(60),
  totalFrames: z.number().int().positive(),
  framingProfiles: z.array(FramingProfileSchema).min(1),
  editorialBeats: z.array(EditorialBeatSchema).min(1),
  soundPlan: SoundNarrativePlanSchema,
});

export type CinematographyBundle = z.infer<typeof CinematographyBundleSchema>;

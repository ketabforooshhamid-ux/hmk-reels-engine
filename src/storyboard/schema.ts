import { z } from "zod";
import { HmkEmotionSchema, HmkHandPoseSchema } from "../knowledge/schema";

export const ShotSizeSchema = z.enum([
  "ECU",
  "CU",
  "MCU",
  "MS",
  "3_4_CORRIDOR",
  "WIDE",
  "LOW_ANGLE",
  "EDITORIAL_CUTAWAY",
]);

export type ShotSize = z.infer<typeof ShotSizeSchema>;

export const CameraSpecSchema = z.object({
  angle: z.string().min(3),
  movement: z.string().min(3),
  focalTarget: z.string().min(3),
  zoomRange: z.tuple([z.number().min(0.5).max(3), z.number().min(0.5).max(3)]),
});

export const CharacterStageStateSchema = z.object({
  emotion: HmkEmotionSchema,
  handPose: HmkHandPoseSchema,
  heartColorHex: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  heartGlow: z.number().min(0).max(1.5),
  stageX: z.number().min(-600).max(600),
  stageY: z.number().min(-600).max(600),
  facingDeg: z.number().min(-180).max(180),
  spineBendDeg: z.number().min(-45).max(45),
});

export const LightingSpecSchema = z.object({
  keyLightColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  rimLightIntensity: z.number().min(0).max(1),
  ambientFilterOpacity: z.number().min(0).max(1),
  mood: z.string().min(3),
});

export const AudioGoalSpecSchema = z.object({
  voiceoverIntent: z.string().min(8),
  sfxCueCategory: z.string().min(3),
  musicBedMood: z.string().min(3),
});

export const SubtitleSpecSchema = z.object({
  captionCueIndices: z.array(z.number().int().min(0)).min(1),
  kineticPunchTextFa: z.string().min(1),
});

export const StoryboardSceneSchema = z.object({
  sceneId: z.string().min(2),
  index: z.number().int().min(0),
  titleFa: z.string().min(2),
  titleEn: z.string().min(2),
  startSec: z.number().min(0),
  endSec: z.number().positive(),
  durationSec: z.number().positive(),
  narrativeGoal: z.string().min(10),
  knowledgeNodeIds: z.array(z.string().min(2)).min(1),
  metaphorIds: z.array(z.string().min(2)).min(1),
  shotSize: ShotSizeSchema,
  cameraPosition: CameraSpecSchema,
  characterState: CharacterStageStateSchema,
  primaryMotion: z.string().min(10),
  secondaryMotion: z.string().min(8),
  muteTestAction: z.string().min(12),
  props: z.array(z.string().min(2)).min(1),
  lighting: LightingSpecSchema,
  audioGoal: AudioGoalSpecSchema,
  subtitles: SubtitleSpecSchema,
  entryPoint: z.string().min(8),
  exitPoint: z.string().min(8),
});

export type StoryboardScene = z.infer<typeof StoryboardSceneSchema>;

export const StoryboardPlanSchema = z.object({
  id: z.string().min(2),
  episodeRef: z.string().min(2),
  knowledgeConceptId: z.string().min(2),
  fps: z.number().int().min(24).max(60),
  totalDurationSec: z.number().positive(),
  totalFrames: z.number().int().positive(),
  aspectRatio: z.literal("9:16"),
  scenes: z.array(StoryboardSceneSchema).min(3).max(16),
});

export type StoryboardPlan = z.infer<typeof StoryboardPlanSchema>;

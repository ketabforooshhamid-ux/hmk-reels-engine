import { ActorEmotion } from "../HmkActorRigV2";
import { V4ShotSize } from "../v4/types";
import { VoiceReleaseStatus } from "../v4/config/voiceIdentity";

export interface CueBeat {
  startSec: number;
  endSec: number;
  text: string;
  emotion?: ActorEmotion;
  cardLabel?: string;
  cardBody?: string;
}

export interface SoloEpisodeSpec {
  id: string;
  track: "solo";
  topicKey: string;
  titleFa: string;
  compositionId: string;
  audioFile: string;
  durationSec: number;
  fps?: number;
  hookHeadline: string;
  signs: Array<{ num: string; title: string; detail: string }>;
  rescuerQuestion: string;
  ctaKeyword: string;
  cues: CueBeat[];
  audioEnvelope?: number[];
  voiceStatus?: VoiceReleaseStatus;
}

export interface V4StudioDialogueLine {
  index?: number;
  speaker: "narrator" | "mina" | "arash" | string;
  display_fa?: string;
  emotion?: ActorEmotion;
  text: string;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
}

export interface V4StudioEpisodeSpec {
  id: string;
  track: "v4_studio";
  topicKey: string;
  companionSoloId: string;
  partNumber: number;
  totalParts: number;
  titleFa: string;
  compositionId: string;
  audioFile: string;
  durationSec: number;
  fps?: number;
  sceneSettingFa: string;
  bridgeBackFa: string;
  ctaKeyword: string;
  shotSequence?: V4ShotSize[];
  /**
   * Canonical Method 1 (Stop-Motion 9:16 Scene Imagery):
   * Paths under `public/` (e.g. "assets/v4_scenes/ep31_s1_cafe.jpg") matching
   * Mina & Arash's handcrafted clay/wool figurines plus the natural-sized house cat.
   */
  sceneImages?: string[];
  /**
   * Hybrid Animation Phase (Image-to-Video Stop-Motion Clips):
   * Optional animated MP4 clips under `public/` (one per scene index).
   * When present for a scene, V4StudioTemplate renders `<OffthreadVideo>`
   * instead of a static Ken Burns keyframe while keeping all Remotion overlays synced.
   */
  sceneVideos?: string[];
  /** Tracks whether narrator audio passed mandatory HMK_v3 RVC conversion */
  voiceStatus?: VoiceReleaseStatus;
  lines: V4StudioDialogueLine[];
  audioEnvelope?: number[];
}

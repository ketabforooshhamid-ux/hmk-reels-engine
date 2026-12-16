import { ActorEmotion } from "../HmkActorRigV2";

export interface CueBeat {
  startSec: number;
  endSec: number;
  text: string;
  emotion?: ActorEmotion;
  cardLabel?: string;
  cardBody?: string;
  signIndex?: number | null;
}

export interface SoloEpisodeSpec {
  id: string;
  track: "solo";
  styleVersion?: "adamak_v3_plus_v4";
  voiceIdentityStatus?: "OWNER_VOICE" | "TEMPORARY_VOICE" | "BLOCKED";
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
}

export interface StoryDialogueLine {
  index?: number;
  speaker: string;
  display_fa?: string;
  emotion?: ActorEmotion;
  text: string;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
}

export interface StoryEpisodeSpec {
  id: string;
  track: "story";
  styleVersion?: "bartermotion_v4";
  voiceIdentityStatus?: "OWNER_VOICE" | "TEMPORARY_VOICE" | "BLOCKED";
  topicKey: string;
  companionSoloId: string;
  partNumber: number;
  signIndex: number;
  totalParts: number;
  titleFa: string;
  compositionId: string;
  audioFile: string;
  durationSec: number;
  fps?: number;
  sceneSettingFa: string;
  bridgeBackFa: string;
  ctaKeyword: string;
  lines: StoryDialogueLine[];
  audioEnvelope?: number[];
}

import { ActorEmotion } from "../HmkActorRigV2";
import { V4ShotSize } from "../v4/types";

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
  sceneImages?: string[];
  lines: V4StudioDialogueLine[];
  audioEnvelope?: number[];
}

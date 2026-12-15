export type V4ShotSize =
  | "WIDE_ASYMMETRIC"
  | "OTS_SPLIT_DEPTH"
  | "ECU_COLLAGE"
  | "LOW_ANGLE_EXPANSION"
  | "NIGHT_PHONE_ROOM"
  | "COUCH_CONVERSATION"
  | "CAR_INTERIOR_EVENING";

export type V4MouthState = "closed" | "soft_smile" | "speaking_open" | "tense";

export type V4HandGesture =
  | "mug_hold"
  | "lap_rest"
  | "subtle_reach"
  | "open_calm"
  | "phone_check"
  | "arms_crossed";

export interface V4PaletteConfig {
  sunlitOchre: string;
  warmHoney: string;
  goldenCream: string;
  amberShadow: string;
  espressoInk: string;
  terracotta: string;
  sageSlate: string;
  paperBase: string;
}

export interface V4CharacterVoiceConfig {
  characterId: string;
  displayNameFa: string;
  displayNameEn: string;
  role: "narrator" | "character";
  /** For narrator: owner_recording; for characters: gemini_tts */
  sourceType: "owner_recording" | "gemini_tts";
  /** Verified Gemini TTS model (e.g. gemini-3.8-flash-tts or gemini-2.5-flash-preview-tts) */
  geminiModel?: string;
  /** Prebuilt Gemini voiceName (e.g. Kore, Fenrir, Charon, Aoede, Zephyr) */
  geminiVoiceName?: string;
  stylePrompt?: string;
}

export interface V4CharacterPose {
  x: number;
  y: number;
  scale: number;
  headTiltDeg: number;
  spineLeanDeg: number;
  gazeX: number;
  gazeY: number;
  eyeOpen: number; // 0..1
  browRaise: number; // -1..1
  mouth: V4MouthState;
  handGesture: V4HandGesture;
  warmthGlow: number; // 0..1
}

export interface V4DialogueLine {
  id: string;
  speakerId: "narrator" | "mina" | "arash";
  startSec: number;
  endSec: number;
  textFa: string;
  emotionHint: string;
}

export interface V4CaptionCue {
  startSec: number;
  endSec: number;
  speaker: "narrator" | "mina" | "arash";
  text: string;
  emphasis?: boolean;
}

export interface V4SceneCamera {
  zoomFrom: number;
  zoomTo: number;
  panXFrom: number;
  panXTo: number;
  panYFrom: number;
  panYTo: number;
}

export interface V4SceneConfig {
  id: string;
  index: number;
  titleEn: string;
  titleFa: string;
  shotSize: V4ShotSize;
  startFrame: number;
  endFrame: number;
  dominantBgHex: string;
  accentHex: string;
  sunbeamOpacity: number;
  camera: V4SceneCamera;
  motionGraphicTextFa?: string;
}

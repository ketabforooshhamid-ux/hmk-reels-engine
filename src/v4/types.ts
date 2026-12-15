export type V4ShotSize =
  | "WIDE_ASYMMETRIC"
  | "OTS_SPLIT_DEPTH"
  | "ECU_COLLAGE"
  | "LOW_ANGLE_EXPANSION"
  | "NIGHT_PHONE_ROOM"
  | "COUCH_CONVERSATION"
  | "CAR_INTERIOR_EVENING";

export type V4MouthShape = "closed" | "soft_smile" | "tense" | "speaking_open";

export type V4HandGesture =
  | "mug_hold"
  | "lap_rest"
  | "open_calm"
  | "phone_check"
  | "subtle_reach"
  | "arms_crossed";

export interface V4CharacterPose {
  x: number;
  y: number;
  scale: number;
  headTiltDeg: number;
  spineLeanDeg: number;
  gazeX: number;
  gazeY: number;
  eyeOpen: number;
  browRaise: number;
  mouth: V4MouthShape;
  handGesture: V4HandGesture;
  warmthGlow: number;
}

export interface V4PaletteConfig {
  goldenCream: string;
  warmHoney: string;
  sunlitOchre: string;
  amberShadow: string;
  sageSlate: string;
  terracotta: string;
  espressoInk: string;
}

export interface V4SceneCamera {
  zoomFrom: number;
  zoomTo: number;
  panXFrom: number;
  panXTo: number;
  panYFrom: number;
  panYTo: number;
}

export interface V4SceneBeat {
  id: string;
  startFrame: number;
  endFrame: number;
  shotSize: V4ShotSize;
  camera: V4SceneCamera;
}

export interface V4CaptionLine {
  id: string;
  startSec: number;
  endSec: number;
  text: string;
  speaker?: "narrator" | "mina" | "arash";
  emphasisWords?: string[];
}

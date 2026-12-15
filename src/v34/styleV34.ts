import { ActorEmotion } from "../HmkActorRigV2";

export const V34_PALETTE = {
  goldenCream: "#FFF6DC",
  warmHoney: "#FBE192",
  sunlitOchre: "#F6C453",
  espressoInk: "#231A16",
  espressoSoft: "#3B2D26",
  terracotta: "#C86D51",
  sageSlate: "#4E6166",
  paperEdge: "#E7D5AE",
  warmWhite: "#FFFDF6",
} as const;

export const V34_EMOTION_ATMOSPHERE: Record<
  ActorEmotion,
  { washRgb: string; washOpacity: number; accent: string; ringStroke: string }
> = {
  neutral: {
    washRgb: "246, 196, 83",
    washOpacity: 0.14,
    accent: V34_PALETTE.sunlitOchre,
    ringStroke: "rgba(35, 26, 22, 0.22)",
  },
  explaining: {
    washRgb: "251, 225, 146",
    washOpacity: 0.22,
    accent: V34_PALETTE.sunlitOchre,
    ringStroke: "rgba(35, 26, 22, 0.26)",
  },
  anxious: {
    washRgb: "200, 109, 81",
    washOpacity: 0.24,
    accent: V34_PALETTE.terracotta,
    ringStroke: "rgba(200, 109, 81, 0.45)",
  },
  angry: {
    washRgb: "185, 72, 52",
    washOpacity: 0.26,
    accent: "#B94834",
    ringStroke: "rgba(185, 72, 52, 0.48)",
  },
  depressed: {
    washRgb: "78, 97, 102",
    washOpacity: 0.24,
    accent: V34_PALETTE.sageSlate,
    ringStroke: "rgba(78, 97, 102, 0.42)",
  },
  numb: {
    washRgb: "78, 97, 102",
    washOpacity: 0.18,
    accent: V34_PALETTE.sageSlate,
    ringStroke: "rgba(78, 97, 102, 0.35)",
  },
  clarity: {
    washRgb: "246, 196, 83",
    washOpacity: 0.3,
    accent: V34_PALETTE.sunlitOchre,
    ringStroke: "rgba(246, 196, 83, 0.65)",
  },
};

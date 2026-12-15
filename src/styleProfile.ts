import type { ActorEmotion } from "./HmkActorRigV2";

export interface EmotionPaletteToken {
  heartColor: string;
  rimColor: string;
  haloRgb: string;
  haloAlpha: number;
}

export const HMK_STYLE_V4 = {
  version: "4.0",
  canvas: {
    width: 1080,
    height: 1920,
    fps: 30,
    voidBg: "#060913",
    ambientCenter: "#131B2E",
  },
  staging: {
    actorWrapper: { left: 228, top: 415, scale: 0.78 },
    heartCenter: { x: 540, y: 770 },
    brandTopPx: 118,
    captionBottomOffsetPx: 350,
    rescuerTopPx: 1075,
    upperSafeZone: { minTop: 195, maxBottom: 530 },
  },
  card: {
    background: "rgba(13, 20, 36, 0.86)",
    border: "1.5px solid rgba(148, 163, 184, 0.24)",
    shadow: "0 18px 48px rgba(0, 0, 0, 0.50)",
    radius: 26,
    blurPx: 14,
  },
  colors: {
    textPrimary: "#F8FAFC",
    textSecondary: "#94A3B8",
    emberGold: "#FBBF24",
    mintClarity: "#2DD4BF",
    mintSoft: "#5EEAD4",
    coralAlert: "#FB7185",
    coralSoft: "#FCA5A5",
    bodyGradientTop: "#1E293B",
    bodyGradientBottom: "#0B1120",
  },
  motion: {
    cardSpring: { damping: 16, stiffness: 220 },
    preCueLeadFrames: 4,
    cardFadeOutFrames: 7,
  },
  emotions: {
    neutral: {
      heartColor: "#F59E0B",
      rimColor: "#94A3B8",
      haloRgb: "245, 158, 11",
      haloAlpha: 0.24,
    },
    anxious: {
      heartColor: "#FB7185",
      rimColor: "#FDA4AF",
      haloRgb: "244, 63, 94",
      haloAlpha: 0.28,
    },
    angry: {
      heartColor: "#DC2626",
      rimColor: "#F87171",
      haloRgb: "220, 38, 38",
      haloAlpha: 0.30,
    },
    explaining: {
      heartColor: "#FBBF24",
      rimColor: "#FDE68A",
      haloRgb: "251, 191, 36",
      haloAlpha: 0.26,
    },
    clarity: {
      heartColor: "#2DD4BF",
      rimColor: "#99F6E4",
      haloRgb: "45, 212, 191",
      haloAlpha: 0.30,
    },
    depressed: {
      heartColor: "#3B82F6",
      rimColor: "#93C5FD",
      haloRgb: "59, 130, 246",
      haloAlpha: 0.24,
    },
    numb: {
      heartColor: "#0EA5E9",
      rimColor: "#93C5FD",
      haloRgb: "14, 165, 233",
      haloAlpha: 0.22,
    },
  } satisfies Record<ActorEmotion, EmotionPaletteToken>,
} as const;

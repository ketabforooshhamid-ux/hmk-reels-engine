import { HMK_BRAND_PALETTE } from "./brandTokens";

/**
 * SINGLE SOURCE OF TRUTH (SSOT): Unified Character, Compass & Heart-Light DNA
 * Any update to heart glow, compass gold, ink stroke, or proportions
 * automatically updates both Track A (Solo Adamak) and Track B (Story-World).
 */
export const HMK_CHARACTER_DNA = {
  identity: {
    brandHandle: "HAMIDHMK.IR",
    heartHookSymbol: "golden_heart_compass",
    eyeCount: 2,
    geometry: "stylized_editorial_ink_and_gold_leaf",
  },
  colors: {
    inkStroke: HMK_BRAND_PALETTE.espressoInk,
    inkSoft: HMK_BRAND_PALETTE.espressoSoft,
    skinCream: HMK_BRAND_PALETTE.goldenCream,
    heartCore: HMK_BRAND_PALETTE.clarityGold,
    heartHalo: HMK_BRAND_PALETTE.sunlitOchre,
    heartWarmth: HMK_BRAND_PALETTE.warmHoney,
    compassAccent: HMK_BRAND_PALETTE.terracotta,
    coatFill: HMK_BRAND_PALETTE.sageSlate,
    warmWhite: HMK_BRAND_PALETTE.warmWhite,
  },
  proportions: {
    soloScaleDefault: 0.86,
    soloCenterX: 540,
    heartGlowMin: 0.55,
    heartGlowMax: 1.0,
    strokeWidthPx: 4.5,
    torsoStrokePx: 4,
    limbStrokePx: 3,
    browStrokePx: 4.2,
    noseStrokePx: 2.5,
  },
  compass: {
    centerX: 540,
    centerY: 740,
    outerRadiusPx: 340,
    innerRadiusPx: 285,
    rotationPerFrame: 0.05,
  },
} as const;

export type HmkCharacterDNA = typeof HMK_CHARACTER_DNA;

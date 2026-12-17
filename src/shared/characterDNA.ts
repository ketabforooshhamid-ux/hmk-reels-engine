import { HMK_BRAND_PALETTE } from "./brandTokens";

/**
 * SINGLE SOURCE OF TRUTH (SSOT): Unified Character, Compass & Heart-Light DNA
 * Coat fill removed per L-006; aligned with Warm Cream Studio identity.
 */
export const HMK_CHARACTER_DNA = {
  identity: {
    brandHandle: "HAMIDHMK.IR",
    heartHookSymbol: "golden_heart_compass",
    eyeCount: 2,
    geometry: "clay_stop_motion_cat_and_couple_studio",
  },
  colors: {
    inkStroke: HMK_BRAND_PALETTE.espressoInk,
    inkSoft: HMK_BRAND_PALETTE.espressoSoft,
    skinCream: HMK_BRAND_PALETTE.goldenCream,
    heartCore: HMK_BRAND_PALETTE.clarityGold,
    heartHalo: HMK_BRAND_PALETTE.sunlitOchre,
    heartWarmth: HMK_BRAND_PALETTE.warmHoney,
    compassAccent: HMK_BRAND_PALETTE.terracotta,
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

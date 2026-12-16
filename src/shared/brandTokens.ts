/**
 * SINGLE SOURCE OF TRUTH (SSOT): Unified Brand Palette, Typography & Safe Zones
 * Shared by BOTH Track A (Solo Adamak V34) and Track B (Story-World V4).
 * Updating any token here automatically propagates to both render tracks.
 */
export const HMK_BRAND_PALETTE = {
  // Warm Sunlit Papery Surfaces
  goldenCream: "#FFF6DC",
  warmHoney: "#FBE192",
  sunlitOchre: "#F6C453",
  paperEdge: "#E7D5AE",
  warmWhite: "#FFFDF6",
  // Ink & Typography
  espressoInk: "#231A16",
  espressoSoft: "#3B2D26",
  // Semantic Accents
  terracotta: "#C86D51",
  dangerRust: "#B94834",
  sageSlate: "#4E6166",
  // Obsidian / Gold-Heart Anchor (Brand Signature)
  obsidianStage: "#070B14",
  clarityGold: "#FBBF24",
} as const;

export const HMK_SAFE_ZONES = {
  width: 1080,
  height: 1920,
  fps: 30,
  topMinPx: 190,
  bottomMaxPx: 1560,
  rightMarginPx: 120,
  subtitleBottomPx: 410,
} as const;

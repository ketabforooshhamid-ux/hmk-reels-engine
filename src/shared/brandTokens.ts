/**
 * SINGLE SOURCE OF TRUTH (SSOT): Unified Brand Palette, Typography & Safe Zones
 * Warm Cream Studio is the ONLY active background identity for both STORY and SOLO.
 * Dark charcoal / obsidian backgrounds are banned for active episodes.
 */
export const HMK_FONT_FAMILY = "'Vazirmatn', 'VazirmatnLocal', sans-serif";

export const HMK_TYPE_SCALE = {
  speakerBadgePx: 30,
  captionPx: 44,
  captionEmphasisPx: 48,
  calloutPx: 40,
  calloutNightPx: 42,
} as const;

export const HMK_BRAND_PALETTE = {
  studioWallLight: "#F2ECE0",
  studioWallMid: "#EAE3D5",
  goldenCream: "#FFF6DC",
  warmHoney: "#FBE192",
  sunlitOchre: "#F6C453",
  paperEdge: "#E7D5AE",
  warmWhite: "#FFFDF6",
  espressoInk: "#231A16",
  espressoSoft: "#3B2D26",
  terracotta: "#C96846",
  dangerRust: "#B94834",
  sageSlate: "#4E6166",
  clarityGold: "#E6B84C",
} as const;

export const HMK_SAFE_ZONES = {
  width: 1080,
  height: 1920,
  fps: 30,
  brandPillTopPx: 56,
  brandPillLeftPx: 60,
  contentTopMinPx: 190,
  bottomClearPx: 290,
  bottomMaxPx: 1630,
  rightMarginPx: 120,
  captionHorizontalInsetPx: 104,
  calloutHorizontalInsetPx: 48,
  subtitleBottomPx: 305,
} as const;

/**
 * HMK V4 — Warm Cheerful Editorial Palette
 *
 * Replaces the heavy #060913 dark void with a sunlit, high-contrast
 * editorial palette that stays repeatable, calm, and mass-producible.
 */
export const HMK_V4_PALETTE = {
  // Daylight warm canvas
  bgTop: "#FFF9F0",
  bgBottom: "#F2E6D5",
  gridDot: "rgba(30, 36, 48, 0.06)",

  // Ink & neutral hierarchy
  ink: "#1E2430",
  inkMuted: "#5B6472",
  inkSoft: "#8891A0",

  // Frosted light editorial cards (replaces dark #070B14 glass)
  cardBg: "rgba(255, 252, 247, 0.90)",
  cardBorder: "rgba(30, 36, 48, 0.11)",
  cardShadow: "0 18px 42px rgba(30, 36, 48, 0.10), 0 4px 12px rgba(30, 36, 48, 0.05)",

  // Cheerful semantic accents
  gold: "#F59E0B",
  goldSoft: "#FEF3C7",
  goldDeep: "#B45309",

  coral: "#E85D4A",
  coralSoft: "#FEE2DD",
  coralDeep: "#B93829",

  teal: "#0D9488",
  tealSoft: "#CCFBF1",
  tealDeep: "#0F766E",

  // Stage surfaces
  brass: "#D9A441",
  brassDark: "#9A6F22",
  wood: "#C9A882",
  woodShadow: "rgba(120, 88, 52, 0.22)",
} as const;

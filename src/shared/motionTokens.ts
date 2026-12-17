import { Easing } from "remotion";

/**
 * SINGLE SOURCE OF TRUTH (SSOT): Motion physics for HMK Reels Engine.
 * Imported by SoloClayV4Template and active V4 components (zero hardcoded springs).
 */
export const HMK_SPRING = {
  /** Snappy clay overshoot for cards & callouts (0.84 -> 1.09 -> 1.02) */
  cardOvershoot: { damping: 12, stiffness: 210, mass: 0.72 },
  /** Crisp pop for word-by-word 0-0.5s hook and caption highlights */
  wordPop: { damping: 11, stiffness: 280, mass: 0.55 },
  /** Gentle release for rescuer question & closing loop */
  calmSettle: { damping: 18, stiffness: 165, mass: 0.85 },
} as const;

export const HMK_EASING = {
  cameraPush: Easing.inOut(Easing.cubic),
  quickExit: Easing.in(Easing.cubic),
} as const;

/** Deterministic seeded pseudo-random helper (-1..1) for organic non-mechanical stop-motion */
export function seededNoise(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
}

/** Step frame count to mimic authentic 12-15fps stop-motion clay animation */
export function stepStopMotionFrame(frame: number, step = 2): number {
  return Math.floor(frame / step) * step;
}

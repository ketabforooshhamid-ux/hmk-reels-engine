import { Easing } from "remotion";

export const HMK_EASING = {
  /** Fast entrance with soft deceleration for cards, numbers, and kinetic callouts */
  snappyIn: Easing.bezier(0.16, 1, 0.3, 1),
  /** Organic emotional weight shift for actor posture & dyadic distance */
  emotionalShift: Easing.bezier(0.45, 0, 0.25, 1),
  /** Gentle settling curve for clarity closure and loop bridges */
  calmSettle: Easing.inOut(Easing.cubic),
} as const;

export const HMK_SPRING = {
  /** Tactile spring for Dynamic Enumeration pop-out to center */
  cardPop: { damping: 14, stiffness: 170, mass: 0.9 },
  /** Crisp dock-back spring when returning an item to its grid slot */
  cardDock: { damping: 16, stiffness: 190, mass: 0.85 },
  /** Snappy recoil for heart tether & metaphor transitions */
  tetherRecoil: { damping: 10, stiffness: 220, mass: 0.8 },
} as const;

import { Easing, type SpringConfig } from "remotion";

export const REELS_FRAME = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

export const REELS_SAFE_ZONE = {
  top: 220,
  bottom: 340,
  left: 72,
  right: 120,
  contentWidth: 1080 - 72 - 120,
  subtitleBottom: 356,
  popupTop: 256,
} as const;

export const MOTION_SPRINGS: Record<
  "snappy" | "editorial" | "gentle" | "settle" | "barReveal",
  Partial<SpringConfig>
> = {
  snappy: { stiffness: 260, damping: 22, mass: 0.78, overshootClamping: false },
  editorial: { stiffness: 170, damping: 20, mass: 0.92, overshootClamping: false },
  gentle: { stiffness: 115, damping: 21, mass: 1.05, overshootClamping: true },
  settle: { stiffness: 220, damping: 28, mass: 0.9, overshootClamping: true },
  barReveal: { stiffness: 140, damping: 18, mass: 0.85, overshootClamping: false },
};

export const MOTION_CURVES = {
  anticipation: Easing.bezier(0.36, -0.18, 0.25, 1.0),
  overshoot: Easing.bezier(0.22, 1.0, 0.36, 1.0),
  exit: Easing.bezier(0.55, 0.0, 0.9, 0.35),
} as const;

export const MOTION_TIMING = {
  anticipationFrames: 4,
  entranceFrames: 16,
  exitFrames: 10,
  staggerFrames: 3,
  minHoldFrames: 24,
} as const;

export const toPersianDigits = (value: string | number): string => {
  const map = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(value).replace(/\d/g, (d) => map[Number(d)]);
};

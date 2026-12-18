import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import * as THREE from "three";

/**
 * Locked palette & satin-matte ABS material helpers for branch `lego-solo-story`.
 * Source of truth: `src/lego/pipelineConfig.json` + `docs/LEGO_SOLO_STORY_SPEC.md`.
 */
export const LEGO_PALETTE = {
  studioBgTop: "#F3EBD9",
  studioBgBottom: "#E0CFB4",
  floorBase: "#E8DCC6",
  floorAccent: "#D7C6A8",
  heartWarm: "#f4c045",
  heartLow: "#6b7c88",
  catBody: "#2F3942",
  catBelly: "#465461",
  catNose: "#D98E80",
  angelWing: "#FBE5A2",
  angelHalo: "#F4C045",
  skinWarm: "#E8C39E",
  skinDeep: "#C9966E",
  hairDark: "#2E2622",
  hairBrown: "#5A3F2E",
  shirtCream: "#F4EEE3",
  shirtTeal: "#3D6E73",
  shirtTerracotta: "#B85D43",
  pantsSlate: "#3A4652",
  pantsDenim: "#35516B",
} as const;

export const ABS_MATERIAL_DEFAULTS = {
  roughness: 0.44,
  metalness: 0.04,
} as const;

export function createRoundedPart(
  width: number,
  height: number,
  depth: number,
  segments = 3,
  radius = 0.045
): RoundedBoxGeometry {
  const safeRadius = Math.min(radius, width * 0.25, height * 0.25, depth * 0.25);
  return new RoundedBoxGeometry(width, height, depth, segments, safeRadius);
}

/**
 * Computes interpolated hex color and emissive intensity for a character's chest heart light.
 * `mood` ranges from 0 (hurt / dim cool gray `#6b7c88`) to 1 (warm / regulated gold `#f4c045`).
 */
export function getHeartLightState(mood: number): {
  color: string;
  emissiveIntensity: number;
  pointIntensity: number;
} {
  const clamped = Math.max(0, Math.min(1, mood));
  const low = new THREE.Color(LEGO_PALETTE.heartLow);
  const warm = new THREE.Color(LEGO_PALETTE.heartWarm);
  low.lerp(warm, clamped);
  return {
    color: `#${low.getHexString()}`,
    emissiveIntensity: 0.35 + clamped * 1.45,
    pointIntensity: 0.2 + clamped * 1.3,
  };
}

/**
 * Deterministic heart shape for chest core light and minimalist brand cues.
 */
export function createHeartShape(scale = 0.12): THREE.Shape {
  const s = scale;
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.85 * s);
  shape.bezierCurveTo(-1.1 * s, -0.15 * s, -1.2 * s, 0.85 * s, -0.5 * s, 0.95 * s);
  shape.bezierCurveTo(-0.15 * s, 1.0 * s, 0, 0.65 * s, 0, 0.45 * s);
  shape.bezierCurveTo(0, 0.65 * s, 0.15 * s, 1.0 * s, 0.5 * s, 0.95 * s);
  shape.bezierCurveTo(1.2 * s, 0.85 * s, 1.1 * s, -0.15 * s, 0, -0.85 * s);
  return shape;
}

/**
 * Owner-locked V2.3 emotion color tokens (2026-12-18).
 * Blue is reserved strictly for genuine depression / grief / numbness.
 */
export const EMOTION_PALETTE_V23 = {
  anxious: "#F59E0B",
  angry: "#DC2626",
  depressed: "#2563EB",
  numb: "#2563EB",
  clarity: "#FBBF24",
  heard: "#f4c045",
  hurt: "#6b7c88",
} as const;

export type EmotionStateV23 = keyof typeof EMOTION_PALETTE_V23;

/**
 * Returns heart-core color and emissive strength for an owner-locked V2.3 emotion state.
 */
export function getEmotionHeartState(
  emotion: EmotionStateV23,
  intensity = 0.85
): {
  color: string;
  emissiveIntensity: number;
  pointIntensity: number;
} {
  const k = Math.max(0.15, Math.min(1, intensity));
  return {
    color: EMOTION_PALETTE_V23[emotion],
    emissiveIntensity: 0.45 + k * 1.45,
    pointIntensity: 0.3 + k * 1.25,
  };
}

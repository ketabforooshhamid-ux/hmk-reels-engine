import type { CSSProperties } from "react";
import { Easing, interpolate } from "remotion";

export interface V4WorldCameraKeyframe {
  frame: number;
  fx: number;
  fy: number;
  z: number;
}

/**
 * Continuous world-coordinate camera rig (cinematic-camera pattern).
 * Keyframe `frame` values must be strictly increasing; adjacent equal (fx, fy, z)
 * create deliberate story holds.
 */
export function computeCameraRigTransform(
  frame: number,
  keyframes: V4WorldCameraKeyframe[],
  viewW = 1080,
  viewH = 1920
): { fx: number; fy: number; z: number; style: CSSPropertion } { }

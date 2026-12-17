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
): { fx: number; fy: number; z: number; style: CSSProperties } {
  if (!keyframes || keyframes.length === 0) {
    return {
      fx: viewW / 2,
      fy: viewH / 2,
      z: 1,
      style: { transformOrigin: "0 0", transform: "translate3d(0px, 0px, 0px) scale(1)" },
    };
  }

  if (keyframes.length === 1 || frame <= keyframes[0].frame) {
    const k = keyframes[0];
    const tx = viewW / 2 - k.fx * k.z;
    const ty = viewH / 2 - k.fy * k.z;
    return {
      fx: k.fx,
      fy: k.fy,
      z: k.z,
      style: {
        transformOrigin: "0 0",
        transform: `translate3d(${tx}px, ${ty}px, 0px) scale(${k.z})`,
      },
    };
  }

  const last = keyframes[keyframes.length - 1];
  if (frame >= last.frame) {
    const tx = viewW / 2 - last.fx * last.z;
    const ty = viewH / 2 - last.fy * last.z;
    return {
      fx: last.fx,
      fy: last.fy,
      z: last.z,
      style: {
        transformOrigin: "0 0",
        transform: `translate3d(${tx}px, ${ty}px, 0px) scale(${last.z})`,
      },
    };
  }

  let prev = keyframes[0];
  let next = last;
  for (let i = 0; i < keyframes.length - 1; i++) {
    if (frame >= keyframes[i].frame && frame <= keyframes[i + 1].frame) {
      prev = keyframes[i];
      next = keyframes[i + 1];
      break;
    }
  }

  const span = Math.max(1, next.frame - prev.frame);
  const rawT = Math.min(1, Math.max(0, (frame - prev.frame) / span));
  const eased = Easing.inOut(Easing.cubic)(rawT);

  const fx = interpolate(eased, [0, 1], [prev.fx, next.fx]);
  const fy = interpolate(eased, [0, 1], [prev.fy, next.fy]);
  const z = interpolate(eased, [0, 1], [prev.z, next.z]);
  const tx = viewW / 2 - fx * z;
  const ty = viewH / 2 - fy * z;

  return {
    fx,
    fy,
    z,
    style: {
      transformOrigin: "0 0",
      transform: `translate3d(${tx}px, ${ty}px, 0px) scale(${z})`,
    },
  };
}

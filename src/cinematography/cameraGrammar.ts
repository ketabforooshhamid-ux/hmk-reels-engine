import { Easing } from "remotion";
import { CameraCut } from "../HmkSceneStageV2";
import { ShotSize, StoryboardPlan, StoryboardScene } from "../storyboard/schema";
import { FramingProfile, HmkEmotion } from "./types";

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function getShotBaseFraming(shotSize: ShotSize): {
  zoom: number;
  panY: number;
  blur: number;
} {
  switch (shotSize) {
    case "ECU":
      return { zoom: 1.07, panY: -12, blur: 3.0 };
    case "CU":
      return { zoom: 1.05, panY: -8, blur: 2.2 };
    case "MCU":
      return { zoom: 1.03, panY: -4, blur: 1.5 };
    case "MS":
      return { zoom: 1.01, panY: 0, blur: 1.0 };
    case "3_4_CORRIDOR":
      return { zoom: 1.04, panY: -6, blur: 2.0 };
    case "WIDE":
      return { zoom: 0.96, panY: 8, blur: 0.4 };
    case "LOW_ANGLE":
      return { zoom: 0.97, panY: -18, blur: 0.6 };
    case "EDITORIAL_CUTAWAY":
      return { zoom: 1.02, panY: 0, blur: 1.8 };
  }
}

function getEmotionFramingMod(emotion: HmkEmotion): {
  zoomDelta: number;
  tiltDeg: number;
  vignetteRadiusPct: number;
} {
  switch (emotion) {
    case "anxious":
      return { zoomDelta: 0.02, tiltDeg: -0.9, vignetteRadiusPct: 38 };
    case "sad":
      return { zoomDelta: 0.015, tiltDeg: 0.5, vignetteRadiusPct: 40 };
    case "clarity":
      return { zoomDelta: -0.02, tiltDeg: 0, vignetteRadiusPct: 54 };
    case "explaining":
      return { zoomDelta: -0.005, tiltDeg: 0.25, vignetteRadiusPct: 46 };
    case "neutral":
      return { zoomDelta: 0, tiltDeg: 0, vignetteRadiusPct: 44 };
  }
}

/**
 * Builds V3.1-safe FramingProfiles from a Phase 2 StoryboardPlan.
 * Keeps zoom deltas gentle (<= 0.03 per scene) to avoid sudden zooms on the actor.
 */
export function buildFramingProfiles(plan: StoryboardPlan): FramingProfile[] {
  return plan.scenes.map((scene: StoryboardScene, idx: number) => {
    const startFrame = Math.round(scene.startSec * plan.fps);
    const endFrame = Math.max(startFrame + 15, Math.round(scene.endSec * plan.fps));
    const base = getShotBaseFraming(scene.shotSize);
    const mod = getEmotionFramingMod(scene.characterState.emotion);

    const zoomFrom = clamp(base.zoom, 0.9, 1.15);
    const zoomTo = clamp(base.zoom + mod.zoomDelta, 0.9, 1.18);
    const dir = idx % 2 === 0 ? 1 : -1;

    return {
      sceneId: scene.sceneId,
      shotSize: scene.shotSize,
      emotion: scene.characterState.emotion,
      startFrame,
      endFrame,
      zoomFrom,
      zoomTo,
      panXFrom: scene.shotSize === "3_4_CORRIDOR" ? -18 * dir : 0,
      panXTo: scene.shotSize === "3_4_CORRIDOR" ? 18 * dir : 0,
      panYFrom: base.panY,
      panYTo: base.panY + (scene.characterState.emotion === "sad" ? 10 : -4),
      tiltDeg: mod.tiltDeg,
      blurBackdropPx: base.blur,
      vignetteRadiusPct: mod.vignetteRadiusPct,
    };
  });
}

/**
 * Compiles FramingProfiles directly into HmkSceneStageV2-compatible CameraCut[].
 */
export function compileFramingToCameraCuts(
  profiles: FramingProfile[]
): CameraCut[] {
  return profiles.map((p) => ({
    startFrame: p.startFrame,
    endFrame: p.endFrame,
    zoomFrom: p.zoomFrom,
    zoomTo: p.zoomTo,
    panXFrom: p.panXFrom,
    panXTo: p.panXTo,
    panYFrom: p.panYFrom,
    panYTo: p.panYTo,
    tiltDeg: p.tiltDeg,
    blurBackdropPx: p.blurBackdropPx,
    glassWallGap: p.shotSize === "WIDE" || p.shotSize === "LOW_ANGLE" ? 820 : undefined,
  }));
}

/**
 * Evaluates smooth framing state at a given frame without abrupt jumps.
 */
export function evaluateFramingAtFrame(
  frame: number,
  profiles: FramingProfile[]
): {
  zoom: number;
  panX: number;
  panY: number;
  tiltDeg: number;
  blurBackdropPx: number;
  vignetteRadiusPct: number;
} {
  const active =
    profiles.find((p) => frame >= p.startFrame && frame < p.endFrame) ??
    profiles[profiles.length - 1];

  if (!active) {
    return {
      zoom: 1,
      panX: 0,
      panY: 0,
      tiltDeg: 0,
      blurBackdropPx: 1,
      vignetteRadiusPct: 44,
    };
  }

  const span = Math.max(1, active.endFrame - active.startFrame);
  const t = Easing.inOut(Easing.quad)(
    clamp((frame - active.startFrame) / span, 0, 1)
  );

  return {
    zoom: active.zoomFrom + (active.zoomTo - active.zoomFrom) * t,
    panX: active.panXFrom + (active.panXTo - active.panXFrom) * t,
    panY: active.panYFrom + (active.panYTo - active.panYFrom) * t,
    tiltDeg: active.tiltDeg,
    blurBackdropPx: active.blurBackdropPx,
    vignetteRadiusPct: active.vignetteRadiusPct,
  };
}

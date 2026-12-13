import { Easing } from "remotion";
import { HandPose } from "../HmkActorRigV2";
import {
  ActingBehaviorId,
  ActingPoseDelta,
  ActingTimelineClip,
  ActingTimelineClipSchema,
} from "./types";

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

/**
 * Smooth temporal envelope with reaction delay, attack, hold, and release.
 * Guarantees C0/smooth onset and zero abrupt jumps.
 */
export function computeTemporalWeight(
  frame: number,
  clip: ActingTimelineClip
): number {
  const {
    startFrame,
    endFrame,
    reactionDelayFrames = 0,
    attackFrames = 10,
    releaseFrames = 12,
    intensity = 1,
  } = clip.temporal;

  const activeStart = startFrame + reactionDelayFrames;
  if (frame < activeStart || frame > endFrame || endFrame <= activeStart) {
    return 0;
  }

  const elapsed = frame - activeStart;
  const remaining = endFrame - frame;

  const attackWeight =
    elapsed < attackFrames
      ? Easing.out(Easing.cubic)(elapsed / Math.max(1, attackFrames))
      : 1;
  const releaseWeight =
    remaining < releaseFrames
      ? Easing.inOut(Easing.quad)(remaining / Math.max(1, releaseFrames))
      : 1;

  return clamp(Math.min(attackWeight, releaseWeight) * intensity, 0, 1);
}

interface BehaviorFrameOutput {
  stageXOffset: number;
  stageYOffset: number;
  facingDegOffset: number;
  spineBendOffset: number;
  headPitchOffset: number;
  headRollDeg: number;
  shoulderAsymmetryDeg: number;
  browTiltOffset: number;
  browLiftOffset: number;
  eyeApertureScale: number;
  gazeXOffset: number;
  gazeYOffset: number;
  leftArmOffset: number;
  leftForearmOffset: number;
  rightArmOffset: number;
  rightForearmOffset: number;
  leftHandPose?: HandPose;
  rightHandPose?: HandPose;
  heartGlowMultiplier: number;
  breathRateMultiplier: number;
  tremorMultiplier: number;
  freezeFactor: number;
}

function evaluateSingleBehavior(
  behavior: ActingBehaviorId,
  localFrame: number,
  progress: number
): BehaviorFrameOutput {
  const base: BehaviorFrameOutput = {
    stageXOffset: 0,
    stageYOffset: 0,
    facingDegOffset: 0,
    spineBendOffset: 0,
    headPitchOffset: 0,
    headRollDeg: 0,
    shoulderAsymmetryDeg: 0,
    browTiltOffset: 0,
    browLiftOffset: 0,
    eyeApertureScale: 1,
    gazeXOffset: 0,
    gazeYOffset: 0,
    leftArmOffset: 0,
    leftForearmOffset: 0,
    rightArmOffset: 0,
    rightForearmOffset: 0,
    heartGlowMultiplier: 1,
    breathRateMultiplier: 1,
    tremorMultiplier: 1,
    freezeFactor: 0,
  };

  switch (behavior) {
    case "hesitation": {
      // Micro-step forward then pull back, tentative reach + gaze dart
      const surge = Math.sin(progress * Math.PI * 2);
      return {
        ...base,
        stageXOffset: surge * 14,
        facingDegOffset: -6 + Math.sin(localFrame * 0.14) * 5,
        spineBendOffset: 4 - surge * 3,
        headPitchOffset: 3,
        headRollDeg: Math.sin(localFrame * 0.11) * 4.5,
        shoulderAsymmetryDeg: 3.2,
        browTiltOffset: 6,
        gazeXOffset: Math.sin(localFrame * 0.22) * 5.5,
        leftArmOffset: 10,
        leftForearmOffset: 16,
        rightArmOffset: -22 - surge * 10,
        rightForearmOffset: -28 - surge * 12,
        rightHandPose: surge > 0 ? "reach" : "open",
        breathRateMultiplier: 1.15,
      };
    }

    case "anxiety": {
      return {
        ...base,
        stageYOffset: 6,
        spineBendOffset: 8,
        headPitchOffset: 5,
        browTiltOffset: -10,
        browLiftOffset: -2,
        eyeApertureScale: 1.12,
        gazeXOffset: Math.sin(localFrame * 0.34) * 6,
        leftArmOffset: 16,
        leftForearmOffset: 24,
        rightArmOffset: -16,
        rightForearmOffset: -24,
        leftHandPose: "temple",
        rightHandPose: "fist",
        heartGlowMultiplier: 1.18,
        breathRateMultiplier: 1.75,
        tremorMultiplier: 1.65,
      };
    }

    case "shame": {
      // Inward collapse, bowed head, averted downcast gaze, dimmed heart
      return {
        ...base,
        stageYOffset: 14,
        facingDegOffset: -10,
        spineBendOffset: 18,
        headPitchOffset: 20,
        headRollDeg: -5,
        browTiltOffset: 14,
        browLiftOffset: 3,
        eyeApertureScale: 0.62,
        gazeXOffset: -5,
        gazeYOffset: 4,
        leftArmOffset: -8,
        leftForearmOffset: 36,
        rightArmOffset: 8,
        rightForearmOffset: -36,
        leftHandPose: "closed",
        rightHandPose: "closed",
        heartGlowMultiplier: 0.68,
        breathRateMultiplier: 0.72,
      };
    }

    case "anger": {
      return {
        ...base,
        stageYOffset: -4,
        spineBendOffset: -6,
        headPitchOffset: -5,
        browTiltOffset: -16,
        browLiftOffset: -3,
        eyeApertureScale: 0.95,
        leftArmOffset: 22,
        leftForearmOffset: 42,
        rightArmOffset: -22,
        rightForearmOffset: -42,
        leftHandPose: "fist",
        rightHandPose: "fist",
        heartGlowMultiplier: 1.25,
        breathRateMultiplier: 1.45,
        tremorMultiplier: 1.4,
      };
    }

    case "avoidance": {
      // Lateral retreat & torso/gaze turn away from tension source
      return {
        ...base,
        stageXOffset: -48,
        facingDegOffset: -18,
        spineBendOffset: 6,
        headPitchOffset: 4,
        headRollDeg: -6,
        shoulderAsymmetryDeg: -4.5,
        eyeApertureScale: 0.82,
        gazeXOffset: -8,
        gazeYOffset: 2,
        leftArmOffset: 14,
        leftForearmOffset: 22,
        rightArmOffset: -8,
        rightForearmOffset: -12,
        leftHandPose: "closed",
        rightHandPose: "closed",
        heartGlowMultiplier: 0.85,
      };
    }

    case "submission": {
      return {
        ...base,
        stageYOffset: 10,
        spineBendOffset: 12,
        headPitchOffset: 14,
        browTiltOffset: 10,
        eyeApertureScale: 0.74,
        gazeYOffset: 3,
        leftArmOffset: 12,
        leftForearmOffset: 14,
        rightArmOffset: -12,
        rightForearmOffset: -14,
        leftHandPose: "open",
        rightHandPose: "open",
        heartGlowMultiplier: 0.78,
        breathRateMultiplier: 0.82,
      };
    }

    case "self_conflict": {
      // Asymmetric split: left side guards/fists, right side reaches/explains; alternating head shake
      const osc = Math.sin(localFrame * 0.16);
      return {
        ...base,
        facingDegOffset: osc * 8,
        spineBendOffset: 4 + osc * 3,
        headRollDeg: osc * 7,
        shoulderAsymmetryDeg: 6.5 * osc,
        browTiltOffset: -6 + osc * 8,
        gazeXOffset: osc * 7,
        leftArmOffset: 26,
        leftForearmOffset: 54,
        rightArmOffset: -38,
        rightForearmOffset: -24,
        leftHandPose: "fist",
        rightHandPose: "reach",
        heartGlowMultiplier: 1.05 + osc * 0.15,
        tremorMultiplier: 1.25,
      };
    }

    case "calming": {
      // Progressive release: spine straightens, breath deepens, tremor fades, heart warms
      const settle = Easing.out(Easing.cubic)(progress);
      return {
        ...base,
        stageYOffset: -6 * settle,
        spineBendOffset: -4 * settle,
        headPitchOffset: -4 * settle,
        browTiltOffset: 0,
        browLiftOffset: -2 * settle,
        eyeApertureScale: 0.9 + 0.1 * settle,
        leftArmOffset: 12 * settle,
        leftForearmOffset: 8 * settle,
        rightArmOffset: -12 * settle,
        rightForearmOffset: -8 * settle,
        leftHandPose: "open",
        rightHandPose: "open",
        heartGlowMultiplier: 1.0 + 0.2 * settle,
        breathRateMultiplier: 0.65,
        tremorMultiplier: Math.max(0, 1 - settle),
      };
    }

    case "emotional_freeze": {
      // Sudden somatic arrest: breathing/arms/gaze lock stiffly
      return {
        ...base,
        spineBendOffset: 3,
        headPitchOffset: 2,
        browTiltOffset: -4,
        eyeApertureScale: 1.08,
        leftArmOffset: 4,
        leftForearmOffset: 6,
        rightArmOffset: -4,
        rightForearmOffset: -6,
        leftHandPose: "closed",
        rightHandPose: "closed",
        heartGlowMultiplier: 0.72,
        breathRateMultiplier: 0.1,
        tremorMultiplier: 0.05,
        freezeFactor: 0.92,
      };
    }
  }
}

/**
 * Evaluates all active ActingTimelineClips at a given frame, blending overlapping
 * behaviors smoothly without sudden jumps or contradictory overwrites.
 */
export function evaluateActingState(
  frame: number,
  clips: ActingTimelineClip[] = []
): ActingPoseDelta {
  const acc: ActingPoseDelta = {
    stageXOffset: 0,
    stageYOffset: 0,
    facingDegOffset: 0,
    spineBendOffset: 0,
    headPitchOffset: 0,
    headRollDeg: 0,
    shoulderAsymmetryDeg: 0,
    browTiltOffset: 0,
    browLiftOffset: 0,
    eyeApertureScale: 1,
    gazeXOffset: 0,
    gazeYOffset: 0,
    leftArmOffset: 0,
    leftForearmOffset: 0,
    rightArmOffset: 0,
    rightForearmOffset: 0,
    heartGlowMultiplier: 1,
    breathRateMultiplier: 1,
    tremorMultiplier: 1,
    freezeFactor: 0,
  };

  if (clips.length === 0) return acc;

  const active = clips
    .map((clip) => ({
      clip,
      weight: computeTemporalWeight(frame, clip),
    }))
    .filter((item) => item.weight > 0.001);

  if (active.length === 0) return acc;

  const totalWeight = active.reduce((sum, item) => sum + item.weight, 0);
  const normDivisor = Math.max(1, totalWeight);

  let eyeScaleAccum = 0;
  let heartMultAccum = 0;
  let breathMultAccum = 0;
  let tremorMultAccum = 0;
  let weightSum = 0;

  // Track strongest clip for discrete hand-pose overrides & dyadic secondary figure
  let strongestWeight = -1;

  for (const { clip, weight } of active) {
    const activeStart =
      clip.temporal.startFrame + (clip.temporal.reactionDelayFrames ?? 0);
    const span = Math.max(1, clip.temporal.endFrame - activeStart);
    const localFrame = Math.max(0, frame - activeStart);
    const progress = clamp(localFrame / span, 0, 1);

    const out = evaluateSingleBehavior(clip.behavior, localFrame, progress);
    const w = weight / normDivisor;

    acc.stageXOffset += out.stageXOffset * w;
    acc.stageYOffset += out.stageYOffset * w;
    acc.facingDegOffset += out.facingDegOffset * w;
    acc.spineBendOffset += out.spineBendOffset * w;
    acc.headPitchOffset += out.headPitchOffset * w;
    acc.headRollDeg += out.headRollDeg * w;
    acc.shoulderAsymmetryDeg += out.shoulderAsymmetryDeg * w;
    acc.browTiltOffset += out.browTiltOffset * w;
    acc.browLiftOffset += out.browLiftOffset * w;
    acc.gazeXOffset += out.gazeXOffset * w;
    acc.gazeYOffset += out.gazeYOffset * w;
    acc.leftArmOffset += out.leftArmOffset * w;
    acc.leftForearmOffset += out.leftForearmOffset * w;
    acc.rightArmOffset += out.rightArmOffset * w;
    acc.rightForearmOffset += out.rightForearmOffset * w;
    acc.freezeFactor = Math.max(acc.freezeFactor, out.freezeFactor * weight);

    eyeScaleAccum += out.eyeApertureScale * w;
    heartMultAccum += out.heartGlowMultiplier * w;
    breathMultAccum += out.breathRateMultiplier * w;
    tremorMultAccum += out.tremorMultiplier * w;
    weightSum += w;

    if (weight > strongestWeight) {
      strongestWeight = weight;
      acc.leftHandPose = out.leftHandPose;
      acc.rightHandPose = out.rightHandPose;
    }

    // Dyadic interaction: compute partner coordinates & reactive gaze
    if (clip.dyadic) {
      const d = clip.dyadic;
      const lagFrame = Math.max(0, localFrame - (d.desyncLagFrames ?? 0));
      const pProgress = clamp(lagFrame / span, 0, 1);
      const easedP = Easing.inOut(Easing.cubic)(pProgress);

      const px =
        d.partnerStartX + (d.partnerEndX - d.partnerStartX) * easedP;
      const py =
        d.partnerStartY + (d.partnerEndY - d.partnerStartY) * easedP;

      const partnerDir = px >= 540 ? 1 : -1;
      if (d.mode === "approach") {
        acc.facingDegOffset += partnerDir * 10 * w;
        acc.gazeXOffset += partnerDir * 6 * w;
      } else if (d.mode === "avoid" || d.mode === "retreat") {
        acc.stageXOffset -= partnerDir * 24 * w;
        acc.facingDegOffset -= partnerDir * 14 * w;
        acc.gazeXOffset -= partnerDir * 6 * w;
      } else if (d.mode === "desync") {
        acc.headRollDeg += Math.sin(localFrame * 0.18) * 5 * w;
      }

      acc.dyadicSecondary = {
        x: px,
        y: py,
        tiltDeg: d.mode === "avoid" ? 10 : d.mode === "approach" ? -5 : 0,
        opacity: clamp(0.18 + weight * 0.42, 0, 0.62),
      };
    }

    // Prop interaction: physical pull/resistance & impact recoil
    if (clip.propInteraction) {
      const p = clip.propInteraction;
      const dirX = p.propX >= 540 ? 1 : -1;
      const pull = (p.pullStrength ?? 0.6) * w;

      if (p.propType === "tether") {
        if (p.impactFrame !== undefined && frame >= p.impactFrame) {
          const recoilT = clamp((frame - p.impactFrame) / 14, 0, 1);
          const recoil = Math.sin(recoilT * Math.PI) * 18;
          acc.stageXOffset -= dirX * recoil;
          acc.spineBendOffset -= 6 * Math.sin(recoilT * Math.PI);
        } else {
          acc.stageXOffset += dirX * 18 * pull;
          acc.rightArmOffset -= 18 * pull;
          acc.gazeXOffset += dirX * 5 * pull;
        }
      } else if (p.propType === "heavy_weight") {
        acc.stageYOffset += 16 * pull;
        acc.spineBendOffset += 12 * pull;
        acc.shoulderAsymmetryDeg += 5 * pull;
      } else if (p.propType === "barrier") {
        acc.stageXOffset -= dirX * 14 * pull;
        acc.leftArmOffset += 14 * pull;
        acc.rightArmOffset -= 14 * pull;
      }
    }
  }

  // Blend multipliers smoothly toward 1.0 when totalWeight < 1
  const blend = clamp(weightSum, 0, 1);
  acc.eyeApertureScale = 1 + (eyeScaleAccum - 1) * blend;
  acc.heartGlowMultiplier = 1 + (heartMultAccum - 1) * blend;
  acc.breathRateMultiplier = 1 + (breathMultAccum - 1) * blend;
  acc.tremorMultiplier = 1 + (tremorMultAccum - 1) * blend;

  // Safety clamps to keep silhouette cohesive
  acc.stageXOffset = clamp(acc.stageXOffset, -160, 160);
  acc.stageYOffset = clamp(acc.stageYOffset, -80, 80);
  acc.facingDegOffset = clamp(acc.facingDegOffset, -25, 25);
  acc.spineBendOffset = clamp(acc.spineBendOffset, -25, 30);
  acc.headPitchOffset = clamp(acc.headPitchOffset, -20, 28);
  acc.headRollDeg = clamp(acc.headRollDeg, -14, 14);
  acc.shoulderAsymmetryDeg = clamp(acc.shoulderAsymmetryDeg, -12, 12);

  return acc;
}

export function validateActingTimeline(clips: ActingTimelineClip[]): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  for (const clip of clips) {
    const parsed = ActingTimelineClipSchema.safeParse(clip);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        errors.push(`Clip "${clip.id}" at ${issue.path.join(".")}: ${issue.message}`);
      }
      continue;
    }
    const minEnd =
      parsed.data.temporal.startFrame + parsed.data.temporal.reactionDelayFrames;
    if (parsed.data.temporal.endFrame <= minEnd) {
      errors.push(
        `Clip "${clip.id}" endFrame (${parsed.data.temporal.endFrame}) must be > startFrame + reactionDelayFrames (${minEnd}).`
      );
    }
  }
  return { valid: errors.length === 0, errors };
}

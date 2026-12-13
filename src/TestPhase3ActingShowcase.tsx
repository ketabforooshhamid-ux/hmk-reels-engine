import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  ActorV2Keyframe,
  getActorHeartPosition,
  HmkActorRigV2,
} from "./HmkActorRigV2";
import { evaluateActingState } from "./acting/behaviors";
import { ActingTimelineClip } from "./acting/types";
import { HmkGhostSilhouette } from "./HmkGhostSilhouette";
import { HMK_V2_FONT_CSS, HmkBrandBadgeV2 } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { TactileHeartTether } from "./HmkTactileProps";

export const PHASE3_SHOWCASE_FRAMES = 420;
export const PHASE3_SHOWCASE_FPS = 30;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 180),
  NARRATIVE_CAMERA.explainingPan(180, 300, 1),
  NARRATIVE_CAMERA.lowAngleRelease(300, PHASE3_SHOWCASE_FRAMES),
];

const KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 120, heartGlow: 0.72 },
  { frame: 120, emotion: "anxious", stageX: 0, stageY: 120, heartGlow: 0.9 },
  { frame: 240, emotion: "depressed", stageX: -40, stageY: 125, heartGlow: 0.5 },
  { frame: 360, emotion: "clarity", stageX: 0, stageY: 112, heartGlow: 1.0 },
];

export const PHASE3_SHOWCASE_CLIPS: ActingTimelineClip[] = [
  // 1. Hesitation (0..60)
  {
    id: "clip-hesitation",
    behavior: "hesitation",
    temporal: { startFrame: 0, endFrame: 60, reactionDelayFrames: 3, attackFrames: 10, releaseFrames: 10, intensity: 0.95 },
  },
  // 2. Emotional Freeze (60..120)
  {
    id: "clip-freeze",
    behavior: "emotional_freeze",
    temporal: { startFrame: 60, endFrame: 120, reactionDelayFrames: 4, attackFrames: 6, releaseFrames: 12, intensity: 1.0 },
  },
  // 3. Self-Conflict (120..180)
  {
    id: "clip-self-conflict",
    behavior: "self_conflict",
    temporal: { startFrame: 120, endFrame: 180, reactionDelayFrames: 2, attackFrames: 10, releaseFrames: 10, intensity: 1.0 },
  },
  // 4. Avoidance + 5. Dyadic Approach/Avoidance (180..300)
  {
    id: "clip-avoidance-dyadic",
    behavior: "avoidance",
    temporal: { startFrame: 180, endFrame: 300, reactionDelayFrames: 5, attackFrames: 12, releaseFrames: 14, intensity: 0.95 },
    dyadic: {
      mode: "avoid",
      partnerStartX: 880,
      partnerStartY: 560,
      partnerEndX: 730,
      partnerEndY: 540,
      desyncLagFrames: 8,
      intensity: 1,
    },
  },
  // 6. Object Reaction: Tether Pull & Snap Recoil (300..360)
  {
    id: "clip-prop-tether",
    behavior: "anxiety",
    temporal: { startFrame: 300, endFrame: 360, reactionDelayFrames: 2, attackFrames: 8, releaseFrames: 12, intensity: 0.85 },
    propInteraction: {
      propType: "tether",
      propX: 820,
      propY: 540,
      pullStrength: 0.85,
      impactFrame: 332,
      isResisting: true,
    },
  },
  // 7. Coordinated Two-Character Mirror + Calming (360..420)
  {
    id: "clip-coordinated-calming",
    behavior: "calming",
    temporal: { startFrame: 360, endFrame: 420, reactionDelayFrames: 4, attackFrames: 14, releaseFrames: 10, intensity: 1.0 },
    dyadic: {
      mode: "approach",
      partnerStartX: 820,
      partnerStartY: 540,
      partnerEndX: 760,
      partnerEndY: 540,
      desyncLagFrames: 6,
      intensity: 0.8,
    },
  },
];

export const TestPhase3ActingShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const acting = evaluateActingState(frame, PHASE3_SHOWCASE_CLIPS);
  const heartPos = getActorHeartPosition(
    frame,
    KEYFRAMES,
    undefined,
    140,
    410,
    PHASE3_SHOWCASE_CLIPS
  );

  const showTether = frame >= 300 && frame <= 360;

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>
      <HmkSceneStageV2 cameraCuts={CAMERA_CUTS} actorKeyframes={KEYFRAMES}>
        {acting.dyadicSecondary && (
          <HmkGhostSilhouette
            x={acting.dyadicSecondary.x}
            y={acting.dyadicSecondary.y}
            scale={0.68}
            opacity={acting.dyadicSecondary.opacity}
            rimColor={frame >= 360 ? "#FBBF24" : "#94A3B8"}
            tiltDeg={acting.dyadicSecondary.tiltDeg}
          />
        )}

        {showTether && (
          <TactileHeartTether
            fromX={heartPos.x}
            fromY={heartPos.y}
            toX={820}
            toY={540}
            color={frame < 332 ? "#EF4444" : "#FBBF24"}
            tension={frame < 332 ? 0.9 : 0.25}
            snapFrame={332}
            opacity={0.9}
          />
        )}

        <div
          style={{
            position: "absolute",
            left: 140,
            top: 410,
            width: 800,
            height: 1020,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <HmkActorRigV2
            keyframes={KEYFRAMES}
            actingClips={PHASE3_SHOWCASE_CLIPS}
          />
        </div>
      </HmkSceneStageV2>
      <HmkBrandBadgeV2 />
    </AbsoluteFill>
  );
};

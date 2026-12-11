import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkGhostSilhouette } from "./HmkGhostSilhouette";
import { TactileBreadcrumbPool, TactileHeartTether } from "./HmkTactileProps";
import { HMK_V2_FONT_CSS, HmkBrandBadgeV2 } from "./HmkKineticTypeV2";

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 60),
  NARRATIVE_CAMERA.explainingPan(60, 120, 1),
  NARRATIVE_CAMERA.lowAngleRelease(120, 180),
];

const KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 140, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0, heartGlow: 0.7 },
  { frame: 60, emotion: "anxious", stageX: -80, stageY: 144, facingDeg: 14, handPose: "reach", gazeX: 10, gazeY: -2, heartGlow: 0.9 },
  { frame: 120, emotion: "clarity", stageX: 0, stageY: 132, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: -2, heartGlow: 1.0 },
  { frame: 180, emotion: "clarity", stageX: 0, stageY: 132, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0, heartGlow: 1.0 },
];

export const TestV28DyadicStage: React.FC = () => {
  const frame = useCurrentFrame();
  const ghostX = interpolate(frame, [45, 115, 150], [790, 825, 910], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ghostOpacity = interpolate(frame, [45, 65, 125, 155], [0, 0.52, 0.45, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const poolOpacity = interpolate(frame, [50, 70, 120, 145], [0, 0.85, 0.8, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tetherOpacity = interpolate(frame, [55, 70], [0, 0.85], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>
      <HmkSceneStageV2 cameraCuts={CAMERA_CUTS} actorKeyframes={KEYFRAMES}>
        <HmkGhostSilhouette
          x={ghostX}
          y={540}
          scale={0.66}
          opacity={ghostOpacity}
          rimColor="#F59E0B"
          tiltDeg={frame > 120 ? 8 : -4}
        />
        <TactileBreadcrumbPool x={685} y={1080} opacity={poolOpacity} />
        <TactileHeartTether
          fromX={460}
          fromY={580}
          toX={ghostX}
          toY={520}
          color={frame < 120 ? "#EF4444" : "#FBBF24"}
          tension={frame < 120 ? 0.85 : 0.3}
          snapFrame={120}
          opacity={tetherOpacity}
        />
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
          <HmkActorRigV2 keyframes={KEYFRAMES} />
        </div>
      </HmkSceneStageV2>
      <HmkBrandBadgeV2 handle="hamidhmk.ir" />
    </AbsoluteFill>
  );
};

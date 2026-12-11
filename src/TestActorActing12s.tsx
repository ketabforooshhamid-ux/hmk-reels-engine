import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { CameraCut, HmkSceneStageV2 } from "./HmkSceneStageV2";
import {
  HMK_V2_FONT_CSS,
  HmkBrandBadgeV2,
  HmkKineticCallout,
} from "./HmkKineticTypeV2";

const ACTING_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", facingDeg: 0, gazeX: 0, gazeY: 0, handPose: "open" },
  { frame: 60, emotion: "depressed", facingDeg: -8, gazeX: -3, gazeY: 4, handPose: "open" },
  { frame: 135, emotion: "anxious", facingDeg: 10, gazeX: 5, gazeY: -2, handPose: "fist" },
  { frame: 210, emotion: "explaining", facingDeg: -12, gazeX: -6, gazeY: 0, handPose: "reach" },
  { frame: 250, emotion: "explaining", facingDeg: 12, gazeX: 6, gazeY: -1, handPose: "open" },
  { frame: 285, emotion: "clarity", facingDeg: 0, gazeX: 0, gazeY: -2, handPose: "open" },
];

const CAMERA_CUTS: CameraCut[] = [
  { startFrame: 0, endFrame: 60, zoomFrom: 1.0, zoomTo: 1.03 },
  { startFrame: 60, endFrame: 135, zoomFrom: 1.03, zoomTo: 1.08, panYFrom: 0, panYTo: 16 },
  { startFrame: 135, endFrame: 210, zoomFrom: 1.12, zoomTo: 1.18, panYFrom: 10, panYTo: -18, tiltDeg: -1 },
  { startFrame: 210, endFrame: 285, zoomFrom: 1.08, zoomTo: 1.04, panXFrom: -12, panXTo: 12 },
  { startFrame: 285, endFrame: 360, zoomFrom: 1.0, zoomTo: 0.96, panYFrom: 0, panYTo: 8 },
];

export const TestActorActing12s: React.FC = () => {
  return (
    <AbsoluteFill>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2 cameraCuts={CAMERA_CUTS} actorKeyframes={ACTING_KEYFRAMES}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <HmkActorRigV2 keyframes={ACTING_KEYFRAMES} />
        </AbsoluteFill>
      </HmkSceneStageV2>

      <Sequence from={60} durationInFrames={75}>
        <HmkKineticCallout
          title="سرافکندگی و افتادگیِ درون"
          subtitle="قلب کم‌نور و آبی • خمیدگی ستون فقرات"
          placement="upper-left"
          accentColor="#60A5FA"
          durationInFrames={75}
        />
      </Sequence>

      <Sequence from={135} durationInFrames={75}>
        <HmkKineticCallout
          title="فشارِ اضطراب"
          subtitle="قلب قرمز • نزدیک شدنِ نمادهای اطراف"
          placement="upper-left"
          accentColor="#EF4444"
          durationInFrames={75}
        />
      </Sequence>

      <Sequence from={210} durationInFrames={75}>
        <HmkKineticCallout
          title="توضیح و تغییر زاویه نگاه"
          subtitle="حرکتِ زنده دست‌ها • چرخش سر و بالاتنه"
          placement="upper-right"
          accentColor="#FBBF24"
          durationInFrames={75}
        />
      </Sequence>

      <Sequence from={285} durationInFrames={75}>
        <HmkKineticCallout
          title="آرامش و درکِ روشن"
          subtitle="نور زردِ طلایی • فاصله گرفتنِ مدارها"
          placement="top-center"
          accentColor="#FBBF24"
          durationInFrames={75}
        />
      </Sequence>

      <HmkBrandBadgeV2 position="bottom-center" />
    </AbsoluteFill>
  );
};

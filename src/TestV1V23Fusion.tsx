import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { CameraCut, HmkSceneStageV2 } from "./HmkSceneStageV2";
import {
  HMK_V2_FONT_CSS,
  HmkBrandBadgeV2,
  HmkKineticCallout,
} from "./HmkKineticTypeV2";
import { HmkCaptionTrack } from "./HmkCaptionTrack";

const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", handPose: "open" },
  { frame: 45, emotion: "anxious", handPose: "closed" },
];

const CAMERA_CUTS: CameraCut[] = [
  { startFrame: 0, endFrame: 45, zoomFrom: 1.0, zoomTo: 1.02 },
  { startFrame: 45, endFrame: 120, zoomFrom: 1.06, zoomTo: 1.12, panYFrom: 0, panYTo: -10 },
];

const CUES = [
  { startSec: 0, endSec: 1.4, text: "وقتی جوابت رو نمی‌ده...", emphasis: false },
  { startSec: 1.5, endSec: 4.0, text: "ذهن مضطرب دنبال دلیل می‌گرده.", emphasis: true },
];

export const TestV1V23Fusion: React.FC = () => {
  return (
    <AbsoluteFill>
      <style>{HMK_V2_FONT_CSS}</style>
      <HmkSceneStageV2 cameraCuts={CAMERA_CUTS} actorKeyframes={ACTOR_KEYFRAMES}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <HmkActorRigV2 keyframes={ACTOR_KEYFRAMES} />
        </AbsoluteFill>
      </HmkSceneStageV2>

      <Sequence from={45} durationInFrames={75}>
        <HmkKineticCallout
          title="ذهن مضطرب، فضا را تنگ می‌کند"
          subtitle="نور زردِ هشدار • نزدیک شدنِ مدارهای فشار"
          placement="upper-left"
          accentColor="#F59E0B"
          durationInFrames={75}
        />
      </Sequence>

      <HmkCaptionTrack cues={CUES} />
      <HmkBrandBadgeV2 position="bottom-center" />
    </AbsoluteFill>
  );
};

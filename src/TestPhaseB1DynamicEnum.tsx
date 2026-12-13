import React from "react";
import { AbsoluteFill } from "remotion";
import { HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { DynamicEnumItem, HmkDynamicEnumeration } from "./HmkDynamicEnumeration";
import { HMK_V2_FONT_CSS, HmkBrandBadgeV2 } from "./HmkKineticTypeV2";
import { HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";

export const TEST_B1_FPS = 30;
export const TEST_B1_TOTAL_FRAMES = 150;

const TEST_ITEMS: DynamicEnumItem[] = [
  {
    id: "sign-1",
    numberFa: "۱",
    title: "سردشدنِ ناگهانی",
    detail: "درست بعد از یک گفت‌وگوی صمیمی، فاصله می‌گیری تا کنترل برگردد.",
    startFrame: 62,
    endFrame: 92,
  },
  {
    id: "sign-2",
    numberFa: "۲",
    title: "ایرادگیریِ دفاعی",
    detail: "به جای ترس از طرد شدن، روی نقص‌های کوچکِ طرف مقابل زوم می‌کنی.",
    startFrame: 95,
    endFrame: 122,
  },
  {
    id: "sign-3",
    numberFa: "۳",
    title: "عقب‌کشیدنِ بی‌دلیل",
    detail: "وقتی رابطه امن می‌شود، ناگهان حس می‌کنی باید فرار کنی.",
    startFrame: 125,
    endFrame: 148,
  },
];

const ENV = Array.from({ length: TEST_B1_TOTAL_FRAMES }, (_, f) =>
  0.35 + 0.25 * Math.abs(Math.sin(f * 0.18))
);

export const TestPhaseB1DynamicEnum: React.FC = () => {
  return (
    <AbsoluteFill>
      <style>{HMK_V2_FONT_CSS}</style>
      <HmkSceneStageV2
        cameraCuts={[NARRATIVE_CAMERA.hookLock(0, TEST_B1_TOTAL_FRAMES)]}
        actorKeyframes={[
          { frame: 0, emotion: "neutral", handPose: "open", stageX: 105, stageY: 110, heartGlow: 0.9 },
          { frame: 44, emotion: "explaining", handPose: "open", stageX: 105, stageY: 295, heartGlow: 0.92 },
        ]}
        cameraMode="gentle_drift"
        showCompassBackdrop
      >
        <HmkBrandSignatureHook heartCenterX={540} heartCenterY={615} />
        <HmkActorRigV2
          keyframes={[
            { frame: 0, emotion: "neutral", handPose: "open", stageX: 105, stageY: 110, heartGlow: 0.9 },
            { frame: 44, emotion: "explaining", handPose: "open", stageX: 105, stageY: 295, heartGlow: 0.92 },
          ]}
          audioEnvelope={ENV}
          scale={1.35}
        />
        <HmkDynamicEnumeration
          headerTitle="۳ نشانهٔ اضطراب در صمیمیت"
          items={TEST_ITEMS}
          gridStartFrame={42}
          gridEndFrame={150}
          topPx={220}
        />
        <HmkBrandBadgeV2 position="bottom-center" />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ActorEmotion, ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT_CSS, HmkBrandBadgeV2, HmkKineticCallout } from "./HmkKineticTypeV2";
import { HmkSceneStageV2 } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import { compileStoryboardActingClips } from "./acting";
import {
  compileCinematographyBundle,
  compileFramingToCameraCuts,
} from "./cinematography";
import { ep14StoryboardPlan } from "./storyboard";

export const PILOT_EP14_FPS = ep14StoryboardPlan.fps;
export const PILOT_EP14_TOTAL_FRAMES = ep14StoryboardPlan.totalFrames;

const PILOT_CUES: CaptionCue[] = [
  {
    startSec: 0.2,
    endSec: 3.4,
    text: "اینه که به قیمتِ لِه شدنِ خودت، به همه بگی باشه و اسمشو بذاری مهربونی!",
    emphasis: true,
  },
  {
    startSec: 14.0,
    endSec: 18.2,
    text: "وقتی نه گفتن برات مساوی طرد شدن باشه، مدام خودت رو سانسور می‌کنی.",
  },
  {
    startSec: 25.0,
    endSec: 29.5,
    text: "اضطرابِ تایید گرفتن، قلبت رو از مرکزت دور می‌کنه.",
  },
  {
    startSec: 42.0,
    endSec: 47.5,
    text: "مرز گذاشتن خودخواهی نیست؛ مراقبت از امنیتِ روانی خودته.",
    emphasis: true,
  },
];

const PILOT_ACTING_CLIPS = compileStoryboardActingClips(ep14StoryboardPlan);
const PILOT_BUNDLE = compileCinematographyBundle(ep14StoryboardPlan, PILOT_CUES);
const PILOT_CAMERA_CUTS = compileFramingToCameraCuts(PILOT_BUNDLE.framingProfiles);

function toActorEmotion(e: "neutral" | "anxious" | "explaining" | "clarity" | "sad"): ActorEmotion {
  return e === "sad" ? "depressed" : e;
}

const PILOT_ACTOR_KEYFRAMES: ActorV2Keyframe[] = ep14StoryboardPlan.scenes.map((scene) => ({
  frame: Math.round(scene.startSec * PILOT_EP14_FPS),
  emotion: toActorEmotion(scene.characterState.emotion),
  handPose: scene.characterState.handPose,
  stageX: scene.characterState.stageX,
  stageY: scene.characterState.stageY,
  facingDeg: scene.characterState.facingDeg,
  spineBendDeg: scene.characterState.spineBendDeg,
}));

export const PilotHmk3Ep14: React.FC = () => {
  const frame = useCurrentFrame();
  const syntheticEnvelope = Array.from({ length: PILOT_EP14_TOTAL_FRAMES }, (_, f) =>
    0.32 + 0.35 * Math.abs(Math.sin(f * 0.2))
  );

  const beat2 = PILOT_BUNDLE.editorialBeats[2];
  const lead = beat2 ? beat2.preCueLeadFrames : 5;
  const calloutStart = Math.max(0, Math.round(PILOT_CUES[2].startSec * PILOT_EP14_FPS) - lead);
  const calloutEnd = Math.round(PILOT_CUES[2].endSec * PILOT_EP14_FPS);

  return (
    <AbsoluteFill>
      <style>{HMK_V2_FONT_CSS}</style>
      <HmkSceneStageV2
        cameraCuts={PILOT_CAMERA_CUTS}
        actorKeyframes={PILOT_ACTOR_KEYFRAMES}
        cameraMode="gentle_drift"
        showCompassBackdrop
      >
        <HmkBrandSignatureHook />

        <HmkActorRigV2
          keyframes={PILOT_ACTOR_KEYFRAMES}
          actingClips={PILOT_ACTING_CLIPS}
          audioEnvelope={syntheticEnvelope}
          scale={1.45}
        />

        <HmkKineticCallout
          title="بهایِ تاییدطلبی"
          subtitle="مرزگذاری = امنیتِ روانی"
          placement="top-center"
          topPx={1135}
          startFrame={calloutStart}
          endFrame={calloutEnd}
          accentColor="#FBBF24"
        />

        <HmkTherapeuticRescuer
          question="این هفته کجا به قیمتِ خودت «باشه» گفتی؟"
          startFrame={PILOT_EP14_TOTAL_FRAMES - 195}
          endFrame={PILOT_EP14_TOTAL_FRAMES - 45}
        />

        <HmkCaptionTrack
          cues={PILOT_CUES}
          audioEnvelope={syntheticEnvelope}
          bottomOffsetPx={410}
        />

        <HmkBrandBadgeV2
          position="bottom-center"
          glow={frame >= PILOT_EP14_TOTAL_FRAMES - 150}
        />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

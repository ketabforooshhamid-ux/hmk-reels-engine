import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT_CSS, HmkBrandBadgeV2, HmkKineticCallout } from "./HmkKineticTypeV2";
import { HmkSceneStageV2 } from "./HmkSceneStageV2";
import { compileStoryboardActingClips } from "./acting";
import {
  compileCinematographyBundle,
  compileFramingToCameraCuts,
} from "./cinematography";
import { ep14StoryboardPlan } from "./storyboard";

export const PHASE4_SHOWCASE_FPS = 30;
export const PHASE4_SHOWCASE_FRAMES = 300; // 10s showcase

const SHOWCASE_CUES: CaptionCue[] = [
  {
    startSec: 0.2,
    endSec: 2.5,
    text: "چرا همیشه قبل از «نه» گفتن مکث می‌کنی؟",
    emphasis: true,
  },
  {
    startSec: 2.6,
    endSec: 5.2,
    text: "چون قلبت هنوز بین امنیت و تایید گیر افتاده.",
  },
  {
    startSec: 5.4,
    endSec: 7.8,
    text: "وقتی مرزت رو ببینی، فشار فروکش می‌کنه.",
  },
  {
    startSec: 8.0,
    endSec: 9.8,
    text: "نقطه شروع: تست رایگان در hamidhmk.ir",
    emphasis: true,
  },
];

const BUNDLE = compileCinematographyBundle(ep14StoryboardPlan, SHOWCASE_CUES);
const CAMERA_CUTS = compileFramingToCameraCuts(BUNDLE.framingProfiles);
const ACTING_CLIPS = compileStoryboardActingClips(ep14StoryboardPlan);

const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "explaining", handPose: "open", spineBendDeg: 4 },
  { frame: 75, emotion: "anxious", handPose: "fist", spineBendDeg: 10 },
  { frame: 165, emotion: "clarity", handPose: "open", spineBendDeg: -2 },
  { frame: 240, emotion: "clarity", handPose: "reach", spineBendDeg: -4 },
];

export const TestPhase4CinematographyShowcase: React.FC = () => {
  const frame = useCurrentFrame();

  // Pre-cue lead (4-6 frames ahead of cue start)
  const beat0 = BUNDLE.editorialBeats[0];
  const leadFrames = beat0 ? beat0.preCueLeadFrames : 5;
  const calloutStart = Math.max(0, Math.round(SHOWCASE_CUES[2].startSec * 30) - leadFrames);
  const calloutEnd = Math.round(SHOWCASE_CUES[2].endSec * 30);

  const syntheticEnvelope = Array.from({ length: PHASE4_SHOWCASE_FRAMES }, (_, f) =>
    0.35 + 0.3 * Math.abs(Math.sin(f * 0.22))
  );

  return (
    <AbsoluteFill>
      <style>{HMK_V2_FONT_CSS}</style>
      <HmkSceneStageV2
        cameraCuts={CAMERA_CUTS}
        actorKeyframes={ACTOR_KEYFRAMES}
        cameraMode="gentle_drift"
        showCompassBackdrop
      >
        <HmkActorRigV2
          keyframes={ACTOR_KEYFRAMES}
          actingClips={ACTING_CLIPS}
          audioEnvelope={syntheticEnvelope}
          scale={1.45}
        />

        <HmkKineticCallout
          title="تنظیم ریتم و قاب"
          subtitle={`BPM ${BUNDLE.soundPlan.bpm} • Lead ${leadFrames}f`}
          placement="top-center"
          topPx={1135}
          startFrame={calloutStart}
          endFrame={calloutEnd}
          accentColor="#FBBF24"
        />

        <HmkCaptionTrack
          cues={SHOWCASE_CUES}
          audioEnvelope={syntheticEnvelope}
          bottomOffsetPx={410}
        />

        <HmkBrandBadgeV2 position="bottom-center" glow={frame > 230} />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

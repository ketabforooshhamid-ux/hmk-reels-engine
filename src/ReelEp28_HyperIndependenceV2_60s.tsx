import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorEmotion, ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { DynamicEnumItem, HmkDynamicEnumeration } from "./HmkDynamicEnumeration";
import { HMK_V2_FONT_CSS, HmkBrandBadgeV2 } from "./HmkKineticTypeV2";
import { HmkSceneStageV2 } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import { compileStoryboardActingClips } from "./acting";
import {
  OverlayPlacementBox,
  compileCinematographyBundle,
  compileFramingToCameraCuts,
  compileSyncManifest,
} from "./cinematography";
import envData from "./ep28_hyper_independence_v2_env.json";
import { ep28HyperIndependenceV2StoryboardPlan } from "./storyboard/ep28HyperIndependenceV2Storyboard";

export const EP28_FPS = ep28HyperIndependenceV2StoryboardPlan.fps;
export const EP28_TOTAL_FRAMES = ep28HyperIndependenceV2StoryboardPlan.totalFrames;

// Exact speech-onset timestamps extracted from Iapetus (unvocalized) + HMK_v3 ep28_vo_master.wav (32.77s)
export const EP28_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 1.55, text: "این قوی بودن نیست؛", emphasis: true },
  { startSec: 1.65, endSec: 3.45, text: "زرهِ ترس از زخمی شدنه.", emphasis: true },
  { startSec: 4.03, endSec: 5.86, text: "تا یکی میاد کمکت کنه،" },
  { startSec: 6.07, endSec: 6.99, text: "سریع میگی نه، خودم هستم.", emphasis: true },
  { startSec: 7.62, endSec: 9.89, text: "چون مغزت یاد گرفته" },
  { startSec: 10.07, endSec: 11.35, text: "تکیه کنی، دردش کشنده‌تره.", emphasis: true },
  { startSec: 12.14, endSec: 13.47, text: "سه نشونه که تو این زره‌ای:", emphasis: true },
  { startSec: 14.14, endSec: 15.86, text: "یک؛ قبلِ ناامیدی،" },
  { startSec: 16.03, endSec: 16.97, text: "هیچ‌چیز نمی‌خوای.", emphasis: true },
  { startSec: 17.65, endSec: 19.23, text: "دو؛ وسطِ فشار، لبخند می‌زنی" },
  { startSec: 19.39, endSec: 21.28, text: "که همه‌چی روبه‌راهه.", emphasis: true },
  { startSec: 21.97, endSec: 23.85, text: "سه؛ همه‌رو نگه می‌داری،" },
  { startSec: 24.01, endSec: 25.97, text: "ولی هیچ‌کس تورو نگه نمی‌داره.", emphasis: true },
  { startSec: 26.69, endSec: 28.56, text: "آخرین بار کی گفتی کمکم می‌کنی؟", emphasis: true },
  { startSec: 29.24, endSec: 30.3, text: "فالو کن گمم نکنی؛" },
  { startSec: 30.7, endSec: 32.77, text: "راستی، پشتِ این «خودم هستم» چیه؟", emphasis: true },
];

const EP28_ACTING_CLIPS = compileStoryboardActingClips(ep28HyperIndependenceV2StoryboardPlan);
const EP28_BUNDLE = compileCinematographyBundle(ep28HyperIndependenceV2StoryboardPlan, EP28_CAPTION_CUES);
const EP28_CAMERA_CUTS = compileFramingToCameraCuts(EP28_BUNDLE.framingProfiles);

const f = (sec: number) => Math.round(sec * EP28_FPS);
const LEAD_FRAMES = 5;
const cueStart = (idx: number) => Math.max(0, f(EP28_CAPTION_CUES[idx].startSec) - LEAD_FRAMES);
const cueEnd = (idx: number, padFrames = 8) => f(EP28_CAPTION_CUES[idx].endSec) + padFrames;

const hookStart = 0;
const hookEnd = cueEnd(1, 10);
const mechStart = cueStart(2);
const mechEnd = cueEnd(5, 8);
const enumStart = cueStart(6);
const enumEnd = cueEnd(12, 8);
const rescuerStart = cueStart(13);
const rescuerEnd = cueEnd(13, 18);

const EP28_ENUM_ITEMS: DynamicEnumItem[] = [
  {
    id: "sign-1",
    numberFa: "۱",
    title: "حذفِ پیش‌دستانه",
    detail: "قبلِ ناامیدی هیچ‌چیز نمی‌خوای",
    startFrame: cueStart(7),
    endFrame: cueEnd(8, 6),
    accentColor: "#FBBF24",
  },
  {
    id: "sign-2",
    numberFa: "۲",
    title: "لبخندِ «همه‌چی خوبه»",
    detail: "وسطِ فشار نقابِ بی‌نیازی می‌زنی",
    startFrame: cueStart(9),
    endFrame: cueEnd(10, 6),
    accentColor: "#F59E0B",
  },
  {
    id: "sign-3",
    numberFa: "۳",
    title: "تنهاییِ وسطِ جمع",
    detail: "همه‌رو نگه می‌داری، خودت بی‌تکیه‌گاه",
    startFrame: cueStart(11),
    endFrame: cueEnd(12, 6),
    accentColor: "#FBBF24",
  },
];

export const EP28_PLACEMENTS: OverlayPlacementBox[] = [
  {
    id: "armor-hook-band1",
    label: "بازتعریفِ زره",
    layer: "callout",
    x: 80,
    y: 205,
    width: 920,
    height: 190,
    startFrame: hookStart,
    endFrame: hookEnd,
  },
  {
    id: "armor-mechanism-band1",
    label: "واکنشِ خودکار",
    layer: "callout",
    x: 80,
    y: 205,
    width: 920,
    height: 200,
    startFrame: mechStart,
    endFrame: mechEnd,
  },
  {
    id: "armor-signs-enum-band1",
    label: "سه نشونه",
    layer: "enum_focus",
    x: 72,
    y: 195,
    width: 936,
    height: 230,
    startFrame: enumStart,
    endFrame: enumEnd,
  },
  {
    id: "therapeutic-rescuer",
    label: "سؤالِ نهایی",
    layer: "rescuer",
    x: 84,
    y: 1060,
    width: 886,
    height: 250,
    startFrame: rescuerStart,
    endFrame: rescuerEnd,
  },
];

export const EP28_SYNC_MANIFEST = compileSyncManifest({
  storyboard: ep28HyperIndependenceV2StoryboardPlan,
  cues: EP28_CAPTION_CUES,
  audioEnvelope: envData,
  placements: EP28_PLACEMENTS,
  preCueLeadFrames: LEAD_FRAMES,
});

function toActorEmotion(
  e: "neutral" | "anxious" | "explaining" | "clarity" | "sad"
): ActorEmotion {
  return e === "sad" ? "depressed" : e;
}

const EP28_ACTOR_KEYFRAMES: ActorV2Keyframe[] = ep28HyperIndependenceV2StoryboardPlan.scenes.map(
  (scene) => ({
    frame: f(scene.startSec),
    emotion: toActorEmotion(scene.characterState.emotion),
    handPose: scene.characterState.handPose,
    stageX: scene.characterState.stageX,
    stageY: scene.characterState.stageY,
    facingDeg: scene.characterState.facingDeg,
    spineBendDeg: scene.characterState.spineBendDeg,
    heartGlow: scene.characterState.heartGlow,
  })
);

/** Beat 1: Identity-Reframing Hook Card */
const ArmorReframeCard: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();
  if (frame < hookStart || frame > hookEnd) return null;
  const enter = spring({ frame: frame - hookStart, fps, config: { damping: 14, stiffness: 240 } });
  const punchEnter = spring({ frame: Math.max(0, frame - cueStart(1)), fps, config: { damping: 13, stiffness: 240 } });
  const exit = interpolate(frame, [hookEnd - 5, hookEnd], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        top: 205,
        left: 84,
        right: 84,
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [-16, 0])}px)`,
        direction: "rtl",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: "rgba(15, 23, 42, 0.9)",
          border: "1.5px solid rgba(251, 191, 36, 0.48)",
          borderRadius: 22,
          padding: "18px 24px",
          textAlign: "center",
          boxShadow: "0 14px 36px rgba(0,0,0,0.48)",
        }}
      >
        <div
          style={{
            fontFamily: "Vazirmatn, sans-serif",
            fontSize: 27,
            fontWeight: 700,
            color: "#94A3B8",
            textDecoration: "line-through",
            marginBottom: 8,
          }}
        >
          قوی بودن و بی‌نیازی ✗
        </div>
        <div
          style={{
            fontFamily: "Vazirmatn, sans-serif",
            fontSize: 34,
            fontWeight: 900,
            color: "#FBBF24",
            opacity: punchEnter,
            transform: `scale(${interpolate(punchEnter, [0, 1], [0.9, 1])})`,
          }}
        >
          زرهِ ترس از زخمی شدنه!
        </div>
      </div>
    </div>
  );
};

/** Beat 2: Mirror Confession + Mechanism */
const ArmorMechanismCard: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();
  if (frame < mechStart || frame > mechEnd) return null;
  const enter = spring({ frame: frame - mechStart, fps, config: { damping: 14, stiffness: 240 } });
  const punchEnter = spring({ frame: Math.max(0, frame - cueStart(5)), fps, config: { damping: 13, stiffness: 240 } });
  const exit = interpolate(frame, [mechEnd - 5, mechEnd], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        top: 205,
        left: 84,
        right: 84,
        opacity: enter * exit,
        direction: "rtl",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: "rgba(15, 23, 42, 0.92)",
          border: "1.5px solid rgba(251, 191, 36, 0.5)",
          borderRadius: 22,
          padding: "18px 24px",
          textAlign: "center",
          boxShadow: "0 14px 36px rgba(0,0,0,0.48)",
        }}
      >
        <div
          style={{
            fontFamily: "Vazirmatn, sans-serif",
            fontSize: 28,
            fontWeight: 800,
            color: "#E2E8F0",
            marginBottom: 10,
          }}
        >
          «نه مرسی، خودم هستم!»
        </div>
        <div
          style={{
            display: "inline-block",
            padding: "8px 22px",
            borderRadius: 14,
            background: "rgba(251, 191, 36, 0.16)",
            border: "1.5px solid #FBBF24",
            fontFamily: "Vazirmatn, sans-serif",
            fontSize: 28,
            fontWeight: 900,
            color: "#FBBF24",
            opacity: punchEnter,
            transform: `scale(${interpolate(punchEnter, [0, 1], [0.88, 1])})`,
          }}
        >
          تکیه کنی، دردش کشنده‌تره
        </div>
      </div>
    </div>
  );
};

export const ReelEp28_HyperIndependenceV2_60s: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#11151D" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={EP28_CAMERA_CUTS}
        actorKeyframes={EP28_ACTOR_KEYFRAMES}
        cameraMode="gentle_drift"
        stageTheme="charcoal_heart"
        showCompassBackdrop
      >
        <HmkBrandSignatureHook
          heartCenterX={540}
          heartCenterY={660}
          brandTopPx={148}
        />

        {/* Band 2: Centered Hero Character with unobstructed golden heart */}
        <div
          style={{
            position: "absolute",
            top: 245,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <HmkActorRigV2
            keyframes={EP28_ACTOR_KEYFRAMES}
            actingClips={EP28_ACTING_CLIPS}
            audioEnvelope={envData}
            scale={0.96}
          />
        </div>

        {/* Band 1 Props */}
        <ArmorReframeCard frame={frame} />
        <ArmorMechanismCard frame={frame} />
        <HmkDynamicEnumeration
          items={EP28_ENUM_ITEMS}
          gridStartFrame={enumStart}
          gridEndFrame={enumEnd}
          topPx={195}
          headerTitle="سه نشونهٔ زرهِ قوی بودن:"
        />

        {/* Band 3 Prop: 1-Question Therapeutic Rescuer */}
        <HmkTherapeuticRescuer
          startFrame={rescuerStart}
          endFrame={rescuerEnd}
          top={1060}
          question="آخرین بار کی به جای «خودم حلش می‌کنم» گفتی «کمکم می‌کنی»؟"
        />

        {/* Band 4: Subtitles + Brand Badge */}
        <HmkCaptionTrack
          cues={EP28_CAPTION_CUES}
          audioEnvelope={envData}
          bottomOffsetPx={370}
        />
        <HmkBrandBadgeV2 position="bottom-center" />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

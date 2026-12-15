import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorEmotion, ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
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
import envData from "./ep27_stonewalling_env.json";
import { ep27StonewallingStoryboardPlan } from "./storyboard/ep27StonewallingStoryboard";

export const EP27_FPS = ep27StonewallingStoryboardPlan.fps;
export const EP27_TOTAL_FRAMES = ep27StonewallingStoryboardPlan.totalFrames;

// Exact speech-onset timestamps extracted from Iapetus (unvocalized, tempo=1.05) + HMK_v3 ep27_vo_master.wav (34.86s)
export const EP27_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 1.6, text: "صبوری و خویشتن‌داری نیست؛", emphasis: true },
  { startSec: 1.8, endSec: 3.15, text: "مجازاتِ با سکوته.", emphasis: true },
  { startSec: 3.85, endSec: 5.55, text: "وقتی وسطِ بحث،" },
  { startSec: 5.55, endSec: 7.21, text: "یهو دیوار می‌کشی و میگی:" },
  { startSec: 7.44, endSec: 8.3, text: "«هیچی نیست، خودت می‌دونی!»", emphasis: true },
  { startSec: 8.96, endSec: 10.1, text: "فکر می‌کنی آرومی،" },
  { startSec: 10.25, endSec: 12.1, text: "ولی داری رابطه‌رو یخ می‌زنی", emphasis: true },
  { startSec: 12.1, endSec: 13.91, text: "تا طرفِ مقابل به زانو بیفته." },
  { startSec: 14.59, endSec: 16.28, text: "فرقش با فاصلهٔ سالم چیه؟", emphasis: true },
  { startSec: 16.9, endSec: 18.75, text: "فاصلهٔ سالم یعنی الان میرم،" },
  { startSec: 18.75, endSec: 21.06, text: "ساعتِ هشت برمی‌گردم حرف بزنیم.", emphasis: true },
  { startSec: 21.69, endSec: 23.41, text: "اما سکوتِ تنبیهی یعنی:" },
  { startSec: 23.58, endSec: 25.81, text: "این‌قدر منتظر بمون تا بشکنی.", emphasis: true },
  { startSec: 26.61, endSec: 27.95, text: "آخرین بار که سکوت کردی،" },
  { startSec: 28.16, endSec: 30.86, text: "واقعاً آروم بودی یا تنبیهش می‌کردی؟", emphasis: true },
  { startSec: 31.46, endSec: 32.71, text: "فالو کن گمم نکنی؛" },
  { startSec: 33.12, endSec: 34.86, text: "راستی، پشتِ اون سکوت چیه؟", emphasis: true },
];

const EP27_ACTING_CLIPS = compileStoryboardActingClips(ep27StonewallingStoryboardPlan);
const EP27_BUNDLE = compileCinematographyBundle(ep27StonewallingStoryboardPlan, EP27_CAPTION_CUES);
const EP27_CAMERA_CUTS = compileFramingToCameraCuts(EP27_BUNDLE.framingProfiles);

const f = (sec: number) => Math.round(sec * EP27_FPS);
const LEAD_FRAMES = 5;
const cueStart = (idx: number) => Math.max(0, f(EP27_CAPTION_CUES[idx].startSec) - LEAD_FRAMES);
const cueEnd = (idx: number, padFrames = 8) => f(EP27_CAPTION_CUES[idx].endSec) + padFrames;

const hookStart = 0;
const hookEnd = cueEnd(1, 10);
const wallStart = cueStart(2);
const wallEnd = cueEnd(7, 8);
const contrastStart = cueStart(8);
const contrastEnd = cueEnd(12, 8);
const rescuerStart = cueStart(13);
const rescuerEnd = cueEnd(14, 16);

export const EP27_PLACEMENTS: OverlayPlacementBox[] = [
  {
    id: "stonewall-hook-band1",
    label: "بازتعریفِ سکوت",
    layer: "callout",
    x: 80,
    y: 205,
    width: 920,
    height: 190,
    startFrame: hookStart,
    endFrame: hookEnd,
  },
  {
    id: "ice-wall-band1",
    label: "یخ‌زدنِ رابطه",
    layer: "callout",
    x: 80,
    y: 205,
    width: 920,
    height: 200,
    startFrame: wallStart,
    endFrame: wallEnd,
  },
  {
    id: "space-vs-punishment-band1",
    label: "فاصلهٔ سالم یا تنبیه؟",
    layer: "enum_focus",
    x: 72,
    y: 195,
    width: 936,
    height: 230,
    startFrame: contrastStart,
    endFrame: contrastEnd,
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

export const EP27_SYNC_MANIFEST = compileSyncManifest({
  storyboard: ep27StonewallingStoryboardPlan,
  cues: EP27_CAPTION_CUES,
  audioEnvelope: envData,
  placements: EP27_PLACEMENTS,
  preCueLeadFrames: LEAD_FRAMES,
});

function toActorEmotion(
  e: "neutral" | "anxious" | "explaining" | "clarity" | "sad"
): ActorEmotion {
  return e === "sad" ? "depressed" : e;
}

const EP27_ACTOR_KEYFRAMES: ActorV2Keyframe[] = ep27StonewallingStoryboardPlan.scenes.map(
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

/** Beat 1: Identity-Reframing Hook Card (cue-anchored) */
const StonewallReframeCard: React.FC<{ frame: number }> = ({ frame }) => {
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
          صبوری و خویشتن‌داری ✗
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
          مجازاتِ با سکوته!
        </div>
      </div>
    </div>
  );
};

/** Beat 2: Ice Wall Mirror Confession + Mechanism (cue-anchored) */
const IceWallDiagnosisCard: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();
  if (frame < wallStart || frame > wallEnd) return null;
  const enter = spring({ frame: frame - wallStart, fps, config: { damping: 14, stiffness: 240 } });
  const freezeEnter = spring({ frame: Math.max(0, frame - cueStart(6)), fps, config: { damping: 13, stiffness: 240 } });
  const exit = interpolate(frame, [wallEnd - 5, wallEnd], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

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
          «هیچی نیست، خودت می‌دونی!»
        </div>
        <div
          style={{
            display: "inline-block",
            padding: "8px 22px",
            borderRadius: 14,
            background: "rgba(251, 191, 36, 0.16)",
            border: "1.5px solid #FBBF24",
            fontFamily: "Vazirmatn, sans-serif",
            fontSize: 29,
            fontWeight: 900,
            color: "#FBBF24",
            opacity: freezeEnter,
            transform: `scale(${interpolate(freezeEnter, [0, 1], [0.88, 1])})`,
          }}
        >
          یخ‌زدنِ رابطه تا طرفِ مقابل بشکنه
        </div>
      </div>
    </div>
  );
};

/** Beat 3: Save-worthy Contrast Card — Healthy Space vs Punitive Silence (cue-anchored) */
const SpaceVsPunishmentCard: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();
  if (frame < contrastStart || frame > contrastEnd) return null;
  const enter = spring({ frame: frame - contrastStart, fps, config: { damping: 14, stiffness: 240 } });
  const safeEnter = spring({ frame: Math.max(0, frame - cueStart(9)), fps, config: { damping: 13, stiffness: 240 } });
  const punishEnter = spring({ frame: Math.max(0, frame - cueStart(11)), fps, config: { damping: 13, stiffness: 240 } });
  const exit = interpolate(frame, [contrastEnd - 5, contrastEnd], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        top: 195,
        left: 72,
        right: 72,
        opacity: enter * exit,
        direction: "rtl",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: "rgba(15, 23, 42, 0.94)",
          border: "1.5px solid rgba(251, 191, 36, 0.5)",
          borderRadius: 22,
          padding: "16px 22px",
          boxShadow: "0 14px 36px rgba(0,0,0,0.48)",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <div
          style={{
            opacity: safeEnter,
            transform: `translateY(${interpolate(safeEnter, [0, 1], [10, 0])}px)`,
            background: "rgba(16, 185, 129, 0.14)",
            border: "1.5px solid rgba(52, 211, 153, 0.65)",
            borderRadius: 14,
            padding: "10px 16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontFamily: "Vazirmatn, sans-serif", fontSize: 25, fontWeight: 900, color: "#34D399" }}>
            ✓ فاصلهٔ سالم
          </span>
          <span style={{ fontFamily: "Vazirmatn, sans-serif", fontSize: 23, fontWeight: 700, color: "#E2E8F0" }}>
            «الان میرم، ساعت ۸ برمی‌گردم»
          </span>
        </div>

        <div
          style={{
            opacity: punishEnter,
            transform: `translateY(${interpolate(punishEnter, [0, 1], [10, 0])}px)`,
            background: "rgba(239, 68, 68, 0.14)",
            border: "1.5px solid rgba(248, 113, 113, 0.65)",
            borderRadius: 14,
            padding: "10px 16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontFamily: "Vazirmatn, sans-serif", fontSize: 25, fontWeight: 900, color: "#F87171" }}>
            ✗ سکوتِ تنبیهی
          </span>
          <span style={{ fontFamily: "Vazirmatn, sans-serif", fontSize: 23, fontWeight: 700, color: "#E2E8F0" }}>
            «این‌قدر صبر کن تا بشکنی»
          </span>
        </div>
      </div>
    </div>
  );
};

export const ReelEp27_Stonewalling_60s: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#11151D" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={EP27_CAMERA_CUTS}
        actorKeyframes={EP27_ACTOR_KEYFRAMES}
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
            keyframes={EP27_ACTOR_KEYFRAMES}
            actingClips={EP27_ACTING_CLIPS}
            audioEnvelope={envData}
            scale={0.96}
          />
        </div>

        {/* Band 1 Props */}
        <StonewallReframeCard frame={frame} />
        <IceWallDiagnosisCard frame={frame} />
        <SpaceVsPunishmentCard frame={frame} />

        {/* Band 3 Prop: 1-Question Therapeutic Rescuer */}
        <HmkTherapeuticRescuer
          startFrame={rescuerStart}
          endFrame={rescuerEnd}
          top={1060}
          question="آخرین بار که سکوت کردی، واقعاً آروم بودی یا داشتی تنبیهش می‌کردی؟"
        />

        {/* Band 4: Subtitles + Brand Badge */}
        <HmkCaptionTrack
          cues={EP27_CAPTION_CUES}
          audioEnvelope={envData}
          bottomOffsetPx={370}
        />
        <HmkBrandBadgeV2 position="bottom-center" />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

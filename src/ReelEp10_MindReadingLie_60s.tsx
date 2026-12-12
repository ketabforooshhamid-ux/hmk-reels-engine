import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT_CSS } from "./HmkKineticTypeV2";
import {
  CameraCut,
  HmkSceneStageV2,
  NARRATIVE_CAMERA,
} from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep10_mind_reading_lie_env.json";

export const EP10_FPS = 30;
export const EP10_TOTAL_FRAMES = 1330;
const LEAD_FRAMES = 5;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, EP10_TOTAL_FRAMES),
];

// V3.1: Character stays centered on the floor ring (stageX: 0, stageY: 0), large (scale: 0.88)
const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.76 },
  { frame: 201, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 4, handPose: "open", heartGlow: 0.78 },
  { frame: 321, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: -6, handPose: "reach", heartGlow: 0.72 },
  { frame: 511, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 8, handPose: "reach", heartGlow: 0.85 },
  { frame: 745, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "temple", heartGlow: 0.42 },
  { frame: 1073, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.76 },
  { frame: 1190, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.94 },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 2.85, text: "اینه که اگه یکی واقعاً دوستت داشته باشه، خودبه‌خود می‌فهمه تو دلت چیه!" },
  { startSec: 3.12, endSec: 6.57, text: "برای همینه هر وقت ناراحت می‌شی، ساکت می‌شی و منتظر می‌مونی خودش حدس بزنه." },
  { startSec: 6.87, endSec: 10.55, text: "به این تله می‌گن توهمِ ذهن‌خوانی." },
  { startSec: 10.87, endSec: 14.33, text: "مثالِ اوّل: با یه لحنِ سرد می‌گی «هیچی نیست»،" },
  { startSec: 14.68, endSec: 17.11, text: "و بعد حرص می‌خوری که چرا پیگیر نشد." },
  { startSec: 17.19, endSec: 20.5, text: "مثالِ دوّم: استوریِ کنایه‌دار می‌ذاری که به خودش بگیره،" },
  { startSec: 20.58, endSec: 24.75, text: "ولی اون اصلاً نمی‌فهمه منظورت چیه." },
  { startSec: 25.0, endSec: 29.91, text: "مثالِ سوّم: یه روزِ مهم رو یادش می‌ره و تو به‌جای گفتن، تو دلت خطش می‌زنی." },
  { startSec: 30.22, endSec: 34.04, text: "اون‌وقت یهو می‌بینی پُر از خشمِ نگفته‌ای و فکر می‌کنی اصلاً براش مهم نیست." },
  { startSec: 34.1, endSec: 35.84, text: "فقط این یه سوالو از خودت بپرس:" },
  { startSec: 35.92, endSec: 39.51, text: "اگه تو نیازتو مستقیم و آروم نگی، طرف از کجا بفهمه چی می‌خوای؟" },
  { startSec: 39.79, endSec: 41.67, text: "اگه می‌خوای پیجمو گم نکنی، فالو کن!" },
  { startSec: 41.67, endSec: 44.34, text: "راستی، می‌دونی بزرگ‌ترین دروغی که دربارهٔ عشق بهمون گفتن چیه؟" },
];

interface BeatCardSpec {
  startCue: number;
  endCue: number;
  badge: string;
  title: string;
  exampleText: string;
  accent: string;
  sideOrbitalLeft?: string;
  sideOrbitalRight?: string;
}

const BEAT_CARDS: BeatCardSpec[] = [
  {
    startCue: 2,
    endCue: 2,
    badge: "تعریفِ توهمِ ذهن‌خوانی",
    title: "انتظارِ فهمیدنِ بی‌گفتگو",
    exampleText: "فکر می‌کنی اگه دوستت داشته باشه، خودش باید حدس بزنه چی تو دلته",
    accent: "#FBBF24",
  },
  {
    startCue: 3,
    endCue: 4,
    badge: "مثال ۱ · سکوتِ سرد",
    title: "«هیچی نیست» با لحنِ یخ",
    exampleText: "بهش می‌گی هیچی نیست، بعد تو دلت حرص می‌خوری چرا پیگیر نشد",
    accent: "#F59E0B",
  },
  {
    startCue: 5,
    endCue: 6,
    badge: "مثال ۲ · استوریِ کنایه‌دار",
    title: "پیامِ غیرمستقیم",
    exampleText: "استوری می‌ذاری که به خودش بگیره، ولی اون اصلاً منظورتو نمی‌فهمه",
    accent: "#FB923C",
    sideOrbitalLeft: "استوریِ کنایه‌دار",
    sideOrbitalRight: "بی‌خبر از منظورت",
  },
  {
    startCue: 7,
    endCue: 7,
    badge: "مثال ۳ · خط زدنِ در سکوت",
    title: "قضاوتِ بی‌صدا",
    exampleText: "یه روزِ مهم یادش می‌ره و تو به‌جای گفتن، تو دلت خطش می‌زنی",
    accent: "#EF4444",
  },
];

const MindReadingExampleStage: React.FC = () => {
  const frame = useCurrentFrame();

  const resolvedCards = BEAT_CARDS.map((card) => {
    const startFrame = Math.max(
      0,
      Math.round(CAPTION_CUES[card.startCue].startSec * EP10_FPS) - LEAD_FRAMES
    );
    const endFrame = Math.round(CAPTION_CUES[card.endCue].endSec * EP10_FPS) - 2;
    return { ...card, startFrame, endFrame };
  });

  const active = resolvedCards.find(
    (c) => frame >= c.startFrame && frame <= c.endFrame
  );
  if (!active) return null;

  const local = frame - active.startFrame;
  const span = active.endFrame - active.startFrame;
  const enter = interpolate(local, [0, 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const exit = interpolate(local, [span - 5, span], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(enter, exit);
  const slideY = interpolate(enter, [0, 1], [-14, 0]);

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity }}>
      {/* Top Safe-Zone Editorial Example Card (above actor head, zero overlap) */}
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: 192,
          left: 112,
          right: 112,
          transform: `translateY(${slideY}px)`,
          padding: "20px 26px",
          borderRadius: 22,
          background: "rgba(10, 16, 30, 0.86)",
          border: `1.5px solid ${active.accent}88`,
          boxShadow: `0 18px 44px rgba(0, 0, 0, 0.55), 0 0 28px ${active.accent}22`,
          fontFamily: "VazirmatnLocal, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "4px 14px",
            borderRadius: 999,
            background: `${active.accent}24`,
            border: `1px solid ${active.accent}66`,
            color: active.accent,
            fontSize: 22,
            fontWeight: 700,
            marginBottom: 10,
          }}
        >
          {active.badge}
        </div>
        <div
          style={{
            fontSize: 32,
            fontWeight: 800,
            color: "#F8FAFC",
            lineHeight: 1.35,
            marginBottom: 6,
          }}
        >
          {active.title}
        </div>
        <div
          style={{
            fontSize: 25,
            fontWeight: 500,
            color: "#CBD5E1",
            lineHeight: 1.45,
          }}
        >
          {active.exampleText}
        </div>
      </div>

      {/* Side Orbit Badges (strictly left/right of centered character, never overlapping) */}
      {active.sideOrbitalLeft && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 640,
            left: 48,
            padding: "10px 18px",
            borderRadius: 16,
            background: "rgba(251, 146, 60, 0.16)",
            border: "1px solid rgba(251, 146, 60, 0.55)",
            color: "#FED7AA",
            fontFamily: "VazirmatnLocal, system-ui, sans-serif",
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          {active.sideOrbitalLeft}
        </div>
      )}
      {active.sideOrbitalRight && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 710,
            right: 118,
            padding: "10px 18px",
            borderRadius: 16,
            background: "rgba(251, 146, 60, 0.16)",
            border: "1px solid rgba(251, 146, 60, 0.55)",
            color: "#FED7AA",
            fontFamily: "VazirmatnLocal, system-ui, sans-serif",
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          {active.sideOrbitalRight}
        </div>
      )}
    </div>
  );
};

export const ReelEp10_MindReadingLie_60s: React.FC = () => {
  const frame = useCurrentFrame();
  const rescuerStart = Math.round(CAPTION_CUES[10].startSec * EP10_FPS) - LEAD_FRAMES;
  const rescuerEnd = Math.round(CAPTION_CUES[10].endSec * EP10_FPS) + 2;

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      {/* V3.1 Zero-Sudden-Zoom Stage with Centered Larger Character (scale: 0.88) */}
      <HmkSceneStageV2
        cameraMode="gentle_drift"
        cameraCuts={CAMERA_CUTS}
        actorKeyframes={ACTOR_KEYFRAMES}
      >
        <div
          style={{
            position: "absolute",
            left: 140,
            top: 177,
            width: 800,
            height: 1020,
            pointerEvents: "none",
          }}
        >
          <HmkActorRigV2
            keyframes={ACTOR_KEYFRAMES}
            audioEnvelope={envData}
            scale={0.88}
          />
        </div>
      </HmkSceneStageV2>

      {/* V3.1 Bold Brand Signature Hook (0-1.4s) & Seamless Loop Bookend (last 1.2s) */}
      <HmkBrandSignatureHook
        brandText="HAMIDHMK.IR"
        accentChars={5}
        hookFrames={42}
        outroFrames={36}
      />

      {/* Cue-Anchored Definition & 3 Real-World Example Cards (Zero Lag) */}
      <MindReadingExampleStage />

      {/* V3.1 Therapeutic Anxiety-Rescuer: Strictly 1 Clinical Question above actor */}
      <HmkTherapeuticRescuer
        question="اگه تو نیازتو مستقیم و آروم نگی، طرف از کجا بفهمه چی می‌خوای؟"
        startFrame={rescuerStart}
        endFrame={rescuerEnd}
        badgeLabel="سوالِ نجات"
        top={145}
      />

      {/* Mandatory Frame-1 Persian Subtitles */}
      <HmkCaptionTrack cues={CAPTION_CUES} audioEnvelope={envData} />

      {/* Subtle loop-ready progress hairline */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 4,
          width: `${(frame / EP10_TOTAL_FRAMES) * 100}%`,
          background: "rgba(251, 191, 36, 0.55)",
        }}
      />
    </AbsoluteFill>
  );
};

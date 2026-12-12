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
import envData from "./ep9_love_bombing_def_env.json";

export const EP9_FPS = 30;
export const EP9_TOTAL_FRAMES = 1467;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, EP9_TOTAL_FRAMES),
];

// V3.1: Character stays centered on the floor ring (stageX: 0, stageY: 0), large (scale: 0.88)
const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 140, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 4, handPose: "open" },
  { frame: 480, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: -6, handPose: "reach", heartGlow: 0.78 },
  { frame: 705, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 8, handPose: "reach", heartGlow: 0.85 },
  { frame: 876, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "temple", heartGlow: 0.42 },
  { frame: 1098, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.72 },
  { frame: 1335, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.92 },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 1.65, text: "با بمبارانِ محبّت، مغزتو قفل می‌کنه" },
  { startSec: 1.75, endSec: 4.62, text: "که فرصتِ فکر کردن نداشته باشی!" },
  { startSec: 4.71, endSec: 9.32, text: "آدم وقتی این‌همه توجّهِ یهو می‌بینه، ذوق می‌کنه؛ مگه نه؟" },
  { startSec: 9.4, endSec: 15.85, text: "لاوبامبینگ عشقِ زیاد نیست؛ عجله برای صمیمی شدن قبل از شناختنه." },
  { startSec: 15.98, endSec: 23.16, text: "مثالِ اوّل: روزِ سوّم می‌گه «حس می‌کنم یه عمره می‌شناسمت!»" },
  { startSec: 23.54, endSec: 28.88, text: "مثالِ دوّم: روزی پنجاه تا پیام و ҫفقط من می‌فهممت، بقیه حسودن!»" },
  { startSec: 29.23, endSec: 32.71, text: "مثالِ سوّم: همین که دلت گیر کرد، یهو آنلاینِ و بی‌جواب می‌شه." },
  { startSec: 32.81, endSec: 36.37, text: "مگه می‌شه اون‌همه محبّت دروغ بوده باشه؟ نکنه من یه کاری کردم؟" },
  { startSec: 36.67, endSec: 38.38, text: "فقط این یه سوالو از خودت بپرس:" },
  { startSec: 38.72, endSec: 44.21, text: "اگه الان همه‌چیزو کُند کنی، کنارت می‌مونه یا عصبانی و سرد می‌شه؟" },
  { startSec: 44.53, endSec: 46.22, text: "توی هفتهٔ اوّل با سرعتِ نور می‌ده، ذوق نکن؛" },
  { startSec: 46.59, endSec: 48.92, text: "اون آدم عاشقِ خودِ تو نشده، فقط داره..." },
];

interface BeatCardData {
  startFrame: number;
  endFrame: number;
  badge: string;
  title: string;
  exampleText: string;
  accent: string;
  sideOrbitalLeft?: string;
  sideOrbitalRight?: string;
}

const BEAT_CARDS: BeatCardData[] = [
  {
    startFrame: 270,
    endFrame: 474,
    badge: "تعریفِ لاوبامبینگ",
    title: "سرعتِ غیرطبیعیِ صمیمیت",
    exampleText: "خریدِ اعتماد قبل از اینکه فرصتِ شناخت واقعی باشه",
    accent: "#FBBF24",
  },
  {
    startFrame: 480,
    endFrame: 696,
    badge: "مثال ۱ · روزِ سوّم",
    title: "قولِ آیندهٔ ۱۰ ساله",
    exampoleText: "«حس می‌ڙنم یه عمرۇ می‌혶ፊاسمت… اسم بچه‌هامونو چی بذاریم؟»",
    accent: "#F59E0B",
  },
  {
    startFrame: 704,
    endFrame: 868,
    badge: "مثال ۲ · هفتهٔ اوّل",
    title: "بمبارانِ پیام و انحصارطلبی",
    exampleText: "«فقط من می‌فهممت، بقیه حسودن!»",
    accent: "#FB923C",
    sideOrbitalLeft: "۴۷ پیامِ نخونده",
    sideOrbitalRight: "فقط مالِ منی",
  },
  {
    startFrame: 876,
    endFrame: 1090,
    badge: "مثال ۳ · بعد از وابستگی",
    title: "قطعِ ناگهانی و سردی",
    exampleText: "آنلاین، ولی بی‌جواب — تا تو دنبالِ تاییدش بدوی",
    accent: "#EF4444",
  },
];

const LoveBombingExampleStage: React.FC = () => {
  const frame = useCurrentFrame();
  const active = BEAT_CARDS.find((c) => frame >= c.startFrame && frame <= c.endFrame);
  if (!active) return null;

  const local = frame - active.startFrame;
  const span = active.endFrame - active.startFrame;
  const enter = interpolate(local, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const exit = interpolate(local, [span - 12, span], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(enter, exit);
  const slideY = interpolate(enter, [0, 1], [-18, 0]);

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

export const ReelEp9_LoveBombingDef_60s: React.FC = () => {
  const frame = useCurrentFrame();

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

      {/* Definition & 3 Real-World Example Cards (Top Safe Zone, zero actor overlap) */}
      <LoveBombingExampleStage />

      {/* V3.1 Therapeutic Anxiety-Rescuer: Strictly 1 Clinical Question above actor */}
      <HmkTherapeuticRescuer
        question="اگه الان همه‌چیزو کُند کنی، کنارت می‌مونه یا عصبانی و سرد می‌شه؟"
        startFrame={1098}
        endFrame={1328}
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
          width: `${(frame / EP9_TOTAL_FRAMES) * 100}%`,
          background: "rgba(251, 191, 36, 0.55)",
        }}
      />
    </AbsoluteFill>
  );
};

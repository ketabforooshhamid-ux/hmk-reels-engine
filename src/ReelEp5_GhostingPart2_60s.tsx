import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import {
  CameraCut,
  HmkSceneStageV2,
  NARRATIVE_CAMERA,
} from "./HmkSceneStageV2";
import {
  HMK_V2_FONT,
  HMK_V2_FONT_CSS,
  HmkBrandBadgeV2,
  HmkKineticCallout,
} from "./HmkKineticTypeV2";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import ep5Envelope from "./ep5_ghosting_part2_env.json";

export const EP5_FPS = 30;
export const EP5_DURATION_SEC = 60;
export const EP5_TOTAL_FRAMES = EP5_DURATION_SEC * EP5_FPS; // 1800

// Locked 1:1 to silencedetect of ep5_ghosting_part2_vo.wav
const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 2.14, text: "تو دلتنگِ خودِ اون آدم نیستی؛", emphasis: true },
  { startSec: 2.72, endSec: 4.99, text: "تو هنوز داری به تصویری غذا می‌دی" },
  { startSec: 5.67, endSec: 7.52, text: "که فقط توی سرِ خودت وجود داشت.", emphasis: true },
  { startSec: 8.35, endSec: 10.75, text: "بدترین جای گوستینگ رفتنِ اون نیست؛" },
  { startSec: 11.22, endSec: 13.17, text: "اینه که باید قصه‌ای رو دفن کنی", emphasis: true },
  { startSec: 13.52, endSec: 14.89, text: "که هرگز شروع هم نشده بود." },
  { startSec: 15.92, endSec: 17.57, text: "برای همین ساعتِ سهِ شب،" },
  { startSec: 17.71, endSec: 19.66, text: "چت‌های قدیمی رو بالا و پایین می‌کنی،" },
  { startSec: 20.08, endSec: 21.55, text: "آنلاین‌بودنش رو چک می‌کنی،" },
  { startSec: 22.21, endSec: 24.89, text: "و مغزت با هر خاطره‌ی کوچیک دوباره می‌سازه:" },
  { startSec: 25.18, endSec: 26.82, text: "شاید منظورش یه چیز دیگه بود؛", emphasis: true },
  { startSec: 27.05, endSec: 28.06, text: "شاید برگرده.", emphasis: true },
  { startSec: 29.07, endSec: 30.53, text: "اما واقعیتِ تلخ اینه:", emphasis: true },
  { startSec: 31.67, endSec: 33.03, text: "اون آدم همون‌قدر بود که رفتار کرد،", emphasis: true },
  { startSec: 33.35, endSec: 34.23, text: "نه اون‌قدر که تو" },
  { startSec: 34.52, endSec: 36.79, text: "توی ذهنت بزرگش کردی.", emphasis: true },
  { startSec: 37.88, endSec: 38.84, text: "تو به اون وابسته نیستی؛" },
  { startSec: 39.67, endSec: 41.09, text: "به آینده‌ای وابسته‌ای", emphasis: true },
  { startSec: 41.44, endSec: 42.55, text: "که تنهایی بافتیش." },
  { startSec: 43.42, endSec: 45.72, text: "و هر چی بیشتر برای این توهم بجنگی،" },
  { startSec: 46.13, endSec: 47.37, text: "بیشتر از خودت جا می‌مونی.", emphasis: true },
  { startSec: 48.36, endSec: 50.87, text: "وقتی قبول کنی اون داستان فقط توی سرِ تو بود،" },
  { startSec: 51.54, endSec: 52.97, text: "سکوتش دیگه شکنجه نیست؛" },
  { startSec: 53.81, endSec: 54.4, text: "رهاییه.", emphasis: true },
  { startSec: 55.68, endSec: 58.26, text: "برای دریافت تمرینِ شکستنِ توهمِ رابطه،" },
  { startSec: 58.83, endSec: 59.88, text: "عدد «۵» رو کامنت کن.", emphasis: true },
];

// V2.6 Narrative Cinematography with Over-the-Shoulder, Hard Cut & Low-Angle Release
const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 470),
  NARRATIVE_CAMERA.overShoulderProp(470, 872, "right"),
  {
    ...NARRATIVE_CAMERA.claustrophobicPressure(872, 1290),
    glassWallGap: 265,
    hardCut: true, // Zero-frame snap cut at "اما واقعیت تلخ اینه"
  },
  NARRATIVE_CAMERA.explainingPan(1290, 1450, 1),
  NARRATIVE_CAMERA.lowAngleRelease(1450, EP5_TOTAL_FRAMES),
];

// V2.6/2.7 Keyframes (Candle-yellow neutral hook -> Over-shoulder temptation -> Red anxiety shatter -> Gold release)
const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 140, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0, heartGlow: 0.68 },
  { frame: 250, emotion: "neutral", stageX: -12, stageY: 142, facingDeg: 4, handPose: "reach", gazeX: 2, gazeY: 2, heartGlow: 0.56 },
  // Act 2: 3AM Old Chat Scroll (actor turns toward right corner card)
  { frame: 470, emotion: "neutral", stageX: -48, stageY: 144, facingDeg: 14, handPose: "reach", gazeX: 10, gazeY: -4, heartGlow: 0.62 },
  { frame: 750, emotion: "neutral", stageX: -45, stageY: 146, facingDeg: 10, handPose: "closed", gazeX: 10, gazeY: -3, heartGlow: 0.48 },
  // Act 3: Hard cut to shattering the Illusion of Story (Red Anxiety)
  { frame: 872, emotion: "anxious", stageX: 8, stageY: 148, facingDeg: -8, handPose: "fist", gazeX: -6, gazeY: -3, heartGlow: 0.94 },
  { frame: 1120, emotion: "anxious", stageX: -10, stageY: 150, facingDeg: 8, handPose: "temple", gazeX: 6, gazeY: 2, heartGlow: 0.98 },
  // Act 3B -> 4A: Explaining shift (Warm Gold)
  { frame: 1290, emotion: "explaining", stageX: -20, stageY: 140, facingDeg: 6, handPose: "open", gazeX: 3, gazeY: -2, heartGlow: 0.94 },
  // Act 4B: Low-Angle Clarity Release (Gold + wide open compass)
  { frame: 1450, emotion: "clarity", stageX: 0, stageY: 132, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: -2, heartGlow: 1.0 },
  { frame: EP5_TOTAL_FRAMES, emotion: "clarity", stageX: 0, stageY: 132, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0, heartGlow: 1.0 },
];

/** Literal Corner Prop (Act 2: 470-865f): 3AM Old Chat Scroll & "شاید برگرده" Illusion Bubble */
const ThreeAmChatScrollProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < 470 || frame > 865) return null;

  const localFrame = frame - 470;
  const enter = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 175 } });
  const exit = interpolate(frame, [845, 865], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const scrollY = interpolate(localFrame, [30, 320], [0, -48], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const showFantasy = frame >= 735;

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: 380,
        right: 54,
        width: 330,
        padding: "18px 20px",
        borderRadius: 24,
        background: "rgba(9, 13, 22, 0.9)",
        border: `1.5px solid ${showFantasy ? "rgba(245, 158, 11, 0.72)" : "rgba(148, 163, 184, 0.45)"}`,
        boxShadow: showFantasy
          ? "0 18px 46px rgba(245, 158, 11, 0.22)"
          : "0 18px 42px rgba(0, 0, 0, 0.75)",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px)`,
        zIndex: 28,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: HMK_V2_FONT, fontSize: 18, fontWeight: 700, color: "#94A3B8" }}>
          چت قدیمی
        </span>
        <span style={{ fontFamily: HMK_V2_FONT, fontSize: 18, fontWeight: 800, color: "#F59E0B" }}>
          ۰۳:۱۴ بامداد
        </span>
      </div>

      <div style={{ overflow: "hidden", height: 112, display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ transform: `translateY(${scrollY}px)`, display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ alignSelf: "flex-start", padding: "8px 12px", borderRadius: 12, background: "rgba(51, 65, 85, 0.65)", fontFamily: HMK_V2_FONT, fontSize: 19, color: "#E2E8F0" }}>
            دلم برات تنگ شده بود...
          </div>
          <div style={{ alignSelf: "flex-end", padding: "8px 12px", borderRadius: 12, background: "rgba(30, 41, 59, 0.85)", fontFamily: HMK_V2_FONT, fontSize: 19, color: "#CBD5E1" }}>
            فردا همو می‌بینیم
          </div>
          <div style={{ alignSelf: "flex-start", padding: "8px 12px", borderRadius: 12, background: "rgba(15, 23, 42, 0.85)", fontFamily: HMK_V2_FONT, fontSize: 18, color: "#64748B" }}>
            آخرین بازدید: دیروز
          </div>
        </div>
      </div>

      {showFantasy && (
        <div
          style={{
            padding: "8px 14px",
            borderRadius: 14,
            background: "rgba(245, 158, 11, 0.14)",
            border: "1px solid rgba(245, 158, 11, 0.55)",
            textAlign: "center",
            fontFamily: HMK_V2_FONT,
            fontSize: 21,
            fontWeight: 800,
            color: "#FDE68A",
          }}
        >
          «شاید برگرده...»
        </div>
      )}
    </div>
  );
};

/** Act 3 Editorial Contrast Card (920-1285f): Illusion of Story vs Cold Reality */
const IllusionVsRealityCutaway: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < 920 || frame > 1285) return null;

  const localFrame = frame - 920;
  const enter = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 190 } });
  const exit = interpolate(frame, [1260, 1285], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: 230,
        left: 72,
        right: 72,
        padding: "20px 24px",
        borderRadius: 24,
        background: "rgba(9, 13, 22, 0.9)",
        border: "1.5px solid rgba(239, 68, 68, 0.55)",
        boxShadow: "0 20px 48px rgba(0, 0, 0, 0.78)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 18,
        opacity: enter * exit,
        transform: `scale(${interpolate(enter, [0, 1], [0.95, 1])})`,
        zIndex: 28,
      }}
    >
      <div style={{ flex: 1, padding: "12px 14px", borderRadius: 16, background: "rgba(30, 41, 59, 0.45)", opacity: 0.58 }}>
        <div style={{ fontFamily: HMK_V2_FONT, fontSize: 20, fontWeight: 700, color: "#94A3B8", marginBottom: 6 }}>
          داستانِ توی سرت
        </div>
        <div style={{ fontFamily: HMK_V2_FONT, fontSize: 23, fontWeight: 800, color: "#CBD5E1", textDecoration: "line-through" }}>
          آینده‌ی مشترک
        </div>
      </div>

      <div style={{ fontFamily: HMK_V2_FONT, fontSize: 26, fontWeight: 900, color: "#EF4444" }}>
        ≠
      </div>

      <div style={{ flex: 1, padding: "12px 14px", borderRadius: 16, background: "rgba(239, 68, 68, 0.14)", border: "1px solid rgba(239, 68, 68, 0.5)" }}>
        <div style={{ fontFamily: HMK_V2_FONT, fontSize: 20, fontWeight: 700, color: "#FCA5A5", marginBottom: 6 }}>
          واقعیتِ رفتارش
        </div>
        <div style={{ fontFamily: HMK_V2_FONT, fontSize: 23, fontWeight: 800, color: "#F8FAFC" }}>
          سکوتِ مطلق
        </div>
      </div>
    </div>
  );
};

export const ReelEp5_GhostingPart2_60s: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>
      <HmkSceneStageV2 cameraCuts={CAMERA_CUTS} actorKeyframes={ACTOR_KEYFRAMES}>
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
          <HmkActorRigV2 keyframes={ACTOR_KEYFRAMES} audioEnvelope={ep5Envelope} />
        </div>

        <ThreeAmChatScrollProp />
      </HmkSceneStageV2>

      <IllusionVsRealityCutaway />

      <HmkKineticCallout
        title="توهمِ داستان"
        subtitle="وابستگی به قصه‌ای که خودت بافتی"
        startFrame={180}
        endFrame={445}
        accentColor="#F59E0B"
        topPx={230}
      />

      <HmkCaptionTrack cues={CAPTION_CUES} audioEnvelope={ep5Envelope} />
      <HmkBrandBadgeV2 handle="hamidhmk.ir" />
    </AbsoluteFill>
  );
};

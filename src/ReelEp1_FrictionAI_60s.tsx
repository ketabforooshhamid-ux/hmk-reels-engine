import React from "react";
import { AbsoluteFill, Composition, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkKineticCallout } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep1_friction_ai_audio_envelope.json";

export const EP1_FRICTION_FPS = 30;
export const EP1_FRICTION_TOTAL_FRAMES = 1552;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 175),
  NARRATIVE_CAMERA.claustrophobicPressure(175, 705),
  NARRATIVE_CAMERA.explainingPan(705, 1025),
  NARRATIVE_CAMERA.clarityRelease(1025, EP1_FRICTION_TOTAL_FRAMES),
];

// [L-015] Actor stands squarely in the center floor circle (x: 540, y: 1185, scale: 0.66)
const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", x: 540, y: 1185, scale: 0.66, facing: "front" },
  { frame: 185, emotion: "anxious", x: 540, y: 1185, scale: 0.66, facing: "left", gesture: "clutchChest" },
  { frame: 410, emotion: "anxious", x: 540, y: 1185, scale: 0.66, facing: "front", gesture: "openHands" },
  { frame: 705, emotion: "explaining", x: 540, y: 1185, scale: 0.66, facing: "front", gesture: "openHands" },
  { frame: 1025, emotion: "clarity", x: 540, y: 1185, scale: 0.66, facing: "front", gesture: "grounded" },
  { frame: 1385, emotion: "clarity", x: 540, y: 1185, scale: 0.66, facing: "front", gesture: "openHands" },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 3.6, text: "فرض کن بری باشگاه، به مربی پول بدی بیاد جات وزنه بزنه!" },
  { startSec: 3.6, endSec: 5.84, text: "بعد انتظار داشته باشی عضله بسازی!" },
  { startSec: 6.18, endSec: 8.32, text: "دقیقاً داری همین بلا رو سرِ مغزت میاری!" },
  { startSec: 8.68, endSec: 13.48, text: "من خودمم می‌خواستم یه پیامِ احساسی بفرستم، دستم رفت سمتِ هوش مصنوعی." },
  { startSec: 13.76, endSec: 17.42, text: "ولی سریع وایستادم؛ گفتم نه، باید احساس رو خودم بپرورونم!" },
  { startSec: 17.74, endSec: 23.03, text: "بهش گفتم: تو برام ننویس، فقط ازم سوال بپرس که بهتر بفهمم چی کار کنم." },
  { startSec: 23.59, endSec: 29.75, text: "وقتی همه‌چیز با یک کلیک آماده می‌شه، عضلهٔ تمرکزت آب می‌شه." },
  { startSec: 30.19, endSec: 33.8, text: "اگه فکر کردن رو بسپری به الگوریتم، آخرش چی از ذهنت می‌مونه؟" },
  { startSec: 34.29, endSec: 36.59, text: "پس خودت بشو پرورش‌دهندهٔ ذهنِ خودت:" },
  { startSec: 37.11, endSec: 38.77, text: "پیامِ مهم رو اول خودت بنویس؛" },
  { startSec: 38.99, endSec: 41.77, text: "مسیرِ برگشتت تا خونه رو بدونِ نشان بیا؛" },
  { startSec: 42.2, endSec: 43.68, text: "برو توی حموم، زیرِ دوش فکر کن..." },
  { startSec: 44.14, endSec: 45.67, text: "البته آب زیاد مصرف نکن، کم‌آبیه!" },
  { startSec: 46.31, endSec: 51.05, text: "اگر کمک می‌خوای، مربی رو کامنت کن که چک‌لیستشو برات بفرستم." },
];

// Perimeter Prop 1 (top: 240, zero overlap with actor at y: 1185)
const AiTrainerWeightProp: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 95 || frame > 410) return null;

  const opacity = Math.min(
    interpolate(frame, [95, 115], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [390, 410], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const musclePct = interpolate(frame, [105, 395], [86, 18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const liftY = Math.sin((frame - 95) * 0.16) * 8;

  return (
    <div dir="rtl" style={{ position: "absolute", top: 240, left: 70, width: 780, opacity, pointerEvents: "none" }}>
      <div
        style={{
          padding: "18px 24px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.85)",
          border: "1.5px solid rgba(239, 68, 68, 0.5)",
          boxShadow: "0 18px 42px rgba(0, 0, 0, 0.55)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ fontFamily: HMK_V2_FONT, fontSize: 23, fontWeight: 800, color: "#FCA5A5" }}>
            مربیِ AI به جایِ تو وزنه می‌زنه!
          </span>
          <span style={{ fontFamily: HMK_V2_FONT, fontSize: 21, fontWeight: 800, color: "#EF4444" }}>
            عضلهٔ تمرکز: {Math.round(musclePct)}٪
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="110" height="58" viewBox="0 0 110 58" style={{ transform: `translateY(${liftY}px)` }}>
            <rect x="10" y="26" width="90" height="6" rx="3" fill="#94A3B8" />
            <rect x="6" y="12" width="12" height="34" rx="4" fill="#EF4444" />
            <rect x="92" y="12" width="12" height="34" rx="4" fill="#EF4444" />
          </svg>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 19, color: "#CBD5E1", marginBottom: 8 }}>
              وقتی الگوریتم زحمت رو می‌کشه، مغزت ضعیف می‌شه
            </div>
            <div style={{ width: "100%", height: 11, borderRadius: 999, backgroundColor: "rgba(148,163,184,0.18)", overflow: "hidden" }}>
              <div style={{ width: `${musclePct}%`, height: "100%", borderRadius: 999, backgroundColor: musclePct < 40 ? "#EF4444" : "#F59E0B" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Perimeter Prop 2 (top: 240, frames 415..890)
const PromptVsQuestionProp: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 415 || frame > 890) return null;

  const opacity = Math.min(
    interpolate(frame, [415, 435], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [870, 890], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const isPivot = frame >= 530;

  return (
    <div dir="rtl" style={{ position: "absolute", top: 240, left: 70, width: 780, opacity, pointerEvents: "none" }}>
      <div
        style={{
          padding: "18px 24px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.86)",
          border: `1.5px solid ${isPivot ? "rgba(251, 191, 36, 0.55)" : "rgba(239, 68, 68, 0.5)"}`,
          boxShadow: "0 18px 42px rgba(0, 0, 0, 0.55)",
        }}
      >
        <div style={{ display: "flex", gap: 16 }}>
          <div
            style={{
              flex: 1,
              padding: "12px 16px",
              borderRadius: 14,
              backgroundColor: isPivot ? "rgba(148,163,184,0.08)" : "rgba(239,68,68,0.16)",
              border: `1px solid ${isPivot ? "rgba(148,163,184,0.2)" : "rgba(239,68,68,0.5)"}`,
              opacity: isPivot ? 0.5 : 1,
            }}
          >
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 19, fontWeight: 800, color: "#FCA5A5", marginBottom: 4 }}>
              ✕ برام بنویس (آماده‌خوری)
            </div>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 17, color: "#CBD5E1" }}>
              احساساتِ کپی‌شده و ذهنِ تنبل
            </div>
          </div>

          <div
            style={{
              flex: 1,
              padding: "12px 16px",
              borderRadius: 14,
              backgroundColor: isPivot ? "rgba(251,191,36,0.18)" : "rgba(148,163,184,0.08)",
              border: `1px solid ${isPivot ? "rgba(251,191,36,0.6)" : "rgba(148,163,184,0.2)"}`,
              opacity: isPivot ? 1 : 0.45,
            }}
          >
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 19, fontWeight: 800, color: "#FDE68A", marginBottom: 4 }}>
              ✓ ازم سوال بپرس (رشدِ ذهن)
            </div>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 17, color: "#F8FAFC" }}>
              پرورشِ احساس و تفکرِ مستقل
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Perimeter Prop 3 (top: 240, frames 1090..1385)
const BrainTrainerChecklistProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 1090 || frame > 1385) return null;

  const opacity = Math.min(
    interpolate(frame, [1090, 1110], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [1365, 1385], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const items = [
    { label: "پیامِ مهم رو اول خودت بنویس", start: 1110 },
    { label: "مسیرِ برگشت به خونه بدونِ نشان", start: 1170 },
    { label: "فکر زیرِ دوش (ولی کم‌مصرف! 😄)", start: 1265 },
  ];

  return (
    <div dir="rtl" style={{ position: "absolute", top: 240, left: 70, width: 520, opacity, pointerEvents: "none" }}>
      <div
        style={{
          padding: "18px 22px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.88)",
          border: "1.5px solid rgba(251, 191, 36, 0.55)",
          boxShadow: "0 18px 44px rgba(0, 0, 0, 0.55)",
        }}
      >
        <div style={{ fontFamily: HMK_V2_FONT, fontSize: 23, fontWeight: 800, color: "#FDE68A", marginBottom: 12 }}>
          چک‌لیستِ پرورشِ ذهن
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {items.map((item, idx) => {
            const active = frame >= item.start;
            const pop = active ? spring({ frame: frame - item.start, fps, config: { damping: 14, stiffness: 220 } }) : 0;
            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 14px",
                  borderRadius: 12,
                  backgroundColor: active ? "rgba(251, 191, 36, 0.16)" : "rgba(148, 163, 184, 0.08)",
                  border: `1px solid ${active ? "rgba(251, 191, 36, 0.55)" : "rgba(148, 163, 184, 0.2)"}`,
                  transform: `scale(${active ? 0.96 + pop * 0.04 : 0.96})`,
                  opacity: active ? 1 : 0.45,
                }}
              >
                <span style={{ fontFamily: HMK_V2_FONT, fontSize: 20, fontWeight: 800, color: active ? "#FBBF24" : "#64748B" }}>
                  {active ? "✓" : "•"}
                </span>
                <span style={{ fontFamily: HMK_V2_FONT, fontSize: 20, fontWeight: 700, color: "#F8FAFC" }}>
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const ReelEp1_FrictionAI_60s: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraMode="gentle_drift"
        cameraCuts={CAMERA_CUTS}
        actorKeyframes={ACTOR_KEYFRAMES}
      >
        <HmkActorRigV2
          keyframes={ACTOR_KEYFRAMES}
          audioEnvelope={envData}
          scale={0.66}
        />
      </HmkSceneStageV2>

      <HmkBrandSignatureHook
        brandText="HAMIDHMK.IR"
        accentChars={5}
        hookFrames={42}
        outroFrames={36}
      />

      <AiTrainerWeightProp />
      <PromptVsQuestionProp />
      <BrainTrainerChecklistProp />

      {frame >= 180 && frame <= 320 && (
        <HmkKineticCallout
          title="وزنه‌زنِ مغزت کیه؟"
          subtitle="راحتیِ مطلق = افتِ تمرکز"
          placement="upper-left"
          topPx={435}
          accentColor="#EF4444"
          startFrame={180}
          endFrame={320}
        />
      )}

      {frame >= 1390 && frame <= 1535 && (
        <HmkKineticCallout
          title="کلمه «مربی» رو کامنت کن"
          subtitle="چک‌لیستِ تمرینِ ذهن رو برات بفرستم"
          placement="upper-left"
          topPx={255}
          accentColor="#FBBF24"
          startFrame={1390}
          endFrame={1535}
        />
      )}

      <HmkTherapeuticRescuer
        question="اگه فکر کردن رو بسپری به الگوریتم، آخرش چی از ذهنِ خودت می‌مونه؟"
        startFrame={895}
        endFrame={1085}
        badgeLabel="سوالِ رهایی"
      />

      <HmkCaptionTrack cues={CAPTION_CUES} audioEnvelope={envData} />

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 4,
          width: `${(frame / EP1_FRICTION_TOTAL_FRAMES) * 100}%`,
          backgroundColor: "rgba(251, 191, 36, 0.55)",
        }}
      />
    </AbsoluteFill>
  );
};

export const ReelEp1FrictionAIRoot: React.FC = () => {
  return (
    <Composition
      id="Reel-Ep1-FrictionAI-60s"
      component={ReelEp1_FrictionAI_60s}
      durationInFrames={EP1_FRICTION_TOTAL_FRAMES}
      fps={EP1_FRICTION_FPS}
      width={1080}
      height={1920}
    />
  );
};

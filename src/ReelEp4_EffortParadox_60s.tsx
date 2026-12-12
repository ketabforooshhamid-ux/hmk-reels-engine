import React from "react";
import { AbsoluteFill, Composition, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkKineticCallout } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep4_effort_paradox_audio_envelope.json";

export const EP4_EFFORT_FPS = 30;
export const EP4_EFFORT_TOTAL_FRAMES = 1605;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 175),
  NARRATIVE_CAMERA.claustrophobicPressure(175, 895),
  NARRATIVE_CAMERA.explainingPan(895, 1065),
  NARRATIVE_CAMERA.clarityRelease(1065, EP4_EFFORT_TOTAL_FRAMES),
];

// [L-015] Actor wrapped at left=140, top=233, scale=0.78 -> dead-center x=540, feet at y=1035 in floor circle, head top at y=614
const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 175, emotion: "numb", stageX: 0, stageY: 0, facingDeg: -10, handPose: "closed" },
  { frame: 430, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 10, handPose: "open" },
  { frame: 895, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 1065, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 1460, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach" },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 1.68, text: "اون راز، پارادوکسِ تلاشه!" },
  { startSec: 2.01, endSec: 5.47, text: "مغزت چیزی رو بیشتر دوست داره که براش زحمت کشیده باشه، نه غذایِ آماده." },
  { startSec: 5.9, endSec: 9.39, text: "تا حالا شده گران‌ترین غذا رو آنلاین سفارش بدی، بخوری و بگی خب که چی؟" },
  { startSec: 9.84, endSec: 13.93, text: "ولی همون نیمرویی که خودت با خستگی درست کردی، مزه‌ش تا فردا زیرِ زبونت بمونه!" },
  { startSec: 14.43, endSec: 20.24, text: "پژوهشِ مایکل اینزلیخت نشون می‌ده وقتی برای یه کار زحمت می‌کشی، همون سختی به نتیجه‌ش ارزش و مزه‌ی واقعی می‌ده." },
  { startSec: 20.66, endSec: 25.86, text: "بهش می‌گن اثرِ آیکیا؛ آدم‌ها برای چیزی که خودشون ساختن یا پختن، لذتِ چندبرابری قائلن." },
  { startSec: 26.45, endSec: 29.4, text: "راحتیِ مطلق، طعمِ همه‌چیز رو خنثی می‌کنه!" },
  { startSec: 29.97, endSec: 35.29, text: "حالا از خودت بپرس: چند وقته همه‌چیز رو یک‌کلیکی تحویل می‌گیری و تعجب می‌کنی چرا هیچی بهت حال نمی‌ده؟" },
  { startSec: 35.8, endSec: 36.58, text: "سه تا کار بکن:" },
  { startSec: 36.77, endSec: 39.08, text: "یک، هفته‌ای دو وعده غذات رو خودت بپز؛" },
  { startSec: 39.55, endSec: 41.73, text: "دو، یه چیزِ کوچک با دستِ خودت بساز؛" },
  { startSec: 42.14, endSec: 44.42, text: "سه، خریدهایِ فوری رو ۲۴ ساعت عقب بنداز." },
  { startSec: 44.94, endSec: 48.18, text: "اگر برات جالب بود یه سر به پیجم بزن، یا اگر می‌خوای گُمم نکنی فالو کن." },
  { startSec: 48.78, endSec: 53.28, text: "حالا اینا رو ولش کن... می‌دونی چرا همون نیمرویِ خودت از گران‌ترین رستورانِ شهر خوشمزه‌تره؟" },
];

// Perimeter Prop 1 (y: 230..450, strictly above actor head y=614)
const EffortParadoxCompareProp: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 430 || frame > 885) return null;

  const opacity = Math.min(
    interpolate(frame, [430, 450], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [865, 885], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const effortValue = interpolate(frame, [460, 760], [28, 94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div dir="rtl" style={{ position: "absolute", top: 230, left: 70, width: 940, opacity, pointerEvents: "none" }}>
      <div
        style={{
          padding: "18px 24px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.88)",
          border: "1.5px solid rgba(251, 191, 36, 0.55)",
          boxShadow: "0 18px 42px rgba(0, 0, 0, 0.55)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ fontFamily: HMK_V2_FONT, fontSize: 22, fontWeight: 800, color: "#FDE68A" }}>
            پارادوکسِ تلاش و اثر آیکیا (Inzlicht et al.)
          </span>
          <span style={{ fontFamily: HMK_V2_FONT, fontSize: 20, fontWeight: 800, color: "#FBBF24" }}>
            ارزش ذهنی: {Math.round(effortValue)}٪
          </span>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ flex: 1, padding: "12px 16px", borderRadius: 12, backgroundColor: "rgba(148, 163, 184, 0.1)", border: "1px solid rgba(148, 163, 184, 0.25)" }}>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 19, fontWeight: 800, color: "#94A3B8", marginBottom: 4 }}>
              سفارشِ یک‌کلیکی ✕
            </div>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 17, color: "#CBD5E1" }}>
              بدون اصطکاک ➔ لذتِ خنثی و فراموش‌شدنی
            </div>
          </div>
          <div style={{ flex: 1, padding: "12px 16px", borderRadius: 12, backgroundColor: "rgba(251, 191, 36, 0.14)", border: "1px solid rgba(251, 191, 36, 0.5)" }}>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 19, fontWeight: 800, color: "#FDE68A", marginBottom: 4 }}>
              تلاشِ شخصی ✓
            </div>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 17, color: "#F8FAFC" }}>
              درگیریِ مغز و دست ➔ طعم و معنایِ ماندگار
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Perimeter Prop 2 (y: 230..500, strictly above actor head y=614)
const EffortChecklistProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 1070 || frame > 1345) return null;

  const opacity = Math.min(
    interpolate(frame, [1070, 1090], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [1325, 1345], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const items = [
    { label: "هفته‌ای دو وعده غذات رو خودت بپز", start: 1100 },
    { label: "یه چیزِ کوچک با دستِ خودت بساز یا تعمیر کن", start: 1185 },
    { label: "خریدهایِ فوری رو ۲۴ ساعت عقب بنداز", start: 1260 },
  ];

  return (
    <div dir="rtl" style={{ position: "absolute", top: 230, left: 70, width: 590, opacity, pointerEvents: "none" }}>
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
          ۳ گامِ بازگشت به طعمِ واقعی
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

export const ReelEp4_EffortParadox_60s: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraMode="gentle_drift"
        cameraCuts={CAMERA_CUTS}
        actorKeyframes={ACTOR_KEYFRAMES}
      >
        <div style={{ position: "absolute", left: 140, top: 233, width: 800, height: 1020 }}>
          <HmkActorRigV2
            keyframes={ACTOR_KEYFRAMES}
            audioEnvelope={envData}
            scale={0.78}
          />
        </div>
      </HmkSceneStageV2>

      <HmkBrandSignatureHook
        brandText="HAMIDHMK.IR"
        accentChars={5}
        hookFrames={42}
        outroFrames={30}
      />

      <EffortParadoxCompareProp />
      <EffortChecklistProp />

      {frame >= 1348 && frame <= 1455 && (
        <HmkKineticCallout
          title="یه سر به پیجم بزن"
          subtitle="اگر می‌خوای گُمم نکنی فالو کن"
          placement="upper-left"
          topPx={235}
          accentColor="#FBBF24"
          startFrame={1348}
          endFrame={1455}
        />
      )}

      {frame >= 1460 && frame <= 1600 && (
        <HmkKineticCallout
          title="چرا نیمرویِ خودت خوشمزه‌تره؟"
          subtitle="حالا اینا رو ولش کن..."
          placement="upper-left"
          topPx={235}
          accentColor="#F59E0B"
          startFrame={1460}
          endFrame={1600}
        />
      )}

      <HmkTherapeuticRescuer
        question="چند وقته همه‌چیز رو یک‌کلیکی تحویل می‌گیری و تعجب می‌کنی چرا هیچی بهت حال نمی‌ده؟"
        startFrame={895}
        endFrame={1055}
        badgeLabel="سوالِ رهایی"
        top={230}
      />

      <HmkCaptionTrack cues={CAPTION_CUES} audioEnvelope={envData} />

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 4,
          width: `${(frame / EP4_EFFORT_TOTAL_FRAMES) * 100}%`,
          backgroundColor: "rgba(251, 191, 36, 0.55)",
        }}
      />
    </AbsoluteFill>
  );
};

export const ReelEp4EffortParadoxRoot: React.FC = () => {
  return (
    <Composition
      id="Reel-Ep4-EffortParadox-60s"
      component={ReelEp4_EffortParadox_60s}
      durationInFrames={EP4_EFFORT_TOTAL_FRAMES}
      fps={EP4_EFFORT_FPS}
      width={1080}
      height={1920}
    />
  );
};

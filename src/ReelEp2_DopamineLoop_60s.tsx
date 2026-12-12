import React from "react";
import { AbsoluteFill, Composition, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkKineticCallout } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep2_dopamine_loop_audio_envelope.json";

export const EP2_DOPAMINE_FPS = 30;
export const EP2_DOPAMINE_TOTAL_FRAMES = 1695;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 160),
  NARRATIVE_CAMERA.claustrophobicPressure(160, 720),
  NARRATIVE_CAMERA.explainingPan(720, 1140),
  NARRATIVE_CAMERA.clarityRelease(1140, EP2_DOPAMINE_TOTAL_FRAMES),
];

// [L-015] Actor stands squarely in the center floor circle (x: 540, y: 1185, scale: 0.66)
const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", x: 540, y: 1185, scale: 0.66, facing: "front" },
  { frame: 160, emotion: "anxious", x: 540, y: 1185, scale: 0.66, facing: "left", gesture: "clutchChest" },
  { frame: 545, emotion: "anxious", x: 540, y: 1185, scale: 0.66, facing: "front", gesture: "hunch" },
  { frame: 720, emotion: "explaining", x: 540, y: 1185, scale: 0.66, facing: "front", gesture: "openHands" },
  { frame: 1140, emotion: "clarity", x: 540, y: 1185, scale: 0.66, facing: "front", gesture: "grounded" },
  { frame: 1585, emotion: "neutral", x: 540, y: 1185, scale: 0.66, facing: "front", gesture: "openHands" },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 2.58, text: "اون دروغ اینه که دوپامین هورمونِ لذته!" },
  { startSec: 3.16, endSec: 7.16, text: "آقا اگه لذت بود، پس چرا بعدِ دو ساعت اسکرول، حسِ پوچیِ بیشتری می‌گیری؟" },
  { startSec: 7.85, endSec: 14.5, text: "من خودمم گوشی رو گذاشتم کنار، ولی یهویی حسِ پوچیِ عجیبی اومد سراغم." },
  { startSec: 14.9, endSec: 17.52, text: "انگار دنبالِ چیزی می‌گشتم که وجود نداشت." },
  { startSec: 18.2, endSec: 22.9, text: "عصب‌شناس‌ها می‌گن دوپامین هورمونِ لذت نیست، هورمونِ انتظار و خواستنه!" },
  { startSec: 23.46, endSec: 26.46, text: "مغزت موقعِ اسکرول، فقط منتظرِ ویدیویِ بعدیه؛" },
  { startSec: 26.88, endSec: 32.69, text: "هر بار بی‌زحمت بهش می‌رسی، پایهٔ دوپامینت افت می‌کنه و حسِ پوچی می‌گیری." },
  { startSec: 33.43, endSec: 37.82, text: "تا کی می‌خوای به جایِ زندگی، دنبالِ طعمهٔ بعدی توی صفحه بگردی؟" },
  { startSec: 38.62, endSec: 42.53, text: "برای شکستنِ تله: صبح‌ها ۲۰ دقیقهٔ اول گوشی رو دست نگیر؛" },
  { startSec: 42.78, endSec: 44.56, text: "بینِ کار و اسکرول فاصله بذار؛" },
  { startSec: 44.8, endSec: 47.99, text: "لذت‌های آروم مثلِ یه چایِ بی‌گوشی رو برگردون." },
  { startSec: 48.79, endSec: 52.46, text: "اگر برات جالب بود سر به پیجم بزن، یا برای گم نکردنم فالو کن." },
  { startSec: 52.94, endSec: 56.32, text: "حالا اینا رو ولش کن... می‌دونی بزرگ‌ترین دروغی که بهت گفتن چیه؟" },
];

// Perimeter Prop 1 (top: 240, frames 90..530)
const WantingVsLikingProp: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 90 || frame > 530) return null;

  const opacity = Math.min(
    interpolate(frame, [90, 110], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [510, 530], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const emptinessPct = interpolate(frame, [105, 500], [22, 89], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div dir="rtl" style={{ position: "absolute", top: 240, left: 70, width: 780, opacity, pointerEvents: "none" }}>
      <div
        style={{
          padding: "18px 24px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.86)",
          border: "1.5px solid rgba(239, 68, 68, 0.5)",
          boxShadow: "0 18px 42px rgba(0, 0, 0, 0.55)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ fontFamily: HMK_V2_FONT, fontSize: 23, fontWeight: 800, color: "#FCA5A5" }}>
            تلهٔ انتظار (دوپامین ≠ لذت)
          </span>
          <span style={{ fontFamily: HMK_V2_FONT, fontSize: 21, fontWeight: 800, color: "#EF4444" }}>
            حسِ پوچی: {Math.round(emptinessPct)}٪
          </span>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ flex: 1, padding: "10px 14px", borderRadius: 12, backgroundColor: "rgba(251, 191, 36, 0.12)", border: "1px solid rgba(251, 191, 36, 0.4)" }}>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 18, fontWeight: 800, color: "#FDE68A" }}>
              انتظار و خواستن ↑
            </div>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 16, color: "#CBD5E1" }}>
              مغز دنبالِ ریلزِ بعدیه
            </div>
          </div>
          <div style={{ flex: 1, padding: "10px 14px", borderRadius: 12, backgroundColor: "rgba(239, 68, 68, 0.16)", border: "1px solid rgba(239, 68, 68, 0.5)" }}>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 18, fontWeight: 800, color: "#FCA5A5" }}>
              لذتِ واقعی ↓
            </div>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 16, color: "#F8FAFC" }}>
              تخلیه و حسِ پوچیِ بیشتر
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Perimeter Prop 2 (top: 240, frames 545..995)
const DopamineBelowBaselineProp: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 545 || frame > 995) return null;

  const opacity = Math.min(
    interpolate(frame, [545, 565], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [975, 995], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const progress = interpolate(frame, [560, 960], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div dir="rtl" style={{ position: "absolute", top: 240, left: 70, width: 780, opacity, pointerEvents: "none" }}>
      <div
        style={{
          padding: "18px 24px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.86)",
          border: "1.5px solid rgba(239, 68, 68, 0.5)",
          boxShadow: "0 18px 42px rgba(0, 0, 0, 0.55)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ fontFamily: HMK_V2_FONT, fontSize: 23, fontWeight: 800, color: "#F8FAFC" }}>
            سقوطِ پایهٔ دوپامین به زیرِ خطِ تعادل
          </span>
          <span style={{ fontFamily: HMK_V2_FONT, fontSize: 19, fontWeight: 700, color: "#EF4444" }}>
            منشأِ حسِ پوچی
          </span>
        </div>

        <svg width="730" height="122" viewBox="0 0 730 122">
          <line x1="20" y1="54" x2="710" y2="54" stroke="rgba(148,163,184,0.35)" strokeDasharray="6 6" strokeWidth="2" />
          <text x="698" y="44" fill="#94A3B8" fontSize="14" fontFamily={HMK_V2_FONT} textAnchor="end">
            خطِ تعادل
          </text>
          <path
            d="M 25 54 C 100 54, 150 12, 215 14 C 285 16, 330 105, 445 106 C 560 107, 635 108, 705 108"
            fill="none"
            stroke="rgba(148,163,184,0.18)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 25 54 C 100 54, 150 12, 215 14 C 285 16, 330 105, 445 106 C 560 107, 635 108, 705 108"
            fill="none"
            stroke="#EF4444"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="780"
            strokeDashoffset={780 * (1 - progress)}
          />
        </svg>
      </div>
    </div>
  );
};

// Perimeter Prop 3 (top: 240, frames 1150..1450)
const DopamineResetChecklistProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 1150 || frame > 1450) return null;

  const opacity = Math.min(
    interpolate(frame, [1150, 1170], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [1430, 1450], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const items = [
    { label: "صبح‌ها ۲۰ دقیقهٔ اول بدونِ گوشی", start: 1175 },
    { label: "فاصله بینِ کار و اسکرول", start: 1275 },
    { label: "لذت‌های آروم مثلِ چایِ بی‌گوشی", start: 1345 },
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
          ۳ گامِ شکستنِ تلهٔ دوپامین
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

export const ReelEp2_DopamineLoop_60s: React.FC = () => {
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

      <WantingVsLikingProp />
      <DopamineBelowBaselineProp />
      <DopamineResetChecklistProp />

      {frame >= 1455 && frame <= 1580 && (
        <HmkKineticCallout
          title="یه سر به پیجم بزن"
          subtitle="اگه می‌خوای گُمم نکنی، فالو کن"
          placement="upper-left"
          topPx={255}
          accentColor="#FBBF24"
          startFrame={1455}
          endFrame={1580}
        />
      )}

      {frame >= 1585 && frame <= 1690 && (
        <HmkKineticCallout
          title="بزرگ‌ترین دروغ چیه؟"
          subtitle="منتظرِ لحظهٔ بعدی..."
          placement="upper-left"
          topPx={255}
          accentColor="#F59E0B"
          startFrame={1585}
          endFrame={1690}
        />
      )}

      <HmkTherapeuticRescuer
        question="تا کی می‌خوای به جایِ زندگی کردنِ لحظه، فقط دنبالِ طعمهٔ بعدی توی صفحه بگردی؟"
        startFrame={1000}
        endFrame={1145}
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
          width: `${(frame / EP2_DOPAMINE_TOTAL_FRAMES) * 100}%`,
          backgroundColor: "rgba(251, 191, 36, 0.55)",
        }}
      />
    </AbsoluteFill>
  );
};

export const ReelEp2DopamineLoopRoot: React.FC = () => {
  return (
    <Composition
      id="Reel-Ep2-DopamineLoop-60s"
      component={ReelEp2_DopamineLoop_60s}
      durationInFrames={EP2_DOPAMINE_TOTAL_FRAMES}
      fps={EP2_DOPAMINE_FPS}
      width={1080}
      height={1920}
    />
  );
};

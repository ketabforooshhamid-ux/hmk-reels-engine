import React from "react";
import { AbsoluteFill, Composition, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkKineticCallout } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep8_good_vs_dumb_friction_audio_envelope.json";

export const EP8_FRICTION_FPS = 30;
export const EP8_FRICTION_TOTAL_FRAMES = 1450;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 115),
  NARRATIVE_CAMERA.claustrophobicPressure(115, 685),
  NARRATIVE_CAMERA.explainingPan(685, 845),
  NARRATIVE_CAMERA.clarityRelease(845, EP8_FRICTION_TOTAL_FRAMES),
];

// [L-015] Actor wrapped at left=140, top=233, scale=0.78 -> dead-center x=540, feet at y=1035 in floor circle, head top at y=614
const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 115, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: -10, handPose: "closed" },
  { frame: 545, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 10, handPose: "open" },
  { frame: 685, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 845, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 1300, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach" },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 3.4, text: "اون مرز، فرقِ بینِ اصطکاکِ خوب و اصطکاکِ احمقانه‌ست!" },
  { startSec: 3.72, endSec: 8.3, text: "کسی نمی‌گه دوباره برگردیم به صفِ بانک و کاغذبازی؛ اون اصطکاکِ احمقانه‌ست که فقط وقتت رو تلف می‌کنه." },
  { startSec: 8.3, endSec: 17.63, text: "اما وقتی هوشِ مصنوعی به جایِ تو فکر می‌کنه، یا خریدِ یک‌کلیکی و اسکرولِ بی‌انتها همه‌چیز رو بی‌زحمت می‌کنه، مغزت تنبل می‌شه و طعمِ زندگی می‌پره!" },
  { startSec: 18.16, endSec: 22.51, text: "اصطکاکِ خوب یعنی خودت برای چیزهایِ مهم زحمت بکشی تا مغزت زنده بمونه." },
  { startSec: 22.93, endSec: 27.7, text: "حالا از خودت بپرس: امروز کجا راحتیِ بیش از حد داره حسِ زنده بودن رو ازت می‌دزده؟" },
  { startSec: 28.07, endSec: 28.98, text: "سه تا قانونِ طلایی:" },
  { startSec: 29.29, endSec: 31.2, text: "یک، کارهایِ بی‌ارزش رو خودکار کن؛" },
  { startSec: 31.52, endSec: 35.89, text: "دو، برایِ فکر کردن، پختن و ساختن اصطکاکِ آگاهانه بساز؛" },
  { startSec: 36.21, endSec: 38.98, text: "سه، قبلِ هر کلیکِ فوری ۵ ثانیه مکث کن." },
  { startSec: 39.33, endSec: 43.03, text: "اگر برات جالب بود یه سر به پیجم بزن، یا اگر می‌خوای گُمم نکنی فالو کن." },
  { startSec: 43.36, endSec: 48.04, text: "حالا اینا رو ولش کن... می‌دونی مهم‌ترین مرزی که باید بینِ راحتی و رشد بذاری چیه؟" },
];

// Perimeter Prop 1 (y: 230..450, strictly above actor head y=614)
const GoodVsDumbFrictionProp: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 120 || frame > 680) return null;

  const opacity = Math.min(
    interpolate(frame, [120, 140], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [660, 680], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const highlightGood = frame >= 530;

  return (
    <div dir="rtl" style={{ position: "absolute", top: 230, left: 70, width: 940, opacity, pointerEvents: "none" }}>
      <div
        style={{
          padding: "18px 24px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.88)",
          border: `1.5px solid ${highlightGood ? "rgba(251, 191, 36, 0.6)" : "rgba(239, 68, 68, 0.5)"}`,
          boxShadow: "0 18px 42px rgba(0, 0, 0, 0.55)",
        }}
      >
        <div style={{ fontFamily: HMK_V2_FONT, fontSize: 22, fontWeight: 800, color: "#F8FAFC", marginBottom: 12 }}>
          مرزِ طلاییِ Friction Maxxing
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ flex: 1, padding: "12px 16px", borderRadius: 12, backgroundColor: "rgba(239, 68, 68, 0.14)", border: "1px solid rgba(239, 68, 68, 0.45)" }}>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 19, fontWeight: 800, color: "#FCA5A5", marginBottom: 4 }}>
              اصطکاکِ احمقانه ✕
            </div>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 17, color: "#E2E8F0" }}>
              صفِ بانک و کاغذبازی ➔ اتلافِ وقت (حذف کن)
            </div>
          </div>
          <div style={{ flex: 1, padding: "12px 16px", borderRadius: 12, backgroundColor: highlightGood ? "rgba(251, 191, 36, 0.18)" : "rgba(148, 163, 184, 0.1)", border: `1px solid ${highlightGood ? "rgba(251, 191, 36, 0.6)" : "rgba(148, 163, 184, 0.25)"}` }}>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 19, fontWeight: 800, color: "#FDE68A", marginBottom: 4 }}>
              اصطکاکِ خوب ✓
            </div>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 17, color: "#F8FAFC" }}>
              فکر، پختن و ساختن ➔ رشد و طعمِ زندگی (بساز)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Perimeter Prop 2 (y: 230..500, strictly above actor head y=614)
const FrictionBlueprintChecklistProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 840 || frame > 1175) return null;

  const opacity = Math.min(
    interpolate(frame, [840, 860], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [1155, 1175], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const items = [
    { label: "کارهایِ بی‌ارزش رو خودکار کن", start: 878 },
    { label: "برای فکر، پختن و ساختن اصطکاکِ آگاهانه بساز", start: 945 },
    { label: "قبلِ هر کلیکِ فوری ۵ ثانیه مکث کن", start: 1085 },
  ];

  return (
    <div dir="rtl" style={{ position: "absolute", top: 230, left: 70, width: 620, opacity, pointerEvents: "none" }}>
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
          ۳ قانونِ طلاییِ اصطکاکِ سالم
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

export const ReelEp8_GoodVsDumbFriction_60s: React.FC = () => {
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

      <GoodVsDumbFrictionProp />
      <FrictionBlueprintChecklistProp />

      {frame >= 1178 && frame <= 1295 && (
        <HmkKineticCallout
          title="یه سر به پیجم بزن"
          subtitle="اگر می‌خوای گُمم نکنی فالو کن"
          placement="upper-left"
          topPx={235}
          accentColor="#FBBF24"
          startFrame={1178}
          endFrame={1295}
        />
      )}

      {frame >= 1300 && frame <= 1445 && (
        <HmkKineticCallout
          title="مرزِ بینِ راحتی و رشد چیه؟"
          subtitle="حالا اینا رو ولش کن..."
          placement="upper-left"
          topPx={235}
          accentColor="#F59E0B"
          startFrame={1300}
          endFrame={1445}
        />
      )}

      <HmkTherapeuticRescuer
        question="امروز کجا راحتیِ بیش از حد داره حسِ زنده بودن رو ازت می‌دزده؟"
        startFrame={685}
        endFrame={835}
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
          width: `${(frame / EP8_FRICTION_TOTAL_FRAMES) * 100}%`,
          backgroundColor: "rgba(251, 191, 36, 0.55)",
        }}
      />
    </AbsoluteFill>
  );
};

export const ReelEp8GoodVsDumbFrictionRoot: React.FC = () => {
  return (
    <Composition
      id="Reel-Ep8-GoodVsDumbFriction-60s"
      component={ReelEp8_GoodVsDumbFriction_60s}
      durationInFrames={EP8_FRICTION_TOTAL_FRAMES}
      fps={EP8_FRICTION_FPS}
      width={1080}
      height={1920}
    />
  );
};

import React from "react";
import { AbsoluteFill, Composition, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkKineticCallout } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep11_rumination_vs_industriousness_audio_envelope.json";

export const EP11_RUMINATION_FPS = 30;
export const EP11_RUMINATION_TOTAL_FRAMES = 2475;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 120),
  NARRATIVE_CAMERA.claustrophobicPressure(120, 1410),
  NARRATIVE_CAMERA.explainingPan(1410, 1585),
  NARRATIVE_CAMERA.clarityRelease(1585, EP11_RUMINATION_TOTAL_FRAMES),
];

// [L-015] Actor wrapped at left=140, top=233, scale=0.78 -> dead-center x=540, feet at y=1035 in floor circle, head top at y=614
const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "closed" },
  { frame: 125, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: -10, handPose: "closed" },
  { frame: 540, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 10, handPose: "open" },
  { frame: 1415, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 1590, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 2315, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach" },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 3.81, text: "اون دروغ اینه که نشخوارِ فکری یعنی مغزت زیادی کار می‌کنه!" },
  { startSec: 4.23, endSec: 8.11, text: "نه رفیق! مغزت بیکاره و داره گوشتِ خودش رو می‌جَوِه!" },
  { startSec: 8.64, endSec: 17.57, text: "ساعتِ ۳ نصفه‌شب توی سرت دادگاه تشکیل دادی، کل بدنت خسته‌ست، ولی هیچ‌کارِ مفیدی نکردی و تهش فقط حسِ پوچی مونده!" },
  { startSec: 18.06, endSec: 24.52, text: "چرا؟ چون مغزت تشنهٔ کارِ سخته، ولی تو بهش چالشِ واقعی ندادی؛ پس افتاده به جونِ خودش!" },
  { startSec: 25.24, endSec: 38.65, text: "پژوهشِ سخت‌کوشیِ آموخته‌شده (آیزنبرگر): وقتی انرژیِ مغزت رو بذاری پای یه چالشِ واقعی با خروجیِ ملموس، سختی تبدیل به جایزه می‌شه و واردِ فلو می‌شی." },
  { startSec: 38.93, endSec: 46.61, text: "اما وقتی از سختیِ بیرون فرار می‌کنی، مغزت همون انرژی رو می‌کنه سَم و تویِ سرت می‌چرخونه!" },
  { startSec: 47.2, endSec: 52.18, text: "حالا بگو: الان داری با کدوم فکرِ تکراری از یه کارِ سختِ واقعی فرار می‌کنی؟" },
  { startSec: 52.95, endSec: 54.3, text: "سه تا کارِ فوری انجام بده:" },
  { startSec: 54.68, endSec: 59.75, text: "یک، به محض اینکه نشخوار شروع شد، همون لحظه یه کارِ سختِ ۲۰ دقیقه‌ای رو شروع کن." },
  { startSec: 60.25, endSec: 66.03, text: "دو، مغزت رو شرطی کن که تهِ هر فشارِ ذهنی، یه خروجیِ واقعی ببینه نه فقط فکر." },
  { startSec: 66.52, endSec: 72.48, text: "سه، از سختیِ بیرون نترس؛ چون اگر نپذیریش، جاش سختیِ سمیِ توی سرت رو می‌گیره." },
  { startSec: 73.17, endSec: 76.83, text: "اگر برات جالب بود یه سر به پیجم بزن یا اگر می‌خوای گمم نکنی فالو کن!" },
  { startSec: 77.22, endSec: 82.31, text: "حالا اینا رو ولش کن، می‌دونی بزرگ‌ترین دروغی که راجب نشخوارِ فکری بهت گفتن چیه؟" },
];

// Perimeter Prop 1: Aggressive 4-Beat Hook Cascade (y: 230..450, strictly above actor head y=614)
const AggressiveHookCascadeProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 10 || frame > 745) return null;

  const opacity = Math.min(
    interpolate(frame, [10, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [725, 745], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const beats = [
    { start: 10, badge: "دروغِ اول", text: "نشخوار = زیادی کار کردنِ مغز ✕", color: "#EF4444" },
    { start: 125, badge: "حقیقتِ تلخ", text: "مغزِ بیکار داره گوشتِ خودش رو می‌جَوِه!", color: "#F97316" },
    { start: 255, badge: "ساعت ۳ شب", text: "دادگاه توی سر + خستگیِ مطلق + حسِ پوچی", color: "#F59E0B" },
    { start: 540, badge: "علتِ علمی", text: "مغز تشنهٔ کارِ سخته ➔ تو چالش ندادی!", color: "#FBBF24" },
  ];

  let activeBeat = beats[0];
  for (const b of beats) {
    if (frame >= b.start) activeBeat = b;
  }
  const pop = spring({ frame: frame - activeBeat.start, fps, config: { damping: 12, stiffness: 260 } });

  return (
    <div dir="rtl" style={{ position: "absolute", top: 230, left: 70, width: 940, opacity, pointerEvents: "none" }}>
      <div
        style={{
          padding: "18px 24px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.9)",
          border: `2px solid ${activeBeat.color}`,
          boxShadow: "0 18px 44px rgba(0, 0, 0, 0.6)",
          transform: `scale(${0.95 + pop * 0.05})`,
        }}
      >
        <div style={{ display: "inline-block", padding: "4px 12px", borderRadius: 8, backgroundColor: activeBeat.color, color: "#0F172A", fontFamily: HMK_V2_FONT, fontSize: 17, fontWeight: 900, marginBottom: 10 }}>
          {activeBeat.badge}
        </div>
        <div style={{ fontFamily: HMK_V2_FONT, fontSize: 27, fontWeight: 900, color: "#F8FAFC", lineHeight: 1.35 }}>
          {activeBeat.text}
        </div>
      </div>
    </div>
  );
};

// Perimeter Prop 2: Rumination vs Learned Industriousness (y: 230..450, strictly above actor head y=614)
const RuminationVsIndustriousnessProp: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 755 || frame > 1405) return null;

  const opacity = Math.min(
    interpolate(frame, [755, 775], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [1385, 1405], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const highlightToxic = frame >= 1165;

  return (
    <div dir="rtl" style={{ position: "absolute", top: 230, left: 70, width: 940, opacity, pointerEvents: "none" }}>
      <div
        style={{
          padding: "18px 24px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.88)",
          border: `1.5px solid ${highlightToxic ? "rgba(239, 68, 68, 0.6)" : "rgba(251, 191, 36, 0.55)"}`,
          boxShadow: "0 18px 42px rgba(0, 0, 0, 0.55)",
        }}
      >
        <div style={{ fontFamily: HMK_V2_FONT, fontSize: 22, fontWeight: 800, color: "#F8FAFC", marginBottom: 12 }}>
          پژوهشِ سخت‌کوشیِ آموخته‌شده · Robert Eisenberger
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ flex: 1, padding: "12px 16px", borderRadius: 12, backgroundColor: "rgba(251, 191, 36, 0.16)", border: "1px solid rgba(251, 191, 36, 0.55)" }}>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 19, fontWeight: 800, color: "#FDE68A", marginBottom: 4 }}>
              چالشِ واقعی + خروجی ✓
            </div>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 17, color: "#F8FAFC" }}>
              سختی = سوخت و جایزه ➔ ورود به Flow
            </div>
          </div>
          <div style={{ flex: 1, padding: "12px 16px", borderRadius: 12, backgroundColor: highlightToxic ? "rgba(239, 68, 68, 0.2)" : "rgba(148, 163, 184, 0.1)", border: `1px solid ${highlightToxic ? "rgba(239, 68, 68, 0.6)" : "rgba(148, 163, 184, 0.25)"}` }}>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 19, fontWeight: 800, color: "#FCA5A5", marginBottom: 4 }}>
              فرار از سختیِ بیرون ✕
            </div>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 17, color: "#E2E8F0" }}>
              انرژی تبدیل به سَم ➔ نشخوارِ فکری
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Perimeter Prop 3: 3-Step Checklist (y: 230..500, strictly above actor head y=614)
const RuminationChecklistProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 1585 || frame > 2180) return null;

  const opacity = Math.min(
    interpolate(frame, [1585, 1605], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [2160, 2180], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const items = [
    { label: "شروع نشخوار ➔ فوری یه کار سخت ۲۰ دقیقه‌ای", start: 1640 },
    { label: "تهِ هر فشار ذهنی یه خروجیِ واقعی بساز", start: 1805 },
    { label: "سختیِ بیرون رو بپذیر تا سمی نشه", start: 1995 },
  ];

  return (
    <div dir="rtl" style={{ position: "absolute", top: 230, left: 70, width: 650, opacity, pointerEvents: "none" }}>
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
          ۳ کارِ فوری برایِ شکستنِ نشخوار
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

export const ReelEp11_RuminationVsIndustriousness_60s: React.FC = () => {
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

      <AggressiveHookCascadeProp />
      <RuminationVsIndustriousnessProp />
      <RuminationChecklistProp />

      {frame >= 2190 && frame <= 2305 && (
        <HmkKineticCallout
          title="یه سر به پیجم بزن"
          subtitle="اگر می‌خوای گُمم نکنی فالو کن"
          placement="upper-left"
          topPx={235}
          accentColor="#FBBF24"
          startFrame={2190}
          endFrame={2305}
        />
      )}

      {frame >= 2315 && frame <= 2465 && (
        <HmkKineticCallout
          title="بزرگ‌ترین دروغ راجب نشخوار چیه؟"
          subtitle="حالا اینا رو ولش کن..."
          placement="upper-left"
          topPx={235}
          accentColor="#EF4444"
          startFrame={2315}
          endFrame={2465}
        />
      )}

      <HmkTherapeuticRescuer
        question="الان داری با کدوم فکرِ تکراری از یه کارِ سختِ واقعی فرار می‌کنی؟"
        startFrame={1415}
        endFrame={1575}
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
          width: `${(frame / EP11_RUMINATION_TOTAL_FRAMES) * 100}%`,
          backgroundColor: "rgba(251, 191, 36, 0.55)",
        }}
      />
    </AbsoluteFill>
  );
};

export const ReelEp11RuminationVsIndustriousnessRoot: React.FC = () => {
  return (
    <Composition
      id="Reel-Ep11-RuminationIndustriousness-60s"
      component={ReelEp11_RuminationVsIndustriousness_60s}
      durationInFrames={EP11_RUMINATION_TOTAL_FRAMES}
      fps={EP11_RUMINATION_FPS}
      width={1080}
      height={1920}
    />
  );
};

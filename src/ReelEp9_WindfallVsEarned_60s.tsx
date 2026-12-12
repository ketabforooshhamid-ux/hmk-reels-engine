import React from "react";
import { AbsoluteFill, Composition, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkKineticCallout } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep9_windfall_vs_earned_audio_envelope.json";

export const EP9_WINDFALL_FPS = 30;
export const EP9_WINDFALL_TOTAL_FRAMES = 1800;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 95),
  NARRATIVE_CAMERA.claustrophobicPressure(95, 920),
  NARRATIVE_CAMERA.explainingPan(920, 1090),
  NARRATIVE_CAMERA.clarityRelease(1090, EP9_WINDFALL_TOTAL_FRAMES),
];

// [L-015] Actor wrapped at left=140, top=233, scale=0.78 -> dead-center x=540, feet at y=1035 in floor circle, head top at y=614
const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 100, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: -10, handPose: "closed" },
  { frame: 380, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 10, handPose: "open" },
  { frame: 925, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 1100, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 1685, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach" },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 3.0, text: "اون دروغ اینه که پولِ بی‌زحمت، تو رو خوشبخت‌تر می‌کنه!" },
  { startSec: 3.35, endSec: 11.83, text: "تا حالا شده یه پولی بی‌دردسر دستت برسه، سریع خرجش کنی، ولی فرداش یه حسِ پوچیِ عجیب بیاد سراغت؟" },
  { startSec: 12.56, endSec: 25.36, text: "پژوهشِ پارادوکسِ تلاش توی دانشگاهِ تورنتو نشون می‌ده وقتی پاداشِ مالی با زحمت میاد، مدارِ پاداشِ مغزت خیلی قوی‌تر روشن می‌شه." },
  { startSec: 25.83, endSec: 30.54, text: "ولی پولِ مفت؟ مغز براش ارزشی قائل نیست، سریع دود می‌شه و جاش حسِ پوچی می‌ذاره." },
  { startSec: 30.91, endSec: 35.89, text: "حالا سوالِ اصلی اینه: تو الان دنبالِ پولِ راحتی، یا دنبالِ حسِ ارزشمندی؟" },
  { startSec: 36.65, endSec: 38.4, text: "سه تا کارِ ساده انجام بده:" },
  { startSec: 38.68, endSec: 41.17, text: "اول، یک مهارتِ کوچیک رو خودت از صفر بساز." },
  { startSec: 41.59, endSec: 45.92, text: "دوم، اگر پولِ بی‌زحمتی اومد، خرجِ یک پروژهٔ سخت و واقعی‌اش کن." },
  { startSec: 46.3, endSec: 51.68, text: "سوم، هر وقت حوصله‌ات سر رفت، به جای خریدِ هیجانی، دست‌به‌کار شو و یه چیزی خلق کن." },
  { startSec: 52.15, endSec: 55.85, text: "اگر برات جالب بود یه سر به پیجم بزن یا اگر می‌خوای گمم نکنی فالو کن!" },
  { startSec: 56.23, endSec: 59.5, text: "حالا اینا رو ولش کن، می‌دونی بزرگ‌ترین دروغی که بهت گفتن چیه؟" },
];

// Perimeter Prop 1 (y: 230..450, strictly above actor head y=614)
const WindfallVsEarnedProp: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 105 || frame > 915) return null;

  const opacity = Math.min(
    interpolate(frame, [105, 125], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [895, 915], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const highlightEarned = frame >= 375 && frame <= 770;

  return (
    <div dir="rtl" style={{ position: "absolute", top: 230, left: 70, width: 940, opacity, pointerEvents: "none" }}>
      <div
        style={{
          padding: "18px 24px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.88)",
          border: `1.5px solid ${highlightEarned ? "rgba(251, 191, 36, 0.6)" : "rgba(239, 68, 68, 0.5)"}`,
          boxShadow: "0 18px 42px rgba(0, 0, 0, 0.55)",
        }}
      >
        <div style={{ fontFamily: HMK_V2_FONT, fontSize: 22, fontWeight: 800, color: "#F8FAFC", marginBottom: 12 }}>
          مدار پاداش مغز (Striatum) · دانشگاه تورنتو
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ flex: 1, padding: "12px 16px", borderRadius: 12, backgroundColor: "rgba(239, 68, 68, 0.14)", border: "1px solid rgba(239, 68, 68, 0.45)" }}>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 19, fontWeight: 800, color: "#FCA5A5", marginBottom: 4 }}>
              پولِ بادآورده (Windfall) ✕
            </div>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 17, color: "#E2E8F0" }}>
              ارزش‌گذاریِ ضعیف ➔ خرجِ سریع و حسِ پوچی
            </div>
          </div>
          <div style={{ flex: 1, padding: "12px 16px", borderRadius: 12, backgroundColor: highlightEarned ? "rgba(251, 191, 36, 0.18)" : "rgba(148, 163, 184, 0.1)", border: `1px solid ${highlightEarned ? "rgba(251, 191, 36, 0.6)" : "rgba(148, 163, 184, 0.25)"}` }}>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 19, fontWeight: 800, color: "#FDE68A", marginBottom: 4 }}>
              درآمدِ با تلاش (Earned) ✓
            </div>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 17, color: "#F8FAFC" }}>
              پاسخِ قویِ استرایاتوم ➔ رضایت و معنای پایدار
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Perimeter Prop 2 (y: 230..500, strictly above actor head y=614)
const EarnedBlueprintChecklistProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 1095 || frame > 1555) return null;

  const opacity = Math.min(
    interpolate(frame, [1095, 1115], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [1535, 1555], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const items = [
    { label: "یک مهارتِ کوچیک رو خودت از صفر بساز", start: 1155 },
    { label: "پولِ بی‌زحمت رو خرجِ یک پروژهٔ سخت و واقعی کن", start: 1245 },
    { label: "به جای خریدِ هیجانی، یه چیزی خلق کن", start: 1385 },
  ];

  return (
    <div dir="rtl" style={{ position: "absolute", top: 230, left: 70, width: 640, opacity, pointerEvents: "none" }}>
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
          ۳ کارِ ساده برایِ حسِ ارزشمندی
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

export const ReelEp9_WindfallVsEarned_60s: React.FC = () => {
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

      <WindfallVsEarnedProp />
      <EarnedBlueprintChecklistProp />

      {frame >= 1560 && frame <= 1680 && (
        <HmkKineticCallout
          title="یه سر به پیجم بزن"
          subtitle="اگر می‌خوای گُمم نکنی فالو کن"
          placement="upper-left"
          topPx={235}
          accentColor="#FBBF24"
          startFrame={1560}
          endFrame={1680}
        />
      )}

      {frame >= 1685 && frame <= 1795 && (
        <HmkKineticCallout
          title="بزرگ‌ترین دروغی که بهت گفتن چیه؟"
          subtitle="حالا اینا رو ولش کن..."
          placement="upper-left"
          topPx={235}
          accentColor="#F59E0B"
          startFrame={1685}
          endFrame={1795}
        />
      )}

      <HmkTherapeuticRescuer
        question="تو الان دنبالِ پولِ راحتی، یا دنبالِ حسِ ارزشمندی؟"
        startFrame={925}
        endFrame={1085}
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
          width: `${(frame / EP9_WINDFALL_TOTAL_FRAMES) * 100}%`,
          backgroundColor: "rgba(251, 191, 36, 0.55)",
        }}
      />
    </AbsoluteFill>
  );
};

export const ReelEp9WindfallVsEarnedRoot: React.FC = () => {
  return (
    <Composition
      id="Reel-Ep9-WindfallVsEarned-60s"
      component={ReelEp9_WindfallVsEarned_60s}
      durationInFrames={EP9_WINDFALL_TOTAL_FRAMES}
      fps={EP9_WINDFALL_FPS}
      width={1080}
      height={1920}
    />
  );
};

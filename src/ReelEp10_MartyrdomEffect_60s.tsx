import React from "react";
import { AbsoluteFill, Composition, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkKineticCallout } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep10_martyrdom_effect_audio_envelope.json";

export const EP10_MARTYRDOM_FPS = 30;
export const EP10_MARTYRDOM_TOTAL_FRAMES = 2150;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 100),
  NARRATIVE_CAMERA.claustrophobicPressure(100, 1215),
  NARRATIVE_CAMERA.explainingPan(1215, 1420),
  NARRATIVE_CAMERA.clarityRelease(1420, EP10_MARTYRDOM_TOTAL_FRAMES),
];

// [L-015] Actor wrapped at left=140, top=233, scale=0.78 -> dead-center x=540, feet at y=1035 in floor circle, head top at y=614
const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 110, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: -10, handPose: "closed" },
  { frame: 530, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 10, handPose: "open" },
  { frame: 1225, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 1425, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 2050, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach" },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 3.05, text: "اون دروغ اینه که آدم‌ها فقط دنبالِ کارهایِ بی‌دردسرن!" },
  { startSec: 3.68, endSec: 16.55, text: "یه کاری که زیادی راحته خیلی زود برات بی‌ارزش می‌شه و حسِ پوچی می‌ذاره، ولی وقتی سختی داره جوری براش مایه می‌ذاری که باورت نمی‌شه!" },
  { startSec: 17.79, endSec: 33.34, text: "آزمایشِ اولیوولا و شفیر: آدم‌ها وقتی مجبورن ۵ مایل بدوند یا دستشون رو توی آبِ یخ بذارن، خیلی بیشتر از پیک‌نیکِ راحت کمک مالی می‌کنن!" },
  { startSec: 34.08, endSec: 40.02, text: "فقط یه شرط داره؛ نباید همزمان یه راهِ مفتِ دیگه جلوشون باشه که سختیشون بی‌معنی به نظر بیاد." },
  { startSec: 40.88, endSec: 46.91, text: "حالا از خودت بپرس: کدوم هدفِ مهمِ زندگیت رو انقدر راحت کردی که دیگه برات ارزشی نداره؟" },
  { startSec: 47.55, endSec: 48.86, text: "سه تا کارِ ساده انجام بده:" },
  { startSec: 49.35, endSec: 53.65, text: "اول، برایِ کارهایِ مهمت یه هزینهٔ واقعی از وقت و انرژیت بذار." },
  { startSec: 54.15, endSec: 59.33, text: "دوم، وسطِ مسیر اگر سخت شد، بدون این سختی همون چیزیه که بهش معنا می‌ده." },
  { startSec: 60.16, endSec: 64.04, text: "سوم، برایِ چیزهایی که برات مهمن دنبالِ میان‌بُرِ مفت نگرد." },
  { startSec: 64.78, endSec: 68.0, text: "اگر برات جالب بود یه سر به پیجم بزن یا اگر می‌خوای گمم نکنی فالو کن!" },
  { startSec: 68.4, endSec: 71.46, text: "حالا اینا رو ولش کن، می‌دونی بزرگ‌ترین دروغی که بهت گفتن چیه؟" },
];

// Perimeter Prop 1 (y: 230..450, strictly above actor head y=614)
const MartyrdomComparisonProp: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 115 || frame > 1210) return null;

  const opacity = Math.min(
    interpolate(frame, [115, 135], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [1190, 1210], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const highlightEffort = frame >= 530 && frame <= 1005;

  return (
    <div dir="rtl" style={{ position: "absolute", top: 230, left: 70, width: 940, opacity, pointerEvents: "none" }}>
      <div
        style={{
          padding: "18px 24px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.88)",
          border: `1.5px solid ${highlightEffort ? "rgba(251, 191, 36, 0.6)" : "rgba(239, 68, 68, 0.5)"}`,
          boxShadow: "0 18px 42px rgba(0, 0, 0, 0.55)",
        }}
      >
        <div style={{ fontFamily: HMK_V2_FONT, fontSize: 22, fontWeight: 800, color: "#F8FAFC", marginBottom: 12 }}>
          اثرِ شهیدشدن (Martyrdom Effect) · Olivola & Shafir
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ flex: 1, padding: "12px 16px", borderRadius: 12, backgroundColor: "rgba(239, 68, 68, 0.14)", border: "1px solid rgba(239, 68, 68, 0.45)" }}>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 19, fontWeight: 800, color: "#FCA5A5", marginBottom: 4 }}>
              پیک‌نیکِ راحت و بی‌دردسر ✕
            </div>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 17, color: "#E2E8F0" }}>
              مشارکتِ پایین ➔ ارزشِ کم و حسِ پوچی
            </div>
          </div>
          <div style={{ flex: 1, padding: "12px 16px", borderRadius: 12, backgroundColor: highlightEffort ? "rgba(251, 191, 36, 0.18)" : "rgba(148, 163, 184, 0.1)", border: `1px solid ${highlightEffort ? "rgba(251, 191, 36, 0.6)" : "rgba(148, 163, 184, 0.25)"}` }}>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 19, fontWeight: 800, color: "#FDE68A", marginBottom: 4 }}>
              دویدنِ ۵ مایل / آبِ یخ ✓
            </div>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 17, color: "#F8FAFC" }}>
              مشارکت و کمکِ بسیار بالاتر ➔ معنا و ارزشِ عمیق
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Perimeter Prop 2 (y: 230..500, strictly above actor head y=614)
const MartyrdomChecklistProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 1420 || frame > 1930) return null;

  const opacity = Math.min(
    interpolate(frame, [1420, 1440], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [1910, 1930], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const items = [
    { label: "برایِ کارهایِ مهمت هزینهٔ واقعی بذار", start: 1480 },
    { label: "سختیِ مسیر همون چیزیه که بهش معنا می‌ده", start: 1625 },
    { label: "برایِ چیزهایِ مهم دنبالِ میان‌بُرِ مفت نگرد", start: 1805 },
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
          ۳ کارِ ساده برایِ معنابخشیدن به هدف‌ها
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

export const ReelEp10_MartyrdomEffect_60s: React.FC = () => {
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

      <MartyrdomComparisonProp />
      <MartyrdomChecklistProp />

      {frame >= 1940 && frame <= 2045 && (
        <HmkKineticCallout
          title="یه سر به پیجم بزن"
          subtitle="اگر می‌خوای گُمم نکنی فالو کن"
          placement="upper-left"
          topPx={235}
          accentColor="#FBBF24"
          startFrame={1940}
          endFrame={2045}
        />
      )}

      {frame >= 2050 && frame <= 2145 && (
        <HmkKineticCallout
          title="بزرگ‌ترین دروغی که بهت گفتن چیه؟"
          subtitle="حالا اینا رو ولش کن..."
          placement="upper-left"
          topPx={235}
          accentColor="#F59E0B"
          startFrame={2050}
          endFrame={2145}
        />
      )}

      <HmkTherapeuticRescuer
        question="کدوم هدفِ مهمِ زندگیت رو انقدر راحت کردی که دیگه برات ارزشی نداره؟"
        startFrame={1225}
        endFrame={1410}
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
          width: `${(frame / EP10_MARTYRDOM_TOTAL_FRAMES) * 100}%`,
          backgroundColor: "rgba(251, 191, 36, 0.55)",
        }}
      />
    </AbsoluteFill>
  );
};

export const ReelEp10MartyrdomEffectRoot: React.FC = () => {
  return (
    <Composition
      id="Reel-Ep10-MartyrdomEffect-60s"
      component={ReelEp10_MartyrdomEffect_60s}
      durationInFrames={EP10_MARTYRDOM_TOTAL_FRAMES}
      fps={EP10_MARTYRDOM_FPS}
      width={1080}
      height={1920}
    />
  );
};

import React from "react";
import { AbsoluteFill, Composition, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkKineticCallout } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./friction_maxxing_audio_envelope.json";

export const FRICTION_FPS = 30;
export const FRICTION_TOTAL_FRAMES = 1786;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 185),
  NARRATIVE_CAMERA.claustrophobicPressure(185, 630),
  NARRATIVE_CAMERA.explainingPan(630, 1170),
  NARRATIVE_CAMERA.clarityRelease(1170, FRICTION_TOTAL_FRAMES),
];

const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", x: 540, y: 1020, scale: 1, facing: "front" },
  { frame: 185, emotion: "anxious", x: 530, y: 1035, scale: 0.99, facing: "left", gesture: "clutchChest" },
  { frame: 455, emotion: "anxious", x: 550, y: 1045, scale: 0.98, facing: "front", gesture: "hunch" },
  { frame: 685, emotion: "anxious", x: 540, y: 1040, scale: 0.99, facing: "front", gesture: "clutchChest" },
  { frame: 870, emotion: "explaining", x: 540, y: 1025, scale: 1, facing: "front", gesture: "openHands" },
  { frame: 1170, emotion: "clarity", x: 540, y: 1015, scale: 1.02, facing: "front", gesture: "grounded" },
  { frame: 1560, emotion: "clarity", x: 540, y: 1012, scale: 1.02, facing: "front", gesture: "openHands" },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 3.58, text: "آقا دقت کردی هیچ‌چی دیگه طعمِ اون زمانا رو نمی‌ده؟" },
  { startSec: 4.04, endSec: 5.52, text: "قدیما یه حال‌وهوای دیگه داشت." },
  { startSec: 6.33, endSec: 6.98, text: "پس چی شد؟" },
  { startSec: 7.5, endSec: 11.15, text: "مگه قرار نبود فضای مجازی به ما آرامش و لذتِ لحظه بده؟" },
  { startSec: 11.66, endSec: 14.79, text: "پس چرا هر بار اسکرول، ما رو بیشتر توی خلأ می‌بره؟" },
  { startSec: 15.51, endSec: 20.53, text: "من خودمم بارها ساعتِ دوِ شب، با چشمای خسته، دنبال یه ریلز دیگه بودم" },
  { startSec: 21.33, endSec: 22.44, text: "مشکل از تو نیست؛" },
  { startSec: 22.89, endSec: 25.56, text: "مغزت به راحتیِ بی‌هزینه معتاد شده." },
  { startSec: 26.31, endSec: 31.34, text: "هر چی همه‌چیز سریع‌تر بشه، سطحِ پایه دوپامینِ مغزت پایین‌تر میاد." },
  { startSec: 32.11, endSec: 38.36, text: "وقتی هیچ اصطکاکی بین خواستن و رسیدن نیست، طعمِ زندگی رو حس نمی‌کنی." },
  { startSec: 39.12, endSec: 44.34, text: "راهِ نجاتش فریکشن مکسینگه؛ یعنی به روزمره‌ت اصطکاکِ سالم برگردونی." },
  { startSec: 45.23, endSec: 46.81, text: "به جای اسکرول، کتابِ کاغذی بخون؛" },
  { startSec: 47.38, endSec: 49.32, text: "به جای سفارشِ فوری، خودت آشپزی کن؛" },
  { startSec: 49.72, endSec: 51.65, text: "و گوشی رو قبلِ خواب بذار بیرونِ اتاق." },
  { startSec: 52.33, endSec: 54.99, text: "زندگی وقتی طعم می‌گیره که براش یکم زحمت بکشی." },
  { startSec: 55.65, endSec: 58.57, text: "عددِ هفت رو کامنت کن، چک‌لیستِ هفت‌روزه‌شو برات بفرستم." },
];

const EndlessScrollVoidProp: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 95 || frame > 455) return null;

  const opacity = Math.min(
    interpolate(frame, [95, 115], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [435, 455], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const tastePct = interpolate(frame, [105, 430], [88, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const scrollOffset = ((frame - 95) * 4.2) % 120;

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: 245,
        left: 70,
        width: 430,
        opacity,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          padding: "18px 22px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.84)",
          border: "1.5px solid rgba(239, 68, 68, 0.5)",
          boxShadow: "0 18px 42px rgba(0, 0, 0, 0.55)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ fontFamily: HMK_V2_FONT, fontSize: 22, fontWeight: 700, color: "#FCA5A5" }}>
            اسکرولِ بی‌انتها
          </span>
          <span style={{ fontFamily: HMK_V2_FONT, fontSize: 20, fontWeight: 800, color: "#EF4444" }}>
            طعمِ زندگی: {Math.round(tastePct)}٪
          </span>
        </div>

        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <div
            style={{
              width: 74,
              height: 112,
              borderRadius: 12,
              border: "2px solid rgba(248, 113, 113, 0.65)",
              backgroundColor: "rgba(2, 6, 23, 0.9)",
              overflow: "hidden",
              position: "relative",
            }}
          >
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: 8,
                  right: 8,
                  height: 28,
                  top: idx * 38 - (scrollOffset % 38),
                  borderRadius: 6,
                  backgroundColor: "rgba(239, 68, 68, 0.22)",
                  border: "1px solid rgba(248, 113, 113, 0.35)",
                }}
              />
            ))}
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 19, color: "#CBD5E1", marginBottom: 8 }}>
              تحریکِ لحظه‌ای بالا، حسِ خلأ بیشتر
            </div>
            <div style={{ width: "100%", height: 10, borderRadius: 999, backgroundColor: "rgba(148, 163, 184, 0.18)", overflow: "hidden" }}>
              <div
                style={{
                  width: `${tastePct}%`,
                  height: "100%",
                  borderRadius: 999,
                  backgroundColor: tastePct < 35 ? "#EF4444" : "#F59E0B",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const DopamineBaselineCurveProp: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 455 || frame > 865) return null;

  const opacity = Math.min(
    interpolate(frame, [455, 478], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [845, 865], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const progress = interpolate(frame, [470, 845], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isCrash = frame >= 685;
  const accent = isCrash ? "#EF4444" : "#F59E0B";

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: 245,
        left: 70,
        width: 780,
        opacity,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          padding: "18px 24px",
          borderRadius: 22,
          backgroundColor: "rgba(15, 23, 42, 0.85)",
          border: `1.5px solid ${isCrash ? "rgba(239,68,68,0.5)" : "rgba(245,158,11,0.45)"}`,
          boxShadow: "0 18px 44px rgba(0, 0, 0, 0.55)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontFamily: HMK_V2_FONT, fontSize: 24, fontWeight: 800, color: "#F8FAFC" }}>
            نمودارِ سطحِ پایه دوپامین
          </span>
          <span style={{ fontFamily: HMK_V2_FONT, fontSize: 20, fontWeight: 700, color: accent }}>
            {isCrash ? "اصطکاک = ۰ ← افتِ پایه" : "۲ بامداد: جست‌وجوی ریلز بعدی"}
          </span>
        </div>

        <svg width="730" height="128" viewBox="0 0 730 128">
          <line x1="20" y1="58" x2="710" y2="58" stroke="rgba(148,163,184,0.3)" strokeDasharray="6 6" strokeWidth="2" />
          <text x="698" y="48" fill="#94A3B8" fontSize="14" fontFamily={HMK_V2_FONT} textAnchor="end">
            خطِ تعادل
          </text>
          <path
            d="M 25 58 C 110 58, 150 16, 210 18 C 280 20, 320 108, 430 108 C 540 108, 630 112, 705 112"
            fill="none"
            stroke="rgba(148,163,184,0.2)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 25 58 C 110 58, 150 16, 210 18 C 280 20, 320 108, 430 108 C 540 108, 630 112, 705 112"
            fill="none"
            stroke={accent}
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

const FrictionActionChecklistProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 1345 || frame > 1655) return null;

  const opacity = Math.min(
    interpolate(frame, [1345, 1362], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [1635, 1655], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const items = [
    { label: "کتابِ کاغذی به جای اسکرول", start: 1350 },
    { label: "آشپزیِ واقعی به جای سفارشِ فوری", start: 1415 },
    { label: "گوشی بیرونِ اتاق قبل از خواب", start: 1485 },
  ];

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: 245,
        left: 70,
        width: 470,
        opacity,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          padding: "18px 22px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.86)",
          border: "1.5px solid rgba(251, 191, 36, 0.5)",
          boxShadow: "0 18px 44px rgba(0, 0, 0, 0.55)",
        }}
      >
        <div style={{ fontFamily: HMK_V2_FONT, fontSize: 23, fontWeight: 800, color: "#FDE68A", marginBottom: 12 }}>
          ۳ تمرینِ فریکشن مکسینگ
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {items.map((item, idx) => {
            const active = frame >= item.start;
            const pop = active
              ? spring({ frame: frame - item.start, fps, config: { damping: 14, stiffness: 220 } })
              : 0;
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

export const ReelFrictionMaxxing_60s: React.FC = () => {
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

      <EndlessScrollVoidProp />
      <DopamineBaselineCurveProp />
      <FrictionActionChecklistProp />

      {frame >= 220 && frame <= 345 && (
        <HmkKineticCallout
          title="آرامش یا خلأ؟"
          subtitle="چرا اسکرول حالِ ما رو بهتر نمی‌کنه"
          placement="upper-left"
          topPx={470}
          accentColor="#EF4444"
          startFrame={220}
          endFrame={345}
        />
      )}

      {frame >= 1170 && frame <= 1335 && (
        <HmkKineticCallout
          title="FRICTION MAXXING"
          subtitle="اصطکاکِ سالم = بازگشتِ طعمِ زندگی"
          placement="upper-left"
          topPx={245}
          accentColor="#FBBF24"
          startFrame={1170}
          endFrame={1335}
        />
      )}

      {frame >= 1660 && frame <= 1770 && (
        <HmkKineticCallout
          title="عددِ ۷ رو کامنت کن"
          subtitle="چک‌لیستِ ۷ روزه فریکشن مکسینگ"
          placement="upper-left"
          topPx={255}
          accentColor="#FBBF24"
          startFrame={1660}
          endFrame={1770}
        />
      )}

      <HmkTherapeuticRescuer
        question="اگر همه‌چیز بدونِ زحمت آماده باشه، مغزت از کجا بفهمه که این لحظه واقعاً ارزشمنده؟"
        startFrame={870}
        endFrame={1160}
        badgeLabel="سوالِ رهایی"
      />

      <HmkCaptionTrack cues={CAPTION_CUES} audioEnvelope={envData} />

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 4,
          width: `${(frame / FRICTION_TOTAL_FRAMES) * 100}%`,
          backgroundColor: "rgba(251, 191, 36, 0.55)",
        }}
      />
    </AbsoluteFill>
  );
};

export const ReelFrictionMaxxingRoot: React.FC = () => {
  return (
    <Composition
      id="Reel-FrictionMaxxing-60s"
      component={ReelFrictionMaxxing_60s}
      durationInFrames={FRICTION_TOTAL_FRAMES}
      fps={FRICTION_FPS}
      width={1080}
      height={1920}
    />
  );
};

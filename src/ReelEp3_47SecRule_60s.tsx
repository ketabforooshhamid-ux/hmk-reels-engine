import React from "react";
import { AbsoluteFill, Composition, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkKineticCallout } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep3_47sec_audio_envelope.json";

export const EP3_47SEC_FPS = 30;
export const EP3_47SEC_TOTAL_FRAMES = 1520;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 150),
  NARRATIVE_CAMERA.claustrophobicPressure(150, 840),
  NARRATIVE_CAMERA.explainingPan(840, 980),
  NARRATIVE_CAMERA.clarityRelease(980, EP3_47SEC_TOTAL_FRAMES),
];

// [L-015] Actor wrapped at left=140, top=233, scale=0.78 -> dead-center x=540, feet at y=1035 in floor circle, head top at y=614
const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 150, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: -10, handPose: "temple" },
  { frame: 340, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "closed" },
  { frame: 740, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 8, handPose: "open" },
  { frame: 980, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 1380, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach" },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 1.46, text: "اون عدد چهل‌وهفت ثانیه‌ست!" },
  { startSec: 1.82, endSec: 4.53, text: "مغزِ تو الان کمتر از یه دقیقه روی یه صفحه دووم میاره." },
  { startSec: 4.87, endSec: 8.53, text: "وسطِ یه کارِ مهمی، یه نوتیفیکیشنِ کوچیک میاد و می‌گی یه ثانیه چک کنم؛" },
  { startSec: 8.85, endSec: 11.38, text: "بعد می‌بینی نیم ساعت گذشته و یادت نیست چی کار می‌کردی!" },
  { startSec: 11.98, endSec: 18.34, text: "پژوهشِ گلوریا مارک نشون می‌ده تمرکزِ ما از دو و نیم دقیقه در ۲۰۰۴، سقوط کرده به ۴۷ ثانیه!" },
  { startSec: 18.65, endSec: 24.11, text: "بدترش اینه که طبقِ تحقیقِ سوفی لروی، بعد از هر حواس‌پرتی ۲۳ دقیقه طول می‌کشه مغزت برگرده." },
  { startSec: 24.54, endSec: 27.76, text: "با روزی ۹۶ بار چک کردنِ گوشی، کلِ روزت دود می‌شه!" },
  { startSec: 28.02, endSec: 31.94, text: "حالا از خودت بپرس: کدوم نوتیفیکیشن ارزشِ ۲۳ دقیقه از عمرت رو داره؟" },
  { startSec: 32.29, endSec: 33.17, text: "سه تا کار بکن:" },
  { startSec: 33.42, endSec: 36.52, text: "یک، نوتیفیکیشن‌ها رو ببند تا ۲۰٪ کمتر گوشی برداری؛" },
  { startSec: 36.89, endSec: 39.01, text: "دو، موقعِ کار گوشی رو بذار یه اتاقِ دیگه؛" },
  { startSec: 39.28, endSec: 41.4, text: "سه، قبلِ هر اپ ۵ ثانیه مکث کن." },
  { startSec: 41.71, endSec: 45.35, text: "اگر برات جالب بود یه سر به پیجم بزن، یا اگر می‌خوای گُمم نکنی فالو کن." },
  { startSec: 45.95, endSec: 50.38, text: "حالا اینا رو ولش کن... می‌دونی الان رکوردِ تمرکزِ مغزت دقیقاً چند ثانیه شده؟" },
];

// Perimeter Prop 1 (y: 230..490, strictly above actor head y=614)
const AttentionCollapseChartProp: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 340 || frame > 830) return null;

  const opacity = Math.min(
    interpolate(frame, [340, 360], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [810, 830], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const curveProgress = interpolate(frame, [360, 600], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const showRecoveryBadge = frame >= 560;

  return (
    <div dir="rtl" style={{ position: "absolute", top: 230, left: 70, width: 940, opacity, pointerEvents: "none" }}>
      <div
        style={{
          padding: "18px 24px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.88)",
          border: "1.5px solid rgba(239, 68, 68, 0.55)",
          boxShadow: "0 18px 42px rgba(0, 0, 0, 0.55)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontFamily: HMK_V2_FONT, fontSize: 22, fontWeight: 800, color: "#F8FAFC" }}>
            سقوطِ زمانِ تمرکز روی یک صفحه (Gloria Mark)
          </span>
          <span style={{ fontFamily: HMK_V2_FONT, fontSize: 20, fontWeight: 800, color: "#EF4444" }}>
            ۱۵۰ ثانیه ➔ ۴۷ ثانیه
          </span>
        </div>

        <svg width="890" height="128" viewBox="0 0 890 128">
          <line x1="30" y1="26" x2="860" y2="26" stroke="rgba(148,163,184,0.2)" strokeDasharray="5 5" strokeWidth="1.5" />
          <line x1="30" y1="68" x2="860" y2="68" stroke="rgba(148,163,184,0.2)" strokeDasharray="5 5" strokeWidth="1.5" />
          <line x1="30" y1="108" x2="860" y2="108" stroke="rgba(148,163,184,0.2)" strokeDasharray="5 5" strokeWidth="1.5" />

          <path
            d="M 45 26 C 220 26, 360 66, 460 68 C 580 70, 700 105, 840 108"
            fill="none"
            stroke="rgba(148,163,184,0.2)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 45 26 C 220 26, 360 66, 460 68 C 580 70, 700 105, 840 108"
            fill="none"
            stroke="#EF4444"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="860"
            strokeDashoffset={860 * (1 - curveProgress)}
          />

          <circle cx="45" cy="26" r="7" fill="#FDE68A" />
          <text x="58" y="20" fill="#FDE68A" fontSize="16" fontFamily={HMK_V2_FONT} fontWeight="700">۲۰۰۴: ۲.۵ دقیقه</text>

          <circle cx="460" cy="68" r="7" fill="#F59E0B" />
          <text x="460" y="54" fill="#F59E0B" fontSize="16" fontFamily={HMK_V2_FONT} fontWeight="700" textAnchor="middle">۲۰۱۲: ۷۵ ثانیه</text>

          <circle cx="840" cy="108" r="8" fill="#EF4444" />
          <text x="824" y="96" fill="#FCA5A5" fontSize="18" fontFamily={HMK_V2_FONT} fontWeight="800" textAnchor="end">۲۰۲۰: ۴۷ ثانیه</text>
        </svg>

        {showRecoveryBadge && (
          <div
            style={{
              marginTop: 8,
              padding: "8px 14px",
              borderRadius: 12,
              backgroundColor: "rgba(245, 158, 11, 0.14)",
              border: "1px solid rgba(245, 158, 11, 0.45)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontFamily: HMK_V2_FONT, fontSize: 18, fontWeight: 700, color: "#FDE68A" }}>
              زمانِ بازیابیِ مغز بعد از هر حواس‌پرتی (Sophie Leroy): ۲۳ دقیقه
            </span>
            <span style={{ fontFamily: HMK_V2_FONT, fontSize: 18, fontWeight: 800, color: "#FCA5A5" }}>
              ۹۶ بار چک گوشی / روز
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

// Perimeter Prop 2 (y: 230..500, strictly above actor head y=614)
const FocusShieldChecklistProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 975 || frame > 1250) return null;

  const opacity = Math.min(
    interpolate(frame, [975, 995], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [1230, 1250], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const items = [
    { label: "بستن نوتیفیکیشن‌های غیرضروری (۲۰٪- چک گوشی)", start: 1000 },
    { label: "گذاشتن گوشی در اتاقِ دیگر هنگامِ کار", start: 1105 },
    { label: "مکثِ ۵ ثانیه‌ای قبل از باز کردنِ هر اپ", start: 1175 },
  ];

  return (
    <div dir="rtl" style={{ position: "absolute", top: 230, left: 70, width: 610, opacity, pointerEvents: "none" }}>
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
          ۳ گامِ بازپس‌گیریِ تمرکز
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

export const ReelEp3_47SecRule_60s: React.FC = () => {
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

      <AttentionCollapseChartProp />
      <FocusShieldChecklistProp />

      {frame >= 1255 && frame <= 1375 && (
        <HmkKineticCallout
          title="یه سر به پیجم بزن"
          subtitle="اگر می‌خوای گُمم نکنی فالو کن"
          placement="upper-left"
          topPx={235}
          accentColor="#FBBF24"
          startFrame={1255}
          endFrame={1375}
        />
      )}

      {frame >= 1380 && frame <= 1515 && (
        <HmkKineticCallout
          title="رکوردِ تمرکزت چند ثانیه شده؟"
          subtitle="حالا اینا رو ولش کن..."
          placement="upper-left"
          topPx={235}
          accentColor="#F59E0B"
          startFrame={1380}
          endFrame={1515}
        />
      )}

      <HmkTherapeuticRescuer
        question="کدوم نوتیفیکیشن تویِ گوشیت ارزشِ ۲۳ دقیقه از عمرت رو داره؟"
        startFrame={840}
        endFrame={965}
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
          width: `${(frame / EP3_47SEC_TOTAL_FRAMES) * 100}%`,
          backgroundColor: "rgba(251, 191, 36, 0.55)",
        }}
      />
    </AbsoluteFill>
  );
};

export const ReelEp347SecRuleRoot: React.FC = () => {
  return (
    <Composition
      id="Reel-Ep3-47SecRule-60s"
      component={ReelEp3_47SecRule_60s}
      durationInFrames={EP3_47SEC_TOTAL_FRAMES}
      fps={EP3_47SEC_FPS}
      width={1080}
      height={1920}
    />
  );
};

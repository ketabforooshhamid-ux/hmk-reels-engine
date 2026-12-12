import React from "react";
import { AbsoluteFill, Composition, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkKineticCallout } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep13_effort_illusion_audio_envelope.json";

export const EP13_ILLUSION_FPS = 30;
export const EP13_ILLUSION_TOTAL_FRAMES = 1470;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 100),
  NARRATIVE_CAMERA.claustrophobicPressure(100, 575),
  NARRATIVE_CAMERA.explainingPan(575, 1175),
  NARRATIVE_CAMERA.clarityRelease(1175, EP13_ILLUSION_TOTAL_FRAMES),
];

// [L-015] Actor wrapped at left=140, top=233, scale=0.78 -> dead-center x=540, feet at y=1035 in floor circle, head top at y=614
const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "closed" },
  { frame: 50, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: -8, handPose: "closed" },
  { frame: 104, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 8, handPose: "closed" },
  { frame: 310, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 574, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "closed" },
  { frame: 584, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach" },
  { frame: 730, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: -14, handPose: "open" },
  { frame: 768, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 769, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "closed" },
  { frame: 778, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach" },
  { frame: 960, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: -14, handPose: "open" },
  { frame: 998, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 1008, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "closed" },
  { frame: 1018, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach" },
  { frame: 1128, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: -14, handPose: "open" },
  { frame: 1165, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 1305, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach" },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.14, endSec: 3.11, text: "تو خسته نیستی؛ داری باجِ توهمِ تلاش رو می‌دی!" },
  { startSec: 3.47, endSec: 9.92, text: "نشخوارِ فکری همون انرژیِ مغزته که توی دندهٔ خلاص می‌سوزه و تهش فقط برات حسِ پوچی می‌سازه!" },
  { startSec: 10.33, endSec: 15.4, text: "تحقیقاتِ علومِ اعصاب نشون می‌ده مغز برای فکرِ تکراری هم اندازهٔ کارِ سخت هزینه می‌ده؛" },
  { startSec: 15.75, endSec: 19.08, text: "اما وقتی خروجیِ واقعی نبینه، پاداش قطع می‌شه و بی‌انگیزه می‌شی." },
  { startSec: 19.46, endSec: 25.69, text: "موردِ اول: تستِ خروجی بذار؛ بعد از پنج دقیقه فکر، بپرس چه اقدامِ ملموسی ساختی؟" },
  { startSec: 25.95, endSec: 33.33, text: "موردِ دوم: فکرِ تکراری رو روی کاغذ بنویس تا از مدارِ مغزت بیاد بیرون." },
  { startSec: 33.92, endSec: 38.84, text: "موردِ سوم: همین الان یه کارِ سختِ کوتاه رو تموم کن تا مغزت پاداش بگیره." },
  { startSec: 39.18, endSec: 43.07, text: "اینجوری به جای دنده خلاص و حسِ پوچی، می‌افتی روی پیشرفتِ واقعی." },
  { startSec: 43.49, endSec: 48.58, text: "اگر برات جالب بود یه سر به پیجم بزن یا اگر می‌خوای گمم نکنی فالو کن؛ چون یادت نره..." },
];

interface PopItemDef {
  id: number;
  badge: string;
  title: string;
  subtitle: string;
  shortLabel: string;
  popStart: number;
  holdEnd: number;
  dockEnd: number;
}

const POP_ITEMS: PopItemDef[] = [
  {
    id: 1,
    badge: "موردِ ۱ از ۳",
    title: "تستِ خروجی: چه اقدامِ ملموسی ساختی؟",
    subtitle: "بعد از ۵ دقیقه فکر، فقط خروجیِ واقعی حسابه",
    shortLabel: "۱. تستِ خروجی بعد از ۵ دقیقه",
    popStart: 584,
    holdEnd: 730,
    dockEnd: 766,
  },
  {
    id: 2,
    badge: "موردِ ۲ از ۳",
    title: "تخلیهٔ فکرِ تکراری روی کاغذ",
    subtitle: "خروجِ نشخوار از مدارِ دنده خلاصِ مغز",
    shortLabel: "۲. تخلیهٔ فکر روی کاغذ",
    popStart: 778,
    holdEnd: 960,
    dockEnd: 996,
  },
  {
    id: 3,
    badge: "موردِ ۳ از ۳",
    title: "تکمیلِ یک کارِ سختِ کوتاه همین الان",
    subtitle: "بازگرداندنِ پاداشِ واقعی به مغز",
    shortLabel: "۳. تکمیلِ کارِ سختِ کوتاه",
    popStart: 1018,
    holdEnd: 1128,
    dockEnd: 1162,
  },
];

function getIllusionOfLifeActorTransform(frame: number): string {
  let sx = 1;
  let sy = 1;
  let tx = 0;
  let ty = 0;
  let rot = 0;

  const hookBeats = [8, 50, 104, 195];
  for (const b of hookBeats) {
    if (frame >= b && frame < b + 16) {
      const t = frame - b;
      const pulse = Math.sin((t / 16) * Math.PI);
      sy += 0.035 * pulse;
      sx -= 0.025 * pulse;
      ty -= 6 * pulse;
    }
  }

  for (const item of POP_ITEMS) {
    const antStart = item.popStart - 10;
    if (frame >= antStart && frame <= item.dockEnd + 14) {
      if (frame < item.popStart) {
        const p = interpolate(frame, [antStart, item.popStart], [0, 1], {
          easing: Easing.inOut(Easing.quad),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        sx = 1 + 0.055 * p;
        sy = 1 - 0.065 * p;
        ty = 12 * p;
        tx = 8 * p;
        rot = 2.2 * p;
      } else if (frame < item.popStart + 22) {
        const t = frame - item.popStart;
        const p = interpolate(t, [0, 8, 22], [0, 1, 0.35], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        sx = 1 - 0.05 * p;
        sy = 1 + 0.075 * p;
        ty = -14 * p;
        rot = -1.5 * p;
      } else if (frame < item.holdEnd) {
        const breath = Math.sin((frame - item.popStart) * 0.14);
        sx = 1 + 0.01 * breath;
        sy = 1 - 0.01 * breath;
        ty = -4 + 2 * breath;
      } else if (frame < item.dockEnd) {
        const p = interpolate(frame, [item.holdEnd, (item.holdEnd + item.dockEnd) / 2, item.dockEnd], [0, 1, 0.55], {
          easing: Easing.inOut(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        tx = -16 * p;
        ty = 4 * p;
        rot = -2.4 * p;
        sx = 1 + 0.03 * p;
        sy = 1 - 0.03 * p;
      } else {
        const t = frame - item.dockEnd;
        const decay = Math.exp(-t * 0.28) * Math.cos(t * 0.65);
        tx = -9 * decay;
        rot = -1.4 * decay;
        sy = 1 + 0.025 * decay;
        sx = 1 - 0.02 * decay;
      }
      break;
    }
  }

  return `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
}

const AggressiveHookCascadeProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 4 || frame > 305) return null;

  const opacity = Math.min(
    interpolate(frame, [4, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [285, 305], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const beats = [
    { start: 4, badge: "ثانیه ۱ • شوک", text: "تو خسته نیستی؛ فریبِ مغزته!", color: "#EF4444" },
    { start: 50, badge: "ثانیه ۳ • ضربه", text: "داری باجِ «توهمِ تلاش» رو می‌دی!", color: "#F97316" },
    { start: 104, badge: "ثانیه ۵ • تله", text: "نشخوار = سوختنِ انرژی در دنده خلاص", color: "#F59E0B" },
    { start: 195, badge: "ثانیه ۷ • نتیجه", text: "خروجیِ صفر + حسِ پوچیِ مطلق!", color: "#FBBF24" },
  ];

  let activeBeat = beats[0];
  for (const b of beats) {
    if (frame >= b.start) activeBeat = b;
  }
  const pop = spring({ frame: frame - activeBeat.start, fps, config: { damping: 12, stiffness: 270 } });

  return (
    <div dir="rtl" style={{ position: "absolute", top: 230, left: 70, width: 940, opacity, pointerEvents: "none" }}>
      <div
        style={{
          padding: "18px 26px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.92)",
          border: `2px solid ${activeBeat.color}`,
          boxShadow: "0 18px 44px rgba(0, 0, 0, 0.62)",
          transform: `scale(${0.94 + pop * 0.06})`,
        }}
      >
        <div style={{ display: "inline-block", padding: "4px 12px", borderRadius: 8, backgroundColor: activeBeat.color, color: "#0F172A", fontFamily: HMK_V2_FONT, fontSize: 17, fontWeight: 900, marginBottom: 10 }}>
          {activeBeat.badge}
        </div>
        <div style={{ fontFamily: HMK_V2_FONT, fontSize: 30, fontWeight: 900, color: "#F8FAFC", lineHeight: 1.35 }}>
          {activeBeat.text}
        </div>
      </div>
    </div>
  );
};

const EffortIllusionScienceProp: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 305 || frame > 574) return null;

  const opacity = Math.min(
    interpolate(frame, [305, 322], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [556, 574], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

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
        <div style={{ fontFamily: HMK_V2_FONT, fontSize: 22, fontWeight: 800, color: "#FDE68A", marginBottom: 10 }}>
          چرا نشخوار بدون نتیجه خسته‌ت می‌کنه؟
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          <div style={{ flex: 1, padding: "12px 16px", borderRadius: 12, backgroundColor: "rgba(239, 68, 68, 0.16)", border: "1px solid rgba(239, 68, 68, 0.5)" }}>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 18, fontWeight: 800, color: "#FCA5A5", marginBottom: 4 }}>هزینهٔ متابولیک بالا ✗</div>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 16, color: "#E2E8F0" }}>فکرِ تکراری = مصرفِ واقعیِ انرژی</div>
          </div>
          <div style={{ flex: 1, padding: "12px 16px", borderRadius: 12, backgroundColor: "rgba(251, 191, 36, 0.16)", border: "1px solid rgba(251, 191, 36, 0.55)" }}>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 18, fontWeight: 800, color: "#FDE68A", marginBottom: 4 }}>خروجی صفر = قطعِ پاداش</div>
            <div style={{ fontFamily: HMK_V2_FONT, fontSize: 16, color: "#F8FAFC" }}>مغز پاداش نمی‌بینه ← بی‌انگیزگی</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PopOutAndCornerDockProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 574 || frame > 1185) return null;

  const boxOpacity = Math.min(
    interpolate(frame, [574, 590], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [1168, 1185], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  let cornerSwell = 0;
  for (const item of POP_ITEMS) {
    if (frame >= item.dockEnd - 6 && frame <= item.dockEnd + 16) {
      const s = spring({ frame: frame - (item.dockEnd - 6), fps, config: { damping: 11, stiffness: 260 } });
      cornerSwell = Math.max(cornerSwell, Math.sin(Math.min(1, s) * Math.PI) * 0.06);
    }
  }

  return (
    <>
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: 230,
          left: 50,
          width: 470,
          opacity: boxOpacity,
          transform: `scale(${(1 + cornerSwell).toFixed(3)})`,
          transformOrigin: "top left",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            padding: "14px 18px",
            borderRadius: 18,
            backgroundColor: "rgba(15, 23, 42, 0.9)",
            border: "1.5px solid rgba(251, 191, 36, 0.55)",
            boxShadow: "0 14px 36px rgba(0, 0, 0, 0.55)",
          }}
        >
          <div style={{ fontFamily: HMK_V2_FONT, fontSize: 19, fontWeight: 900, color: "#FDE68A", marginBottom: 10 }}>
            خروج از دنده خلاصِ مغز:
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {POP_ITEMS.map((item) => {
              const docked = frame >= item.dockEnd;
              const isFlying = frame >= item.popStart && frame < item.dockEnd;
              const dockPop = docked ? spring({ frame: frame - item.dockEnd, fps, config: { damping: 14, stiffness: 240 } }) : 0;
              return (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "8px 12px",
                    borderRadius: 10,
                    backgroundColor: docked ? "rgba(251, 191, 36, 0.16)" : "rgba(148, 163, 184, 0.08)",
                    border: `1px solid ${docked ? "rgba(251, 191, 36, 0.55)" : isFlying ? "rgba(251, 191, 36, 0.35)" : "rgba(148, 163, 184, 0.2)"}`,
                    opacity: docked ? 1 : isFlying ? 0.55 : 0.35,
                    transform: docked ? `scale(${0.96 + dockPop * 0.04})` : "scale(0.96)",
                  }}
                >
                  <span style={{ fontFamily: HMK_V2_FONT, fontSize: 17, fontWeight: 900, color: docked ? "#FBBF24" : "#64748B" }}>
                    {docked ? "✓" : "•"}
                  </span>
                  <span style={{ fontFamily: HMK_V2_FONT, fontSize: 17, fontWeight: 700, color: "#F8FAFC" }}>
                    {item.shortLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {POP_ITEMS.map((item) => {
        if (frame < item.popStart || frame > item.dockEnd) return null;
        const isPoppingIn = frame < item.popStart + 18;
        const isDocking = frame >= item.holdEnd;
        const popIn = spring({
          frame: frame - item.popStart,
          fps,
          config: { damping: 12, stiffness: 220 },
        });
        const dockProgress = isDocking
          ? interpolate(frame, [item.holdEnd, item.dockEnd], [0, 1], {
              easing: Easing.inOut(Easing.cubic),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          : 0;

        const arcY = isDocking ? -48 * Math.sin(dockProgress * Math.PI) : 0;
        const targetCornerTop = 275 + (item.id - 1) * 46;
        const left = interpolate(dockProgress, [0, 1], [90, 55]);
        const top = interpolate(dockProgress, [0, 1], [275, targetCornerTop]) + arcY;
        const scale = isPoppingIn
          ? interpolate(popIn, [0, 1], [0.42, 1.0])
          : interpolate(dockProgress, [0, 1], [1.0, 0.44]);
        const opacity = isDocking
          ? interpolate(dockProgress, [0, 0.78, 1], [1, 0.9, 0])
          : interpolate(popIn, [0, 0.3], [0, 1], { extrapolateRight: "clamp" });

        return (
          <div
            key={`pop-${item.id}`}
            dir="rtl"
            style={{
              position: "absolute",
              top,
              left,
              width: 900,
              opacity,
              transform: `scale(${scale.toFixed(3)})`,
              transformOrigin: "top left",
              pointerEvents: "none",
              zIndex: 20,
            }}
          >
            <div
              style={{
                padding: "26px 32px",
                borderRadius: 24,
                backgroundColor: "rgba(15, 23, 42, 0.96)",
                border: "2.5px solid #FBBF24",
                boxShadow: "0 24px 60px rgba(0, 0, 0, 0.72), 0 0 32px rgba(251, 191, 36, 0.25)",
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  padding: "5px 14px",
                  borderRadius: 10,
                  backgroundColor: "#FBBF24",
                  color: "#0F172A",
                  fontFamily: HMK_V2_FONT,
                  fontSize: 19,
                  fontWeight: 900,
                  marginBottom: 12,
                }}
              >
                {item.badge}
              </div>
              <div style={{ fontFamily: HMK_V2_FONT, fontSize: 34, fontWeight: 900, color: "#F8FAFC", lineHeight: 1.32, marginBottom: 8 }}>
                {item.title}
              </div>
              <div style={{ fontFamily: HMK_V2_FONT, fontSize: 22, fontWeight: 700, color: "#FDE68A" }}>
                {item.subtitle}
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

export const ReelEp13_EffortIllusion_60s: React.FC = () => {
  const frame = useCurrentFrame();
  const actorTransform = getIllusionOfLifeActorTransform(frame);

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraMode="gentle_drift"
        cameraCuts={CAMERA_CUTS}
        actorKeyframes={ACTOR_KEYFRAMES}
      >
        <div
          style={{
            position: "absolute",
            left: 140,
            top: 233,
            width: 800,
            height: 1020,
            transform: actorTransform,
            transformOrigin: "50% 88%",
          }}
        >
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
      <EffortIllusionScienceProp />
      <PopOutAndCornerDockProp />

      {frame >= 1185 && frame <= 1300 && (
        <HmkKineticCallout
          title="پیشرفتِ واقعی ← جایگزینِ دنده خلاص"
          subtitle="وقتی اقدام ملموس بسازی، دیگه حسِ پوچی سراغت نمیاد"
          placement="upper-left"
          topPx={235}
          accentColor="#FBBF24"
          startFrame={1185}
          endFrame={1300}
        />
      )}

      {frame >= 1305 && frame <= 1465 && (
        <HmkKineticCallout
          title="گمم نکنی ← فالو کن"
          subtitle="چون یادت نره؛ تو خسته نیستی..."
          placement="upper-left"
          topPx={235}
          accentColor="#EF4444"
          startFrame={1305}
          endFrame={1465}
        />
      )}

      <HmkTherapeuticRescuer
        question="همین الان کدوم فکرِ تکراریِ تو رو می‌تونی تبدیل به یک اقدامِ ۵ دقیقه‌ای کنی؟"
        startFrame={1195}
        endFrame={1295}
        badgeLabel="خروج از دنده خلاص"
        top={230}
      />

      <HmkCaptionTrack cues={CAPTION_CUES} audioEnvelope={envData} />

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 4,
          width: `${(frame / EP13_ILLUSION_TOTAL_FRAMES) * 100}%`,
          backgroundColor: "rgba(251, 191, 36, 0.55)",
        }}
      />
    </AbsoluteFill>
  );
};

export const ReelEp13EffortIllusionRoot: React.FC = () => {
  return (
    <Composition
      id="Reel-Ep13-EffortIllusion-60s"
      component={ReelEp13_EffortIllusion_60s}
      durationInFrames={EP13_ILLUSION_TOTAL_FRAMES}
      fps={EP13_ILLUSION_FPS}
      width={1080}
      height={1920}
    />
  );
};

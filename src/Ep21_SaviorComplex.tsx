import React from "react";
import { AbsoluteFill, Composition, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkBrandBadgeV2 } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep21_savior_env.json";

export const EP21_FPS = 30;
export const EP21_TOTAL_FRAMES = 2392;

const f = (sec: number) => Math.round(sec * EP21_FPS);

export const EP21_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.03, endSec: 2.27, text: "آدم‌هایِ بیش‌ازحد مهربون،", emphasis: true },
  { startSec: 2.67, endSec: 5.4, text: "یه تلهٔ پنهون دارن که بهت نمی‌گن.", emphasis: true },
  { startSec: 5.97, endSec: 7.8, text: "اونا عاشقِ تو نیستن؛" },
  { startSec: 8.23, endSec: 14.87, text: "معتادِ نجات‌دادن و تعمیرکردنِ آدمان و به ترس از تنهایی باج می‌دن.", emphasis: true },
  { startSec: 15.5, endSec: 21.23, text: "تا یه نفر زخم‌خورده و به‌هم‌ریخته می‌بینن، مغزشون قفل می‌کنه رو تعمیرش." },
  { startSec: 21.83, endSec: 24.1, text: "اسمِ این رفتار دلسوزی نیست؛", emphasis: true },
  { startSec: 24.53, endSec: 27.03, text: "ترس از بی‌ارزش شدن تو رابطه‌ست.", emphasis: true },
  { startSec: 27.6, endSec: 32.93, text: "مغز یاد گرفته اگه بقیه به تو محتاج نباشن، پس دوستت ندارن." },
  { startSec: 33.63, endSec: 37.67, text: "سه تا نشونهٔ این باج‌دهی رو همین الان تو خودت چک کن." },
  { startSec: 38.3, endSec: 41.47, text: "اولش، جذب شدن به آدم‌هایِ آسیب‌دیده؛", emphasis: true },
  { startSec: 41.93, endSec: 45.1, text: "تا یکی آرومه و سالمه، برات جذاب نیست." },
  { startSec: 45.63, endSec: 48.77, text: "دومش، اضطراب وقتی کمکی ازت نخوان؛", emphasis: true },
  { startSec: 49.2, endSec: 53.03, text: "تا نتونی نقشِ مشاور بازی کنی، حس می‌کنی اضافی‌ای." },
  { startSec: 53.67, endSec: 56.23, text: "سومش، خستگیِ وسطِ شلوغی؛", emphasis: true },
  { startSec: 56.73, endSec: 60.9, text: "همه رو تعمیر می‌کنی، اما وقتی خودت می‌شکنی هیشکی نیست." },
  { startSec: 61.53, endSec: 67.63, text: "عشقِ واقعی جایی شروع می‌شه که دوست داشتنت ربطی به نجات‌دادن نداشته باشه.", emphasis: true },
  { startSec: 68.23, endSec: 71.6, text: "تو الان داری کی رو به قیمتِ خودت تعمیر می‌کنی؟", emphasis: true },
  { startSec: 72.33, endSec: 79.71, text: "اگه برات جالب بود یه سر به پیجم بزن یا فالو کن؛ چون یادت نره..." },
];

const EP21_NARRATIVE_CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, f(21.5)),
  NARRATIVE_CAMERA.claustrophobicPressure(f(21.5), f(33.4)),
  NARRATIVE_CAMERA.explainingPan(f(33.4), f(61.2)),
  NARRATIVE_CAMERA.clarityRelease(f(61.2), EP21_TOTAL_FRAMES),
];

// Character moves across the screen so heart light illuminates the dark gray room & HUD elements
const EP21_ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "closed", heartGlow: 1.0 },
  { frame: f(8.23), emotion: "anxious", stageX: 0, stageY: 0, facingDeg: -8, handPose: "temple", heartGlow: 1.0 },
  { frame: f(21.83), emotion: "explaining", stageX: -145, stageY: -8, facingDeg: 14, handPose: "open", heartGlow: 1.0 },
  { frame: f(33.63), emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.96 },
  { frame: f(38.3), emotion: "clarity", stageX: 150, stageY: 0, facingDeg: -14, handPose: "reach", heartGlow: 1.0 },
  { frame: f(45.63), emotion: "clarity", stageX: -150, stageY: 0, facingDeg: 14, handPose: "reach", heartGlow: 1.0 },
  { frame: f(53.67), emotion: "clarity", stageX: 150, stageY: 0, facingDeg: -14, handPose: "reach", heartGlow: 1.0 },
  { frame: f(61.53), emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach", heartGlow: 1.0 },
  { frame: f(72.33), emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.95 },
];

function getInterpolatedStagePos(frame: number): { x: number; y: number; color: string } {
  let x = 0;
  let y = 0;
  for (let i = 0; i < EP21_ACTOR_KEYFRAMES.length - 1; i++) {
    const a = EP21_ACTOR_KEYFRAMES[i];
    const b = EP21_ACTOR_KEYFRAMES[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const p = interpolate(frame, [a.frame, b.frame], [0, 1], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      x = interpolate(p, [0, 1], [a.stageX ?? 0, b.stageX ?? 0]);
      y = interpolate(p, [0, 1], [a.stageY ?? 0, b.stageY ?? 0]);
      break;
    }
  }
  const color = frame < f(21.83) ? "239, 68, 68" : frame < f(38.3) ? "245, 158, 11" : "251, 191, 36";
  return { x, y, color };
}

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
    badge: "نشونهٔ ۱ از ۳",
    title: "جذب به آدم‌هایِ آسیب‌دیده",
    subtitle: "تا یکی آرومه و سالمه، برات جذاب نیست",
    shortLabel: "۱. جذب به آسیب‌دیده‌ها",
    popStart: f(38.2),
    holdEnd: f(44.6),
    dockEnd: f(45.5),
  },
  {
    id: 2,
    badge: "نشونهٔ ۲ از ۳",
    title: "اضطرابِ بی‌مشتری موندن",
    subtitle: "تا نتونی نقشِ مشاور بازی کنی، حس می‌کنی اضافی‌ای",
    shortLabel: "۲. اضطرابِ مشاور نبودن",
    popStart: f(45.6),
    holdEnd: f(52.5),
    dockEnd: f(53.5),
  },
  {
    id: 3,
    badge: "نشونهٔ ۳ از ۳",
    title: "خستگیِ وسطِ شلوغی",
    subtitle: "همه رو تعمیر می‌کنی، اما وقتی خودت می‌شکنی هیشکی نیست",
    shortLabel: "۳. خستگیِ وسطِ شلوغی",
    popStart: f(53.6),
    holdEnd: f(60.2),
    dockEnd: f(61.2),
  },
];

const CentralBoldHook: React.FC<{ frame: number }> = ({ frame }) => {
  const start = f(0.03);
  const end = f(21.23);
  if (frame < start || frame > end) return null;
  const opacity = interpolate(frame, [start, start + 10, end - 10, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(frame, [start, start + 12], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        top: 235,
        left: 90,
        width: 900,
        padding: "22px 28px",
        borderRadius: 24,
        background: "rgba(18, 21, 28, 0.88)",
        border: "2px solid rgba(239, 68, 68, 0.72)",
        boxShadow: "0 20px 50px rgba(239, 68, 68, 0.22)",
        opacity,
        transform: `scale(${scale})`,
        direction: "rtl",
        textAlign: "center",
        fontFamily: HMK_V2_FONT,
        pointerEvents: "none",
      }}
    >
      <div style={{ fontSize: 38, fontWeight: 900, color: "#F8FAFC", marginBottom: 6 }}>
        تلهٔ <span style={{ color: "#EF4444" }}>باج‌دهی</span> به ناجی‌بازی
      </div>
      <div style={{ fontSize: 24, fontWeight: 600, color: "#CBD5E1" }}>
        مهربونی نیست؛ اعتیاد به تعمیرکردنِ آدم‌هاست
      </div>
    </div>
  );
};

const ReframeIlluminatedCard: React.FC<{ frame: number; heartX: number; heartY: number }> = ({
  frame,
  heartX,
  heartY,
}) => {
  const start = f(21.83);
  const end = f(32.93);
  if (frame < start || frame > end) return null;
  const opacity = interpolate(frame, [start, start + 10, end - 10, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dist = Math.hypot(heartX - 310, heartY - 400);
  const glowStrength = Math.max(0.25, Math.min(1, 1 - (dist - 200) / 500));
  return (
    <div
      style={{
        position: "absolute",
        top: 290,
        left: 70,
        width: 490,
        padding: "22px 26px",
        borderRadius: 22,
        background: "rgba(17, 20, 27, 0.9)",
        border: `2px solid rgba(245, 158, 11, ${0.4 + 0.55 * glowStrength})`,
        boxShadow: `0 18px 45px rgba(245, 158, 11, ${0.15 + 0.25 * glowStrength})`,
        opacity,
        direction: "rtl",
        textAlign: "right",
        fontFamily: HMK_V2_FONT,
        pointerEvents: "none",
      }}
    >
      <div style={{ fontSize: 30, fontWeight: 900, color: "#FBBF24", marginBottom: 8 }}>
        ترس از بی‌ارزش شدن
      </div>
      <div style={{ fontSize: 22, fontWeight: 500, color: "#E2E8F0", lineHeight: 1.45 }}>
        فکر می‌کنی اگه محتاجت نباشن، دوستت ندارن.
      </div>
    </div>
  );
};

const PopOutAndCornerDockChecklist: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const boxShowStart = f(33.63);
  const boxHideEnd = f(61.4);
  if (frame < boxShowStart || frame > boxHideEnd) return null;

  const boxOpacity = interpolate(frame, [boxShowStart, boxShowStart + 10, boxHideEnd - 10, boxHideEnd], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activeItem = POP_ITEMS.find((it) => frame >= it.popStart && frame <= it.dockEnd);
  const isPopped = Boolean(activeItem);

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 205,
          right: 56,
          width: 430,
          padding: "16px 20px",
          borderRadius: 20,
          background: "rgba(14, 17, 23, 0.9)",
          border: isPopped ? "2px solid rgba(251, 191, 36, 0.85)" : "1.5px solid rgba(148, 163, 184, 0.28)",
          boxShadow: isPopped ? "0 14px 36px rgba(251, 191, 36, 0.22)" : "0 10px 26px rgba(0, 0, 0, 0.5)",
          transform: `scale(${isPopped ? 1.05 : 1.0})`,
          transformOrigin: "top right",
          opacity: boxOpacity,
          direction: "rtl",
          fontFamily: HMK_V2_FONT,
        }}
      >
        <div style={{ fontSize: 21, fontWeight: 800, color: "#FBBF24", marginBottom: 8 }}>
          سه نشونهٔ تلهٔ ناجی‌بازی
        </div>
        {POP_ITEMS.map((item) => {
          const docked = frame >= item.dockEnd;
          const active = frame >= item.popStart && frame < item.dockEnd;
          return (
            <div
              key={item.id}
              style={{
                fontSize: 19,
                fontWeight: active || docked ? 700 : 500,
                color: docked ? "#E2E8F0" : active ? "#FDE68A" : "rgba(148,163,184,0.45)",
                padding: "4px 0",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span>{docked ? "✓" : active ? "●" : "○"}</span>
              <span>{item.shortLabel}</span>
            </div>
          );
        })}
      </div>

      {activeItem && (() => {
        const enter = spring({
          frame: frame - activeItem.popStart,
          fps,
          config: { damping: 14, stiffness: 140 },
        });
        const dockP = frame > activeItem.holdEnd
          ? interpolate(frame, [activeItem.holdEnd, activeItem.dockEnd], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
          : 0;
        const cardScale = interpolate(dockP, [0, 1], [enter, 0.45]);
        const cardY = interpolate(dockP, [0, 1], [1095, 250]);
        const cardX = interpolate(dockP, [0, 1], [0, 240]);
        const cardOpacity = interpolate(dockP, [0, 0.7, 1], [1, 0.8, 0]);
        return (
          <div
            style={{
              position: "absolute",
              top: cardY,
              left: 90 + cardX,
              width: 900,
              padding: "26px 32px",
              borderRadius: 26,
              background: "rgba(15, 18, 24, 0.95)",
              border: "2px solid rgba(251, 191, 36, 0.82)",
              boxShadow: "0 22px 54px rgba(0, 0, 0, 0.68)",
              transform: `scale(${cardScale})`,
              opacity: cardOpacity,
              direction: "rtl",
              textAlign: "right",
              fontFamily: HMK_V2_FONT,
            }}
          >
            <div style={{ fontSize: 21, fontWeight: 700, color: "#FBBF24", marginBottom: 6 }}>
              {activeItem.badge}
            </div>
            <div style={{ fontSize: 36, fontWeight: 900, color: "#F8FAFC", marginBottom: 6 }}>
              {activeItem.title}
            </div>
            <div style={{ fontSize: 26, fontWeight: 500, color: "#CBD5E1", lineHeight: 1.4 }}>
              {activeItem.subtitle}
            </div>
          </div>
        );
      })()}
    </AbsoluteFill>
  );
};

export const Ep21_SaviorComplex: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pos = getInterpolatedStagePos(frame);
  const heartX = 540 + pos.x;
  const heartY = 760 + pos.y;

  const rescuerStart = f(68.0);
  const rescuerEnd = f(72.1);

  return (
    <AbsoluteFill style={{ backgroundColor: "#080A0F" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={EP21_NARRATIVE_CAMERA_CUTS}
        actorKeyframes={EP21_ACTOR_KEYFRAMES}
        cameraMode="gentle_drift"
        showCompassBackdrop
      >
        {/* Darker & grayer room atmosphere */}
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 42%, rgba(28, 32, 40, 0.42) 0%, rgba(10, 12, 16, 0.82) 72%, rgba(6, 7, 10, 0.94) 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Dynamic heart-light cast onto the dark gray room & nearby elements */}
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle 460px at ${heartX}px ${heartY}px, rgba(${pos.color}, 0.28) 0%, rgba(${pos.color}, 0.10) 42%, rgba(0, 0, 0, 0) 78%)`,
            pointerEvents: "none",
          }}
        />

        <HmkBrandSignatureHook
          heartCenterX={540}
          heartCenterY={760}
          brandTopPx={152}
        />

        {/* [L-015] Centered Hero Character with bold central heart & stage movement */}
        <div
          style={{
            position: "absolute",
            left: 140,
            top: 233,
            transform: "scale(0.78)",
            transformOrigin: "top left",
            pointerEvents: "none",
          }}
        >
          <HmkActorRigV2
            keyframes={EP21_ACTOR_KEYFRAMES}
            audioEnvelope={envData}
          />
        </div>

        {/* Bold central heart core reinforcement */}
        <div
          style={{
            position: "absolute",
            left: heartX - 24,
            top: heartY - 24,
            width: 48,
            height: 48,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(${pos.color}, 0.72) 0%, rgba(${pos.color}, 0) 72%)`,
            pointerEvents: "none",
          }}
        />

        <CentralBoldHook frame={frame} />
        <ReframeIlluminatedCard frame={frame} heartX={heartX} heartY={heartY} />
        <PopOutAndCornerDockChecklist frame={frame} fps={fps} />

        <HmkTherapeuticRescuer
          startFrame={rescuerStart}
          endFrame={rescuerEnd}
          top={1075}
          question="تو الان داری کی رو به قیمتِ خودت تعمیر می‌کنی؟"
        />

        <HmkCaptionTrack
          cues={EP21_CAPTION_CUES}
          audioEnvelope={envData}
          bottomOffsetPx={370}
        />

        <HmkBrandBadgeV2
          position="bottom-center"
          glow={frame >= EP21_TOTAL_FRAMES - 120}
        />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

export const Ep21SaviorComplexRoot: React.FC = () => (
  <Composition
    id="Ep21-SaviorComplex"
    component={Ep21_SaviorComplex}
    durationInFrames={EP21_TOTAL_FRAMES}
    fps={EP21_FPS}
    width={1080}
    height={1920}
  />
);

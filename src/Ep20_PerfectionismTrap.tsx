import React from "react";
import { AbsoluteFill, Composition, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkBrandBadgeV2 } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep20_perfectionism_env.json";

export const EP20_FPS = 30;
export const EP20_TOTAL_FRAMES = 2132;

const f = (sec: number) => Math.round(sec * EP20_FPS);

export const EP20_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.04, endSec: 2.28, text: "آدم‌هایِ باهوش به پُرکاری معروفن،", emphasis: true },
  { startSec: 2.6, endSec: 5.06, text: "اما یه تلهٔ پنهان دارن که نمی‌گن.", emphasis: true },
  { startSec: 5.6, endSec: 7.04, text: "اونا تنبل نیستن؛" },
  { startSec: 7.14, endSec: 11.44, text: "معتادِ ترس از قضاوتن و به مغزِ خودشون باج می‌دن.", emphasis: true },
  { startSec: 11.68, endSec: 17.16, text: "تا یه کار برچسبِ «باید عالی بشه» می‌خوره، مغزشون قفل می‌کنه." },
  { startSec: 17.38, endSec: 19.86, text: "اسمِ این تله کمال‌گرایی نیست؛", emphasis: true },
  { startSec: 19.98, endSec: 22.26, text: "ترس از شکستنِ تصویرِ خودته.", emphasis: true },
  { startSec: 22.56, endSec: 28.04, text: "مغز یاد گرفته قبل از شروع بهانه‌تراشی کنه تا امتحان نشی." },
  { startSec: 28.32, endSec: 32.1, text: "سه تا نشونهٔ این باج‌دهی رو همین الان تو خودت چک کن." },
  { startSec: 32.38, endSec: 34.98, text: "اولیش، آماده‌سازیِ بی‌پایانه؛", emphasis: true },
  { startSec: 35.12, endSec: 38.4, text: "هی تحقیق می‌کنی ولی قدمِ اول رو نمی‌ذاری." },
  { startSec: 38.64, endSec: 41.96, text: "دومیش، ترجیحِ صفر به شروعِ ناقصه؛", emphasis: true },
  { startSec: 42.08, endSec: 45.1, text: "اگه عالی نباشه، اصلاً دست بهش نمی‌زنی." },
  { startSec: 45.28, endSec: 48.84, text: "سومیش، پشیمونیِ شبانه بعد از وقت‌کشیه؛", emphasis: true },
  { startSec: 48.98, endSec: 53.18, text: "تو جمع می‌گی حوصله نداشتم، ولی تو تنهایی از خودت شاکی‌ای." },
  { startSec: 53.38, endSec: 59.68, text: "موفقیتِ واقعی مالِ کساییه که با همین نقص شروع می‌کنن.", emphasis: true },
  { startSec: 59.9, endSec: 64.6, text: "تو کدوم کارت رو از ترسِ «عالی نبودن» هنوز شروع نکردی؟", emphasis: true },
  { startSec: 64.86, endSec: 71.05, text: "اگه برات جالب بود یه سر به پیجم بزن یا فالو کن؛ چون یادت نره..." },
];

const EP20_NARRATIVE_CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, f(17.2)),
  NARRATIVE_CAMERA.claustrophobicPressure(f(17.2), f(28.2)),
  NARRATIVE_CAMERA.explainingPan(f(28.2), f(53.3)),
  NARRATIVE_CAMERA.clarityRelease(f(53.3), EP20_TOTAL_FRAMES),
];

// Character moves across the screen so heart light illuminates the environment & elements
const EP20_ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "closed", heartGlow: 1.0 },
  { frame: f(7.14), emotion: "anxious", stageX: 0, stageY: 0, facingDeg: -8, handPose: "temple", heartGlow: 1.0 },
  { frame: f(17.38), emotion: "explaining", stageX: -145, stageY: -8, facingDeg: 14, handPose: "open", heartGlow: 1.0 },
  { frame: f(28.32), emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.96 },
  { frame: f(32.38), emotion: "clarity", stageX: 150, stageY: 0, facingDeg: -14, handPose: "reach", heartGlow: 1.0 },
  { frame: f(38.64), emotion: "clarity", stageX: -150, stageY: 0, facingDeg: 14, handPose: "reach", heartGlow: 1.0 },
  { frame: f(45.28), emotion: "clarity", stageX: 150, stageY: 0, facingDeg: -14, handPose: "reach", heartGlow: 1.0 },
  { frame: f(53.38), emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach", heartGlow: 1.0 },
  { frame: f(64.86), emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.95 },
];

function getInterpolatedStagePos(frame: number): { x: number; y: number; color: string } {
  let x = 0;
  let y = 0;
  for (let i = 0; i < EP20_ACTOR_KEYFRAMES.length - 1; i++) {
    const a = EP20_ACTOR_KEYFRAMES[i];
    const b = EP20_ACTOR_KEYFRAMES[i + 1];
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
  const color = frame < f(17.38) ? "239, 68, 68" : frame < f(32.38) ? "245, 158, 11" : "251, 191, 36";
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
    title: "آماده‌سازیِ بی‌پایان",
    subtitle: "هی تحقیق می‌کنی ولی قدمِ اول رو نمی‌ذاری",
    shortLabel: "۱. آماده‌سازیِ بی‌پایان",
    popStart: f(32.3),
    holdEnd: f(37.6),
    dockEnd: f(38.5),
  },
  {
    id: 2,
    badge: "نشونهٔ ۲ از ۳",
    title: "ترجیحِ صفر به شروعِ ناقص",
    subtitle: "اگه عالی نباشه، اصلاً دست بهش نمی‌زنی",
    shortLabel: "۲. ترجیحِ صفر به شروعِ ناقص",
    popStart: f(38.6),
    holdEnd: f(44.2),
    dockEnd: f(45.1),
  },
  {
    id: 3,
    badge: "نشونهٔ ۳ از ۳",
    title: "پشیمونیِ شبانه",
    subtitle: "تو جمع می‌گی حوصله نداشتم، تو تنهایی از خودت شاکی‌ای",
    shortLabel: "۳. پشیمونیِ شبانه",
    popStart: f(45.2),
    holdEnd: f(52.2),
    dockEnd: f(53.2),
  },
];

const CentralBoldHook: React.FC<{ frame: number }> = ({ frame }) => {
  const start = f(0.04);
  const end = f(17.16);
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
        تلهٔ <span style={{ color: "#EF4444" }}>باج‌دهی</span> به کمال‌گرایی
      </div>
      <div style={{ fontSize: 24, fontWeight: 600, color: "#CBD5E1" }}>
        مغزِ شرطی‌شده قفل می‌کنه تا امتحان نشی
      </div>
    </div>
  );
};

const ReframeIlluminatedCard: React.FC<{ frame: number; heartX: number; heartY: number }> = ({
  frame,
  heartX,
  heartY,
}) => {
  const start = f(17.38);
  const end = f(28.04);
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
        ترس از شکستنِ تصویرت
      </div>
      <div style={{ fontSize: 22, fontWeight: 500, color: "#E2E8F0", lineHeight: 1.45 }}>
        بهانه‌تراشی قبل از شروع، سپرِ دفاعیِ مغزه.
      </div>
    </div>
  );
};

const PopOutAndCornerDockChecklist: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const boxShowStart = f(28.32);
  const boxHideEnd = f(53.5);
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
          سه نشونهٔ باج‌دهی به کمال‌گرایی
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

export const Ep20_PerfectionismTrap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pos = getInterpolatedStagePos(frame);
  const heartX = 540 + pos.x;
  const heartY = 760 + pos.y;

  const rescuerStart = f(59.6);
  const rescuerEnd = f(64.8);

  return (
    <AbsoluteFill style={{ backgroundColor: "#080A0F" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={EP20_NARRATIVE_CAMERA_CUTS}
        actorKeyframes={EP20_ACTOR_KEYFRAMES}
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
            keyframes={EP20_ACTOR_KEYFRAMES}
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
          question="کدوم کار رو از ترسِ «عالی نبودن» شروع نکردی؟"
        />

        <HmkCaptionTrack
          cues={EP20_CAPTION_CUES}
          audioEnvelope={envData}
          bottomOffsetPx={370}
        />

        <HmkBrandBadgeV2
          position="bottom-center"
          glow={frame >= EP20_TOTAL_FRAMES - 120}
        />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

export const Ep20PerfectionismTrapRoot: React.FC = () => (
  <Composition
    id="Ep20-PerfectionismTrap"
    component={Ep20_PerfectionismTrap}
    durationInFrames={EP20_TOTAL_FRAMES}
    fps={EP20_FPS}
    width={1080}
    height={1920}
  />
);

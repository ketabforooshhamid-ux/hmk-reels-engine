import React from "react";
import { AbsoluteFill, Composition, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkBrandBadgeV2, HmkKineticCallout } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep18_azarmahi_env.json";

export const EP18_FPS = 30;
export const EP18_TOTAL_FRAMES = 2526;

const f = (sec: number) => Math.round(sec * EP18_FPS);

// Exact speech-onset timestamps extracted from ep18_azarmahi_iapetus.wav
export const EP18_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.26, endSec: 3.56, text: "آذرماهی‌ها به تنوع‌طلبی و بی‌قراری معروفن،", emphasis: true },
  { startSec: 3.8, endSec: 6.1, text: "اما یه رازِ تلخ دارن که نمی‌گن.", emphasis: true },
  { startSec: 6.78, endSec: 8.5, text: "اونا از ثبات فرار نمی‌کنن؛" },
  { startSec: 9.08, endSec: 11.24, text: "معتادِ دوپامینِ شروعِ تازه‌ان", emphasis: true },
  { startSec: 11.74, endSec: 13.7, text: "و به مغزِ خودِشون باج می‌دن.", emphasis: true },
  { startSec: 14.26, endSec: 18.74, text: "تا یه کار یا رابطه عادی می‌شه، مغزشون آلارمِ خفگی می‌زنه." },
  { startSec: 19.52, endSec: 22.58, text: "ولی این بی‌قراری ربطی به ماهِ تولد نداره؛" },
  { startSec: 23.06, endSec: 26.9, text: "اسمش تلاشِ آموخته‌شده و نشخوارِ ذهنیه.", emphasis: true },
  { startSec: 27.7, endSec: 32.78, text: "مغز یاد گرفته فقط وقتی تو هیجانه حسِ زنده بودن کنه،" },
  { startSec: 33.22, endSec: 35.0, text: "و تو سکوتِ شب می‌پاشه.", emphasis: true },
  { startSec: 35.72, endSec: 38.44, text: "سه تا نشونه‌ش رو همین الان تو خودت چک کن." },
  { startSec: 39.24, endSec: 41.68, text: "اولیش، تغییرِ مداومِ هدفه؛", emphasis: true },
  { startSec: 42.18, endSec: 45.94, text: "تا یه مسیر سخت می‌شه، یه ایدهٔ جدید جایگزینش می‌کنی." },
  { startSec: 46.54, endSec: 48.38, text: "دومیش، فرار از سکوته؛", emphasis: true },
  { startSec: 48.82, endSec: 54.02, text: "وقتی تنها می‌شی، سراغِ نشخوارِ شبانه می‌ره." },
  { startSec: 54.62, endSec: 58.06, text: "سومیش، خستگیِ بی‌صدایِ بعد از هیجانه؛", emphasis: true },
  { startSec: 58.66, endSec: 63.6, text: "بیرون پرانرژی، ولی تو خلوتت کاملاً خالی و فرسوده‌ای." },
  { startSec: 64.2, endSec: 67.0, text: "آزادیِ واقعی فرار از موندن نیست،", emphasis: true },
  { startSec: 67.42, endSec: 68.8, text: "موندنِ آگاهانه", emphasis: true },
  { startSec: 69.3, endSec: 71.4, text: "بدونِ باج دادن به هیجانه." },
  { startSec: 72.24, endSec: 75.26, text: "تو کدوم بخشِ زندگیت از ترسِ روزمرگی،", emphasis: true },
  { startSec: 75.48, endSec: 76.88, text: "وسطِ راه رها کردی؟", emphasis: true },
  { startSec: 77.62, endSec: 80.24, text: "اگر برات جالب بود یه سر به پیجم بزن" },
  { startSec: 80.6, endSec: 82.6, text: "یا اگر می‌خوای گمم نکنی فالو کن؛" },
  { startSec: 83.16, endSec: 84.17, text: "چون یادت نره...", emphasis: true },
];

const EP18_NARRATIVE_CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, f(19.1)),
  NARRATIVE_CAMERA.claustrophobicPressure(f(19.1), f(35.4)),
  NARRATIVE_CAMERA.explainingPan(f(35.4), f(63.9)),
  NARRATIVE_CAMERA.clarityRelease(f(63.9), EP18_TOTAL_FRAMES),
];

// [L-015] Actor wrapped at left=140, top=233, scale=0.78 -> dead-center x=540
const EP18_ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "closed" },
  { frame: f(6.78), emotion: "anxious", stageX: 0, stageY: 0, facingDeg: -8, handPose: "closed" },
  { frame: f(14.26), emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 8, handPose: "closed" },
  { frame: f(19.52), emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: f(35.72), emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: f(39.24), emotion: "clarity", stageX: 0, stageY: 0, facingDeg: -10, handPose: "reach" },
  { frame: f(46.54), emotion: "clarity", stageX: 0, stageY: 0, facingDeg: -10, handPose: "reach" },
  { frame: f(54.62), emotion: "clarity", stageX: 0, stageY: 0, facingDeg: -10, handPose: "reach" },
  { frame: f(64.2), emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach" },
  { frame: f(77.62), emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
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
    badge: "نشونهٔ ۱ از ۳",
    title: "تغییرِ مداومِ هدف",
    subtitle: "تا یه مسیر سخت می‌شه، یه ایدهٔ جدید جایگزینش می‌کنی",
    shortLabel: "۱. تغییرِ مداومِ هدف",
    popStart: f(39.0),
    holdEnd: f(45.2),
    dockEnd: f(46.2),
  },
  {
    id: 2,
    badge: "نشونهٔ ۲ از ۳",
    title: "فرار از سکوت",
    subtitle: "وقتی تنها می‌شی، مغزت سراغِ نشخوارِ شبانه می‌ره",
    shortLabel: "۲. فرار از سکوت",
    popStart: f(46.3),
    holdEnd: f(53.2),
    dockEnd: f(54.2),
  },
  {
    id: 3,
    badge: "نشونهٔ ۳ از ۳",
    title: "خستگیِ بعد از هیجان",
    subtitle: "بیرون پرانرژی، ولی تو خلوتت کاملاً خالی و فرسوده‌ای",
    shortLabel: "۳. خستگیِ بعد از هیجان",
    popStart: f(54.4),
    holdEnd: f(62.8),
    dockEnd: f(63.8),
  },
];

function getIllusionOfLifeActorTransform(frame: number): {
  translateX: number;
  translateY: number;
  scaleX: number;
  scaleY: number;
  rotateDeg: number;
} {
  let tx = 0;
  let ty = 0;
  let sx = 1;
  let sy = 1;
  let rot = 0;

  for (const item of POP_ITEMS) {
    const { popStart, holdEnd, dockEnd } = item;
    if (frame >= popStart - 8 && frame <= dockEnd + 16) {
      if (frame < popStart) {
        const p = interpolate(frame, [popStart - 8, popStart], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const sq = Math.sin(p * Math.PI);
        sx = 1 + 0.045 * sq;
        sy = 1 - 0.055 * sq;
        ty = 12 * sq;
        rot = 2.5 * sq;
      } else if (frame < popStart + 14) {
        const p = interpolate(frame, [popStart, popStart + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const ease = Easing.out(Easing.back(1.4))(p);
        tx = interpolate(ease, [0, 1], [0, 68]);
        sx = interpolate(p, [0, 0.45, 1], [0.96, 1.03, 1.0]);
        sy = interpolate(p, [0, 0.45, 1], [1.05, 0.98, 1.0]);
        rot = interpolate(ease, [0, 1], [0, -3.2]);
      } else if (frame <= holdEnd) {
        const breath = Math.sin((frame - popStart) * 0.14);
        tx = 68;
        ty = 3 * breath;
        rot = -3.2 + 0.7 * breath;
      } else if (frame <= dockEnd) {
        const p = interpolate(frame, [holdEnd, dockEnd], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const ease = Easing.inOut(Easing.cubic)(p);
        tx = interpolate(ease, [0, 1], [68, -22]);
        ty = interpolate(p, [0, 0.5, 1], [0, -10, 0]);
        rot = interpolate(ease, [0, 1], [-3.2, 2.2]);
      } else {
        const p = interpolate(frame, [dockEnd, dockEnd + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const settle = Math.sin(p * Math.PI) * (1 - p * 0.5);
        tx = interpolate(p, [0, 1], [-22, 0]);
        sx = 1 + 0.03 * settle;
        sy = 1 - 0.035 * settle;
        rot = interpolate(p, [0, 1], [2.2, 0]);
      }
      break;
    }
  }
  return { translateX: tx, translateY: ty, scaleX: sx, scaleY: sy, rotateDeg: rot };
}

const DopamineEscalationArc: React.FC<{ frame: number }> = ({ frame }) => {
  const start = f(0.26);
  const end = f(18.74);
  if (frame < start || frame > end) return null;
  const opacity = interpolate(frame, [start, start + 14, end - 12, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const nodes = [
    { cx: 700, cy: 265, start: start + 10 },
    { cx: 540, cy: 235, start: f(9.08) },
    { cx: 380, cy: 265, start: f(14.26) },
  ];
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <path
          d="M 380 265 Q 540 205 700 265"
          fill="none"
          stroke="rgba(239,68,68,0.42)"
          strokeWidth={2.5}
          strokeDasharray="8 8"
        />
        {nodes.map((n, i) => {
          const active = frame >= n.start;
          const pulse = active ? 1 + 0.12 * Math.sin((frame - n.start) * 0.22) : 0.72;
          return (
            <g key={i} transform={`translate(${n.cx}, ${n.cy}) scale(${pulse})`}>
              <circle r={22} fill={active ? "rgba(239,68,68,0.22)" : "rgba(148,163,184,0.08)"} />
              <circle r={9} fill={active ? "#EF4444" : "rgba(148,163,184,0.28)"} stroke="#FCA5A5" strokeWidth={2} />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

const LearnedIndustriousnessRing: React.FC<{ frame: number }> = ({ frame }) => {
  const start = f(19.52);
  const end = f(35.0);
  if (frame < start || frame > end) return null;
  const p = interpolate(frame, [start, end - 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const radius = interpolate(p, [0, 1], [118, 52]);
  const opacity = interpolate(frame, [start, start + 12, end - 12, end], [0, 0.9, 0.9, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <circle
          cx={540}
          cy={581}
          r={radius}
          fill="rgba(239,68,68,0.10)"
          stroke={p < 0.65 ? "#EF4444" : "#FBBF24"}
          strokeWidth={3.5}
        />
      </svg>
    </AbsoluteFill>
  );
};

const PopOutAndCornerDockChecklist: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const boxShowStart = f(35.4);
  const boxHideEnd = f(64.5);
  if (frame < boxShowStart || frame > boxHideEnd) return null;

  const boxOpacity = interpolate(frame, [boxShowStart, boxShowStart + 12, boxHideEnd - 12, boxHideEnd], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activeItem = POP_ITEMS.find((it) => frame >= it.popStart && frame <= it.dockEnd);
  const isPopped = Boolean(activeItem);
  const boxScale = isPopped ? 1.07 : 1.0;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Corner-Docked Checklist Box above y=560 */}
      <div
        style={{
          position: "absolute",
          top: 210,
          right: 64,
          width: 440,
          padding: "18px 22px",
          borderRadius: 22,
          background: "rgba(15, 23, 42, 0.88)",
          border: isPopped ? "2px solid rgba(251, 191, 36, 0.85)" : "1.5px solid rgba(148, 163, 184, 0.32)",
          boxShadow: isPopped ? "0 16px 40px rgba(251,191,36,0.24)" : "0 12px 30px rgba(0,0,0,0.45)",
          transform: `scale(${boxScale})`,
          transformOrigin: "top right",
          opacity: boxOpacity,
          direction: "rtl",
          fontFamily: HMK_V2_FONT,
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 800, color: "#FBBF24", marginBottom: 10 }}>
          سه نشونهٔ چرخهٔ دوپامین
        </div>
        {POP_ITEMS.map((item) => {
          const docked = frame >= item.dockEnd;
          const active = frame >= item.popStart && frame < item.dockEnd;
          return (
            <div
              key={item.id}
              style={{
                fontSize: 20,
                fontWeight: active || docked ? 700 : 500,
                color: docked ? "#E2E8F0" : active ? "#FDE68A" : "rgba(148,163,184,0.45)",
                padding: "5px 0",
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

      {/* Center-Stage Pop-Out Spotlight Card (below character in Band 3) */}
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
        const cardY = interpolate(dockP, [0, 1], [1120, 260]);
        const cardX = interpolate(dockP, [0, 1], [0, 240]);
        const cardOpacity = interpolate(dockP, [0, 0.7, 1], [1, 0.8, 0]);
        return (
          <div
            style={{
              position: "absolute",
              top: cardY,
              left: 90 + cardX,
              width: 900,
              padding: "28px 34px",
              borderRadius: 28,
              background: "linear-gradient(135deg, rgba(17,24,39,0.96), rgba(30,41,59,0.94))",
              border: "2px solid rgba(251, 191, 36, 0.78)",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.6)",
              transform: `scale(${cardScale})`,
              opacity: cardOpacity,
              direction: "rtl",
              textAlign: "right",
              fontFamily: HMK_V2_FONT,
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 700, color: "#FBBF24", marginBottom: 8 }}>
              {activeItem.badge}
            </div>
            <div style={{ fontSize: 38, fontWeight: 900, color: "#F8FAFC", marginBottom: 8 }}>
              {activeItem.title}
            </div>
            <div style={{ fontSize: 27, fontWeight: 500, color: "#CBD5E1", lineHeight: 1.4 }}>
              {activeItem.subtitle}
            </div>
          </div>
        );
      })()}
    </AbsoluteFill>
  );
};

export const Ep18_AzarMahiBurnout: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const iol = getIllusionOfLifeActorTransform(frame);

  const reframeStart = f(19.52);
  const reframeEnd = f(35.0);
  const rescuerStart = f(72.0);
  const rescuerEnd = f(77.4);

  return (
    <AbsoluteFill style={{ backgroundColor: "#11151D" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={EP18_NARRATIVE_CAMERA_CUTS}
        actorKeyframes={EP18_ACTOR_KEYFRAMES}
        cameraMode="gentle_drift"
        stageTheme="charcoal_heart"
        showCompassBackdrop
      >
        <HmkBrandSignatureHook
          heartCenterX={540}
          heartCenterY={581}
          brandTopPx={152}
        />

        {/* [L-015] Centered Hero Character with Illusion of Life acting */}
        <div
          style={{
            position: "absolute",
            left: 140,
            top: 233,
            transform: `translate(${iol.translateX}px, ${iol.translateY}px) scale(${0.78 * iol.scaleX}, ${0.78 * iol.scaleY}) rotate(${iol.rotateDeg}deg)`,
            transformOrigin: "center bottom",
            pointerEvents: "none",
          }}
        >
          <HmkActorRigV2
            keyframes={EP18_ACTOR_KEYFRAMES}
            audioEnvelope={envData}
          />
        </div>

        <DopamineEscalationArc frame={frame} />
        <LearnedIndustriousnessRing frame={frame} />

        {/* Band 3: Concise Callout below character */}
        <HmkKineticCallout
          title="تلاشِ آموخته‌شده"
          subtitle="مغز فقط تو بحران حسِ زنده بودن داره"
          placement="top-center"
          accentColor="#EF4444"
          startFrame={reframeStart}
          endFrame={reframeEnd}
          topPx={1085}
        />

        {/* Pop-Out Spotlight + Corner-Dock Checklist */}
        <PopOutAndCornerDockChecklist frame={frame} fps={fps} />

        {/* Band 3: 1-Question Therapeutic Rescuer below character */}
        <HmkTherapeuticRescuer
          startFrame={rescuerStart}
          endFrame={rescuerEnd}
          top={1060}
          question="کجا از ترسِ روزمرگی رها کردی؟"
        />

        {/* Band 4: Short 3-6 word Captions + Brand Badge */}
        <HmkCaptionTrack
          cues={EP18_CAPTION_CUES}
          audioEnvelope={envData}
          bottomOffsetPx={370}
        />

        <HmkBrandBadgeV2
          position="bottom-center"
          glow={frame >= EP18_TOTAL_FRAMES - 120}
        />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};


export const Ep18AzarMahiBurnoutRoot: React.FC = () => (
  <Composition
    id="Ep18-AzarMahiBurnout"
    component={Ep18_AzarMahiBurnout}
    durationInFrames={EP18_TOTAL_FRAMES}
    fps={EP18_FPS}
    width={1080}
    height={1920}
  />
);

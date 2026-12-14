import React from "react";
import { AbsoluteFill, Composition, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkBrandBadgeV2 } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep23_47sec_env.json";

export const EP23_FPS = 30;
export const EP23_TOTAL_FRAMES = 2562;

const f = (sec: number) => Math.round(sec * EP23_FPS);

export const EP23_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.73, endSec: 1.35, text: "تو تنبلی،", emphasis: true },
  { startSec: 1.85, endSec: 2.92, text: "خیلی‌ام تنبلی...", emphasis: true },
  { startSec: 3.53, endSec: 4.96, text: "تو تنبلی نکردن!", emphasis: true },
  { startSec: 5.67, endSec: 8.76, text: "خیلی ترسناکه که تمرکزت این‌قدر پایین اومده.", emphasis: true },
  { startSec: 9.58, endSec: 11.58, text: "اون یه لحظه‌ای که تو سرت می‌گی" },
  { startSec: 11.85, endSec: 12.99, text: "بذا گوشیمو چک کنم...", emphasis: true },
  { startSec: 13.46, endSec: 14.54, text: "همون یه لحظه" },
  { startSec: 14.91, endSec: 19.0, text: "۲۰ دقیقه از زندگیتو با افت تمرکز شدید روبه‌رو می‌کنه؛", emphasis: true },
  { startSec: 19.65, endSec: 22.81, text: "و این بهایی‌ه که مدام با چک‌کردنِ گوشیت" },
  { startSec: 23.14, endSec: 24.01, text: "شارژش می‌کنی!", emphasis: true },
  { startSec: 24.95, endSec: 25.74, text: "آمارها می‌گه..." },
  { startSec: 26.08, endSec: 28.79, text: "روزی ۹۶ بار گوشیمونو چک می‌کنیم.", emphasis: true },
  { startSec: 29.3, endSec: 31.05, text: "دانشگاه کالیفرنیا نشون داد..." },
  { startSec: 31.36, endSec: 32.88, text: "تمرکزِ ما رو صفحه،" },
  { startSec: 33.2, endSec: 36.58, text: "از ۲ دقیقه و نیم افتاده به فقط ۴۷ ثانیه!", emphasis: true },
  { startSec: 37.45, endSec: 39.9, text: "و بیش از ۱ میلیارد نفر تو دنیا..." },
  { startSec: 40.23, endSec: 42.92, text: "روزی ۳ تا ۴ ساعت تو گوشی غرقن.", emphasis: true },
  { startSec: 43.49, endSec: 44.4, text: "ببین بهاش چیه:" },
  { startSec: 44.91, endSec: 45.38, text: "اول،", emphasis: true },
  { startSec: 45.61, endSec: 46.67, text: "رسوبِ توجه...", emphasis: true },
  { startSec: 47.07, endSec: 48.5, text: "دانشگاه واشینگتن می‌گه" },
  { startSec: 48.79, endSec: 52.18, text: "۲۳ دقیقه طول می‌کشه تا مغزت برگرده سر کار.", emphasis: true },
  { startSec: 52.75, endSec: 53.22, text: "دوم،", emphasis: true },
  { startSec: 53.48, endSec: 54.45, text: "سوزنِ دوپامین...", emphasis: true },
  { startSec: 54.91, endSec: 56.44, text: "دانشگاه استنفورد می‌گه" },
  { startSec: 56.73, endSec: 59.47, text: "گوشی دوپامینتو میاره زیر خط پایه", emphasis: true },
  { startSec: 59.77, endSec: 61.91, text: "و ریستش تا ۳۰ روز وقت می‌خواد.", emphasis: true },
  { startSec: 62.46, endSec: 63.0, text: "سوم،", emphasis: true },
  { startSec: 63.28, endSec: 64.61, text: "گریز از بی‌حوصلگی...", emphasis: true },
  { startSec: 65.02, endSec: 66.43, text: "دانشگاه کلمبیا می‌گه" },
  { startSec: 66.82, endSec: 70.01, text: "فقط حوصله‌سربری مسیر عصبی جدید می‌سازه.", emphasis: true },
  { startSec: 70.56, endSec: 71.82, text: "دانشگاه دوک می‌گه" },
  { startSec: 72.16, endSec: 73.88, text: "خاموش‌کردنِ اعلان‌ها..." },
  { startSec: 74.2, endSec: 76.75, text: "چک‌کردنِ گوشی رو ۲۰ درصد کم می‌کنه!", emphasis: true },
  { startSec: 77.36, endSec: 78.63, text: "بفرست واسه اونی که", emphasis: true },
  { startSec: 78.86, endSec: 80.23, text: "می‌گه یه لحظه گوشیمو چک کنم!", emphasis: true },
  { startSec: 80.7, endSec: 81.24, text: "فالو کن" },
  { startSec: 81.47, endSec: 82.08, text: "گمم نکنی..." },
  { startSec: 82.52, endSec: 83.51, text: "چون هر چی باشه" },
  { startSec: 83.81, endSec: 85.2, text: "الان نتیجه گرفتیم که...", emphasis: true }
];

const EP23_NARRATIVE_CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, f(24.5)),
  NARRATIVE_CAMERA.claustrophobicPressure(f(24.5), f(43.2)),
  NARRATIVE_CAMERA.explainingPan(f(43.2), f(70.4)),
  NARRATIVE_CAMERA.clarityRelease(f(70.4), EP23_TOTAL_FRAMES),
];

const EP23_ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "closed", heartGlow: 1.0 },
  { frame: f(9.5), emotion: "anxious", stageX: 0, stageY: 0, facingDeg: -8, handPose: "temple", heartGlow: 1.0 },
  { frame: f(24.8), emotion: "explaining", stageX: -120, stageY: -6, facingDeg: 14, handPose: "open", heartGlow: 1.0 },
  { frame: f(29.2), emotion: "explaining", stageX: 125, stageY: -6, facingDeg: -14, handPose: "open", heartGlow: 1.0 },
  { frame: f(37.4), emotion: "explaining", stageX: -120, stageY: 0, facingDeg: 14, handPose: "open", heartGlow: 1.0 },
  { frame: f(43.4), emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.96 },
  { frame: f(44.9), emotion: "clarity", stageX: 130, stageY: 0, facingDeg: -14, handPose: "reach", heartGlow: 1.0 },
  { frame: f(52.7), emotion: "clarity", stageX: -130, stageY: 0, facingDeg: 14, handPose: "reach", heartGlow: 1.0 },
  { frame: f(62.4), emotion: "clarity", stageX: 130, stageY: 0, facingDeg: -14, handPose: "reach", heartGlow: 1.0 },
  { frame: f(70.5), emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach", heartGlow: 1.0 },
  { frame: f(80.5), emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.95 },
];

function getInterpolatedStagePos(frame: number): { x: number; y: number; color: string } {
  let x = 0;
  let y = 0;
  for (let i = 0; i < EP23_ACTOR_KEYFRAMES.length - 1; i++) {
    const a = EP23_ACTOR_KEYFRAMES[i];
    const b = EP23_ACTOR_KEYFRAMES[i + 1];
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
  const color = frame < f(24.5) ? "239, 68, 68" : frame < f(44.5) ? "245, 158, 11" : "251, 191, 36";
  return { x, y, color };
}

const FocusDrainHookChart: React.FC<{ frame: number }> = ({ frame }) => {
  const start = f(0.5);
  const end = f(24.5);
  if (frame < start || frame > end) return null;
  const opacity = interpolate(frame, [start, start + 10, end - 10, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const prog = interpolate(frame, [f(9.5), f(22.0)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const batteryPct = Math.round(interpolate(prog, [0, 1], [100, 18]));
  const dashOffset = interpolate(prog, [0, 1], [460, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 185,
        left: 70,
        width: 940,
        padding: "20px 26px",
        borderRadius: 24,
        background: "rgba(15, 18, 24, 0.90)",
        border: "2px solid rgba(239, 68, 68, 0.72)",
        boxShadow: "0 20px 50px rgba(239, 68, 68, 0.22)",
        opacity,
        direction: "rtl",
        fontFamily: HMK_V2_FONT,
        pointerEvents: "none",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div style={{ fontSize: 33, fontWeight: 900, color: "#F8FAFC" }}>
          تو تنبلی... <span style={{ color: "#EF4444" }}>تو تنبلی نکردن!</span>
        </div>
        <div
          style={{
            padding: "6px 14px",
            borderRadius: 12,
            background: "rgba(239, 68, 68, 0.18)",
            border: "1.5px solid #EF4444",
            fontSize: 22,
            fontWeight: 800,
            color: "#FCA5A5",
          }}
        >
          شارژ تمرکز: {batteryPct}٪
        </div>
      </div>
      <svg width="888" height="96" viewBox="0 0 888 96">
        <line x1="0" y1="86" x2="888" y2="86" stroke="rgba(148,163,184,0.22)" strokeWidth="2" />
        <path
          d="M 20 18 L 240 22 L 320 55 L 480 62 L 620 78 L 860 84"
          fill="none"
          stroke="#EF4444"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="900"
          strokeDashoffset={dashOffset}
        />
        <circle cx="860" cy="84" r="7" fill="#EF4444" />
      </svg>
      <div style={{ fontSize: 22, fontWeight: 600, color: "#CBD5E1", textAlign: "center", marginTop: 4 }}>
        هر چک‌کردن گوشی = <span style={{ color: "#F87171", fontWeight: 800 }}>۲۰+ دقیقه افت تمرکز شدید</span>
      </div>
    </div>
  );
};

const DailyCheckTableAndDonut: React.FC<{ frame: number }> = ({ frame }) => {
  const start = f(24.5);
  const end = f(29.1);
  if (frame < start || frame > end) return null;
  const opacity = interpolate(frame, [start, start + 8, end - 8, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringProg = interpolate(frame, [start, start + 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const circ = 2 * Math.PI * 52;
  const dash = circ * 0.86 * ringProg;

  return (
    <div
      style={{
        position: "absolute",
        top: 185,
        left: 70,
        width: 940,
        padding: "20px 26px",
        borderRadius: 24,
        background: "rgba(15, 18, 24, 0.92)",
        border: "2px solid rgba(245, 158, 11, 0.78)",
        boxShadow: "0 18px 46px rgba(245, 158, 11, 0.2)",
        opacity,
        direction: "rtl",
        fontFamily: HMK_V2_FONT,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 20,
        pointerEvents: "none",
      }}
    >
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 26, fontWeight: 900, color: "#FBBF24", marginBottom: 10 }}>
          جدول هزینهٔ روزانهٔ چک گوشی (Asurion)
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontSize: 21, color: "#E2E8F0" }}>
          <div style={{ background: "rgba(30,41,59,0.7)", padding: "8px 12px", borderRadius: 10 }}>تعداد چک روزانه:</div>
          <div style={{ background: "rgba(239,68,68,0.2)", padding: "8px 12px", borderRadius: 10, fontWeight: 800, color: "#FCA5A5" }}>۹۶ بار در روز</div>
          <div style={{ background: "rgba(30,41,59,0.7)", padding: "8px 12px", borderRadius: 10 }}>درگیری مستقیم:</div>
          <div style={{ background: "rgba(245,158,11,0.2)", padding: "8px 12px", borderRadius: 10, fontWeight: 800, color: "#FDE68A" }}>۴.۸ ساعت</div>
          <div style={{ background: "rgba(30,41,59,0.7)", padding: "8px 12px", borderRadius: 10 }}>کل زمانِ آسیب‌دیده:</div>
          <div style={{ background: "rgba(239,68,68,0.25)", padding: "8px 12px", borderRadius: 10, fontWeight: 900, color: "#F87171" }}>۲۰.۸ ساعت از ۲۴h</div>
        </div>
      </div>
      <div style={{ width: 150, textAlign: "center" }}>
        <svg width="140" height="140" viewBox="0 0 140 140">
          <circle cx="70" cy="70" r="52" fill="none" stroke="rgba(148,163,184,0.2)" strokeWidth="16" />
          <circle
            cx="70"
            cy="70"
            r="52"
            fill="none"
            stroke="#EF4444"
            strokeWidth="16"
            strokeDasharray={`${dash} ${circ}`}
            transform="rotate(-90 70 70)"
            strokeLinecap="round"
          />
          <text x="70" y="76" textAnchor="middle" fill="#F8FAFC" fontSize="24" fontWeight="900">۸۶٪</text>
        </svg>
        <div style={{ fontSize: 16, color: "#CBD5E1" }}>روزِ درگیر</div>
      </div>
    </div>
  );
};

const AttentionCollapseChartAndTable: React.FC<{ frame: number }> = ({ frame }) => {
  const start = f(29.1);
  const end = f(37.2);
  if (frame < start || frame > end) return null;
  const opacity = interpolate(frame, [start, start + 8, end - 8, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const p1 = interpolate(frame, [f(31.3), f(33.2)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p2 = interpolate(frame, [f(33.2), f(34.8)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p3 = interpolate(frame, [f(34.8), f(36.5)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const rows = [
    { year: "۲۰۰۴", val: "۱۵۰ ثانیه (۲.۵m)", h: 120 * p1, color: "#22C55E" },
    { year: "۲۰۱۲", val: "۷۵ ثانیه", h: 62 * p2, color: "#F59E0B" },
    { year: "۲۰۲۰", val: "۴۷ ثانیه (-۶۹٪)", h: 38 * p3, color: "#EF4444" },
  ];

  return (
    <div
      style={{
        position: "absolute",
        top: 185,
        left: 70,
        width: 940,
        padding: "20px 26px",
        borderRadius: 24,
        background: "rgba(15, 18, 24, 0.92)",
        border: "2px solid rgba(245, 158, 11, 0.78)",
        boxShadow: "0 18px 46px rgba(0, 0, 0, 0.6)",
        opacity,
        direction: "rtl",
        fontFamily: HMK_V2_FONT,
        pointerEvents: "none",
      }}
    >
      <div style={{ fontSize: 26, fontWeight: 900, color: "#FBBF24", marginBottom: 12 }}>
        سقوطِ تمرکز روی صفحه (UC Irvine · Gloria Mark)
      </div>
      <div style={{ display: "flex", gap: 24, alignItems: "flex-end" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
          {rows.map((r) => (
            <div
              key={r.year}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "8px 14px",
                borderRadius: 10,
                background: "rgba(30,41,59,0.72)",
                borderRight: `5px solid ${r.color}`,
                fontSize: 21,
                color: "#F1F5F9",
              }}
            >
              <span style={{ fontWeight: 800 }}>سال {r.year}</span>
              <span style={{ fontWeight: 900, color: r.color }}>{r.val}</span>
            </div>
          ))}
        </div>
        <div style={{ width: 320, height: 112, display: "flex", alignItems: "flex-end", justifyContent: "space-around", borderBottom: "2px solid rgba(148,163,184,0.3)", paddingBottom: 6 }}>
          {rows.map((r) => (
            <div key={r.year} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <div style={{ width: 58, height: Math.max(4, r.h), background: r.color, borderRadius: "8px 8px 0 0" }} />
              <div style={{ fontSize: 16, color: "#CBD5E1", fontWeight: 700 }}>{r.year}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const GlobalScrollBars: React.FC<{ frame: number }> = ({ frame }) => {
  const start = f(37.2);
  const end = f(43.2);
  if (frame < start || frame > end) return null;
  const opacity = interpolate(frame, [start, start + 8, end - 8, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const prog = interpolate(frame, [f(39.0), f(42.5)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 185,
        left: 70,
        width: 940,
        padding: "20px 26px",
        borderRadius: 24,
        background: "rgba(15, 18, 24, 0.92)",
        border: "2px solid rgba(239, 68, 68, 0.75)",
        boxShadow: "0 18px 46px rgba(239, 68, 68, 0.2)",
        opacity,
        direction: "rtl",
        fontFamily: HMK_V2_FONT,
        pointerEvents: "none",
      }}
    >
      <div style={{ fontSize: 26, fontWeight: 900, color: "#FCA5A5", marginBottom: 14 }}>
        آمار جهانی دوپامین‌اسکرول (Univ. of Chichester · +۱ میلیارد کاربر)
      </div>
      <div style={{ marginBottom: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 21, color: "#E2E8F0", marginBottom: 6 }}>
          <span>میانگین جهانی (۲۰۲۰)</span>
          <span style={{ fontWeight: 800, color: "#FBBF24" }}>۳ ساعت / روز</span>
        </div>
        <div style={{ width: "100%", height: 22, borderRadius: 11, background: "rgba(30,41,59,0.8)" }}>
          <div style={{ width: `${72 * prog}%`, height: "100%", borderRadius: 11, background: "#F59E0B" }} />
        </div>
      </div>
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 21, color: "#E2E8F0", marginBottom: 6 }}>
          <span>کشورهای پرمصرف</span>
          <span style={{ fontWeight: 800, color: "#F87171" }}>+۴ ساعت / روز</span>
        </div>
        <div style={{ width: "100%", height: 22, borderRadius: 11, background: "rgba(30,41,59,0.8)" }}>
          <div style={{ width: `${94 * prog}%`, height: "100%", borderRadius: 11, background: "#EF4444" }} />
        </div>
      </div>
    </div>
  );
};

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
    badge: "پژوهش ۱ از ۳ · دانشگاه واشنگتن (سوفی لروی)",
    title: "باجِ ۲۳ دقیقه‌ایِ «رسوب توجه»",
    subtitle: "هر چک گوشی ۲۳ دقیقه تمرکز رو می‌دزده تا مغز برگرده",
    shortLabel: "۱. ۲۳ دقیقه رسوب توجه",
    popStart: f(44.8),
    holdEnd: f(52.0),
    dockEnd: f(52.6),
  },
  {
    id: 2,
    badge: "پژوهش ۲ از ۳ · دانشگاه استنفورد (دکتر آنا لمبکه)",
    title: "سقوطِ دوپامین به زیرِ خطِ پایه",
    subtitle: "پوچی بعد از گوشی؛ ریست مسیر پاداش تا ۳۰ روز زمان می‌خواد",
    shortLabel: "۲. سقوط خط پایه دوپامین",
    popStart: f(52.7),
    holdEnd: f(61.8),
    dockEnd: f(62.4),
  },
  {
    id: 3,
    badge: "پژوهش ۳ از ۳ · دانشگاه کلمبیا (کاتینا باجاج)",
    title: "تنبلیِ مفید = تراکمِ عصبیِ بیشتر",
    subtitle: "اصطکاک خوب و حوصله‌سربری مسیرهای عصبی جدید می‌سازه",
    shortLabel: "۳. اصطکاک خوب و تراکم مغز",
    popStart: f(62.4),
    holdEnd: f(69.8),
    dockEnd: f(70.4),
  },
];

const PopOutAndCornerDockChecklist: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const boxShowStart = f(43.2);
  const boxHideEnd = f(70.5);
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
          top: 425,
          right: 56,
          width: 440,
          padding: "16px 20px",
          borderRadius: 20,
          background: "rgba(14, 17, 23, 0.9)",
          border: isPopped ? "2px solid rgba(251, 191, 36, 0.85)" : "1.5px solid rgba(148, 163, 184, 0.28)",
          boxShadow: isPopped ? "0 14px 36px rgba(251, 191, 36, 0.22)" : "0 10px 26px rgba(0, 0, 0, 0.5)",
          transform: `scale(${isPopped ? 1.04 : 1.0})`,
          transformOrigin: "top right",
          opacity: boxOpacity,
          direction: "rtl",
          fontFamily: HMK_V2_FONT,
        }}
      >
        <div style={{ fontSize: 21, fontWeight: 800, color: "#FBBF24", marginBottom: 8 }}>
          ۳ مکانیزم دزدی از تمرکزت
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
        const cardY = interpolate(dockP, [0, 1], [200, 195]);
        const cardX = interpolate(dockP, [0, 1], [0, 80]);
        const cardOpacity = interpolate(dockP, [0, 0.7, 1], [1, 0.8, 0]);
        return (
          <div
            style={{
              position: "absolute",
              top: cardY,
              left: 90 + cardX,
              width: 900,
              padding: "24px 30px",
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
            <div style={{ fontSize: 20, fontWeight: 700, color: "#FBBF24", marginBottom: 6 }}>
              {activeItem.badge}
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#F8FAFC", marginBottom: 6 }}>
              {activeItem.title}
            </div>
            <div style={{ fontSize: 24, fontWeight: 500, color: "#CBD5E1", lineHeight: 1.4 }}>
              {activeItem.subtitle}
            </div>
          </div>
        );
      })()}
    </AbsoluteFill>
  );
};

const DukeAndShareBanner: React.FC<{ frame: number }> = ({ frame }) => {
  const dukeStart = f(70.5);
  const dukeEnd = f(77.0);
  const shareStart = f(77.2);
  const shareEnd = f(80.6);

  if (frame >= dukeStart && frame <= dukeEnd) {
    const op = interpolate(frame, [dukeStart, dukeStart + 8, dukeEnd - 8, dukeEnd], [0, 1, 1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <div
        style={{
          position: "absolute",
          top: 185,
          left: 85,
          width: 910,
          padding: "20px 26px",
          borderRadius: 22,
          background: "rgba(16, 20, 28, 0.92)",
          border: "2px solid rgba(34, 197, 94, 0.8)",
          boxShadow: "0 16px 40px rgba(34, 197, 94, 0.2)",
          opacity: op,
          direction: "rtl",
          textAlign: "center",
          fontFamily: HMK_V2_FONT,
          pointerEvents: "none",
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 900, color: "#4ADE80" }}>
          پژوهش دانشگاه دوک: ۲۰٪ کاهشِ چک‌کردنِ گوشی فقط با خاموش‌کردنِ اعلان‌ها
        </div>
      </div>
    );
  }

  if (frame >= shareStart && frame <= shareEnd) {
    const op = interpolate(frame, [shareStart, shareStart + 8, shareEnd - 8, shareEnd], [0, 1, 1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <div
        style={{
          position: "absolute",
          top: 185,
          left: 85,
          width: 910,
          padding: "18px 26px",
          borderRadius: 22,
          background: "rgba(16, 20, 28, 0.92)",
          border: "2px solid rgba(251, 191, 36, 0.8)",
          boxShadow: "0 16px 40px rgba(251, 191, 36, 0.2)",
          opacity: op,
          direction: "rtl",
          textAlign: "center",
          fontFamily: HMK_V2_FONT,
          pointerEvents: "none",
        }}
      >
        <div style={{ fontSize: 25, fontWeight: 800, color: "#FDE68A", lineHeight: 1.45 }}>
          بفرست واسه اونی که همیشه می‌گه «بذا یه لحظه گوشیمو چک کنم»! 📲
        </div>
      </div>
    );
  }

  return null;
};

export const Ep23_47SecondTrap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pos = getInterpolatedStagePos(frame);
  const heartX = 540 + pos.x;
  const heartY = 770 + pos.y;

  const rescuerStart = f(77.0);
  const rescuerEnd = f(77.1);

  return (
    <AbsoluteFill style={{ backgroundColor: "#080A0F" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={EP23_NARRATIVE_CAMERA_CUTS}
        actorKeyframes={EP23_ACTOR_KEYFRAMES}
        cameraMode="gentle_drift"
        showCompassBackdrop
      >
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 42%, rgba(28, 32, 40, 0.42) 0%, rgba(10, 12, 16, 0.82) 72%, rgba(6, 7, 10, 0.94) 100%)",
            pointerEvents: "none",
          }}
        />

        <AbsoluteFill
          style={{
            background: `radial-gradient(circle 460px at ${heartX}px ${heartY}px, rgba(${pos.color}, 0.28) 0%, rgba(${pos.color}, 0.10) 42%, rgba(0, 0, 0, 0) 78%)`,
            pointerEvents: "none",
          }}
        />

        <HmkBrandSignatureHook
          heartCenterX={540}
          heartCenterY={770}
          brandTopPx={118}
        />

        <div
          style={{
            position: "absolute",
            left: 228,
            top: 415,
            transform: "scale(0.78)",
            transformOrigin: "top left",
            pointerEvents: "none",
          }}
        >
          <HmkActorRigV2
            keyframes={EP23_ACTOR_KEYFRAMES}
            audioEnvelope={envData}
          />
        </div>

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

        <FocusDrainHookChart frame={frame} />
        <DailyCheckTableAndDonut frame={frame} />
        <AttentionCollapseChartAndTable frame={frame} />
        <GlobalScrollBars frame={frame} />
        <PopOutAndCornerDockChecklist frame={frame} fps={fps} />
        <DukeAndShareBanner frame={frame} />

        <HmkTherapeuticRescuer
          startFrame={rescuerStart}
          endFrame={rescuerEnd}
          top={1075}
          question="آخرین باری که ۱۰ دقیقه بدون گوشی بشینی کی بوده؟"
        />

        <HmkCaptionTrack
          cues={EP23_CAPTION_CUES}
          audioEnvelope={envData}
          bottomOffsetPx={350}
        />

        <HmkBrandBadgeV2
          position="bottom-center"
          glow={frame >= EP23_TOTAL_FRAMES - 120}
        />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

export const Ep23FortySevenSecondTrapRoot: React.FC = () => (
  <Composition
    id="Ep23-47SecondTrap"
    component={Ep23_47SecondTrap}
    durationInFrames={EP23_TOTAL_FRAMES}
    fps={EP23_FPS}
    width={1080}
    height={1920}
  />
);

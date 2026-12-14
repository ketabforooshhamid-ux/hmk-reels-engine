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
export const EP23_TOTAL_FRAMES = 4133;

const f = (sec: number) => Math.round(sec * EP23_FPS);

export const EP23_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.13, endSec: 2.87, text: "تو تنبلی، خیلی‌اَم تنبلی...", emphasis: true },
  { startSec: 3.2, endSec: 4.7, text: "تو تنبلی نکردن!", emphasis: true },
  { startSec: 5.4, endSec: 8.6, text: "خیلی ترسناکه که تمرکزت انقد پایین اومده.", emphasis: true },
  { startSec: 9.5, endSec: 12.4, text: "اون یه لحظه‌ای که تو سرت می‌گی بذا گوشیمو چک کنم...", emphasis: true },
  { startSec: 12.9, endSec: 18.4, text: "همون یه لحظه ۲۰ دقیقه از زندگیتو با افت تمرکز شدید روبه‌رو می‌کنه؛", emphasis: true },
  { startSec: 19.07, endSec: 23.47, text: "و این بهایی‌ه که مدام با چک‌کردنِ گوشیت شارژش می‌کنی!", emphasis: true },
  { startSec: 24.17, endSec: 25.4, text: "آمار اسوریون می‌گه" },
  { startSec: 25.8, endSec: 28.83, text: "ما روزی ۹۶ بار گوشیمونو چک می‌کنیم.", emphasis: true },
  { startSec: 29.13, endSec: 32.7, text: "پژوهش گلوریا مارک تو دانشگاه کالیفرنیا نشون می‌ده" },
  { startSec: 33.07, endSec: 35.47, text: "میانگین تمرکز آدما رو صفحه،" },
  { startSec: 35.77, endSec: 38.87, text: "از ۲ دقیقه و نیم افتاده به ۷۵ ثانیه", emphasis: true },
  { startSec: 39.2, endSec: 41.77, text: "و رسیده به فقط ۴۷ ثانیه!", emphasis: true },
  { startSec: 42.1, endSec: 44.27, text: "پژوهش دانشگاه چیچستر هم می‌گه" },
  { startSec: 44.63, endSec: 47.1, text: "بیشتر از ۱ میلیارد نفر تو دنیا،" },
  { startSec: 47.5, endSec: 49.27, text: "روزی ۳ تا ۴ ساعت", emphasis: true },
  { startSec: 49.67, endSec: 51.9, text: "فقط دارن دوپامین‌اسکرول می‌کنن.", emphasis: true },
  { startSec: 52.2, endSec: 54.73, text: "حالا ببین این بها چطوری ازت گرفته می‌شه:" },
  { startSec: 55.13, endSec: 57.3, text: "اول، باجِ رسوبِ توجه.", emphasis: true },
  { startSec: 57.6, endSec: 59.3, text: "طبق پژوهش سوفی لروی" },
  { startSec: 59.53, endSec: 60.83, text: "تو دانشگاه واشنگتن،" },
  { startSec: 61.2, endSec: 62.7, text: "اون ۲۰ دقیقه‌ای که گفتم،" },
  { startSec: 63.0, endSec: 68.97, text: "دقیق‌ترش به‌طور میانگین ۲۳ دقیقه‌س تا مغزت برگرده سر کار قبلی.", emphasis: true },
  { startSec: 69.33, endSec: 71.0, text: "دوم، سوزنِ دوپامین.", emphasis: true },
  { startSec: 71.3, endSec: 74.1, text: "دکتر آنا لمبکه تو دانشگاه استنفورد می‌گه" },
  { startSec: 74.47, endSec: 77.9, text: "گوشی مثل یه سوزن تزریق دوپامین دیجیتاله؛", emphasis: true },
  { startSec: 78.4, endSec: 80.0, text: "هر چی بیشتر شارژش کنی،" },
  { startSec: 80.27, endSec: 82.8, text: "سطح دوپامینت میاد زیر خط پایه", emphasis: true },
  { startSec: 83.3, endSec: 85.47, text: "و به محض اینکه گوشی رو می‌ذاری زمین،" },
  { startSec: 85.8, endSec: 87.7, text: "یه پوچی عجیب میاد سراغت", emphasis: true },
  { startSec: 88.1, endSec: 90.87, text: "که ریست‌شدنش تا ۳۰ روز وقت می‌خواد.", emphasis: true },
  { startSec: 91.17, endSec: 93.53, text: "سوم، فرار از تنبلیِ مفید.", emphasis: true },
  { startSec: 93.83, endSec: 96.3, text: "کاتینا باجاج از دانشگاه کلمبیا می‌گه" },
  { startSec: 96.57, endSec: 98.43, text: "اگه نذاری حوصلت سر بره" },
  { startSec: 98.73, endSec: 103.93, text: "و همش مغزت رو سرگرم کنی، مسیرهای عصبی جدید ساخته نمی‌شه؛" },
  { startSec: 104.17, endSec: 110.5, text: "در حالی که اصطکاک خوب و حوصله‌سربری، مغزت رو متراکم‌تر می‌کنه.", emphasis: true },
  { startSec: 110.83, endSec: 112.6, text: "دانشگاه دوک نشون داده" },
  { startSec: 112.93, endSec: 118.17, text: "فقط خاموش‌کردن نوتیفیکیشنا، چک‌کردن گوشی رو ۲۰ درصد کم می‌کنه.", emphasis: true },
  { startSec: 118.4, endSec: 119.37, text: "پس بگو ببینم:" },
  { startSec: 119.83, endSec: 126.63, text: "آخرین باری که جرئت کردی ۱۰ دقیقه بدون گوشی بشینی کی بوده؟", emphasis: true },
  { startSec: 126.93, endSec: 130.07, text: "بفرست واسه اونی که می‌گه «بذا یه لحظه گوشیمو چک کنم»!", emphasis: true },
  { startSec: 130.37, endSec: 134.1, text: "اگه برات جالب بود یه سر به پیجم بزن یا فالو کن؛" },
  { startSec: 134.15, endSec: 137.7, text: "گمم نکنی، چون هر چی باشه الان نتیجه گرفتیم که...", emphasis: true }
];

const EP23_NARRATIVE_CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, f(23.8)),
  NARRATIVE_CAMERA.claustrophobicPressure(f(23.8), f(52.2)),
  NARRATIVE_CAMERA.explainingPan(f(52.2), f(110.6)),
  NARRATIVE_CAMERA.clarityRelease(f(110.6), EP23_TOTAL_FRAMES),
];

const EP23_ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "closed", heartGlow: 1.0 },
  { frame: f(9.5), emotion: "anxious", stageX: 0, stageY: 0, facingDeg: -8, handPose: "temple", heartGlow: 1.0 },
  { frame: f(24.17), emotion: "explaining", stageX: -140, stageY: -6, facingDeg: 14, handPose: "open", heartGlow: 1.0 },
  { frame: f(29.13), emotion: "explaining", stageX: 145, stageY: -6, facingDeg: -14, handPose: "open", heartGlow: 1.0 },
  { frame: f(42.1), emotion: "explaining", stageX: -140, stageY: 0, facingDeg: 14, handPose: "open", heartGlow: 1.0 },
  { frame: f(52.2), emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.96 },
  { frame: f(55.13), emotion: "clarity", stageX: 150, stageY: 0, facingDeg: -14, handPose: "reach", heartGlow: 1.0 },
  { frame: f(69.33), emotion: "clarity", stageX: -150, stageY: 0, facingDeg: 14, handPose: "reach", heartGlow: 1.0 },
  { frame: f(91.17), emotion: "clarity", stageX: 150, stageY: 0, facingDeg: -14, handPose: "reach", heartGlow: 1.0 },
  { frame: f(110.83), emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach", heartGlow: 1.0 },
  { frame: f(130.37), emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.95 },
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
  const color = frame < f(24.0) ? "239, 68, 68" : frame < f(55.0) ? "245, 158, 11" : "251, 191, 36";
  return { x, y, color };
}

const FocusDrainHookChart: React.FC<{ frame: number }> = ({ frame }) => {
  const start = f(0.13);
  const end = f(23.8);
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
        top: 215,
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
  const start = f(24.0);
  const end = f(29.0);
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
        top: 215,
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
  const start = f(29.0);
  const end = f(42.0);
  if (frame < start || frame > end) return null;
  const opacity = interpolate(frame, [start, start + 8, end - 8, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const p1 = interpolate(frame, [f(33.0), f(36.0)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p2 = interpolate(frame, [f(35.8), f(38.8)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p3 = interpolate(frame, [f(39.0), f(41.2)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const rows = [
    { year: "۲۰۰۴", val: "۱۵۰ ثانیه (۲.۵m)", h: 120 * p1, color: "#22C55E" },
    { year: "۲۰۱۲", val: "۷۵ ثانیه", h: 62 * p2, color: "#F59E0B" },
    { year: "۲۰۲۰", val: "۴۷ ثانیه (-۶۹٪)", h: 38 * p3, color: "#EF4444" },
  ];

  return (
    <div
      style={{
        position: "absolute",
        top: 215,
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
        <div style={{ width: 320, height: 145, display: "flex", alignItems: "flex-end", justifyContent: "space-around", borderBottom: "2px solid rgba(148,163,184,0.3)", paddingBottom: 6 }}>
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
  const start = f(42.0);
  const end = f(52.2);
  if (frame < start || frame > end) return null;
  const opacity = interpolate(frame, [start, start + 8, end - 8, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const prog = interpolate(frame, [f(44.6), f(50.5)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 215,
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
    popStart: f(55.1),
    holdEnd: f(68.2),
    dockEnd: f(69.1),
  },
  {
    id: 2,
    badge: "پژوهش ۲ از ۳ · دانشگاه استنفورد (دکتر آنا لمبکه)",
    title: "سقوطِ دوپامین به زیرِ خطِ پایه",
    subtitle: "پوچی بعد از گوشی؛ ریست مسیر پاداش تا ۳۰ روز زمان می‌خواد",
    shortLabel: "۲. سقوط خط پایه دوپامین",
    popStart: f(69.3),
    holdEnd: f(90.0),
    dockEnd: f(90.9),
  },
  {
    id: 3,
    badge: "پژوهش ۳ از ۳ · دانشگاه کلمبیا (کاتینا باجاج)",
    title: "تنبلیِ مفید = تراکمِ عصبیِ بیشتر",
    subtitle: "اصطکاک خوب و حوصله‌سربری مسیرهای عصبی جدید می‌سازه",
    shortLabel: "۳. اصطکاک خوب و تراکم مغز",
    popStart: f(91.1),
    holdEnd: f(109.7),
    dockEnd: f(110.6),
  },
];

const PopOutAndCornerDockChecklist: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const boxShowStart = f(52.2);
  const boxHideEnd = f(110.8);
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
        const cardY = interpolate(dockP, [0, 1], [1085, 250]);
        const cardX = interpolate(dockP, [0, 1], [0, 240]);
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
  const dukeStart = f(110.8);
  const dukeEnd = f(118.4);
  const shareStart = f(126.9);
  const shareEnd = f(134.0);

  if (frame >= dukeStart && frame <= dukeEnd) {
    const op = interpolate(frame, [dukeStart, dukeStart + 8, dukeEnd - 8, dukeEnd], [0, 1, 1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <div
        style={{
          position: "absolute",
          top: 215,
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
          top: 215,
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
  const heartY = 760 + pos.y;

  const rescuerStart = f(119.5);
  const rescuerEnd = f(126.8);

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
          heartCenterY={760}
          brandTopPx={152}
        />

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
          bottomOffsetPx={370}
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

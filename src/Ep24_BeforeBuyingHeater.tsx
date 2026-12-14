import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorEmotion, ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT_CSS, HmkBrandBadgeV2 } from "./HmkKineticTypeV2";
import { HmkSceneStageV2 } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import { compileStoryboardActingClips } from "./acting";
import {
  OverlayPlacementBox,
  compileCinematographyBundle,
  compileFramingToCameraCuts,
  compileSyncManifest,
} from "./cinematography";
import envData from "./ep24_before_buying_heater_env.json";
import { ep24BeforeBuyingHeaterStoryboardPlan } from "./storyboard/ep24BeforeBuyingHeaterStoryboard";

export const EP24_FPS = ep24BeforeBuyingHeaterStoryboardPlan.fps;
export const EP24_TOTAL_FRAMES = ep24BeforeBuyingHeaterStoryboardPlan.totalFrames;

// Exact speech-onset timestamps extracted from ep24_vo_master.wav
export const EP24_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 3.05, text: "وقتی خبر قطعی برق و گاز می‌رسه،", emphasis: true },
  { startSec: 3.05, endSec: 4.65, text: "اولین سؤالی که تو سرت میاد چیه؟", emphasis: true },
  { startSec: 4.65, endSec: 6.5, text: "چقدر گرون‌تر می‌شه؟ دیر نشه؟" },
  { startSec: 6.55, endSec: 8.35, text: "همه خریدن؟ من عقبم؟" },
  { startSec: 8.35, endSec: 11.05, text: "چرا همه‌ی سؤال‌هات درباره‌ی خریدنه؟", emphasis: true },
  { startSec: 11.25, endSec: 12.5, text: "چون خریدن = کاری کردم!", emphasis: true },
  { startSec: 12.7, endSec: 16.2, text: "از این همه سؤال، کدوم جوابش دست توئه؟", emphasis: true },
  { startSec: 16.25, endSec: 18.4, text: "قطعی؟ ✗   قیمت؟ ✗" },
  { startSec: 18.4, endSec: 20.6, text: "درزگیری و پرده ✓   یک اتاق گرم ✓" },
  { startSec: 20.6, endSec: 22.8, text: "سالمندِ همسایه ✓" },
  { startSec: 22.85, endSec: 24.75, text: "اگه امشب قطع شه، برنامه داری؟", emphasis: true },
  { startSec: 24.75, endSec: 26.25, text: "یک اتاق، در بسته، همه همونجا" },
  { startSec: 26.3, endSec: 27.6, text: "لایه‌ی لباس و نوشیدنی گرم" },
  { startSec: 27.6, endSec: 29.4, text: "اجاق، زغال، ژنراتور در اتاق بسته: هرگز ✗", emphasis: true },
  { startSec: 29.4, endSec: 30.58, text: "یا فقط ترس داری؟", emphasis: true },
  { startSec: 32.58, endSec: 36.36, text: "هنوز می‌تونی ببینی. برنامه‌ات رو بنویس. ذخیره کن.", emphasis: true },
];

const EP24_ACTING_CLIPS = compileStoryboardActingClips(ep24BeforeBuyingHeaterStoryboardPlan);
const EP24_BUNDLE = compileCinematographyBundle(ep24BeforeBuyingHeaterStoryboardPlan, EP24_CAPTION_CUES);
const EP24_CAMERA_CUTS = compileFramingToCameraCuts(EP24_BUNDLE.framingProfiles);

const f = (sec: number) => Math.round(sec * EP24_FPS);

// Cue-anchored frame windows (5-frame anticipation)
const hookStart = 0;
const hookEnd = f(EP24_CAPTION_CUES[1].endSec);
const bubblesStart = Math.max(0, f(EP24_CAPTION_CUES[2].startSec) - 4);
const bubblesEnd = f(EP24_CAPTION_CUES[3].endSec);
const paradoxStart = Math.max(0, f(EP24_CAPTION_CUES[4].startSec) - 4);
const paradoxEnd = f(EP24_CAPTION_CUES[5].endSec);
const controlStart = Math.max(0, f(EP24_CAPTION_CUES[6].startSec) - 4);
const controlEnd = f(EP24_CAPTION_CUES[9].endSec);
const planStart = Math.max(0, f(EP24_CAPTION_CUES[10].startSec) - 4);
const planEnd = f(EP24_CAPTION_CUES[13].endSec);
const rescuerStart = Math.max(0, f(EP24_CAPTION_CUES[14].startSec) - 4);
const rescuerEnd = f(30.58);
const blackoutStart = f(30.58);
const blackoutEnd = f(32.58);
const flashlightStart = f(32.58);

export const EP24_PLACEMENTS: OverlayPlacementBox[] = [
  {
    id: "power-cut-alert-band1",
    label: "خبر قطعی برق و گاز",
    layer: "hook_banner",
    x: 80,
    y: 190,
    width: 920,
    height: 200,
    startFrame: hookStart,
    endFrame: hookEnd,
  },
  {
    id: "circle-of-control-band1",
    label: "تفکیک کنترل",
    layer: "enum_focus",
    x: 80,
    y: 170,
    width: 920,
    height: 270,
    startFrame: controlStart,
    endFrame: controlEnd,
  },
  {
    id: "if-then-safety-band3",
    label: "برنامه‌ی اگه... اون‌وقت...",
    layer: "rescuer",
    x: 80,
    y: 1030,
    width: 920,
    height: 280,
    startFrame: planStart,
    endFrame: planEnd,
  },
  {
    id: "therapeutic-rescuer",
    label: "سؤالِ نهایی",
    layer: "rescuer",
    x: 84,
    y: 1060,
    width: 886,
    height: 250,
    startFrame: rescuerStart,
    endFrame: rescuerEnd,
  },
];

export const EP24_SYNC_MANIFEST = compileSyncManifest({
  storyboard: ep24BeforeBuyingHeaterStoryboardPlan,
  cues: EP24_CAPTION_CUES,
  audioEnvelope: envData,
  placements: EP24_PLACEMENTS,
  preCueLeadFrames: 4,
});

function toActorEmotion(
  e: "neutral" | "anxious" | "explaining" | "clarity" | "sad"
): ActorEmotion {
  return e === "sad" ? "depressed" : e;
}

const EP24_ACTOR_KEYFRAMES: ActorV2Keyframe[] = ep24BeforeBuyingHeaterStoryboardPlan.scenes.map(
  (scene) => ({
    frame: f(scene.startSec),
    emotion: toActorEmotion(scene.characterState.emotion),
    handPose: scene.characterState.handPose,
    stageX: scene.characterState.stageX,
    stageY: scene.characterState.stageY,
    facingDeg: scene.characterState.facingDeg,
    spineBendDeg: scene.characterState.spineBendDeg,
    heartGlow: scene.characterState.heartGlow,
  })
);

/** Beat 1 (0–4.65s): Power/Gas Alert + Flame + Phone Notification + Verbatim Question */
const PowerCutAlertCard: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();
  if (frame < hookStart || frame > hookEnd) return null;
  const enter = spring({ frame: frame - hookStart, fps, config: { damping: 14, stiffness: 200 } });
  const exit = interpolate(frame, [hookEnd - 5, hookEnd], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        top: 195,
        left: 84,
        right: 84,
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [-18, 0])}px) scale(${interpolate(enter, [0, 1], [0.95, 1])})`,
        direction: "rtl",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: "rgba(15, 23, 42, 0.86)",
          border: "1.5px solid rgba(251, 191, 36, 0.45)",
          borderRadius: 22,
          padding: "18px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          boxShadow: "0 12px 34px rgba(0,0,0,0.45)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <svg width={44} height={44} viewBox="0 0 48 48">
            <circle cx={24} cy={24} r={22} fill="rgba(239,68,68,0.16)" stroke="#EF4444" strokeWidth={2} />
            <path d="M26 10L16 25h8l-2 13 10-15h-8l2-13z" fill="#FBBF24" />
            <line x1={12} y1={12} x2={36} y2={36} stroke="#EF4444" strokeWidth={3} strokeLinecap="round" />
          </svg>
          <svg width={40} height={40} viewBox="0 0 48 48">
            <path d="M24 8c5 7 11 13 11 21a11 11 0 1 1-22 0c0-5 3-10 6-13 1 3 3 5 5 5 0-5 0-9 0-13z" fill="#F59E0B" />
          </svg>
          <svg width={36} height={36} viewBox="0 0 48 48">
            <rect x={14} y={6} width={20} height={36} rx={4} fill="none" stroke="#94A3B8" strokeWidth={2.5} />
            <circle cx={32} cy={10} r={6} fill="#EF4444" />
          </svg>
        </div>

        <div
          style={{
            flex: 1,
            fontFamily: "Vazirmatn, sans-serif",
            fontSize: 30,
            fontWeight: 800,
            color: "#F8FAFC",
            lineHeight: 1.45,
          }}
        >
          وقتی خبر قطعی برق و گاز می‌رسه، اولین سؤالت چیه؟
        </div>

        <div
          style={{
            fontFamily: "Vazirmatn, sans-serif",
            fontSize: 46,
            fontWeight: 900,
            color: "#FBBF24",
          }}
        >
          ؟
        </div>
      </div>
    </div>
  );
};

/** Beat 2 (4.65–8.35s): Four Racing Bubbles + Heater / Price Tag / Cart */
const MindNoiseBubbles: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();
  if (frame < bubblesStart || frame > bubblesEnd) return null;
  const exit = interpolate(frame, [bubblesEnd - 5, bubblesEnd], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const bubbles = [
    { text: "چقدر گرون‌تر می‌شه؟", offset: 0 },
    { text: "دیر نشه؟", offset: 18 },
    { text: "همه خریدن؟", offset: 48 },
    { text: "من عقبم؟", offset: 68 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        top: 192,
        left: 72,
        right: 72,
        opacity: exit,
        direction: "rtl",
        pointerEvents: "none",
      }}
    >
      {/* Icons strip: Heater + Price Tag + Shopping Cart */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 28,
          marginBottom: 14,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 99, background: "rgba(30,41,59,0.85)", border: "1px solid rgba(148,163,184,0.3)" }}>
          <svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth={2}>
            <rect x={4} y={5} width={16} height={14} rx={2} />
            <line x1={8} y1={9} x2={8} y2={15} />
            <line x1={12} y1={9} x2={12} y2={15} />
            <line x1={16} y1={9} x2={16} y2={15} />
          </svg>
          <span style={{ fontFamily: "Vazirmatn, sans-serif", fontSize: 20, color: "#CBD5E1", fontWeight: 700 }}>بخاری</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 99, background: "rgba(30,41,59,0.85)", border: "1px solid rgba(239,68,68,0.4)" }}>
          <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth={2}>
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
            <circle cx={7} cy={7} r={1.5} fill="#EF4444" />
          </svg>
          <span style={{ fontFamily: "Vazirmatn, sans-serif", fontSize: 20, color: "#FCA5A5", fontWeight: 700 }}>قیمت</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 99, background: "rgba(30,41,59,0.85)", border: "1px solid rgba(251,191,36,0.45)" }}>
          <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#FBBF24" strokeWidth={2}>
            <circle cx={9} cy={21} r={1} />
            <circle cx={20} cy={21} r={1} />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          <span style={{ fontFamily: "Vazirmatn, sans-serif", fontSize: 20, color: "#FDE68A", fontWeight: 700 }}>سبد خرید</span>
        </div>
      </div>

      {/* 4 Staggered Bubbles */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {bubbles.map((b, i) => {
          const local = frame - (bubblesStart + b.offset);
          if (local < 0) return <div key={i} />;
          const pop = spring({ frame: local, fps, config: { damping: 12, stiffness: 220 } });
          return (
            <div
              key={i}
              style={{
                background: "rgba(15, 23, 42, 0.9)",
                border: "1.5px solid rgba(251, 191, 36, 0.45)",
                borderRadius: 18,
                padding: "14px 18px",
                textAlign: "center",
                fontFamily: "Vazirmatn, sans-serif",
                fontSize: 28,
                fontWeight: 800,
                color: "#F8FAFC",
                transform: `scale(${pop})`,
                opacity: pop,
              }}
            >
              «{b.text}»
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Beat 3 (8.35–12.50s): Paradox Hook — Buying = I Did Something */
const ParadoxEquationCard: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();
  if (frame < paradoxStart || frame > paradoxEnd) return null;
  const enter = spring({ frame: frame - paradoxStart, fps, config: { damping: 13, stiffness: 210 } });
  const eqEnter = spring({ frame: Math.max(0, frame - f(9.6)), fps, config: { damping: 12, stiffness: 230 } });
  const exit = interpolate(frame, [paradoxEnd - 5, paradoxEnd], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        top: 195,
        left: 84,
        right: 84,
        opacity: enter * exit,
        direction: "rtl",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: "rgba(15, 23, 42, 0.92)",
          border: "2px solid rgba(251, 191, 36, 0.55)",
          borderRadius: 24,
          padding: "20px 26px",
          textAlign: "center",
          boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
        }}
      >
        <div
          style={{
            fontFamily: "Vazirmatn, sans-serif",
            fontSize: 29,
            fontWeight: 800,
            color: "#E2E8F0",
            marginBottom: 12,
          }}
        >
          چرا همه‌ی سؤال‌هات درباره‌ی خریدنه؟
        </div>
        <div
          style={{
            display: "inline-block",
            padding: "10px 24px",
            borderRadius: 16,
            background: "rgba(251, 191, 36, 0.16)",
            border: "1.5px solid #FBBF24",
            fontFamily: "Vazirmatn, sans-serif",
            fontSize: 34,
            fontWeight: 900,
            color: "#FBBF24",
            transform: `scale(${interpolate(eqEnter, [0, 1], [0.85, 1])})`,
            opacity: eqEnter,
          }}
        >
          چون خریدن = کاری کردم
        </div>
      </div>
    </div>
  );
};

/** Beat 4 (12.70–22.80s): Concentric Control Circles + 5 Word-Synced Rows */
const ControlCircleCard: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();
  if (frame < controlStart || frame > controlEnd) return null;
  const enter = spring({ frame: frame - controlStart, fps, config: { damping: 14, stiffness: 200 } });
  const exit = interpolate(frame, [controlEnd - 5, controlEnd], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Exact word-synced hit times matching VO ("قطعی؟ نه. قیمت؟ نه. درزگیری و پرده؟ آره. یه اتاق گرم؟ آره. سالمند همسایه؟ آره.")
  const rows = [
    { label: "قطعی؟", mark: "✗", ok: false, triggerSec: 16.1 },
    { label: "قیمت؟", mark: "✗", ok: false, triggerSec: 17.2 },
    { label: "درزگیری و پرده", mark: "✓", ok: true, triggerSec: 18.25 },
    { label: "یک اتاق گرم", mark: "✓", ok: true, triggerSec: 19.65 },
    { label: "سالمندِ همسایه", mark: "✓", ok: true, triggerSec: 20.6 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        top: 1000,
        left: 72,
        right: 72,
        opacity: enter * exit,
        direction: "rtl",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: "rgba(15, 23, 42, 0.92)",
          border: "1.5px solid rgba(148, 163, 184, 0.35)",
          borderRadius: 24,
          padding: "16px 22px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
        }}
      >
        {/* Concentric Control Circles */}
        <svg width={180} height={180} viewBox="0 0 180 180" style={{ flexShrink: 0 }}>
          <circle cx={90} cy={90} r={80} fill="rgba(239,68,68,0.08)" stroke="#EF4444" strokeWidth={2.5} strokeDasharray="7 6" />
          <text x={90} y={24} textAnchor="middle" fill="#FCA5A5" fontSize={14} fontFamily="Vazirmatn" fontWeight={700}>
            خارج از کنترل ✗
          </text>
          <circle cx={90} cy={98} r={48} fill="rgba(251,191,36,0.16)" stroke="#FBBF24" strokeWidth={3} />
          <text x={90} y={102} textAnchor="middle" fill="#FDE68A" fontSize={15} fontFamily="Vazirmatn" fontWeight={900}>
            دستِ تو ✓
          </text>
        </svg>

        {/* 5 Synced Rows */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
          {rows.map((r, idx) => {
            const tFrame = f(r.triggerSec);
            const active = frame >= tFrame;
            const pop = active ? spring({ frame: frame - tFrame, fps, config: { damping: 12, stiffness: 250 } }) : 0.25;
            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "6px 14px",
                  borderRadius: 12,
                  background: active
                    ? r.ok
                      ? "rgba(251, 191, 36, 0.16)"
                      : "rgba(239, 68, 68, 0.16)"
                    : "rgba(30, 41, 59, 0.4)",
                  border: active
                    ? `1.5px solid ${r.ok ? "#FBBF24" : "#EF4444"}`
                    : "1px solid rgba(148,163,184,0.15)",
                  opacity: active ? 1 : 0.35,
                  transform: `scale(${active ? interpolate(pop, [0, 1], [0.92, 1]) : 0.98})`,
                }}
              >
                <span style={{ fontFamily: "Vazirmatn, sans-serif", fontSize: 25, fontWeight: 800, color: "#F8FAFC" }}>
                  {r.label}
                </span>
                <span
                  style={{
                    fontFamily: "Vazirmatn, sans-serif",
                    fontSize: 28,
                    fontWeight: 900,
                    color: r.ok ? "#FBBF24" : "#EF4444",
                  }}
                >
                  {r.mark}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/** Beat 5 (22.85–29.40s): Three Sequential If-Then Cards in Band 3 (exact verbatim CO safety text) */
const IfThenSafetyCards: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();
  if (frame < planStart || frame > planEnd) return null;

  const cards = [
    {
      start: f(EP24_CAPTION_CUES[10].startSec) - 4,
      end: f(EP24_CAPTION_CUES[11].endSec),
      title: "برنامه‌ی «اگه... اون‌وقت...»",
      text: "اگه برق رفت ← یک اتاق، در بسته، همه همونجا",
      danger: false,
      icon: (
        <svg width={50} height={50} viewBox="0 0 48 48" fill="none" stroke="#FBBF24" strokeWidth={2.2}>
          <rect x={8} y={10} width={32} height={28} rx={4} />
          <path d="M22 38V24h6v14" />
          <circle cx={15} cy={20} r={2.5} fill="#FBBF24" />
          <circle cx={33} cy={20} r={2.5} fill="#FBBF24" />
        </svg>
      ),
    },
    {
      start: f(EP24_CAPTION_CUES[12].startSec) - 4,
      end: f(EP24_CAPTION_CUES[12].endSec),
      title: "حفظ گرمای بدن",
      text: "اگه سردم شد ← لایه‌ی لباس و نوشیدنی گرم",
      danger: false,
      icon: (
        <svg width={50} height={50} viewBox="0 0 48 48" fill="none" stroke="#FBBF24" strokeWidth={2.2}>
          <path d="M12 20h18v12a6 6 0 0 1-6 6h-6a6 6 0 0 1-6-6V20z" />
          <path d="M30 22h4a3 3 0 0 1 0 6h-4" />
          <path d="M18 12c0-2 2-3 2-5M24 12c0-2 2-3 2-5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      start: f(EP24_CAPTION_CUES[13].startSec) - 4,
      end: f(EP24_CAPTION_CUES[13].endSec),
      title: "هشدار مونوکسید کربن",
      text: "اجاق، زغال، ژنراتور در اتاق بسته: هرگز ✗",
      danger: true,
      icon: (
        <svg width={50} height={50} viewBox="0 0 48 48" fill="none">
          <circle cx={24} cy={24} r={20} fill="rgba(239,68,68,0.18)" stroke="#EF4444" strokeWidth={2.5} />
          <path d="M16 30h16l-2-10H18l-2 10z" stroke="#FCA5A5" strokeWidth={2} />
          <line x1={12} y1={12} x2={36} y2={36} stroke="#EF4444" strokeWidth={3.5} strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  const activeCard = cards.find((c) => frame >= c.start && frame <= c.end);
  if (!activeCard) return null;

  const enter = spring({ frame: frame - activeCard.start, fps, config: { damping: 13, stiffness: 220 } });
  const exit = interpolate(frame, [activeCard.end - 4, activeCard.end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        top: 1035,
        left: 78,
        right: 78,
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [16, 0])}px)`,
        direction: "rtl",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: activeCard.danger ? "rgba(69, 10, 10, 0.92)" : "rgba(15, 23, 42, 0.92)",
          border: `2px solid ${activeCard.danger ? "#EF4444" : "#FBBF24"}`,
          borderRadius: 24,
          padding: "20px 24px",
          display: "flex",
          alignItems: "center",
          gap: 18,
          boxShadow: "0 16px 40px rgba(0,0,0,0.55)",
        }}
      >
        <div style={{ flexShrink: 0 }}>{activeCard.icon}</div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: "Vazirmatn, sans-serif",
              fontSize: 22,
              fontWeight: 700,
              color: activeCard.danger ? "#FCA5A5" : "#FBBF24",
              marginBottom: 6,
            }}
          >
            {activeCard.title}
          </div>
          <div
            style={{
              fontFamily: "Vazirmatn, sans-serif",
              fontSize: 30,
              fontWeight: 900,
              color: "#F8FAFC",
              lineHeight: 1.4,
            }}
          >
            {activeCard.text}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Ep24_BeforeBuyingHeater: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isBlackout = frame >= blackoutStart && frame < blackoutEnd;
  const isFlashlight = frame >= flashlightStart;

  if (isBlackout) {
    return <AbsoluteFill style={{ backgroundColor: "#000000" }} />;
  }

  const flashAlpha = isFlashlight
    ? spring({ frame: frame - flashlightStart, fps, config: { damping: 18, stiffness: 120 } })
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: isFlashlight ? "#000000" : "#11151D" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      {isFlashlight ? (
        <AbsoluteFill style={{ backgroundColor: "#000000", opacity: flashAlpha }}>
          {/* Phone Flashlight Radial Beam */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 50% 56%, rgba(251, 191, 36, 0.26) 0%, rgba(251, 191, 36, 0.08) 32%, rgba(0, 0, 0, 0.98) 68%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 640,
              left: 90,
              right: 90,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 24,
              direction: "rtl",
            }}
          >
            {/* Small Phone Flashlight Icon */}
            <svg width={72} height={72} viewBox="0 0 64 64" fill="none">
              <circle cx={32} cy={32} r={28} fill="rgba(251,191,36,0.22)" />
              <circle cx={32} cy={32} r={10} fill="#FBBF24" />
            </svg>
            <div
              style={{
                fontFamily: "Vazirmatn, sans-serif",
                fontSize: 40,
                fontWeight: 900,
                color: "#F8FAFC",
                lineHeight: 1.55,
                textShadow: "0 4px 24px rgba(251,191,36,0.35)",
              }}
            >
              هنوز می‌تونی ببینی.
              <br />
              برنامه‌ات رو بنویس. ذخیره کن.
            </div>
          </div>

          <HmkCaptionTrack
            cues={EP24_CAPTION_CUES}
            audioEnvelope={envData}
            bottomOffsetPx={370}
          />
          <HmkBrandBadgeV2 position="bottom-center" glow />
        </AbsoluteFill>
      ) : (
        <HmkSceneStageV2
          cameraCuts={EP24_CAMERA_CUTS}
          actorKeyframes={EP24_ACTOR_KEYFRAMES}
          cameraMode="gentle_drift"
          stageTheme="charcoal_heart"
          showCompassBackdrop
        >
          <HmkBrandSignatureHook
            heartCenterX={540}
            heartCenterY={581}
            brandTopPx={148}
          />

          {/* Band 2: Centered Hero Character with unobstructed golden heart */}
          <div
            style={{
              position: "absolute",
              top: 130,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              pointerEvents: "none",
            }}
          >
            <HmkActorRigV2
              keyframes={EP24_ACTOR_KEYFRAMES}
              actingClips={EP24_ACTING_CLIPS}
              audioEnvelope={envData}
              scale={1.08}
            />
          </div>

          {/* Band 1 Props */}
          <PowerCutAlertCard frame={frame} />
          <MindNoiseBubbles frame={frame} />
          <ParadoxEquationCard frame={frame} />
          <ControlCircleCard frame={frame} />

          {/* Band 3 Props */}
          <IfThenSafetyCards frame={frame} />
          <HmkTherapeuticRescuer
            startFrame={rescuerStart}
            endFrame={rescuerEnd}
            top={1060}
            question="یا فقط ترس داری؟"
          />

          {/* Band 4: Subtitles + Brand Badge */}
          <HmkCaptionTrack
            cues={EP24_CAPTION_CUES}
            audioEnvelope={envData}
            bottomOffsetPx={370}
          />
          <HmkBrandBadgeV2 position="bottom-center" />
        </HmkSceneStageV2>
      )}
    </AbsoluteFill>
  );
};

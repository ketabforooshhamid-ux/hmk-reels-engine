import React from "react";
import { AbsoluteFill, Composition, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkBrandBadgeV2 } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep25_emptynest_env.json";

export const EP25_FPS = 30;
export const EP25_TOTAL_FRAMES = 1056;

const f = (sec: number) => Math.round(sec * EP25_FPS);

export const EP25_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.27, endSec: 2.15, text: "سردیِ بعدِ رفتنِ بچه‌ها", emphasis: true },
  { startSec: 2.45, endSec: 3.93, text: "بی‌محبتی نیست!", emphasis: true },
  { startSec: 4.25, endSec: 6.33, text: "سندرمِ آشیانه‌یِ خالیه!", emphasis: true },
  { startSec: 6.73, endSec: 8.20, text: "یه عمر زندگیت،" },
  { startSec: 8.50, endSec: 9.93, text: "دورِ بچه‌ها چرخیده...", emphasis: true },
  { startSec: 10.23, endSec: 11.23, text: "حالا که رفتن،" },
  { startSec: 11.55, endSec: 13.57, text: "یه سکوتِ سنگین میاد تو خونه.", emphasis: true },
  { startSec: 14.13, endSec: 16.63, text: "فکر می‌کنی اختلافاتون تازه شروع شده..." },
  { startSec: 16.95, endSec: 19.77, text: "اما فقط حائلِ میونتون برداشته شده.", emphasis: true },
  { startSec: 20.30, endSec: 22.00, text: "سوگواری حقِّ توئه،", emphasis: true },
  { startSec: 22.30, endSec: 23.30, text: "بی‌احساسِ گناه..." },
  { startSec: 23.67, endSec: 24.90, text: "وقتشه خودتو،", emphasis: true },
  { startSec: 25.33, endSec: 26.70, text: "جدا از نقشِ والد،" },
  { startSec: 27.03, endSec: 28.00, text: "دوباره بسازی.", emphasis: true },
  { startSec: 28.70, endSec: 30.25, text: "بفرست واسه مادر یا پدری", emphasis: true },
  { startSec: 30.55, endSec: 31.73, text: "که نیاز داره بشنوه!", emphasis: true },
  { startSec: 32.10, endSec: 33.57, text: "فالو کن گمم نکنی،" },
  { startSec: 33.87, endSec: 35.15, text: "چون تو این سکوت...", emphasis: true },
];

const EP25_NARRATIVE_CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, f(6.4)),
  NARRATIVE_CAMERA.claustrophobicPressure(f(6.4), f(13.8)),
  NARRATIVE_CAMERA.explainingPan(f(13.8), f(20.1)),
  NARRATIVE_CAMERA.clarityRelease(f(20.1), EP25_TOTAL_FRAMES),
];

const EP25_ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "closed", heartGlow: 0.95 },
  { frame: f(4.2), emotion: "explaining", stageX: 0, stageY: 0, facingDeg: -6, handPose: "open", heartGlow: 1.0 },
  { frame: f(6.7), emotion: "anxious", stageX: -65, stageY: 0, facingDeg: 10, handPose: "temple", heartGlow: 0.9 },
  { frame: f(14.0), emotion: "explaining", stageX: 65, stageY: 0, facingDeg: -10, handPose: "open", heartGlow: 0.96 },
  { frame: f(20.2), emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach", heartGlow: 1.0 },
  { frame: f(28.5), emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 1.0 },
  { frame: f(32.1), emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.96 },
];

function getInterpolatedStagePos(frame: number): { x: number; y: number; color: string } {
  let x = 0;
  let y = 0;
  for (let i = 0; i < EP25_ACTOR_KEYFRAMES.length - 1; i++) {
    const a = EP25_ACTOR_KEYFRAMES[i];
    const b = EP25_ACTOR_KEYFRAMES[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const p = interpolate(frame, [a.frame, b.frame], [0, 1], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      x = interpolate(p, [0, 1], [a.stageX, b.stageX]);
      y = interpolate(p, [0, 1], [a.stageY, b.stageY]);
      break;
    }
  }
  const color = frame >= f(20.2) ? "45, 212, 191" : frame >= f(14.0) ? "251, 191, 36" : "248, 113, 113";
  return { x, y, color };
}

const cardShell: React.CSSProperties = {
  position: "absolute",
  left: 72,
  width: 936,
  borderRadius: 26,
  background: "rgba(15, 23, 42, 0.88)",
  border: "1.5px solid rgba(148, 163, 184, 0.28)",
  boxShadow: "0 18px 48px rgba(0, 0, 0, 0.48)",
  backdropFilter: "blur(12px)",
  padding: "24px 30px",
  direction: "rtl",
  fontFamily: HMK_V2_FONT,
  color: "#F8FAFC",
};

const HookDiagnosisCard: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const start = 0;
  const end = f(6.45);
  if (frame < start || frame > end) return null;
  const enter = spring({ frame: frame - start, fps, config: { damping: 16, stiffness: 220 } });
  const exit = interpolate(frame, [end - 8, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const opacity = enter * exit;
  const translateY = interpolate(enter, [0, 1], [18, 0]);
  const revealDiag = frame >= f(3.9);

  return (
    <div style={{ ...cardShell, top: 205, height: 245, opacity, transform: `translateY(${translateY}px)` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <span
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: "#FBBF24",
            background: "rgba(251, 191, 36, 0.14)",
            border: "1px solid rgba(251, 191, 36, 0.38)",
            borderRadius: 999,
            padding: "6px 18px",
          }}
        >
          بازخوانیِ روان‌شناختی
        </span>
        <span style={{ fontSize: 22, color: "#94A3B8" }}>پس از رفتنِ فرزندان</span>
      </div>

      <div style={{ fontSize: 38, fontWeight: 800, lineHeight: 1.35, color: "#F8FAFC", marginBottom: 16 }}>
        {revealDiag ? "سندرمِ آشیانه‌یِ خالی" : "سردیِ خونه = بی‌محبتی؟"}
      </div>

      <div style={{ display: "flex", gap: 16 }}>
        <div
          style={{
            flex: 1,
            borderRadius: 16,
            padding: "12px 18px",
            background: "rgba(248, 113, 113, 0.14)",
            border: "1px solid rgba(248, 113, 113, 0.4)",
            fontSize: 24,
            fontWeight: 700,
            color: "#FCA5A5",
          }}
        >
          ✗ بی‌تفاوتی یا سردشدنِ رابطه
        </div>
        <div
          style={{
            flex: 1,
            borderRadius: 16,
            padding: "12px 18px",
            background: revealDiag ? "rgba(45, 212, 191, 0.16)" : "rgba(148, 163, 184, 0.1)",
            border: revealDiag ? "1px solid rgba(45, 212, 191, 0.5)" : "1px solid rgba(148, 163, 184, 0.2)",
            fontSize: 24,
            fontWeight: 700,
            color: revealDiag ? "#5EEAD4" : "#94A3B8",
          }}
        >
          ✓ سوگواریِ تغییرِ نقشِ والد
        </div>
      </div>
    </div>
  );
};

const SilenceShiftChart: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const start = f(6.5);
  const end = f(13.75);
  if (frame < start || frame > end) return null;
  const enter = spring({ frame: frame - start, fps, config: { damping: 16, stiffness: 210 } });
  const exit = interpolate(frame, [end - 8, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bar1 = interpolate(frame, [start + 4, start + 26], [0, 92], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bar2 = interpolate(frame, [f(10.0), f(11.8)], [0, 88], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ ...cardShell, top: 200, height: 280, opacity: enter * exit }}>
      <div style={{ fontSize: 28, fontWeight: 800, color: "#F8FAFC", marginBottom: 20 }}>
        وقتی مدارِ زندگی خالی می‌شه...
      </div>

      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 23, marginBottom: 8 }}>
          <span style={{ color: "#CBD5E1", fontWeight: 600 }}>سال‌های گذشته: محوریتِ بچه‌ها</span>
          <span style={{ color: "#FBBF24", fontWeight: 800 }}>۹۲٪ انرژی روزانه</span>
        </div>
        <div style={{ height: 22, borderRadius: 999, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
          <div
            style={{
              width: `${bar1}%`,
              height: "100%",
              borderRadius: 999,
              background: "linear-gradient(90deg, #F59E0B, #FBBF24)",
            }}
          />
        </div>
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 23, marginBottom: 8 }}>
          <span style={{ color: "#CBD5E1", fontWeight: 600 }}>امروز: سکوتِ ناگهانیِ خونه</span>
          <span style={{ color: "#FCA5A5", fontWeight: 800 }}>خلأِ نقش و معنا</span>
        </div>
        <div style={{ height: 22, borderRadius: 999, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
          <div
            style={{
              width: `${bar2}%`,
              height: "100%",
              borderRadius: 999,
              background: "linear-gradient(90deg, #EF4444, #F87171)",
            }}
          />
        </div>
      </div>
    </div>
  );
};

const BufferRemovalTable: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const start = f(13.85);
  const end = f(20.05);
  if (frame < start || frame > end) return null;
  const enter = spring({ frame: frame - start, fps, config: { damping: 16, stiffness: 210 } });
  const exit = interpolate(frame, [end - 8, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const rows = [
    { label: "تصورِ سطحی", val: "اختلافاتِ تازه بینِ ما", color: "#FCA5A5", at: start },
    { label: "واقعیتِ پنهان", val: "حائلِ میونِ زن و شوهر برداشته شد", color: "#5EEAD4", at: f(16.7) },
    { label: "نتیجه‌یِ فوری", val: "دیده‌شدنِ نیازهایِ قدیمی", color: "#FDE68A", at: f(17.8) },
  ];

  return (
    <div style={{ ...cardShell, top: 195, height: 315, opacity: enter * exit }}>
      <div style={{ fontSize: 28, fontWeight: 800, color: "#F8FAFC", marginBottom: 16 }}>
        چرا الان تنش یا سردی بیشتر حس می‌شه؟
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {rows.map((r, idx) => {
          const rOp = interpolate(frame, [r.at, r.at + 8], [0.25, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div
              key={idx}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "14px 18px",
                borderRadius: 16,
                background: "rgba(30, 41, 59, 0.85)",
                border: "1px solid rgba(148, 163, 184, 0.22)",
                opacity: rOp,
              }}
            >
              <span style={{ fontSize: 23, fontWeight: 700, color: "#94A3B8" }}>{r.label}</span>
              <span style={{ fontSize: 25, fontWeight: 800, color: r.color }}>{r.val}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const RecoveryChecklistCard: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const start = f(20.15);
  const end = f(28.35);
  if (frame < start || frame > end) return null;
  const enter = spring({ frame: frame - start, fps, config: { damping: 16, stiffness: 210 } });
  const exit = interpolate(frame, [end - 8, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const steps = [
    { text: "۱. سوگواری حقِّ توئه، بی‌احساسِ گناه", at: f(20.2) },
    { text: "۲. بازسازیِ هویتِ «من» جدا از نقشِ والد", at: f(23.5) },
    { text: "۳. ساختنِ فصلِ تازه برای خودت و خونه", at: f(26.5) },
  ];

  return (
    <div style={{ ...cardShell, top: 195, height: 315, opacity: enter * exit }}>
      <div style={{ fontSize: 28, fontWeight: 800, color: "#5EEAD4", marginBottom: 16 }}>
        سه قدمِ بازگشت به خودت
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {steps.map((s, idx) => {
          const active = frame >= s.at;
          return (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "14px 18px",
                borderRadius: 16,
                background: active ? "rgba(45, 212, 191, 0.14)" : "rgba(30, 41, 59, 0.7)",
                border: active ? "1.5px solid rgba(45, 212, 191, 0.55)" : "1px solid rgba(148, 163, 184, 0.2)",
              }}
            >
              <span style={{ fontSize: 26, fontWeight: 900, color: active ? "#2DD4BF" : "#64748B" }}>
                {active ? "✓" : "○"}
              </span>
              <span style={{ fontSize: 25, fontWeight: 700, color: active ? "#F8FAFC" : "#94A3B8" }}>
                {s.text}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const ShareAndLoopBanner: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const start = f(28.5);
  if (frame < start) return null;
  const enter = spring({ frame: frame - start, fps, config: { damping: 15, stiffness: 220 } });

  return (
    <div
      style={{
        ...cardShell,
        top: 215,
        height: 225,
        opacity: enter,
        background: "linear-gradient(135deg, rgba(15, 23, 42, 0.94), rgba(19, 78, 74, 0.85))",
        border: "1.5px solid rgba(45, 212, 191, 0.55)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        gap: 14,
      }}
    >
      <div style={{ fontSize: 31, fontWeight: 900, color: "#5EEAD4" }}>
        بفرست واسه مادر یا پدری که نیاز داره بشنوه
      </div>
      <div style={{ fontSize: 25, fontWeight: 700, color: "#F8FAFC" }}>
        فالو کن گُمَم نکنی؛ چون تو این سکوت...
      </div>
    </div>
  );
};

export const Ep25_EmptyNest: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pos = getInterpolatedStagePos(frame);
  const heartX = 540 + pos.x * 0.78;
  const heartY = 770 + pos.y * 0.78;

  const rescuerStart = f(24.0);
  const rescuerEnd = f(28.4);

  return (
    <AbsoluteFill style={{ backgroundColor: "#070B14" }}>
      <style>{HMK_V2_FONT_CSS}</style>
      <HmkSceneStageV2
        cameraCuts={EP25_NARRATIVE_CAMERA_CUTS}
        actorKeyframes={EP25_ACTOR_KEYFRAMES}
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
            keyframes={EP25_ACTOR_KEYFRAMES}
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

        <HookDiagnosisCard frame={frame} fps={fps} />
        <SilenceShiftChart frame={frame} fps={fps} />
        <BufferRemovalTable frame={frame} fps={fps} />
        <RecoveryChecklistCard frame={frame} fps={fps} />
        <ShareAndLoopBanner frame={frame} fps={fps} />

        <HmkTherapeuticRescuer
          startFrame={rescuerStart}
          endFrame={rescuerEnd}
          top={1075}
          question="الان که خونه ساکت شده، چه بخشی از خودت هنوز منتظرِ دیده‌شدنه؟"
        />

        <HmkCaptionTrack
          cues={EP25_CAPTION_CUES}
          audioEnvelope={envData}
          bottomOffsetPx={350}
        />

        <HmkBrandBadgeV2
          position="bottom-center"
          glow={frame >= EP25_TOTAL_FRAMES - 120}
        />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

export const Ep25EmptyNestRoot: React.FC = () => (
  <Composition
    id="Ep25-EmptyNest"
    component={Ep25_EmptyNest}
    durationInFrames={EP25_TOTAL_FRAMES}
    fps={EP25_FPS}
    width={1080}
    height={1920}
  />
);

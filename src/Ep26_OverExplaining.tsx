import React from "react";
import { AbsoluteFill, Composition, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkBrandBadgeV2 } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep26_overexplaining_env.json";

export const EP26_FPS = 30;
export const EP26_TOTAL_FRAMES = 969;

const f = (sec: number) => Math.round(sec * EP26_FPS);

export const EP26_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.20, endSec: 1.57, text: "توضیحِ زیادی دادن،", emphasis: true },
  { startSec: 1.90, endSec: 3.00, text: "پُرچونگی نیست...", emphasis: true },
  { startSec: 3.27, endSec: 4.90, text: "زخمِ نشنیده‌شدنه!", emphasis: true },
  { startSec: 5.47, endSec: 7.43, text: "وقتی واسه یه «نه» گفتنِ ساده،" },
  { startSec: 7.70, endSec: 9.13, text: "یه رُمان دلیل میاری...", emphasis: true },
  { startSec: 9.47, endSec: 10.80, text: "یعنی یه‌جایی تو گذشته‌ت،" },
  { startSec: 11.20, endSec: 13.40, text: "فقط با توضیحِ زیاد امنیت داشتی.", emphasis: true },
  { startSec: 13.90, endSec: 15.47, text: "این دفاعِ راضی‌کردنه؛", emphasis: true },
  { startSec: 15.87, endSec: 16.80, text: "مغزت می‌ترسه" },
  { startSec: 17.07, endSec: 18.70, text: "اگه توضیح ندی، ترک بشی.", emphasis: true },
  { startSec: 19.17, endSec: 21.00, text: "اما هرچی بیشتر توضیح میدی،" },
  { startSec: 21.30, endSec: 22.73, text: "احترامِ کمتری می‌گیری!", emphasis: true },
  { startSec: 23.17, endSec: 23.67, text: "مکث کن...", emphasis: true },
  { startSec: 23.97, endSec: 24.57, text: "«نه» بگو،", emphasis: true },
  { startSec: 24.83, endSec: 25.53, text: "بدونِ توجیه.", emphasis: true },
  { startSec: 25.93, endSec: 28.07, text: "بفرست واسه اونی که واسه یه «نه» ساده،", emphasis: true },
  { startSec: 28.30, endSec: 29.40, text: "یه طومار می‌نویسه!", emphasis: true },
  { startSec: 29.87, endSec: 31.10, text: "فالو کن گمم نکنی،" },
  { startSec: 31.37, endSec: 32.13, text: "چون دفعه‌یِ بعد...", emphasis: true },
];

const EP26_NARRATIVE_CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, f(5.1)),
  NARRATIVE_CAMERA.claustrophobicPressure(f(5.1), f(13.6)),
  NARRATIVE_CAMERA.explainingPan(f(13.6), f(22.9)),
  NARRATIVE_CAMERA.clarityRelease(f(22.9), EP26_TOTAL_FRAMES),
];

const EP26_ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "closed", heartGlow: 0.95 },
  { frame: f(3.2), emotion: "explaining", stageX: 0, stageY: 0, facingDeg: -6, handPose: "open", heartGlow: 1.0 },
  { frame: f(5.4), emotion: "anxious", stageX: -65, stageY: 0, facingDeg: 10, handPose: "temple", heartGlow: 0.9 },
  { frame: f(13.8), emotion: "explaining", stageX: 65, stageY: 0, facingDeg: -10, handPose: "open", heartGlow: 0.96 },
  { frame: f(19.0), emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach", heartGlow: 0.98 },
  { frame: f(23.0), emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach", heartGlow: 1.0 },
  { frame: f(29.8), emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.96 },
];

function getInterpolatedStagePos(frame: number): { x: number; y: number; color: string } {
  let x = 0;
  let y = 0;
  for (let i = 0; i < EP26_ACTOR_KEYFRAMES.length - 1; i++) {
    const a = EP26_ACTOR_KEYFRAMES[i];
    const b = EP26_ACTOR_KEYFRAMES[i + 1];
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
  const color = frame >= f(23.0) ? "45, 212, 191" : frame >= f(13.8) ? "251, 191, 36" : "248, 113, 113";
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
  const end = f(5.15);
  if (frame < start || frame > end) return null;
  const enter = spring({ frame: frame - start, fps, config: { damping: 16, stiffness: 220 } });
  const exit = interpolate(frame, [end - 7, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const reveal = frame >= f(3.1);

  return (
    <div style={{ ...cardShell, top: 205, height: 245, opacity: enter * exit }}>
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
          الگویِ دفاعیِ پنهان
        </span>
        <span style={{ fontSize: 22, color: "#94A3B8" }}>توضیحِ بیش از حد</span>
      </div>

      <div style={{ fontSize: 38, fontWeight: 800, lineHeight: 1.35, color: "#F8FAFC", marginBottom: 16 }}>
        {reveal ? "زخمِ نشنیده‌شدن (Fawn)" : "توضیحِ زیادی = پُرچونگی؟"}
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
          ✗ عادتِ بی‌دلیل یا پُرحرفی
        </div>
        <div
          style={{
            flex: 1,
            borderRadius: 16,
            padding: "12px 18px",
            background: reveal ? "rgba(45, 212, 191, 0.16)" : "rgba(148, 163, 184, 0.1)",
            border: reveal ? "1px solid rgba(45, 212, 191, 0.5)" : "1px solid rgba(148, 163, 184, 0.2)",
            fontSize: 24,
            fontWeight: 700,
            color: reveal ? "#5EEAD4" : "#94A3B8",
          }}
        >
          ✓ تلاش برای خریدنِ امنیت
        </div>
      </div>
    </div>
  );
};

const OverExplainingBars: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const start = f(5.25);
  const end = f(13.6);
  if (frame < start || frame > end) return null;
  const enter = spring({ frame: frame - start, fps, config: { damping: 16, stiffness: 210 } });
  const exit = interpolate(frame, [end - 7, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bar1 = interpolate(frame, [start + 4, start + 26], [0, 90], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bar2 = interpolate(frame, [f(9.4), f(11.6)], [0, 84], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ ...cardShell, top: 200, height: 280, opacity: enter * exit }}>
      <div style={{ fontSize: 28, fontWeight: 800, color: "#F8FAFC", marginBottom: 20 }}>
        چرا واسه یه «نه» ساده، یه رُمان دلیل میاری؟
      </div>

      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 23, marginBottom: 8 }}>
          <span style={{ color: "#CBD5E1", fontWeight: 600 }}>حجمِ توجیه و دلیل‌آوردن</span>
          <span style={{ color: "#FBBF24", fontWeight: 800 }}>۹۰٪ انرژیِ دفاعی</span>
        </div>
        <div style={{ height: 22, borderRadius: 999, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
          <div style={{ width: `${bar1}%`, height: "100%", borderRadius: 999, background: "linear-gradient(90deg, #F59E0B, #FBBF24)" }} />
        </div>
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 23, marginBottom: 8 }}>
          <span style={{ color: "#CBD5E1", fontWeight: 600 }}>ریشه: نیاز به امنیتِ گذشته</span>
          <span style={{ color: "#FCA5A5", fontWeight: 800 }}>اضطرابِ طردشدن</span>
        </div>
        <div style={{ height: 22, borderRadius: 999, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
          <div style={{ width: `${bar2}%`, height: "100%", borderRadius: 999, background: "linear-gradient(90deg, #EF4444, #F87171)" }} />
        </div>
      </div>
    </div>
  );
};

const FawnMechanismTable: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const start = f(13.7);
  const end = f(22.9);
  if (frame < start || frame > end) return null;
  const enter = spring({ frame: frame - start, fps, config: { damping: 16, stiffness: 210 } });
  const exit = interpolate(frame, [end - 7, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const rows = [
    { label: "نامِ الگو", val: "دفاعِ راضی‌کردن (Fawn)", color: "#FDE68A", at: start },
    { label: "ترسِ مغز", val: "اگه توضیح ندم، ترک می‌شم", color: "#FCA5A5", at: f(15.8) },
    { label: "هزینه‌یِ پنهان", val: "توضیح بیشتر = احترامِ کمتر", color: "#5EEAD4", at: f(19.1) },
  ];

  return (
    <div style={{ ...cardShell, top: 195, height: 315, opacity: enter * exit }}>
      <div style={{ fontSize: 28, fontWeight: 800, color: "#F8FAFC", marginBottom: 16 }}>
        معادله‌یِ پنهانِ توضیح‌دهی:
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {rows.map((r, idx) => {
          const rOp = interpolate(frame, [r.at, r.at + 7], [0.25, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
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

const BoundaryChecklistCard: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const start = f(23.0);
  const end = f(25.8);
  if (frame < start || frame > end) return null;
  const enter = spring({ frame: frame - start, fps, config: { damping: 16, stiffness: 220 } });
  const exit = interpolate(frame, [end - 6, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const steps = [
    { text: "۱. قبل از جواب‌دادن، ۳ ثانیه مکث کن", at: f(23.1) },
    { text: "۲. یک «نهِ» کوتاه و محترمانه بگو", at: f(23.9) },
    { text: "۳. بدونِ توجیه و عذرخواهیِ اضافه", at: f(24.7) },
  ];

  return (
    <div style={{ ...cardShell, top: 195, height: 315, opacity: enter * exit }}>
      <div style={{ fontSize: 28, fontWeight: 800, color: "#5EEAD4", marginBottom: 16 }}>
        تمرینِ مرزگذاریِ سالم:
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
  const start = f(25.85);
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
      <div style={{ fontSize: 30, fontWeight: 900, color: "#5EEAD4" }}>
        بفرست واسه اونی که واسه یه «نه» ساده، یه طومار می‌نویسه!
      </div>
      <div style={{ fontSize: 25, fontWeight: 700, color: "#F8FAFC" }}>
        فالو کن گُمَم نکنی؛ چون دفعه‌یِ بعد...
      </div>
    </div>
  );
};

export const Ep26_OverExplaining: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pos = getInterpolatedStagePos(frame);
  const heartX = 540 + pos.x * 0.78;
  const heartY = 770 + pos.y * 0.78;

  const rescuerStart = f(21.2);
  const rescuerEnd = f(25.7);

  return (
    <AbsoluteFill style={{ backgroundColor: "#070B14" }}>
      <style>{HMK_V2_FONT_CSS}</style>
      <HmkSceneStageV2
        cameraCuts={EP26_NARRATIVE_CAMERA_CUTS}
        actorKeyframes={EP26_ACTOR_KEYFRAMES}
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
            keyframes={EP26_ACTOR_KEYFRAMES}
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
        <OverExplainingBars frame={frame} fps={fps} />
        <FawnMechanismTable frame={frame} fps={fps} />
        <BoundaryChecklistCard frame={frame} fps={fps} />
        <ShareAndLoopBanner frame={frame} fps={fps} />

        <HmkTherapeuticRescuer
          startFrame={rescuerStart}
          endFrame={rescuerEnd}
          top={1075}
          question="آخرین بار کی بدونِ توضیحِ اضافه، یک «نهِ» راحت گفتی؟"
        />

        <HmkCaptionTrack
          cues={EP26_CAPTION_CUES}
          audioEnvelope={envData}
          bottomOffsetPx={350}
        />

        <HmkBrandBadgeV2
          position="bottom-center"
          glow={frame >= EP26_TOTAL_FRAMES - 120}
        />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

export const Ep26OverExplainingRoot: React.FC = () => (
  <Composition
    id="Ep26-OverExplaining"
    component={Ep26_OverExplaining}
    durationInFrames={EP26_TOTAL_FRAMES}
    fps={EP26_FPS}
    width={1080}
    height={1920}
  />
);

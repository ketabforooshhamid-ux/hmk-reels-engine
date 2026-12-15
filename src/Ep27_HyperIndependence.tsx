import React from "react";
import { AbsoluteFill, Composition, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkBrandBadgeV2 } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep27_hyperindependence_env.json";

export const EP27_FPS = 30;
export const EP27_TOTAL_FRAMES = 907;

const f = (sec: number) => Math.round(sec * EP27_FPS);

export const EP27_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.27, endSec: 1.53, text: "همیشه قوی بودن،", emphasis: true },
  { startSec: 1.80, endSec: 3.10, text: "قدرتِ شخصیت نیست...", emphasis: true },
  { startSec: 3.40, endSec: 5.03, text: "زخمِ بی‌تکیه‌گاهیه!", emphasis: true },
  { startSec: 5.53, endSec: 7.10, text: "وقتی حتی تو سخت‌ترین روزها" },
  { startSec: 7.38, endSec: 8.93, text: "به هیچ‌کس رو نمی‌زنی...", emphasis: true },
  { startSec: 9.27, endSec: 10.90, text: "یعنی یه‌جایی یاد گرفتی" },
  { startSec: 11.20, endSec: 12.50, text: "اگه تکیه کنی، زمین می‌خوری.", emphasis: true },
  { startSec: 13.10, endSec: 14.87, text: "اسمش خودکفاییِ افراطیه؛", emphasis: true },
  { startSec: 15.33, endSec: 17.73, text: "مغزت کمک‌خواستن رو خطر می‌بینه.", emphasis: true },
  { startSec: 18.07, endSec: 19.77, text: "اما این زِرِه سنگین،" },
  { startSec: 20.03, endSec: 21.47, text: "آروم‌آروم تنهات می‌کنه!", emphasis: true },
  { startSec: 21.97, endSec: 22.73, text: "امروز یه بار...", emphasis: true },
  { startSec: 23.00, endSec: 24.40, text: "بذار یکی کنارت بایسته.", emphasis: true },
  { startSec: 24.97, endSec: 26.05, text: "بفرست واسه اونی که", emphasis: true },
  { startSec: 26.32, endSec: 27.40, text: "هیچ‌وقت از کسی کمک نمی‌خواد!", emphasis: true },
  { startSec: 27.90, endSec: 28.93, text: "فالو کن گمم نکنی،" },
  { startSec: 29.20, endSec: 29.97, text: "چون دفعه‌یِ بعد...", emphasis: true },
];

const EP27_NARRATIVE_CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, f(5.2)),
  NARRATIVE_CAMERA.claustrophobicPressure(f(5.2), f(12.8)),
  NARRATIVE_CAMERA.explainingPan(f(12.8), f(21.7)),
  NARRATIVE_CAMERA.clarityRelease(f(21.7), EP27_TOTAL_FRAMES),
];

const EP27_ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "closed", heartGlow: 0.95 },
  { frame: f(3.3), emotion: "explaining", stageX: 0, stageY: 0, facingDeg: -6, handPose: "open", heartGlow: 1.0 },
  { frame: f(5.5), emotion: "anxious", stageX: -65, stageY: 0, facingDeg: 10, handPose: "temple", heartGlow: 0.9 },
  { frame: f(13.0), emotion: "explaining", stageX: 65, stageY: 0, facingDeg: -10, handPose: "open", heartGlow: 0.96 },
  { frame: f(18.0), emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "closed", heartGlow: 0.92 },
  { frame: f(21.9), emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach", heartGlow: 1.0 },
  { frame: f(27.8), emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.96 },
];

function getInterpolatedStagePos(frame: number): { x: number; y: number; color: string } {
  let x = 0;
  let y = 0;
  for (let i = 0; i < EP27_ACTOR_KEYFRAMES.length - 1; i++) {
    const a = EP27_ACTOR_KEYFRAMES[i];
    const b = EP27_ACTOR_KEYFRAMES[i + 1];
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
  const color = frame >= f(21.9) ? "45, 212, 191" : frame >= f(13.0) ? "251, 191, 36" : "248, 113, 113";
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
  const end = f(5.25);
  if (frame < start || frame > end) return null;
  const enter = spring({ frame: frame - start, fps, config: { damping: 16, stiffness: 220 } });
  const exit = interpolate(frame, [end - 7, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const reveal = frame >= f(3.2);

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
          تله‌یِ دفاعیِ پنهان
        </span>
        <span style={{ fontSize: 22, color: "#94A3B8" }}>همیشه‌قوی‌بودن</span>
      </div>

      <div style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.35, color: "#F8FAFC", marginBottom: 16 }}>
        {reveal ? "زخمِ بی‌تکیه‌گاهی (Hyper-Independence)" : "همیشه قوی‌بودن = قدرت؟"}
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
          ✗ اعتمادبه‌نفسِ محض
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
          ✓ واکنشِ بقا به بی‌تکیه‌گاهی
        </div>
      </div>
    </div>
  );
};

const ArmorCostBars: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const start = f(5.35);
  const end = f(12.8);
  if (frame < start || frame > end) return null;
  const enter = spring({ frame: frame - start, fps, config: { damping: 16, stiffness: 210 } });
  const exit = interpolate(frame, [end - 7, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bar1 = interpolate(frame, [start + 4, start + 26], [0, 94], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bar2 = interpolate(frame, [f(9.2), f(11.4)], [0, 86], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ ...cardShell, top: 200, height: 280, opacity: enter * exit }}>
      <div style={{ fontSize: 28, fontWeight: 800, color: "#F8FAFC", marginBottom: 20 }}>
        وقتی به هیچ‌کس رو نمی‌زنی، چه اتفاقی می‌افته؟
      </div>

      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 23, marginBottom: 8 }}>
          <span style={{ color: "#CBD5E1", fontWeight: 600 }}>فشارِ حملِ همه‌چیز به تنهایی</span>
          <span style={{ color: "#FBBF24", fontWeight: 800 }}>۹۴٪ فرسودگیِ پنهان</span>
        </div>
        <div style={{ height: 22, borderRadius: 999, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
          <div style={{ width: `${bar1}%`, height: "100%", borderRadius: 999, background: "linear-gradient(90deg, #F59E0B, #FBBF24)" }} />
        </div>
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 23, marginBottom: 8 }}>
          <span style={{ color: "#CBD5E1", fontWeight: 600 }}>باورِ قدیمی: تکیه = زمین‌خوردن</span>
          <span style={{ color: "#FCA5A5", fontWeight: 800 }}>ترسِ از ناامیدشدن</span>
        </div>
        <div style={{ height: 22, borderRadius: 999, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
          <div style={{ width: `${bar2}%`, height: "100%", borderRadius: 999, background: "linear-gradient(90deg, #EF4444, #F87171)" }} />
        </div>
      </div>
    </div>
  );
};

const HyperIndependenceTable: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const start = f(12.9);
  const end = f(21.75);
  if (frame < start || frame > end) return null;
  const enter = spring({ frame: frame - start, fps, config: { damping: 16, stiffness: 210 } });
  const exit = interpolate(frame, [end - 7, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const rows = [
    { label: "تشخیص", val: "خودکفاییِ افراطی", color: "#FDE68A", at: start },
    { label: "تفسیرِ مغز", val: "کمک‌خواستن = خطر و ضعف", color: "#FCA5A5", at: f(15.2) },
    { label: "بهایِ زِرِه", val: "تنهایی در اوجِ شلوغی", color: "#5EEAD4", at: f(18.0) },
  ];

  return (
    <div style={{ ...cardShell, top: 195, height: 315, opacity: enter * exit }}>
      <div style={{ fontSize: 28, fontWeight: 800, color: "#F8FAFC", marginBottom: 16 }}>
        پشتِ این زِرِهِ سنگین چیه؟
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

const LetSomeoneInChecklist: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const start = f(21.85);
  const end = f(24.75);
  if (frame < start || frame > end) return null;
  const enter = spring({ frame: frame - start, fps, config: { damping: 16, stiffness: 220 } });
  const exit = interpolate(frame, [end - 6, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const steps = [
    { text: "۱. پذیرشِ خستگی بدونِ شرم", at: f(21.9) },
    { text: "۲. یک درخواستِ کمکِ کوچک و واقعی", at: f(22.8) },
    { text: "۳. اجازه‌دادن به حضورِ یک آدمِ امن", at: f(23.5) },
  ];

  return (
    <div style={{ ...cardShell, top: 195, height: 315, opacity: enter * exit }}>
      <div style={{ fontSize: 28, fontWeight: 800, color: "#5EEAD4", marginBottom: 16 }}>
        تمرینِ امروز برایِ پایین‌آوردنِ زِرِه:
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
  const start = f(24.85);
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
        بفرست واسه اونی که هیچ‌وقت از کسی کمک نمی‌خواد!
      </div>
      <div style={{ fontSize: 25, fontWeight: 700, color: "#F8FAFC" }}>
        فالو کن گمم نکنی؛ چون دفعه‌یِ بعد...
      </div>
    </div>
  );
};

export const Ep27_HyperIndependence: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pos = getInterpolatedStagePos(frame);
  const heartX = 540 + pos.x * 0.78;
  const heartY = 770 + pos.y * 0.78;

  const rescuerStart = f(20.0);
  const rescuerEnd = f(24.7);

  return (
    <AbsoluteFill style={{ backgroundColor: "#070B14" }}>
      <style>{HMK_V2_FONT_CSS}</style>
      <HmkSceneStageV2
        cameraCuts={EP27_NARRATIVE_CAMERA_CUTS}
        actorKeyframes={EP27_ACTOR_KEYFRAMES}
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
            keyframes={EP27_ACTOR_KEYFRAMES}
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
        <ArmorCostBars frame={frame} fps={fps} />
        <HyperIndependenceTable frame={frame} fps={fps} />
        <LetSomeoneInChecklist frame={frame} fps={fps} />
        <ShareAndLoopBanner frame={frame} fps={fps} />

        <HmkTherapeuticRescuer
          startFrame={rescuerStart}
          endFrame={rescuerEnd}
          top={1075}
          question="الان چه باری رو داری تنها حمل می‌کنی که می‌شه با یکی تقسیمش کرد؟"
        />

        <HmkCaptionTrack
          cues={EP27_CAPTION_CUES}
          audioEnvelope={envData}
          bottomOffsetPx={350}
        />

        <HmkBrandBadgeV2
          position="bottom-center"
          glow={frame >= EP27_TOTAL_FRAMES - 120}
        />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

export const Ep27HyperIndependenceRoot: React.FC = () => (
  <Composition
    id="Ep27-HyperIndependence"
    component={Ep27_HyperIndependence}
    durationInFrames={EP27_TOTAL_FRAMES}
    fps={EP27_FPS}
    width={1080}
    height={1920}
  />
);

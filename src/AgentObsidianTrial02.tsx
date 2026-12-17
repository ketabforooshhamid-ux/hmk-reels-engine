import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HmkBrandBadgeV2 } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./agent_obsidian_trial_02_env.json";

export const AGENT_OBSIDIAN_TRIAL_02_FPS = 30;
export const AGENT_OBSIDIAN_TRIAL_02_TOTAL_FRAMES = Math.max(30, envData.length);
const BASE_DURATION_SEC = 36.2;
const FONT = "Noto Sans Arabic, DejaVu Sans, sans-serif";
const durationScale = (AGENT_OBSIDIAN_TRIAL_02_TOTAL_FRAMES / AGENT_OBSIDIAN_TRIAL_02_FPS) / BASE_DURATION_SEC;
const f = (sec: number) => Math.round(sec * AGENT_OBSIDIAN_TRIAL_02_FPS * durationScale);

export const AGENT_OBSIDIAN_TRIAL_02_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.05, endSec: 2.8, text: "می‌گی: مهم نیست…", emphasis: true },
  { startSec: 3.15, endSec: 5.0, text: "اما تا شب،" },
  { startSec: 5.15, endSec: 7.2, text: "همون اتفاق توی ذهنت می‌چرخه." },
  { startSec: 7.55, endSec: 9.2, text: "به خودت می‌گی: بی‌خیال؛" },
  { startSec: 9.45, endSec: 11.2, text: "حساس نباش؛" },
  { startSec: 11.45, endSec: 13.2, text: "ارزش فکر کردن نداره." },
  { startSec: 13.55, endSec: 15.8, text: "اما احساس، با دستور خاموش نمی‌شه.", emphasis: true },
  { startSec: 16.15, endSec: 18.3, text: "شاید چیزی که بی‌اهمیت می‌نامی،" },
  { startSec: 18.55, endSec: 20.8, text: "یک نیاز یا مرزِ دیده‌نشده باشه." },
  { startSec: 21.15, endSec: 23.0, text: "لازم نیست بزرگش کنی؛" },
  { startSec: 23.25, endSec: 25.3, text: "فقط لازم نیست انکارش کنی.", emphasis: true },
  { startSec: 25.65, endSec: 27.8, text: "دقیقاً چی ناراحتم کرد؟", emphasis: true },
  { startSec: 28.15, endSec: 30.3, text: "چه چیزی لازم داشتم که نگرفتم؟", emphasis: true },
  { startSec: 30.65, endSec: 33.0, text: "فهمیدن احساس، تسلیم شدن به اون نیست؛" },
  { startSec: 33.35, endSec: 36.0, text: "شروع مراقبت از خودته.", emphasis: true },
];

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, f(4.8)),
  NARRATIVE_CAMERA.claustrophobicPressure(f(4.8), f(14.4)),
  NARRATIVE_CAMERA.explainingPan(f(14.4), f(25.5)),
  NARRATIVE_CAMERA.clarityRelease(f(25.5), AGENT_OBSIDIAN_TRIAL_02_TOTAL_FRAMES),
];

const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "closed", heartGlow: 0.92 },
  { frame: f(4.8), emotion: "anxious", stageX: -18, stageY: 4, facingDeg: -5, handPose: "temple", heartGlow: 0.96 },
  { frame: f(9.0), emotion: "anxious", stageX: 22, stageY: 0, facingDeg: 8, handPose: "temple", heartGlow: 0.98 },
  { frame: f(14.4), emotion: "explaining", stageX: -34, stageY: 0, facingDeg: -8, handPose: "open", heartGlow: 0.88 },
  { frame: f(20.5), emotion: "anxious", stageX: 34, stageY: 2, facingDeg: 8, handPose: "closed", heartGlow: 0.96 },
  { frame: f(25.5), emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach", heartGlow: 1.0 },
  { frame: f(31.0), emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.94 },
];

function getStagePos(frame: number): { x: number; y: number; rgb: string } {
  let x = 0;
  let y = 0;
  for (let i = 0; i < ACTOR_KEYFRAMES.length - 1; i++) {
    const a = ACTOR_KEYFRAMES[i];
    const b = ACTOR_KEYFRAMES[i + 1];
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
  return { x, y, rgb: frame >= f(25.5) ? "56, 189, 248" : "245, 158, 11" };
}

const MessageHookCard: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const end = f(5.2);
  if (frame > end) return null;
  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 190 } });
  const exit = interpolate(frame, [end - 10, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top: 198, left: 72, right: 72, opacity: enter * exit, transform: `translateY(${interpolate(enter, [0, 1], [22, 0])}px)`, direction: "rtl", fontFamily: FONT, zIndex: 45 }}>
      <div style={{ fontSize: 24, fontWeight: 700, color: "#FDE68A", marginBottom: 12 }}>وقتی می‌گی «مهم نیست»…</div>
      <div style={{ padding: "26px 30px", borderRadius: 24, background: "rgba(13, 20, 36, 0.90)", border: "1.5px solid rgba(245, 158, 11, 0.58)", boxShadow: "0 20px 60px rgba(0,0,0,0.58), 0 0 34px rgba(245,158,11,0.14)", textAlign: "center" }}>
        <div style={{ fontSize: 37, fontWeight: 800, color: "#F8FAFC", lineHeight: 1.35 }}>چرا هنوز از ذهنت بیرون نمی‌ره؟</div>
        <div style={{ marginTop: 12, fontSize: 23, fontWeight: 700, color: "#FCD34D" }}>یک اتفاق؛ هزار بار مرور</div>
      </div>
    </div>
  );
};

const CheckLoopCard: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const start = f(5.1);
  const end = f(14.3);
  if (frame < start || frame > end) return null;
  const local = frame - start;
  const enter = spring({ frame: local, fps, config: { damping: 16, stiffness: 195 } });
  const exit = interpolate(frame, [end - 10, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const active = frame < f(8.1) ? 0 : frame < f(11.0) ? 1 : 2;
  const items = ["بی‌خیال، مهم نیست", "حساس نباش، رد شو", "بهش فکر نکن"];
  return (
    <div style={{ position: "absolute", top: 205, left: 82, right: 82, opacity: enter * exit, transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px)`, direction: "rtl", fontFamily: FONT, zIndex: 45 }}>
      <div style={{ fontSize: 24, fontWeight: 800, color: "#FCD34D", marginBottom: 14 }}>جمله‌هایی که به خودت می‌گی</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {items.map((item, i) => {
          const on = i === active;
          return <div key={item} style={{ padding: on ? "17px 22px" : "13px 20px", borderRadius: 18, background: on ? "rgba(40, 18, 34, 0.94)" : "rgba(9, 13, 24, 0.70)", border: on ? "2px solid #F59E0B" : "1px solid rgba(148,163,184,0.18)", borderRight: on ? "6px solid #F59E0B" : "1px solid rgba(148,163,184,0.18)", color: on ? "#FFF1F2" : "#94A3B8", fontSize: on ? 28 : 24, fontWeight: on ? 800 : 600, opacity: on ? 1 : 0.58, transform: `scale(${on ? 1.02 : 0.98})` }}>{item}</div>;
        })}
      </div>
    </div>
  );
};

const ReframeCard: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const start = f(14.3);
  const end = f(25.5);
  if (frame < start || frame > end) return null;
  const enter = spring({ frame: frame - start, fps, config: { damping: 16, stiffness: 190 } });
  const exit = interpolate(frame, [end - 10, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top: 208, left: 76, right: 76, opacity: enter * exit, transform: `translateY(${interpolate(enter, [0, 1], [20, 0])}px)`, direction: "rtl", fontFamily: FONT, zIndex: 45 }}>
      <div style={{ fontSize: 23, fontWeight: 700, color: "#FDE68A", marginBottom: 12 }}>یک تفاوت مهم</div>
      <div style={{ padding: "26px 28px", borderRadius: 24, background: "rgba(13,20,36,0.90)", border: "1.5px solid rgba(245,158,11,0.42)", textAlign: "center" }}>
        <div style={{ fontSize: 39, fontWeight: 900, color: "#F59E0B" }}>نادیده‌گرفتن ≠ حل‌کردن</div>
        <div style={{ marginTop: 12, fontSize: 25, lineHeight: 1.6, color: "#F8FAFC", fontWeight: 700 }}>احساسِ نادیده‌گرفته‌شده، معمولاً دوباره برمی‌گرده.</div>
      </div>
    </div>
  );
};

const ClosingBanner: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const start = f(31.0);
  if (frame < start) return null;
  const enter = spring({ frame: frame - start, fps, config: { damping: 16, stiffness: 200 } });
  return (
    <div style={{ position: "absolute", top: 205, left: 72, right: 72, padding: "22px 26px", borderRadius: 22, background: "linear-gradient(135deg, rgba(15,23,42,0.96), rgba(12,74,110,0.86))", border: "1.5px solid rgba(56,189,248,0.55)", textAlign: "center", direction: "rtl", fontFamily: FONT, opacity: enter, transform: `translateY(${interpolate(enter, [0, 1], [16, 0])}px)`, zIndex: 45 }}>
      <div style={{ fontSize: 31, fontWeight: 900, color: "#7DD3FC", lineHeight: 1.5 }}>احساست را انکار نکن؛ با آن گفت‌وگو کن.</div>
      <div style={{ fontSize: 22, fontWeight: 700, color: "#F8FAFC", marginTop: 8 }}>این رو برای وقتِ کوچک شمردن خودت نگه دار.</div>
    </div>
  );
};

export const AgentObsidianTrial02: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pos = getStagePos(frame);
  const heartX = 540 + pos.x * 0.78;
  const heartY = 770 + pos.y * 0.78;
  const isClarity = frame >= f(25.5);
  const breathe = Math.sin(frame * 0.06) * 6;

  return (
    <AbsoluteFill style={{ backgroundColor: "#060911" }}>
      <HmkSceneStageV2 cameraCuts={CAMERA_CUTS} actorKeyframes={ACTOR_KEYFRAMES} cameraMode="gentle_drift" showCompassBackdrop={false} showAtmosphereBackdrop={false}>
        <AbsoluteFill style={{ background: isClarity ? "radial-gradient(circle at 50% 42%, rgba(56,189,248,0.14) 0%, rgba(10,14,24,0.88) 65%, #04060C 100%)" : "radial-gradient(circle at 50% 42%, rgba(245,158,11,0.12) 0%, rgba(11,16,30,0.88) 65%, #04060C 100%)", pointerEvents: "none" }} />
        <AbsoluteFill style={{ background: `radial-gradient(circle 460px at ${heartX}px ${heartY}px, rgba(${pos.rgb},0.26) 0%, rgba(${pos.rgb},0.08) 45%, rgba(0,0,0,0) 78%)`, pointerEvents: "none" }} />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <g transform={`translate(${heartX}, ${heartY})`}>
            {!isClarity ? <g opacity={0.55}><path d={`M ${-225 + breathe},-105 Q -165,0 ${-205 + breathe},105`} fill="none" stroke="#F59E0B" strokeWidth={2.5} strokeDasharray="12 10" /><path d={`M ${225 - breathe},-105 Q 165,0 ${205 - breathe},105`} fill="none" stroke="#F59E0B" strokeWidth={2.5} strokeDasharray="12 10" /></g> : <circle cx={0} cy={0} r={215 + breathe} fill="none" stroke="#38BDF8" strokeWidth={2} strokeDasharray="14 14" opacity={0.48} />}
          </g>
        </svg>
        <HmkBrandSignatureHook heartCenterX={540} heartCenterY={770} brandTopPx={118} />
        <div style={{ position: "absolute", left: 228, top: 415, transform: "scale(0.78)", transformOrigin: "top left", pointerEvents: "none" }}>
          <HmkActorRigV2 keyframes={ACTOR_KEYFRAMES} audioEnvelope={envData} />
        </div>
        <MessageHookCard frame={frame} fps={fps} />
        <CheckLoopCard frame={frame} fps={fps} />
        <ReframeCard frame={frame} fps={fps} />
        <ClosingBanner frame={frame} fps={fps} />
        <HmkTherapeuticRescuer startFrame={f(25.5)} endFrame={f(30.6)} top={1075} question="دقیقاً چه نیازی پشت این ناراحتیه؟" />
        <HmkCaptionTrack cues={AGENT_OBSIDIAN_TRIAL_02_CAPTION_CUES} audioEnvelope={envData} bottomOffsetPx={350} fontFamily={FONT} />
        <HmkBrandBadgeV2 position="bottom-center" glow={frame >= AGENT_OBSIDIAN_TRIAL_02_TOTAL_FRAMES - 120} />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

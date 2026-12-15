import React from "react";
import { AbsoluteFill, Composition, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkBrandBadgeV2 } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep29_internalized_shame_env.json";

export const EP29_FPS = 30;
export const EP29_TOTAL_FRAMES = 1107;

const f = (sec: number) => Math.round(sec * EP29_FPS);

export const EP29_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.05, endSec: 2.09, text: "فرق عذاب وجدان با شرم چیه؟", emphasis: true },
  { startSec: 2.78, endSec: 5.17, text: "عذاب وجدان میگه یه کار اشتباه کردم." },
  { startSec: 5.89, endSec: 8.69, text: "اما شرم میگه: من خودم اشتباهم!", emphasis: true },
  { startSec: 9.64, endSec: 12.13, text: "سه نشانه که شرم درونی داره کنترلت میکنه:", emphasis: true },
  { startSec: 12.83, endSec: 15.30, text: "۱. از تعریف شنیدن معذب میشی" },
  { startSec: 15.59, endSec: 16.73, text: "و سریع ردش میکنی.", emphasis: true },
  { startSec: 17.53, endSec: 19.32, text: "۲. با یه اشتباه کوچیک،" },
  { startSec: 19.67, endSec: 21.32, text: "کل خودت رو بی‌ارزش میبینی.", emphasis: true },
  { startSec: 22.08, endSec: 25.24, text: "۳. همیشه میترسی اگه بقیه واقعیت رو ببینن،" },
  { startSec: 25.50, endSec: 26.07, text: "رهات کنن.", emphasis: true },
  { startSec: 26.90, endSec: 29.82, text: "یادت باشه، شرم صدای واقعی تو نیست،", emphasis: true },
  { startSec: 30.25, endSec: 32.31, text: "صدای قضاوتیه که از قدیم مونده." },
  { startSec: 33.03, endSec: 35.07, text: "بفرست واسه اونی که همیشه به خودش سخت میگیره،", emphasis: true },
  { startSec: 35.52, endSec: 36.85, text: "فالو کن تا دفعه بعد بپرسم...", emphasis: true },
];

const EP29_NARRATIVE_CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, f(5.6)),
  NARRATIVE_CAMERA.claustrophobicPressure(f(5.6), f(12.6)),
  NARRATIVE_CAMERA.explainingPan(f(12.6), f(26.5)),
  NARRATIVE_CAMERA.clarityRelease(f(26.5), EP29_TOTAL_FRAMES),
];

const EP29_ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "closed", heartGlow: 0.92 },
  { frame: f(2.8), emotion: "explaining", stageX: -28, stageY: 0, facingDeg: -8, handPose: "open", heartGlow: 0.88 },
  { frame: f(5.8), emotion: "anxious", stageX: 0, stageY: 10, facingDeg: 0, handPose: "temple", heartGlow: 0.96 },
  { frame: f(12.6), emotion: "explaining", stageX: -48, stageY: 0, facingDeg: -10, handPose: "open", heartGlow: 0.9 },
  { frame: f(17.5), emotion: "anxious", stageX: 48, stageY: 0, facingDeg: 10, handPose: "closed", heartGlow: 0.94 },
  { frame: f(22.0), emotion: "anxious", stageX: 0, stageY: 6, facingDeg: 0, handPose: "temple", heartGlow: 0.95 },
  { frame: f(26.8), emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach", heartGlow: 1.0 },
  { frame: f(33.0), emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.95 },
];

function getInterpolatedStagePos(frame: number): { x: number; y: number; rgb: string } {
  let x = 0;
  let y = 0;
  for (let i = 0; i < EP29_ACTOR_KEYFRAMES.length - 1; i++) {
    const a = EP29_ACTOR_KEYFRAMES[i];
    const b = EP29_ACTOR_KEYFRAMES[i + 1];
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
  const rgb = frame >= f(26.5) ? "45, 212, 191" : frame >= f(9.6) ? "251, 113, 133" : "245, 158, 11";
  return { x, y, rgb };
}

const GuiltVsShameHook: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const end = f(9.4);
  if (frame > end) return null;
  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 185 } });
  const exit = interpolate(frame, [end - 10, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const isShameBeat = frame >= f(5.7);

  return (
    <div
      style={{
        position: "absolute",
        top: 205,
        left: 72,
        right: 72,
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px)`,
        direction: "rtl",
        fontFamily: HMK_V2_FONT,
        zIndex: 45,
      }}
    >
      <div style={{ fontSize: 24, fontWeight: 700, color: "#F59E0B", marginBottom: 10 }}>
        ● شرم درونی‌شده یا عذاب وجدان؟
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div
          style={{
            padding: "18px 20px",
            borderRadius: 18,
            background: "rgba(15, 23, 42, 0.78)",
            border: "1px solid rgba(59, 130, 246, 0.35)",
            opacity: isShameBeat ? 0.5 : 1,
          }}
        >
          <div style={{ fontSize: 25, fontWeight: 800, color: "#60A5FA" }}>عذاب وجدان</div>
          <div style={{ fontSize: 22, color: "#E2E8F0", marginTop: 6 }}>«یه کار اشتباه کردم»</div>
        </div>
        <div
          style={{
            padding: "18px 20px",
            borderRadius: 18,
            background: isShameBeat ? "rgba(30, 27, 46, 0.94)" : "rgba(15, 23, 42, 0.72)",
            border: isShameBeat ? "2px solid #FB7185" : "1px solid rgba(251, 113, 133, 0.28)",
            transform: `scale(${isShameBeat ? 1.04 : 0.98})`,
          }}
        >
          <div style={{ fontSize: 25, fontWeight: 800, color: "#FB7185" }}>شرم درونی</div>
          <div style={{ fontSize: 22, color: "#FFE4E6", marginTop: 6 }}>«من خودم اشتباهم!»</div>
        </div>
      </div>
    </div>
  );
};

const DynamicShameEnumeration: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const start = f(9.5);
  const end = f(26.5);
  if (frame < start || frame > end) return null;
  const enter = spring({ frame: frame - start, fps, config: { damping: 16, stiffness: 190 } });
  const exit = interpolate(frame, [end - 10, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const activeIndex = frame < f(12.7) ? -1 : frame < f(17.4) ? 0 : frame < f(22.0) ? 1 : 2;
  const items = [
    { num: "۱", title: "رد کردن تعریف‌ها", sub: "از شنیدن تحسین معذب میشی", color: "#FB7185" },
    { num: "۲", title: "بی‌ارزشی با یک خطا", sub: "با یه اشتباه کوچیک، کل خودت رو میبازی", color: "#E879F9" },
    { num: "۳", title: "ترس از دیده شدن", sub: "نگرانی اگه واقعیت رو ببینن، رهات کنن", color: "#F59E0B" },
  ];

  return (
    <div
      style={{
        position: "absolute",
        top: 198,
        left: 72,
        right: 72,
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [20, 0])}px)`,
        direction: "rtl",
        fontFamily: HMK_V2_FONT,
        zIndex: 45,
      }}
    >
      <div style={{ fontSize: 24, fontWeight: 800, color: "#FDA4AF", marginBottom: 12 }}>
        ۳ نشانه که شرم درونی داره کنترلت میکنه
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {items.map((item, idx) => {
          const isActive = activeIndex === idx;
          const isOverview = activeIndex === -1;
          const scaleVal = isActive ? 1.03 : isOverview ? 1.0 : 0.96;
          const opVal = isActive || isOverview ? 1 : 0.42;
          return (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: isActive ? "16px 22px" : "12px 18px",
                borderRadius: 18,
                background: isActive ? "rgba(15, 23, 42, 0.94)" : "rgba(9, 13, 24, 0.65)",
                border: isActive ? `2px solid ${item.color}` : "1px solid rgba(148, 163, 184, 0.18)",
                borderRight: isActive ? `6px solid ${item.color}` : "1px solid rgba(148, 163, 184, 0.18)",
                opacity: opVal,
                transform: `scale(${scaleVal})`,
              }}
            >
              <div>
                <div style={{ fontSize: isActive ? 29 : 25, fontWeight: 800, color: "#F8FAFC" }}>{item.title}</div>
                {isActive && (
                  <div style={{ fontSize: 21, color: "#FECDD3", marginTop: 4 }}>{item.sub}</div>
                )}
              </div>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: isActive ? item.color : "#334155",
                  color: isActive ? "#060911" : "#94A3B8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                {item.num}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const LoopClosingBanner: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const start = f(32.8);
  if (frame < start) return null;
  const enter = spring({ frame: frame - start, fps, config: { damping: 16, stiffness: 200 } });

  return (
    <div
      style={{
        position: "absolute",
        top: 210,
        left: 72,
        right: 72,
        padding: "22px 28px",
        borderRadius: 22,
        background: "linear-gradient(135deg, rgba(15, 23, 42, 0.94), rgba(19, 78, 74, 0.85))",
        border: "1.5px solid rgba(45, 212, 191, 0.55)",
        textAlign: "center",
        direction: "rtl",
        fontFamily: HMK_V2_FONT,
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [16, 0])}px)`,
        zIndex: 45,
      }}
    >
      <div style={{ fontSize: 28, fontWeight: 800, color: "#5EEAD4" }}>
        بفرست واسه اونی که همیشه به خودش سخت میگیره
      </div>
      <div style={{ fontSize: 23, fontWeight: 700, color: "#F8FAFC", marginTop: 8 }}>
        فالو کن تا دفعه بعد بپرسم...
      </div>
    </div>
  );
};

export const Ep29_InternalizedShame: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pos = getInterpolatedStagePos(frame);
  const heartX = 540 + pos.x * 0.78;
  const heartY = 770 + pos.y * 0.78;
  const isClarity = frame >= f(26.5);
  const breathe = Math.sin(frame * 0.06) * 6;

  return (
    <AbsoluteFill style={{ backgroundColor: "#060911" }}>
      <style>{HMK_V2_FONT_CSS}</style>
      <HmkSceneStageV2
        cameraCuts={EP29_NARRATIVE_CAMERA_CUTS}
        actorKeyframes={EP29_ACTOR_KEYFRAMES}
        cameraMode="gentle_drift"
        showCompassBackdrop
      >
        <AbsoluteFill
          style={{
            background: isClarity
              ? "radial-gradient(circle at 50% 42%, rgba(45, 212, 191, 0.14) 0%, rgba(10, 14, 24, 0.88) 65%, #04060C 100%)"
              : "radial-gradient(circle at 50% 42%, rgba(251, 113, 133, 0.12) 0%, rgba(11, 16, 30, 0.88) 65%, #04060C 100%)",
            pointerEvents: "none",
          }}
        />
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle 460px at ${heartX}px ${heartY}px, rgba(${pos.rgb}, 0.26) 0%, rgba(${pos.rgb}, 0.08) 45%, rgba(0, 0, 0, 0) 78%)`,
            pointerEvents: "none",
          }}
        />

        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <g transform={`translate(${heartX}, ${heartY})`}>
            {!isClarity ? (
              <g opacity={0.55}>
                <path
                  d={`M ${-225 + breathe},-105 Q -165,0 ${-205 + breathe},105`}
                  fill="none"
                  stroke="#FB7185"
                  strokeWidth={2.5}
                  strokeDasharray="12 10"
                />
                <path
                  d={`M ${225 - breathe},-105 Q 165,0 ${205 - breathe},105`}
                  fill="none"
                  stroke="#FB7185"
                  strokeWidth={2.5}
                  strokeDasharray="12 10"
                />
              </g>
            ) : (
              <circle
                cx={0}
                cy={0}
                r={215 + breathe}
                fill="none"
                stroke="#2DD4BF"
                strokeWidth={2}
                strokeDasharray="14 14"
                opacity={0.48}
              />
            )}
          </g>
        </svg>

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
            keyframes={EP29_ACTOR_KEYFRAMES}
            audioEnvelope={envData}
          />
        </div>

        <GuiltVsShameHook frame={frame} fps={fps} />
        <DynamicShameEnumeration frame={frame} fps={fps} />
        <LoopClosingBanner frame={frame} fps={fps} />

        <HmkTherapeuticRescuer
          startFrame={f(26.8)}
          endFrame={f(32.5)}
          top={1075}
          question="این صدای سرزنشگر درونت، شبیه صدای کیه؟"
        />

        <HmkCaptionTrack
          cues={EP29_CAPTION_CUES}
          audioEnvelope={envData}
          bottomOffsetPx={350}
        />

        <HmkBrandBadgeV2
          position="bottom-center"
          glow={frame >= EP29_TOTAL_FRAMES - 120}
        />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

export const Ep29InternalizedShameRoot: React.FC = () => (
  <Composition
    id="Ep29-InternalizedShame"
    component={Ep29_InternalizedShame}
    durationInFrames={EP29_TOTAL_FRAMES}
    fps={EP29_FPS}
    width={1080}
    height={1920}
  />
);

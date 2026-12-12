import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT_CSS } from "./HmkKineticTypeV2";
import {
  CameraCut,
  HmkSceneStageV2,
  NARRATIVE_CAMERA,
} from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep13_protest_behavior_env.json";

export const EP13_FPS = 30;
export const EP13_TOTAL_FRAMES = 1507;
const LEAD_FRAMES = 5;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, EP13_TOTAL_FRAMES),
];

const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.86 },
  { frame: 405, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.90 },
  { frame: 620, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach", heartGlow: 0.84 },
  { frame: 1068, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.96 },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 3.15, text: "اینه که طرف عمداً سرد می‌شه تا ببینه چقدر دنبالش می‌دوئی!" },
  { startSec: 3.25, endSec: 7.34, text: "دیروز قربون‌صدقه می‌رفت، امروز یهو جوابِ پیامتو کوتاه و یخ می‌ده." },
  { startSec: 7.47, endSec: 10.34, text: "تو هم بی‌خواب می‌شی، کلِ مکالمه رو مرور می‌کنی" },
  { startSec: 10.45, endSec: 13.25, text: "که ببینی چی کارِ اشتباهی کردی!" },
  { startSec: 13.68, endSec: 18.05, text: "تویِ روان‌شناسی به این می‌گن رفتارِ اعتراضی؛" },
  { startSec: 18.35, endSec: 20.62, text: "یه امتحانِ پنهان برای سنجیدنِ میزانِ عشقت!" },
  { startSec: 20.78, endSec: 24.01, text: "مثالِ اوّل: تیکِ آبی می‌زنه و ساعت‌ها جواب نمی‌ده،" },
  { startSec: 24.33, endSec: 26.21, text: "ولی استوری می‌ذاره ببینه واکنش نشون می‌دی یا نه." },
  { startSec: 26.25, endSec: 28.33, text: "مثالِ دوّم: یهو می‌گه «هیچی، خوبم»" },
  { startSec: 28.58, endSec: 30.60, text: "و قیافه می‌گیره که تو التماس کنی بگی چی شده." },
  { startSec: 30.60, endSec: 34.01, text: "مثالِ سوّم: هر وقت حس می‌کنه آرومی و امنی،" },
  { startSec: 34.15, endSec: 35.44, text: "یه بحرانِ مصنوعی می‌سازه که دوباره بی‌قرار شی!" },
  { startSec: 35.76, endSec: 40.34, text: "از خودت بپرس: این رابطه‌ست، یا یه آزمونِ دائمی که اگه ندوئی رَد می‌شی؟" },
  { startSec: 40.48, endSec: 45.17, text: "اگه می‌خوای پیجمو گم نکنی، فالو کن!" },
  { startSec: 45.60, endSec: 50.22, text: "راستی، می‌دونی مرموزترین بازیِ روانی برای امتحان کردنِ عشق چیه؟" },
];

const cueStartFrame = (cueIdx: number) =>
  Math.max(0, Math.round(CAPTION_CUES[cueIdx].startSec * EP13_FPS) - LEAD_FRAMES);

const cueEndFrame = (cueIdx: number) =>
  Math.round(CAPTION_CUES[cueIdx].endSec * EP13_FPS) - 1;

interface SceneSpec {
  src: string;
  startCue: number;
  endCue: number;
}

const SCENES: SceneSpec[] = [
  { src: "images/ep13/scene1_cold_window.jpg", startCue: 0, endCue: 3 },
  { src: "images/ep13/scene2_two_shadows.jpg", startCue: 4, endCue: 5 },
  { src: "images/ep13/scene3_phone_seen.jpg", startCue: 6, endCue: 11 },
  { src: "images/ep13/scene4_calm_compass.jpg", startCue: 12, endCue: 14 },
];

const CinematicSceneBackdrop: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#05070B" }}>
      {SCENES.map((scene, idx) => {
        const sFrame = idx === 0 ? 0 : cueStartFrame(scene.startCue);
        const eFrame =
          idx === SCENES.length - 1
            ? EP13_TOTAL_FRAMES
            : cueEndFrame(scene.endCue) + 4;

        if (frame < sFrame - 6 || frame > eFrame + 6) return null;

        const fadeIn =
          idx === 0
            ? 1
            : interpolate(frame, [sFrame - 4, sFrame + 3], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
        const fadeOut =
          idx === SCENES.length - 1
            ? 1
            : interpolate(frame, [eFrame - 4, eFrame + 3], [1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });

        const kbScale = interpolate(frame, [sFrame, eFrame], [1.0, 1.055], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <AbsoluteFill
            key={scene.src}
            style={{
              opacity: Math.min(fadeIn, fadeOut),
              transform: `scale(${kbScale})`,
            }}
          >
            <Img
              src={staticFile(scene.src)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </AbsoluteFill>
        );
      })}

      {/* Editorial dark vignette for crisp character spotlight, cards & Persian captions */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(5,7,11,0.74) 0%, rgba(5,7,11,0.28) 38%, rgba(5,7,11,0.34) 62%, rgba(5,7,11,0.90) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Periodic Actor Visibility:
 * - Hook (0..3.4s / f0..f102): Visible centered glowing-heart character so new viewers recognize the brand.
 * - Clinical Definition (cue 4..5 / f405..f618): Visible over two-shadows backdrop for «رفتارِ اعتراضی».
 * - Rescuer & Closing Loop (cue 12..end / f1068..f1507): Visible over calm compass backdrop.
 * - Pure story & 3-example photo beats: Smoothly fades out so bespoke scenes & cards breathe cleanly.
 */
const usePeriodicActorOpacity = (frame: number): number => {
  const hookOut = interpolate(frame, [92, 106], [0.92, 0.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (frame <= 106) return hookOut;

  const defStart = cueStartFrame(4);
  const defEnd = cueEndFrame(5);
  if (frame >= defStart - 8 && frame <= defEnd + 8) {
    const defIn = interpolate(frame, [defStart - 6, defStart + 6], [0, 0.9], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const defOut = interpolate(frame, [defEnd - 6, defEnd + 6], [0.9, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return Math.min(defIn, defOut);
  }

  const endStart = cueStartFrame(12);
  if (frame >= endStart - 8) {
    return interpolate(frame, [endStart - 6, endStart + 6], [0, 0.92], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  return 0.0;
};

interface BeatCardSpec {
  startCue: number;
  endCue: number;
  badge: string;
  title: string;
  subtitle: string;
  accent: string;
}

const BEAT_CARDS: BeatCardSpec[] = [
  {
    startCue: 1,
    endCue: 3,
    badge: "سرد شدنِ عمدی",
    title: "دیروز گرم، امروز یخ...",
    subtitle: "کلِ شب مکالمه رو مرور می‌کنی که ببینی کجا اشتباه کردی!",
    accent: "#38BDF8",
  },
  {
    startCue: 4,
    endCue: 5,
    badge: "تشخیصِ بالینی",
    title: "رفتارِ اعتراضی (Protest Behavior)",
    subtitle: "یه امتحانِ پنهان برای سنجیدنِ میزانِ عشقت",
    accent: "#FBBF24",
  },
  {
    startCue: 13,
    endCue: 13,
    badge: "HAMIDHMK.IR",
    title: "بازی‌های پنهانِ رابطه رو بشناس",
    subtitle: "اگه می‌خوای پیجمو گم نکنی، فالو کن",
    accent: "#FBBF24",
  },
];

const EditorialBeatOverlay: React.FC = () => {
  const frame = useCurrentFrame();

  const resolved = BEAT_CARDS.map((card) => ({
    ...card,
    startFrame: cueStartFrame(card.startCue),
    endFrame: cueEndFrame(card.endCue),
  }));

  const active = resolved.find(
    (c) => frame >= c.startFrame && frame <= c.endFrame
  );
  if (!active) return null;

  const local = frame - active.startFrame;
  const span = active.endFrame - active.startFrame;
  const enter = interpolate(local, [0, 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const exit = interpolate(local, [span - 4, span], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slideY = interpolate(enter, [0, 1], [-12, 0]);

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: 210,
        left: 112,
        right: 112,
        opacity: Math.min(enter, exit),
        transform: `translateY(${slideY}px)`,
        padding: "22px 28px",
        borderRadius: 24,
        background: "rgba(8, 12, 22, 0.86)",
        border: `1.5px solid ${active.accent}88`,
        boxShadow: `0 18px 46px rgba(0, 0, 0, 0.58), 0 0 30px ${active.accent}22`,
        fontFamily: "VazirmatnLocal, system-ui, sans-serif",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-block",
          padding: "5px 15px",
          borderRadius: 999,
          background: `${active.accent}24`,
          border: `1px solid ${active.accent}66`,
          color: active.accent,
          fontSize: 22,
          fontWeight: 700,
          marginBottom: 10,
        }}
      >
        {active.badge}
      </div>
      <div
        style={{
          fontSize: 34,
          fontWeight: 800,
          color: "#F8FAFC",
          lineHeight: 1.35,
          marginBottom: 6,
        }}
      >
        {active.title}
      </div>
      <div
        style={{
          fontSize: 25,
          fontWeight: 500,
          color: "#CBD5E1",
          lineHeight: 1.45,
        }}
      >
        {active.subtitle}
      </div>
    </div>
  );
};

interface ExampleItem {
  cueIdx: number;
  num: string;
  title: string;
  detail: string;
}

const PROTEST_EXAMPLES: ExampleItem[] = [
  {
    cueIdx: 6,
    num: "۱",
    title: "تیکِ آبی و استوری",
    detail: "ساعت‌ها جواب نمی‌ده، ولی استوری می‌ذاره ببینه واکنش نشون می‌دی یا نه.",
  },
  {
    cueIdx: 8,
    num: "۲",
    title: "«هیچی، خوبم» با قیافه",
    detail: "سکوتِ سنگین می‌سازه که تو التماس کنی بگی چی شده.",
  },
  {
    cueIdx: 10,
    num: "۳",
    title: "بحرانِ مصنوعی در آرامش",
    detail: "هر وقت حس می‌کنه آرومی و امنی، یه تنش می‌سازه که دوباره بی‌قرار شی.",
  },
];

const ProtestExamplesCard: React.FC = () => {
  const frame = useCurrentFrame();
  const startFrame = cueStartFrame(6);
  const endFrame = cueEndFrame(11);

  if (frame < startFrame || frame > endFrame) return null;

  const local = frame - startFrame;
  const span = endFrame - startFrame;
  const enter = interpolate(local, [0, 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const exit = interpolate(local, [span - 4, span], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: 210,
        left: 96,
        right: 96,
        opacity: Math.min(enter, exit),
        padding: "24px 26px",
        borderRadius: 26,
        background: "rgba(8, 12, 22, 0.88)",
        border: "1.5px solid rgba(239, 68, 68, 0.52)",
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.65), 0 0 34px rgba(239, 68, 68, 0.16)",
        fontFamily: "VazirmatnLocal, system-ui, sans-serif",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <span
          style={{
            padding: "5px 16px",
            borderRadius: 999,
            background: "rgba(239, 68, 68, 0.18)",
            border: "1px solid rgba(239, 68, 68, 0.55)",
            color: "#F87171",
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          ۳ نشانهٔ رفتارِ اعتراضی
        </span>
        <span style={{ color: "#94A3B8", fontSize: 21, fontWeight: 600 }}>
          آزمونِ پنهانِ عشق
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
        {PROTEST_EXAMPLES.map((item) => {
          const itemStart = cueStartFrame(item.cueIdx);
          const itemOpacity = interpolate(frame, [itemStart, itemStart + 4], [0.18, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const isLit = frame >= itemStart;

          return (
            <div
              key={item.num}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 14,
                padding: "14px 18px",
                borderRadius: 16,
                opacity: itemOpacity,
                background: isLit
                  ? "rgba(239, 68, 68, 0.11)"
                  : "rgba(15, 23, 42, 0.55)",
                border: isLit
                  ? "1.5px solid rgba(248, 113, 113, 0.6)"
                  : "1px solid rgba(148, 163, 184, 0.2)",
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 999,
                  background: isLit ? "#EF4444" : "rgba(148, 163, 184, 0.25)",
                  color: isLit ? "#F8FAFC" : "#94A3B8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                  fontWeight: 800,
                  flexShrink: 0,
                  marginTop: 2,
                }}
              >
                {item.num}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                <div
                  style={{
                    fontSize: 26,
                    fontWeight: 800,
                    color: isLit ? "#F8FAFC" : "#64748B",
                    lineHeight: 1.3,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontSize: 21,
                    fontWeight: 500,
                    color: isLit ? "#CBD5E1" : "#475569",
                    lineHeight: 1.4,
                  }}
                >
                  {item.detail}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const ReelEp13_ProtestBehavior_60s: React.FC = () => {
  const frame = useCurrentFrame();
  const actorOpacity = usePeriodicActorOpacity(frame);
  const rescuerStart = cueStartFrame(12);
  const rescuerEnd = cueEndFrame(12) + 4;

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      {/* 4-Scene Bespoke 9:16 Cinematic Photography */}
      <CinematicSceneBackdrop />

      {/* Hidden Stage Anchor for V3.1 Camera/Rig Contract */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.0, pointerEvents: "none" }}>
        <HmkSceneStageV2
          cameraMode="gentle_drift"
          cameraCuts={CAMERA_CUTS}
          actorKeyframes={ACTOR_KEYFRAMES}
        >
          <div />
        </HmkSceneStageV2>
      </div>

      {/* Periodic Centered Glowing-Heart Character (Transparent over Bespoke 9:16 Scenes) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: actorOpacity,
          transform: "translateY(185px)",
          pointerEvents: "none",
        }}
      >
        <HmkActorRigV2
          keyframes={ACTOR_KEYFRAMES}
          audioEnvelope={envData}
          scale={0.85}
        />
      </div>

      {/* V3.1 Bold Brand Signature Hook (0-1.4s) & Seamless Loop Bookend (last 1.2s) */}
      <HmkBrandSignatureHook
        brandText="HAMIDHMK.IR"
        accentChars={5}
        hookFrames={42}
        outroFrames={36}
      />

      {/* Cue-Anchored Editorial Beat Cards */}
      <EditorialBeatOverlay />

      {/* Cue-Anchored 3-Example Protest Behavior Card */}
      <ProtestExamplesCard />

      {/* V3.1 1-Question Therapeutic Rescuer */}
      <HmkTherapeuticRescuer
        question="این رابطه‌ست، یا یه آزمونِ دائمی که اگه ندوئی رَد می‌شی؟"
        startFrame={rescuerStart}
        endFrame={rescuerEnd}
        badgeLabel="لحظهٔ بیداری · توقفِ بازی"
        top={210}
      />

      {/* Mandatory Frame-1 Persian Subtitles */}
      <HmkCaptionTrack cues={CAPTION_CUES} audioEnvelope={envData} />

      {/* Subtle progress hairline */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 4,
          width: `${(frame / EP13_TOTAL_FRAMES) * 100}%`,
          background: "rgba(251, 191, 36, 0.6)",
        }}
      />
    </AbsoluteFill>
  );
};

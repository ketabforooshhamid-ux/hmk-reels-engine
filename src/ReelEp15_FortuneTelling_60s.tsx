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
import envData from "./ep15_fortune_telling_env.json";

export const EP15_FPS = 30;
export const EP15_TOTAL_FRAMES = 1641;
const LEAD_FRAMES = 5;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, EP15_TOTAL_FRAMES),
];

const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.88 },
  { frame: 145, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach", heartGlow: 0.84 },
  { frame: 452, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.92 },
  { frame: 1314, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.96 },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 1.64, text: "اینه که وقتی ذهن از بلاتکلیفی می‌ترسه،" },
  { startSec: 1.72, endSec: 4.91, text: "می‌ره دنبالِ یه صدای بیرونی تا به‌جاش تصمیم بگیره!" },
  { startSec: 4.96, endSec: 9.64, text: "ساعتِ دوِ نصفه‌شبه، قلبت تند می‌زنه، یه رابطه یا یه انتخابِ مهم رو هواست" },
  { startSec: 9.91, endSec: 11.48, text: "تو هم به‌جایِ فکر کردن،" },
  { startSec: 11.61, endSec: 14.89, text: "می‌ری سراغِ فال، تاروت، قهوه یا استخاره که یه نشونه بگیری!" },
  { startSec: 15.24, endSec: 18.02, text: "تویِ روان‌شناسی به این می‌گن پناه بُردن به پیش‌بینی" },
  { startSec: 18.35, endSec: 20.07, text: "برای فرار از اضطرابِ ابهام؛" },
  { startSec: 20.31, endSec: 21.95, text: "یعنی فال مشکلِ تو رو حل نمی‌کنه،" },
  { startSec: 22.24, endSec: 23.68, text: "فقط یک ساعت به مغزت حسِ کنترلِ کاذب می‌ده!" },
  { startSec: 23.82, endSec: 25.33, text: "مثالِ اوّل: یه جوابِ خوب می‌گیری،" },
  { startSec: 25.52, endSec: 29.35, text: "خیالت راحت می‌شه، ولی فردا دوباره اضطراب برمی‌گرده؛" },
  { startSec: 29.61, endSec: 31.62, text: "چون واقعیتِ بیرون هیچ فرقی نکرده." },
  { startSec: 31.77, endSec: 34.10, text: "مثالِ دوّم: هر جملهٔ مبهمی که می‌شنوی رو" },
  { startSec: 34.31, endSec: 37.51, text: "سریع به اسمِ یه آدم یا یه تصمیمِ خاص ربط می‌دی." },
  { startSec: 37.72, endSec: 38.78, text: "مثالِ سوّم: اون‌قدر فال می‌گیری" },
  { startSec: 38.99, endSec: 41.48, text: "تا دقیقاً همونی دربیاد که دلت می‌خواد بشنوی،" },
  { startSec: 41.78, endSec: 43.72, text: "بعد اسمشو می‌ذاری قسمت!" },
  { startSec: 43.97, endSec: 45.71, text: "از خودت بپرس: دنبالِ دونستنِ آینده‌ای،" },
  { startSec: 45.93, endSec: 49.05, text: "یا دنبالِ یه نفر که مسئولیتِ انتخابِ امروزتو گردن بگیره؟" },
  { startSec: 49.21, endSec: 51.04, text: "اگه می‌خوای پیجمو گم نکنی، فالو کن!" },
  { startSec: 51.09, endSec: 52.90, text: "راستی، می‌دونی بزرگ‌ترین دلیلی که" },
  { startSec: 53.02, endSec: 54.68, text: "آدم‌ها تویِ اوجِ اضطراب می‌رن سراغِ فال چیه؟" },
];

const cueStartFrame = (cueIdx: number) =>
  Math.max(0, Math.round(CAPTION_CUES[cueIdx].startSec * EP15_FPS) - LEAD_FRAMES);

const cueEndFrame = (cueIdx: number) =>
  Math.round(CAPTION_CUES[cueIdx].endSec * EP15_FPS) - 1;

interface SceneSpec {
  src: string;
  startCue: number;
  endCue: number;
}

const SCENES: SceneSpec[] = [
  { src: "images/ep15/scene1_coffee_night.jpg", startCue: 0, endCue: 4 },
  { src: "images/ep15/scene2_tarot_compass.jpg", startCue: 5, endCue: 8 },
  { src: "images/ep15/scene3_scattered_cards.jpg", startCue: 9, endCue: 16 },
  { src: "images/ep15/scene4_calm_key.jpg", startCue: 17, endCue: 21 },
];

const CinematicSceneBackdrop: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#05070B" }}>
      {SCENES.map((scene, idx) => {
        const sFrame = idx === 0 ? 0 : cueStartFrame(scene.startCue);
        const eFrame =
          idx === SCENES.length - 1
            ? EP15_TOTAL_FRAMES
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
    </AbsoluteFill>
  );
};

/**
 * Upgraded Optical Separation Filter Layer (Ep15):
 * Stronger blur + desaturation + obsidian radial/vertical scrim between 9:16 background photography
 * and foreground elements (character, cards, captions) so every foreground layer pops with crisp contrast.
 */
const BackdropSeparationFilter: React.FC = () => {
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill
        style={{
          backdropFilter: "blur(4px) saturate(0.76) contrast(1.08)",
          WebkitBackdropFilter: "blur(4px) saturate(0.76) contrast(1.08)",
          background:
            "radial-gradient(circle at 50% 48%, rgba(5, 7, 11, 0.56) 0%, rgba(5, 7, 11, 0.72) 60%, rgba(5, 7, 11, 0.88) 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(5,7,11,0.82) 0%, rgba(5,7,11,0.34) 34%, rgba(5,7,11,0.38) 62%, rgba(5,7,11,0.90) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Increased Character Presence (~65–70% of video):
 * - Hook + Beat 1 Story + Beat 2 Clinical Definition (cues 0..8 / f0..f710): Visible centered glowing-heart character.
 * - 3-Example Card (cues 9..16 / f710..f1311): Smoothly fades out so the tall 3-example card has zero overlap.
 * - Rescuer & Closing Loop (cues 17..end / f1314..f1641): Visible over calm-key backdrop.
 */
const useExpandedActorOpacity = (frame: number): number => {
  const examplesStart = cueStartFrame(9);
  const examplesEnd = cueEndFrame(16);

  if (frame < examplesStart - 6) {
    return 0.94;
  }

  if (frame <= examplesStart + 6) {
    return interpolate(frame, [examplesStart - 6, examplesStart + 6], [0.94, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  if (frame < examplesEnd - 6) {
    return 0.0;
  }

  return interpolate(frame, [examplesEnd - 6, examplesEnd + 6], [0, 0.94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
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
    startCue: 2,
    endCue: 4,
    badge: "فرار از بلاتکلیفی",
    title: "ساعتِ دوِ نصفه‌شب...",
    subtitle: "قلبت تند می‌زنه و می‌ری سراغِ فال، تاروت یا قهوه که یه نشونه بگیری!",
    accent: "#38BDF8",
  },
  {
    startCue: 5,
    endCue: 8,
    badge: "تشخیصِ بالینی",
    title: "پناه به پیش‌بینی",
    subtitle: "فال مشکلِ تو رو حل نمی‌کنه؛ فقط یک ساعت حسِ کنترلِ کاذب می‌ده",
    accent: "#FBBF24",
  },
  {
    startCue: 19,
    endCue: 19,
    badge: "HAMIDHMK.IR",
    title: "تصمیم‌گیریِ آگاهانه رو یاد بگیر",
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
        top: 205,
        left: 112,
        right: 112,
        opacity: Math.min(enter, exit),
        transform: `translateY(${slideY}px)`,
        padding: "22px 28px",
        borderRadius: 24,
        background: "rgba(8, 12, 22, 0.92)",
        border: `1.5px solid ${active.accent}99`,
        boxShadow: `0 18px 46px rgba(0, 0, 0, 0.72), 0 0 32px ${active.accent}26`,
        fontFamily: "VazirmatnLocal, system-ui, sans-serif",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-block",
          padding: "5px 15px",
          borderRadius: 999,
          background: `${active.accent}26`,
          border: `1px solid ${active.accent}77`,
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

const FORTUNE_EXAMPLES: ExampleItem[] = [
  {
    cueIdx: 9,
    num: "۱",
    title: "تسکینِ موقت و بازگشتِ اضطراب",
    detail: "یه جوابِ خوب می‌گیری، خیالت راحت می‌شه، ولی فردا چون واقعیت فرقی نکرده اضطراب برمی‌گرده.",
  },
  {
    cueIdx: 12,
    num: "۲",
    title: "ربط دادنِ جمله‌های مبهم",
    detail: "هر جملهٔ کلی و مبهمی که می‌شنوی رو سریع به اسمِ یه آدم یا یه تصمیمِ خاص گره می‌زنی.",
  },
  {
    cueIdx: 14,
    num: "۳",
    title: "تکرارِ فال تا جوابِ دلخواه",
    detail: "اون‌قدر فال می‌گیری تا دقیقاً همونی دربیاد که دلت می‌خواد بشنوی، بعد اسمشو می‌ذاری قسمت!",
  },
];

const FortuneExamplesCard: React.FC = () => {
  const frame = useCurrentFrame();
  const startFrame = cueStartFrame(9);
  const endFrame = cueEndFrame(16);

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
        background: "rgba(8, 12, 22, 0.92)",
        border: "1.5px solid rgba(251, 191, 36, 0.56)",
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.72), 0 0 36px rgba(251, 191, 36, 0.16)",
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
            background: "rgba(251, 191, 36, 0.18)",
            border: "1px solid rgba(251, 191, 36, 0.6)",
            color: "#FBBF24",
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          ۳ تلهٔ ذهنیِ فال گرفتن
        </span>
        <span style={{ color: "#94A3B8", fontSize: 21, fontWeight: 600 }}>
          اضطرابِ ابهام
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
        {FORTUNE_EXAMPLES.map((item) => {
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
                  ? "rgba(251, 191, 36, 0.12)"
                  : "rgba(15, 23, 42, 0.6)",
                border: isLit
                  ? "1.5px solid rgba(251, 191, 36, 0.64)"
                  : "1px solid rgba(148, 163, 184, 0.22)",
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 999,
                  background: isLit ? "#FBBF24" : "rgba(148, 163, 184, 0.25)",
                  color: isLit ? "#05070B" : "#94A3B8",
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

export const ReelEp15_FortuneTelling_60s: React.FC = () => {
  const frame = useCurrentFrame();
  const actorOpacity = useExpandedActorOpacity(frame);
  const rescuerStart = cueStartFrame(17);
  const rescuerEnd = cueEndFrame(18) + 4;

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      {/* 4-Scene Bespoke 9:16 Cinematic Photography */}
      <CinematicSceneBackdrop />

      {/* Upgraded Optical Separation Filter Layer (Blur + Desaturate + Deeper Obsidian Scrim) */}
      <BackdropSeparationFilter />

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

      {/* Expanded Centered Glowing-Heart Character (~65-70% of Reel) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: actorOpacity,
          transform: "translateY(215px)",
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

      {/* Cue-Anchored 3-Example Fortune Telling Card */}
      <FortuneExamplesCard />

      {/* V3.1 1-Question Therapeutic Rescuer */}
      <HmkTherapeuticRescuer
        question="دنبالِ دونستنِ آینده‌ای، یا دنبالِ یه نفر که مسئولیتِ انتخابِ امروزتو گردن بگیره؟"
        startFrame={rescuerStart}
        endFrame={rescuerEnd}
        badgeLabel="لحظهٔ بیداری · شجاعتِ انتخاب"
        top={190}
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
          width: `${(frame / EP15_TOTAL_FRAMES) * 100}%`,
          background: "rgba(251, 191, 36, 0.6)",
        }}
      />
    </AbsoluteFill>
  );
};

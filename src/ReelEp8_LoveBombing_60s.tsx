import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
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
import envData from "./ep8_love_bombing_env.json";

export const EP8_FPS = 30;
export const EP8_TOTAL_FRAMES = 1212;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, EP8_TOTAL_FRAMES),
];

const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", x: 540, y: 1030, scale: 1, facing: "front" },
  { frame: 155, emotion: "explaining", x: 540, y: 1030, scale: 1, facing: "front", gesture: "openHands" },
  { frame: 280, emotion: "anxious", x: 515, y: 1042, scale: 0.99, facing: "left", gesture: "clutchChest" },
  { frame: 405, emotion: "anxious", x: 565, y: 1052, scale: 0.98, facing: "right", gesture: "reach" },
  { frame: 552, emotion: "anxious", x: 540, y: 1056, scale: 0.98, facing: "front", gesture: "hunch" },
  { frame: 640, emotion: "explaining", x: 540, y: 1040, scale: 1, facing: "front", gesture: "openHands" },
  { frame: 806, emotion: "clarity", x: 540, y: 1026, scale: 1.01, facing: "front", gesture: "grounded" },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 2.45, text: "دقیقاً همون آدمی که هفتهٔ اول،" },
  { startSec: 2.69, endSec: 4.48, text: "اسمت رو روی آینده‌ش می‌ذاشت..." },
  { startSec: 5.21, endSec: 8.45, text: "مگه می‌شه یه نفر ظرف هفت روز، این‌همه عاشق شه؟" },
  { startSec: 9.35, endSec: 11.17, text: "چرا از دیشب یهو سرد شد؟" },
  { startSec: 11.49, endSec: 12.98, text: "نکنه من یه حرف اشتباه زدم؟" },
  { startSec: 13.56, endSec: 16.79, text: "چرا هر چی کمتر جواب می‌ده، من بیشتر دنبالش می‌دوم؟" },
  { startSec: 18.59, endSec: 20.7, text: "الان دلتنگِ خودِ اون آدمی،" },
  { startSec: 21.28, endSec: 25.57, text: "یا دلتنگِ اون حسِ ارزشمندی که با توجه زیادش تجربه کردی؟" },
  { startSec: 26.9, endSec: 28.25, text: "اون طوفانِ توجه، عشق نبود." },
  { startSec: 28.67, endSec: 29.38, text: "یه قلهٔ دوپامین بود" },
  { startSec: 30.22, endSec: 34.85, text: "که افت ناگهانی‌ش تورو معتادِ برگشتنش کنه..." },
  { startSec: 35.9, endSec: 40.35, text: "و بزرگ‌ترین تلهٔ لاوبامبینگ اینه که هنوز منتظری برگرده..." },
];

const LoveBombingGauge: React.FC = () => {
  const frame = useCurrentFrame();
  // Hidden during 0-3s Brand Hook (0..90), during Rescuer (552..805), and final loop outro (1160..1212)
  if (frame < 90 || (frame >= 552 && frame <= 805) || frame > 1160) {
    return null;
  }

  const fadeIn = interpolate(frame, [90, 108], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeBeforeRescuer = interpolate(frame, [534, 552], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeAfterRescuer = interpolate(frame, [805, 823], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutEnd = interpolate(frame, [1142, 1160], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity =
    frame < 552
      ? Math.min(fadeIn, fadeBeforeRescuer)
      : Math.min(fadeAfterRescuer, fadeOutEnd);

  // Attention level: 92% golden flood -> abrupt crash to 10% at frame 280 -> steady 68% baseline after 805
  const level =
    frame < 280
      ? interpolate(frame, [90, 150, 270], [42, 96, 98], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : frame < 552
      ? interpolate(frame, [280, 294], [98, 11], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.exp),
        })
      : interpolate(frame, [805, 860], [18, 66], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });

  const isCrash = frame >= 280 && frame < 552;
  const isClarity = frame >= 805;
  const barColor = isCrash ? "#EF4444" : "#FBBF24";
  const label = isCrash
    ? "اُفت ناگهانی دوپامین"
    : isClarity
    ? "تعادل و مرز سالم"
    : "اوج توجّه (هفتهٔ اول)";

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: 175,
        left: 120,
        right: 120,
        opacity,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          padding: "18px 24px",
          borderRadius: 20,
          background: "rgba(15, 23, 42, 0.78)",
          border: `1.5px solid ${
            isCrash ? "rgba(239, 68, 68, 0.55)" : "rgba(251, 191, 36, 0.45)"
          }`,
          boxShadow: "0 16px 40px rgba(0, 0, 0, 0.5)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
            fontFamily: "VazirmatnLocal, system-ui, sans-serif",
            fontSize: 26,
            fontWeight: 700,
            color: barColor,
          }}
        >
          <span>{label}</span>
          <span>{Math.round(level)}٪</span>
        </div>
        <div
          style={{
            width: "100%",
            height: 12,
            borderRadius: 999,
            background: "rgba(148, 163, 184, 0.16)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${level}%`,
              height: "100%",
              borderRadius: 999,
              background: barColor,
              boxShadow: `0 0 18px ${barColor}`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const ReelEp8_LoveBombing_60s: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      {/* V3.0 Zero-Sudden-Zoom Stage */}
      <HmkSceneStageV2
        cameraMode="gentle_drift"
        cameraCuts={CAMERA_CUTS}
        actorKeyframes={ACTOR_KEYFRAMES}
      >
        <HmkActorRigV2
          keyframes={ACTOR_KEYFRAMES}
          audioEnvelope={envData}
          scale={0.66}
        />
      </HmkSceneStageV2>

      {/* V3.0 Bold Brand Signature Hook (0-1.4s) & Seamless Loop Bookend (last 1.2s) */}
      <HmkBrandSignatureHook
        brandText="HAMIDHMK.IR"
        accentChars={5}
        hookFrames={42}
        outroFrames={36}
      />

      {/* Primary Physical Prop Metaphor: Dopamine & Attention Gauge */}
      <LoveBombingGauge />

      {/* V3.0 Therapeutic Anxiety-Rescuer: Strictly 1 Clinical Question */}
      <HmkTherapeuticRescuer
        question="الان دلتنگِ خودِ اون آدمی، یا دلتنگِ اون حسِ ارزشمندی که با توجّهِ زیادش تجربه کردی؟"
        startFrame={552}
        endFrame={805}
        badgeLabel="سوالِ نجات"
      />

      {/* Mandatory Frame-1 Persian Subtitles */}
      <HmkCaptionTrack cues={CAPTION_CUES} audioEnvelope={envData} />

      {/* Subtle loop-ready progress hairline */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 4,
          width: `${(frame / EP8_TOTAL_FRAMES) * 100}%`,
          background: "rgba(251, 191, 36, 0.55)",
        }}
      />
    </AbsoluteFill>
  );
};

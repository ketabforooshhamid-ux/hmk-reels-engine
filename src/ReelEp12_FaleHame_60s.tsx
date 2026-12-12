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
import envData from "./ep12_fale_hame_env.json";

export const EP12_FPS = 30;
export const EP12_TOTAL_FRAMES = 1400;
const LEAD_FRAMES = 5;

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, EP12_TOTAL_FRAMES),
];

const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.78 },
  { frame: 265, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.82 },
  { frame: 848, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach", heartGlow: 0.86 },
  { frame: 1227, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.95 },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 2.15, text: "چرا فالِ حافظ همیشه دقیق درمیاد؟" },
  { startSec: 2.23, endSec: 3.96, text: "همه یه بار حس کردن یه بیت" },
  { startSec: 4.19, endSec: 5.65, text: "دقیقاً حرفِ دلشونو زده." },
  { startSec: 5.75, endSec: 8.71, text: "شبِ یلدا یه بیت اومد و مطمئن شدم یکی داره با من حرف می‌زنه." },
  { startSec: 8.84, endSec: 12.01, text: "اما همون شب، دوستم یه بیتِ کاملاً متفاوت گرفت،" },
  { startSec: 12.31, endSec: 13.45, text: "و اونم گفت: این دقیقاً منم!" },
  { startSec: 13.8, endSec: 16.56, text: "سالِ ۱۹۴۹ یه روانشناس به ۳۹ دانشجو" },
  { startSec: 16.64, endSec: 19.58, text: "یه تحلیلِ شخصیتِ اختصاصی داد." },
  { startSec: 19.67, endSec: 20.46, text: "دقتش؟" },
  { startSec: 20.52, endSec: 21.95, text: "حدودِ ۴٫۳ از ۵!" },
  { startSec: 22.01, endSec: 24.48, text: "ولی همهٔ برگه‌ها یکی بود؛ از یه کتابِ طالع‌بینیِ کنارِ خیابون." },
  { startSec: 24.65, endSec: 26.64, text: "شعرِ حافظ هم عمداً چندلایه‌ست؛" },
  { startSec: 26.73, endSec: 28.22, text: "معنی رو تو می‌سازی." },
  { startSec: 28.28, endSec: 30.0, text: "حالا ۱۰ ثانیه، بشمار چندتاش درسته:" },
  { startSec: 30.05, endSec: 31.69, text: "اوّل: از خودت بیشتر از بقیه انتظار داری." },
  { startSec: 31.78, endSec: 34.44, text: "دوّم: از بیرون آرومی، ولی ذهنت شلوغه." },
  { startSec: 34.66, endSec: 37.92, text: "سوّم: یه تصمیمو زیادی عقب انداختی." },
  { startSec: 37.97, endSec: 39.45, text: "چهارم: دلت می‌خواد کسی بی‌توضیح بفهمدت." },
  { startSec: 39.58, endSec: 40.74, text: "دو تا درست بود؟ سه تا؟" },
  { startSec: 40.91, endSec: 42.67, text: "صفحه سفید بود..." },
  { startSec: 42.92, endSec: 44.55, text: "ولی حتماً یه چیزی خوندی!" },
  { startSec: 44.6, endSec: 46.66, text: "اگه می‌خوای پیجمو گم نکنی، فالو کن!" },
];

const cueStartFrame = (cueIdx: number) =>
  Math.max(0, Math.round(CAPTION_CUES[cueIdx].startSec * EP12_FPS) - LEAD_FRAMES);

const cueEndFrame = (cueIdx: number) =>
  Math.round(CAPTION_CUES[cueIdx].endSec * EP12_FPS) - 1;

interface SceneSpec {
  src: string;
  startCue: number;
  endCue: number;
}

const SCENES: SceneSpec[] = [
  { src: "images/ep12/scene1_divan_hands.jpg", startCue: 0, endCue: 3 },
  { src: "images/ep12/scene2_two_divans.jpg", startCue: 4, endCue: 5 },
  { src: "images/ep12/scene3_forer_sheets.jpg", startCue: 6, endCue: 12 },
  { src: "images/ep12/scene4_bokeh.jpg", startCue: 13, endCue: 18 },
  { src: "images/ep12/scene5_blank_page.jpg", startCue: 19, endCue: 21 },
];

const CinematicSceneBackdrop: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#05070B" }}>
      {SCENES.map((scene, idx) => {
        const sFrame = idx === 0 ? 0 : cueStartFrame(scene.startCue);
        const eFrame =
          idx === SCENES.length - 1
            ? EP12_TOTAL_FRAMES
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

      {/* Editorial dark vignette for crisp Persian typography & captions */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(5,7,11,0.72) 0%, rgba(5,7,11,0.18) 38%, rgba(5,7,11,0.28) 62%, rgba(5,7,11,0.88) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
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
    endCue: 2,
    badge: "معمایِ شبِ یلدا",
    title: "چرا فال همیشه دقیق درمیاد؟",
    subtitle: "حس می‌کنی یک بیت دقیقاً حرفِ دلِ خودت رو زده...",
    accent: "#FBBF24",
  },
  {
    startCue: 4,
    endCue: 5,
    badge: "پارادوکسِ یک شب",
    title: "دو بیتِ کاملاً متفاوت",
    subtitle: "دوستم هم همون شب گفت: «این دقیقاً منم!»",
    accent: "#F59E0B",
  },
  {
    startCue: 6,
    endCue: 10,
    badge: "آزمایشِ فورر · ۱۹۴۹",
    title: "۳۹ دانشجو · ۱ متنِ یکسان",
    subtitle: "میانگینِ دقت از نگاهِ دانشجوها: ۴٫۳ از ۵!",
    accent: "#FB923C",
  },
  {
    startCue: 11,
    endCue: 12,
    badge: "هنرِ ایهام",
    title: "ذهن جاهای خالی رو پر می‌کنه",
    subtitle: "شعرِ حافظ چندلایه‌ست؛ معنی رو تو می‌سازی",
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
        top: 215,
        left: 112,
        right: 112,
        opacity: Math.min(enter, exit),
        transform: `translateY(${slideY}px)`,
        padding: "22px 28px",
        borderRadius: 24,
        background: "rgba(8, 12, 22, 0.84)",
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

interface BarnumItem {
  cueIdx: number;
  num: string;
  text: string;
}

const BARNUM_ITEMS: BarnumItem[] = [
  { cueIdx: 14, num: "۱", text: "از خودت بیشتر از بقیه انتظار داری." },
  { cueIdx: 15, num: "۲", text: "از بیرون آرومی، ولی ذهنت شلوغه." },
  { cueIdx: 16, num: "۳", text: "یه تصمیمو زیادی عقب انداختی." },
  { cueIdx: 17, num: "۴", text: "دلت می‌خواد کسی بی‌توضیح بفهمدت." },
];

const LiveBarnumTestCard: React.FC = () => {
  const frame = useCurrentFrame();
  const startFrame = cueStartFrame(13);
  const endFrame = cueEndFrame(18);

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
        left: 100,
        right: 100,
        opacity: Math.min(enter, exit),
        padding: "24px 26px",
        borderRadius: 26,
        background: "rgba(8, 12, 22, 0.88)",
        border: "1.5px solid rgba(251, 191, 36, 0.55)",
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.65), 0 0 36px rgba(251, 191, 36, 0.16)",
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
            border: "1px solid rgba(251, 191, 36, 0.55)",
            color: "#FBBF24",
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          آزمونِ زنده · ۱۰ ثانیه
        </span>
        <span style={{ color: "#94A3B8", fontSize: 21, fontWeight: 600 }}>
          بشمار چندتاش درسته
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {BARNUM_ITEMS.map((item) => {
          const itemStart = cueStartFrame(item.cueIdx);
          const itemOpacity = interpolate(frame, [itemStart, itemStart + 4], [0.16, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const isLit = frame >= itemStart;

          return (
            <div
              key={item.num}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "14px 18px",
                borderRadius: 16,
                opacity: itemOpacity,
                background: isLit
                  ? "rgba(251, 191, 36, 0.12)"
                  : "rgba(15, 23, 42, 0.55)",
                border: isLit
                  ? "1.5px solid rgba(251, 191, 36, 0.6)"
                  : "1px solid rgba(148, 163, 184, 0.2)",
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 999,
                  background: isLit ? "#FBBF24" : "rgba(148, 163, 184, 0.25)",
                  color: isLit ? "#070B14" : "#94A3B8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                  fontWeight: 800,
                  flexShrink: 0,
                }}
              >
                {item.num}
              </div>
              <div
                style={{
                  fontSize: 27,
                  fontWeight: 700,
                  color: isLit ? "#F8FAFC" : "#64748B",
                  lineHeight: 1.35,
                }}
              >
                {item.text}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const ReelEp12_FaleHame_60s: React.FC = () => {
  const frame = useCurrentFrame();
  const rescuerStart = cueStartFrame(19);
  const rescuerEnd = cueEndFrame(20) + 4;

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      {/* 5-Scene Bespoke 9:16 Cinematic Photography */}
      <CinematicSceneBackdrop />

      {/* V3.1 Stage & Envelope-Driven Rig Anchor */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.01, pointerEvents: "none" }}>
        <HmkSceneStageV2
          cameraMode="gentle_drift"
          cameraCuts={CAMERA_CUTS}
          actorKeyframes={ACTOR_KEYFRAMES}
        >
          <HmkActorRigV2
            keyframes={ACTOR_KEYFRAMES}
            audioEnvelope={envData}
            scale={0.88}
          />
        </HmkSceneStageV2>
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

      {/* Cue-Anchored 4-Item Live Barnum Test Checklist */}
      <LiveBarnumTestCard />

      {/* V3.1 Therapeutic Rescuer: Blank Page Reveal */}
      <HmkTherapeuticRescuer
        question="صفحه سفید بود... ولی ذهنِ تو یه چیزی روش نوشت؛ چندتا از ۴ تا درست بود؟"
        startFrame={rescuerStart}
        endFrame={rescuerEnd}
        badgeLabel="اثرِ بارنوم · صفحهٔ سفید"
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
          width: `${(frame / EP12_TOTAL_FRAMES) * 100}%`,
          background: "rgba(251, 191, 36, 0.6)",
        }}
      />
    </AbsoluteFill>
  );
};

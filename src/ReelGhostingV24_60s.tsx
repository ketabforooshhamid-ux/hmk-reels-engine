import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import {
  CameraCut,
  HmkSceneStageV2,
  NARRATIVE_CAMERA,
} from "./HmkSceneStageV2";
import {
  HMK_V2_FONT,
  HMK_V2_FONT_CSS,
  HmkBrandBadgeV2,
  HmkKineticCallout,
} from "./HmkKineticTypeV2";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import ep4Envelope from "./ep4_ghosting_env.json";

export const EP4_FPS = 30;
export const EP4_DURATION_SEC = 57;
export const EP4_TOTAL_FRAMES = EP4_DURATION_SEC * EP4_FPS; // 1710

// Micro-chunked & locked 1:1 to fine silencedetect (-35dB, d=0.12s) of ep4_ghosting_vo.wav
const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 2.25, text: "چرا وقتی کسی یه‌دفعه ناپدید می‌شه،", emphasis: true },
  { startSec: 2.54, endSec: 3.69, text: "مغزت ولش نمی‌کنه؟", emphasis: true },
  { startSec: 4.57, endSec: 5.69, text: "یه پیام می‌فرستی،" },
  { startSec: 5.87, endSec: 7.98, text: "سه تا نقطه‌ی تایپ ظاهر می‌شه و قطع می‌شه.", emphasis: true },
  { startSec: 8.37, endSec: 9.29, text: "نه جوابی، نه خداحافظی‌ای." },
  { startSec: 10.07, endSec: 11.88, text: "همه‌چی تو اوجِ ابهام یخ می‌زنه" },
  { startSec: 12.53, endSec: 14.75, text: "و قلبت می‌مونه وسطِ یه سوالِ بی‌جواب.", emphasis: true },
  { startSec: 15.07, endSec: 17.43, text: "توی روان‌شناسی به این می‌گن اثر زیگارنیک؛", emphasis: true },
  { startSec: 18.29, endSec: 19.42, text: "مغز ما رابطه‌های نیمه‌تموم رو،" },
  { startSec: 19.68, endSec: 20.84, text: "بیشتر از تموم‌شده‌ها یادش می‌مونه." },
  { startSec: 21.49, endSec: 23.85, text: "اون سکوت، برای مغزت یعنی یه پرونده‌ی باز؛", emphasis: true },
  { startSec: 23.98, endSec: 26.71, text: "برای همین فکرت تنگ می‌شه و اضطرابت بالا می‌ره" },
  { startSec: 27.25, endSec: 27.9, text: "و هی گوشی رو" },
  { startSec: 28.18, endSec: 30.47, text: "چک می‌کنی." },
  { startSec: 30.96, endSec: 32.48, text: "اما حقیقت اینه:" },
  { startSec: 32.82, endSec: 34.14, text: "سکوتِ اون آدم،", emphasis: true },
  { startSec: 34.37, endSec: 35.58, text: "خودش یه جوابِ کامله.", emphasis: true },
  { startSec: 36.39, endSec: 37.29, text: "تو دنبالِ" },
  { startSec: 37.83, endSec: 38.77, text: "اون آدم نیستی،" },
  { startSec: 39.02, endSec: 40.32, text: "فقط می‌خوای این حلقه‌ی باز", emphasis: true },
  { startSec: 41.16, endSec: 42.34, text: "توی ذهنت بسته شه." },
  { startSec: 42.64, endSec: 45.36, text: "وقتی خودت نقطه بذاری، فضا دوباره باز می‌شه", emphasis: true },
  { startSec: 46.15, endSec: 47.48, text: "و ذهنت" },
  { startSec: 47.79, endSec: 50.82, text: "آروم می‌گیره." },
  { startSec: 51.79, endSec: 54.48, text: "برای دریافت چک‌لیست بستن رابطه‌های نیمه‌تموم،" },
  { startSec: 54.6, endSec: 56.12, text: "عدد «۴» رو کامنت کن.", emphasis: true },
];

// Story-driven Narrative Cinematography
const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 135),
  NARRATIVE_CAMERA.downcastWeight(135, 450),
  NARRATIVE_CAMERA.claustrophobicPressure(450, 930),
  NARRATIVE_CAMERA.explainingPan(930, 1278, 1),
  NARRATIVE_CAMERA.clarityRelease(1278, EP4_TOTAL_FRAMES),
];

// V2.4 Actor Keyframes (Blue omitted because Ep4 is Ghosting/Anxiety, not Depression)
const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 140, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0, heartGlow: 0.68 },
  { frame: 135, emotion: "neutral", stageX: -35, stageY: 142, facingDeg: 8, handPose: "reach", gazeX: 8, gazeY: -4, heartGlow: 0.58 },
  // Act 2: Ghosted mid-chat -> dark neutral stillness with gentle pulsing heart
  { frame: 225, emotion: "neutral", stageX: -35, stageY: 150, facingDeg: 4, handPose: "closed", gazeX: 4, gazeY: 6, heartGlow: 0.34 },
  { frame: 410, emotion: "neutral", stageX: -30, stageY: 154, facingDeg: -4, handPose: "closed", gazeX: -3, gazeY: 8, heartGlow: 0.3 },
  // Act 3: Zeigarnik anxiety (Red #EF4444 + tight compass rings + tremor)
  { frame: 455, emotion: "anxious", stageX: 12, stageY: 148, facingDeg: 10, handPose: "fist", gazeX: 9, gazeY: -3, heartGlow: 0.92 },
  { frame: 635, emotion: "anxious", stageX: -12, stageY: 150, facingDeg: -10, handPose: "reach", gazeX: -8, gazeY: -3, heartGlow: 0.96 },
  { frame: 915, emotion: "anxious", stageX: 0, stageY: 146, facingDeg: 4, handPose: "fist", gazeX: 6, gazeY: 1, heartGlow: 0.9 },
  // Act 4A: Explaining shift (Yellow/Gold + live conversational hand waves)
  { frame: 935, emotion: "explaining", stageX: -30, stageY: 140, facingDeg: 8, handPose: "open", gazeX: 4, gazeY: -2, heartGlow: 0.95 },
  { frame: 1120, emotion: "explaining", stageX: -20, stageY: 138, facingDeg: -4, handPose: "reach", gazeX: -3, gazeY: -2, heartGlow: 0.95 },
  // Act 4B: Clarity release (Yellow/Gold + wide open compass + calm glowing heart)
  { frame: 1278, emotion: "clarity", stageX: 0, stageY: 134, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: -1, heartGlow: 1.0 },
  { frame: EP4_TOTAL_FRAMES, emotion: "clarity", stageX: 0, stageY: 134, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0, heartGlow: 1.0 },
];

/** Literal Corner Prop 1 (Act 2: 135-445f): Sleek Chat Screen Card ("..." -> Frozen "بدون پاسخ") */
const GhostingChatCardProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < 135 || frame > 445) return null;

  const enter = spring({ frame: frame - 135, fps, config: { damping: 14, stiffness: 180 } });
  const exit = interpolate(frame, [420, 445], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const isCutOff = frame >= 225;

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: 410,
        right: 54,
        width: 310,
        padding: "18px 20px",
        borderRadius: 24,
        background: "rgba(9, 13, 22, 0.88)",
        border: `1.5px solid ${isCutOff ? "rgba(148, 163, 184, 0.45)" : "rgba(226, 232, 240, 0.55)"}`,
        boxShadow: "0 18px 42px rgba(0, 0, 0, 0.72)",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px)`,
        zIndex: 28,
      }}
    >
      {/* Sent message */}
      <div
        style={{
          alignSelf: "flex-start",
          padding: "8px 14px",
          borderRadius: 14,
          background: "rgba(51, 65, 85, 0.72)",
          fontFamily: HMK_V2_FONT,
          fontSize: 22,
          fontWeight: 700,
          color: "#E2E8F0",
        }}
      >
        سلام، هستی؟
      </div>

      {/* Incoming typing "..." -> Frozen "دیده شد · بی‌جواب" */}
      <div
        style={{
          alignSelf: "flex-end",
          minWidth: 135,
          padding: "10px 16px",
          borderRadius: 16,
          background: isCutOff ? "rgba(15, 23, 42, 0.9)" : "rgba(30, 41, 59, 0.9)",
          border: `1px dashed ${isCutOff ? "rgba(148, 163, 184, 0.45)" : "rgba(226, 232, 240, 0.4)"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
        }}
      >
        {!isCutOff ? (
          [0, 1, 2].map((dot) => {
            const bounce = Math.sin((frame - 135) * 0.28 - dot * 1.1);
            return (
              <div
                key={dot}
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: "50%",
                  background: "#F8FAFC",
                  opacity: 0.4 + Math.max(0, bounce) * 0.6,
                  transform: `translateY(${-Math.max(0, bounce) * 6}px)`,
                }}
              />
            );
          })
        ) : (
          <span
            style={{
              fontFamily: HMK_V2_FONT,
              fontSize: 20,
              fontWeight: 700,
              color: "#94A3B8",
            }}
          >
            دیده شد · بی‌جواب
          </span>
        )}
      </div>
    </div>
  );
};

/** Literal Editorial Cutaway (Act 3: 645-915f, 21.5s-30.5s): "پرونده‌ی بازِ ذهن" (like Ep3 Slot Machine!) */
const ZeigarnikPhoneCutaway: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < 645 || frame > 915) return null;

  const localFrame = frame - 645;
  const enter = spring({ frame: localFrame, fps, config: { damping: 15, stiffness: 170 } });
  const exit = interpolate(frame, [890, 915], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const opacity = Math.min(enter, exit);

  const notifications = [
    { time: "۰۰:۱۴", text: "هنوز پیامی نیومده..." },
    { time: "۰۱:۴۲", text: "آنلاین بود، جواب نداد" },
    { time: "۰۳:۰۸", text: "چرا یه‌دفعه غیبش زد؟" },
  ];

  const pulse = 0.7 + 0.3 * Math.sin(localFrame * 0.26);

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 42%, rgba(120, 24, 28, 0.42) 0%, #0A0507 60%, #05070B 100%)",
        opacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: 340,
        paddingLeft: 72,
        paddingRight: 72,
        gap: 28,
        zIndex: 32,
      }}
    >
      {/* Phone Lock-Screen Card */}
      <div
        dir="rtl"
        style={{
          width: 740,
          padding: "28px 34px",
          borderRadius: 30,
          background: "linear-gradient(180deg, rgba(24, 12, 16, 0.94) 0%, rgba(8, 10, 16, 0.97) 100%)",
          border: "2px solid rgba(239, 68, 68, 0.62)",
          boxShadow: "0 0 56px rgba(239, 68, 68, 0.28), 0 22px 54px rgba(0,0,0,0.85)",
          display: "flex",
          flexDirection: "column",
          gap: 20,
          transform: `scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(239, 68, 68, 0.25)",
            paddingBottom: 14,
          }}
        >
          <span style={{ fontFamily: HMK_V2_FONT, fontSize: 30, fontWeight: 800, color: "#FCA5A5" }}>
            پرونده‌ی باز در ذهن (اثر زیگارنیک)
          </span>
          <span
            style={{
              fontFamily: HMK_V2_FONT,
              fontSize: 24,
              fontWeight: 800,
              color: "#EF4444",
              opacity: pulse,
            }}
          >
            ۹۹٪ ناتمام
          </span>
        </div>

        {/* Stuck 99% Progress Bar */}
        <div
          style={{
            width: "100%",
            height: 16,
            borderRadius: 10,
            background: "rgba(255,255,255,0.08)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: "96%",
              height: "100%",
              borderRadius: 10,
              background: "linear-gradient(90deg, #DC2626, #EF4444)",
              boxShadow: "0 0 18px rgba(239,68,68,0.8)",
              opacity: pulse,
            }}
          />
        </div>

        {/* Repeating Check-Phone Notifications */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 6 }}>
          {notifications.map((n, idx) => {
            const itemEnter = spring({
              frame: Math.max(0, localFrame - idx * 28),
              fps,
              config: { damping: 14, stiffness: 190 },
            });
            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "14px 20px",
                  borderRadius: 16,
                  background: "rgba(239, 68, 68, 0.1)",
                  borderRight: "4px solid #EF4444",
                  opacity: itemEnter,
                  transform: `translateX(${interpolate(itemEnter, [0, 1], [24, 0])}px)`,
                }}
              >
                <span style={{ fontFamily: HMK_V2_FONT, fontSize: 26, fontWeight: 700, color: "#F8FAFC" }}>
                  {n.text}
                </span>
                <span style={{ fontFamily: HMK_V2_FONT, fontSize: 22, fontWeight: 700, color: "#FCA5A5" }}>
                  {n.time}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Literal Corner Prop 3 (Act 4: 935-1480f): "بستنِ پرونده" Card snapping 99% -> 100% Gold */
const CloseLoopCornerProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < 935 || frame > 1480) return null;

  const enter = spring({ frame: frame - 935, fps, config: { damping: 14, stiffness: 170 } });
  const exit = interpolate(frame, [1450, 1480], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const closeProgress = interpolate(frame, [1278, 1335], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const isClosed = closeProgress > 0.85;

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: 410,
        right: 54,
        width: 315,
        padding: "18px 20px",
        borderRadius: 22,
        background: "rgba(12, 14, 22, 0.88)",
        border: `1.5px solid ${isClosed ? "#FBBF24" : "rgba(251, 191, 36, 0.5)"}`,
        boxShadow: isClosed
          ? "0 0 34px rgba(251, 191, 36, 0.32)"
          : "0 14px 34px rgba(0, 0, 0, 0.65)",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [16, 0])}px)`,
        zIndex: 28,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: HMK_V2_FONT, fontSize: 22, fontWeight: 800, color: "#FDE68A" }}>
          {isClosed ? "پرونده بسته شد ✓" : "بستنِ حلقه‌ی باز"}
        </span>
        <span style={{ fontFamily: HMK_V2_FONT, fontSize: 20, fontWeight: 800, color: "#FBBF24" }}>
          {isClosed ? "۱۰۰٪" : "۹۹٪"}
        </span>
      </div>
      <div
        style={{
          width: "100%",
          height: 10,
          borderRadius: 8,
          background: "rgba(255,255,255,0.1)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${interpolate(closeProgress, [0, 1], [92, 100])}%`,
            height: "100%",
            borderRadius: 8,
            background: "#FBBF24",
            boxShadow: "0 0 12px rgba(251, 191, 36, 0.8)",
          }}
        />
      </div>
    </div>
  );
};

export const ReelGhostingV24_60s: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={CAMERA_CUTS}
        actorKeyframes={ACTOR_KEYFRAMES}
        showCompassBackdrop={true}
      >
        <HmkActorRigV2 keyframes={ACTOR_KEYFRAMES} audioEnvelope={ep4Envelope} />
        <GhostingChatCardProp />
        <CloseLoopCornerProp />
      </HmkSceneStageV2>

      {/* Mid-Reel Editorial Cutaway (like Ep3 Slot Machine) */}
      <ZeigarnikPhoneCutaway />

      {/* V1 Signature Callouts (top-center, clean negative space above actor) */}
      <Sequence from={225} durationInFrames={195}>
        <HmkKineticCallout
          title="ابهامِ بی‌جواب"
          subtitle="نقطه‌چینِ تایپ قطع می‌شه، مغز قفل می‌شه"
          placement="top-center"
          accentColor="#94A3B8"
          durationInFrames={195}
        />
      </Sequence>

      <Sequence from={465} durationInFrames={180}>
        <HmkKineticCallout
          title="اثر زیگارنیک"
          subtitle="پرونده‌ی باز در ذهن = اضطرابِ مداوم"
          placement="top-center"
          accentColor="#EF4444"
          durationInFrames={180}
        />
      </Sequence>

      <Sequence from={945} durationInFrames={240}>
        <HmkKineticCallout
          title="سکوتِ او = جوابِ کامل"
          subtitle="حلقه‌ی باز رو خودت ببند"
          placement="top-center"
          accentColor="#FBBF24"
          durationInFrames={240}
        />
      </Sequence>

      <Sequence from={1545} durationInFrames={165}>
        <HmkKineticCallout
          title="عدد «۴» رو کامنت کن"
          subtitle="چک‌لیست بستن رابطه‌های نیمه‌تموم"
          placement="top-center"
          accentColor="#FBBF24"
          durationInFrames={165}
        />
      </Sequence>

      <HmkBrandBadgeV2 />
      <HmkCaptionTrack cues={CAPTION_CUES} audioEnvelope={ep4Envelope} />
    </AbsoluteFill>
  );
};

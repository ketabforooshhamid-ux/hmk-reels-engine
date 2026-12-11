import React from "react";
import {
  AbsoluteFill,
  Composition,
  Easing,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkGhostSilhouette } from "./HmkGhostSilhouette";
import { TactileHeartTether } from "./HmkTactileProps";
import {
  DepthLayeredWord,
  HMK_V2_FONT,
  HMK_V2_FONT_CSS,
  HmkBrandBadgeV2,
  HmkHookBanner,
  HmkKineticCallout,
  MinimalLowerThird,
} from "./HmkKineticTypeV2";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import audioEnvelopeRaw from "./notif_audio_envelope.json";

const AUDIO_ENVELOPE: number[] = Array.isArray(audioEnvelopeRaw) ? (audioEnvelopeRaw as number[]) : [];

const FPS = 30;
const DURATION_SEC = 58;
const TOTAL_FRAMES = DURATION_SEC * FPS; // 1740

// Synced directly to silencedetect timestamps of notif_palpitation_charon_15lufs.mp3 (55.77s)
const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 2.35, text: "صدای یه نوتیفیکیشن ساده،", emphasis: true },
  { startSec: 2.35, endSec: 4.7, text: "ولی قلبت یهو می‌کوبه به سینه‌ت؟", emphasis: true },
  { startSec: 4.7, endSec: 8.46, text: "هنوز صفحه رو ندیدی، اما بدنت آماده فرار یا جنگ شده." },
  { startSec: 9.3, endSec: 13.91, text: "مغزت صدای اون پیام رو به یک آدم خاص گره زده.", emphasis: true },
  { startSec: 13.91, endSec: 17.39, text: "وقتی رابطه‌ای پر از ابهام و پاداش متغیره،" },
  { startSec: 17.39, endSec: 21.93, text: "هر پیام هم‌زمان مثل زنگ خطر و جایزه عمل می‌کنه.", emphasis: true },
  { startSec: 21.93, endSec: 24.98, text: "آمیگدال مغز فوراً آدرنالین آزاد می‌کنه" },
  { startSec: 24.98, endSec: 27.2, text: "و ضربان قلبت می‌ره بالا.", emphasis: true },
  { startSec: 27.2, endSec: 29.78, text: "تو از خود پیام نترسیدی؛" },
  { startSec: 29.78, endSec: 32.11, text: "بدنت داره به بلاتکلیفی واکنش نشون می‌ده،" },
  { startSec: 32.11, endSec: 36.03, text: "چون نمی‌دونه پشتش گرمیه یا بی‌محلی." },
  { startSec: 36.03, endSec: 39.14, text: "دفعه بعد که با صدای نوتیفیکیشن قلبت لرزید،", emphasis: true },
  { startSec: 39.14, endSec: 42.45, text: "قبل از باز کردن گوشی، سه ثانیه مکث کن.", emphasis: true },
  { startSec: 42.45, endSec: 46.63, text: "یک نفس عمیق بکش و بگو:" },
  { startSec: 46.63, endSec: 48.25, text: "این فقط یه صداست، نه یک تهدید.", emphasis: true },
  { startSec: 48.25, endSec: 52.68, text: "با همین مکث، کنترل برمی‌گرده به بخش منطقی مغزت.", emphasis: true },
  { startSec: 52.68, endSec: 55.8, text: "آرامش تو از هر پیام بلاتکلیفی مهم‌تره.", emphasis: true },
];

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 90),
  NARRATIVE_CAMERA.overShoulderProp(90, 420),
  NARRATIVE_CAMERA.claustrophobicPressure(420, 810),
  { startFrame: 810, endFrame: 1080, zoomFrom: 1.0, zoomTo: 1.0 },
  NARRATIVE_CAMERA.explainingPan(1080, 1440, 1),
  NARRATIVE_CAMERA.clarityRelease(1440, TOTAL_FRAMES),
];

const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0 },
  { frame: 90, emotion: "anxious", stageX: -35, stageY: 4, facingDeg: 10, handPose: "reach", gazeX: 6, gazeY: -2 },
  { frame: 280, emotion: "anxious", stageX: -20, stageY: 6, facingDeg: 8, handPose: "temple", gazeX: 5, gazeY: -2 },
  { frame: 520, emotion: "anxious", stageX: -28, stageY: 8, facingDeg: 12, handPose: "fist", gazeX: 6, gazeY: 2 },
  { frame: 810, emotion: "anxious", stageX: 0, stageY: 6, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0 },
  { frame: 1080, emotion: "explaining", stageX: 14, stageY: 0, facingDeg: 10, handPose: "reach", gazeX: 4, gazeY: -1 },
  { frame: 1280, emotion: "explaining", stageX: -14, stageY: 0, facingDeg: -10, handPose: "open", gazeX: -4, gazeY: -1 },
  { frame: 1440, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: -2 },
  { frame: TOTAL_FRAMES, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0 },
];

/** Literal prop: Phone notification ping pill + red chest heartbeat pulse rings (after 0-3.2s hook) */
const NotificationPulseProp: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 96 || frame >= 810) return null;

  const fadeIn = interpolate(frame, [96, 118], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [780, 810], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const op = fadeIn * fadeOut;

  const beatPhase = (frame % 20) / 20;
  const ringR1 = 80 + beatPhase * 115;
  const ringOp1 = (1 - beatPhase) * 0.65;

  const beatPhase2 = ((frame + 10) % 20) / 20;
  const ringR2 = 80 + beatPhase2 * 115;
  const ringOp2 = (1 - beatPhase2) * 0.45;

  const pingBob = Math.sin(frame * 0.14) * 6;

  return (
    <g opacity={op}>
      <circle cx={540} cy={465} r={ringR1} fill="none" stroke="#EF4444" strokeWidth={3.5} opacity={ringOp1} />
      <circle cx={540} cy={465} r={ringR2} fill="none" stroke="#F87171" strokeWidth={2.5} opacity={ringOp2} />
      <g transform={`translate(795, ${310 + pingBob})`}>
        <rect x={-72} y={-30} width={144} height={60} rx={30} fill="rgba(239,68,68,0.2)" stroke="#EF4444" strokeWidth={3} />
        <circle cx={-34} cy={0} r={10} fill="#EF4444" />
        <rect x={-12} y={-6} width={62} height={12} rx={6} fill="#FCA5A5" />
      </g>
    </g>
  );
};

/** Editorial Graphic Cutaway (27s - 36s, mounted outside HmkSceneStageV2) */
const NotifBrainCutaway: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - 810;
  const opacity =
    interpolate(local, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(local, [254, 270], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const pulseScale = 1 + Math.sin(local * 0.25) * 0.05;

  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundColor: "#05070B",
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 205,
        fontFamily: HMK_V2_FONT,
      }}
    >
      <div
        dir="rtl"
        style={{
          width: 780,
          borderRadius: 28,
          background: "rgba(11, 18, 34, 0.94)",
          border: "2.5px solid rgba(239, 68, 68, 0.62)",
          padding: "26px 36px 34px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          boxShadow: "0 20px 60px rgba(0,0,0,0.55)",
        }}
      >
        <div style={{ color: "#FCA5A5", fontSize: 34, fontWeight: 700 }}>
          شرطی‌سازی با پاداش متغیر: چرا قلبت می‌لرزد؟
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 30 }} dir="ltr">
          <svg width={130} height={100} viewBox="0 0 130 100">
            <rect x={6} y={14} width={118} height={72} rx={36} fill="rgba(15,23,42,0.95)" stroke="#EF4444" strokeWidth={3} />
            <circle cx={42} cy={50} r={14} fill="#EF4444" transform={`scale(${pulseScale})`} style={{ transformOrigin: "42px 50px" }} />
            <rect x={66} y={43} width={40} height={14} rx={7} fill="#FCA5A5" />
          </svg>

          <svg width={80} height={36} viewBox="0 0 80 36">
            <line x1={4} y1={18} x2={62} y2={18} stroke="#94A3B8" strokeWidth={5} strokeLinecap="round" />
            <polygon points="76,18 56,6 56,30" fill="#94A3B8" />
          </svg>

          <svg width={110} height={100} viewBox="0 0 110 100">
            <circle cx={55} cy={50} r={40} fill="rgba(239,68,68,0.16)" stroke="#EF4444" strokeWidth={4} />
            <polyline points="22,50 38,50 47,26 59,74 68,42 76,50 88,50" fill="none" stroke="#EF4444" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <div
        dir="rtl"
        style={{
          width: 820,
          marginTop: 38,
          borderRadius: 22,
          background: "rgba(15, 23, 42, 0.85)",
          border: "2px solid rgba(239, 68, 68, 0.55)",
          padding: "22px 32px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ color: "#FCA5A5", fontSize: 30, fontWeight: 700 }}>
          بلاتکلیفی (گرمی یا بی‌محلی؟): ترشح آدرنالین و تپش قلب
        </div>
        <svg width="100%" height={54} viewBox="0 0 740 54">
          <polyline
            points="10,42 120,42 155,8 190,42 260,42 295,8 330,42 400,42 435,8 470,42 540,42 575,8 610,42 730,42"
            fill="none"
            stroke="#EF4444"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div
        dir="rtl"
        style={{
          width: 820,
          marginTop: 26,
          borderRadius: 22,
          background: "rgba(15, 23, 42, 0.85)",
          border: "2px solid rgba(251, 191, 36, 0.5)",
          padding: "22px 32px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ color: "#FBBF24", fontSize: 30, fontWeight: 700 }}>
          مکث ۳ ثانیه‌ای: بازگشت کنترل به بخش منطقی مغز
        </div>
        <svg width="100%" height={50} viewBox="0 0 740 50">
          <polyline
            points="10,36 170,36 205,14 240,36 725,36"
            fill="none"
            stroke="#FBBF24"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={725} cy={36} r={9} fill="#FBBF24" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

export const ReelNotifPalpitationV24_60s: React.FC = () => {
  const frame = useCurrentFrame();
  const isCutaway = frame >= 810 && frame < 1080;

  const ghostOpacity =
    interpolate(frame, [96, 130], [0, 0.45], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [1140, 1200], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const clarityScale = interpolate(frame, [1380, 1440], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B", fontFamily: HMK_V2_FONT }}>
      <style>{HMK_V2_FONT_CSS}</style>

      {!isCutaway ? (
        <HmkSceneStageV2
          cameraCuts={CAMERA_CUTS}
          actorKeyframes={ACTOR_KEYFRAMES}
          showCompassBackdrop={true}
          backgroundLayer={
            <>
              <Sequence from={1080} durationInFrames={360}>
                <DepthLayeredWord word="شرطی‌سازی" color="#F59E0B" top={235} />
              </Sequence>
              <Sequence from={1440} durationInFrames={300}>
                <DepthLayeredWord word="سه ثانیه مکث" color="#FBBF24" top={220} />
              </Sequence>
            </>
          }
        >
          {/* V2.8 Dyadic Ghost Silhouette (faceless secondary presence) */}
          <HmkGhostSilhouette
            x={795}
            y={515}
            scale={0.65}
            opacity={ghostOpacity}
            rimColor={frame >= 1080 ? "#FBBF24" : "#EF4444"}
            tiltDeg={-6}
          />

          <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
            <HmkActorRigV2 keyframes={ACTOR_KEYFRAMES} audioEnvelope={AUDIO_ENVELOPE} />
          </AbsoluteFill>

          {/* V2.8 Tactile Heart Tether connecting actor heart to Ghost Silhouette, snapping at frame 1140 (38s) */}
          {frame >= 96 && frame < 1220 && (
            <TactileHeartTether
              fromX={515}
              fromY={465}
              toX={795}
              toY={440}
              color={frame >= 1080 ? "#FBBF24" : "#EF4444"}
              tension={frame >= 1080 ? 0.95 : 0.85}
              snapFrame={1140}
              opacity={0.85}
            />
          )}

          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <NotificationPulseProp />

            {clarityScale > 0.01 && (
              <g opacity={clarityScale}>
                <circle cx={540} cy={465} r={140 * clarityScale} fill="#FBBF24" opacity={0.18} />
                <circle
                  cx={540}
                  cy={465}
                  r={225 * clarityScale}
                  fill="none"
                  stroke="#FBBF24"
                  strokeWidth={3}
                  opacity={0.48}
                />
              </g>
            )}
          </svg>
        </HmkSceneStageV2>
      ) : (
        <NotifBrainCutaway />
      )}

      {/* HUD Overlays mounted OUTSIDE HmkSceneStageV2 so camera zoom/pan never crops them */}
      <Sequence from={0} durationInFrames={90}>
        <HmkHookBanner
          headline="تپش قلب با یک صدا"
          accentWord="نوتیفیکیشن!"
          accentColor="#EF4444"
          durationInFrames={90}
        />
      </Sequence>

      <Sequence from={180} durationInFrames={105}>
        <HmkKineticCallout
          title="شرطی‌سازی عصبی"
          subtitle="صدا ← آدرنالین و زنگ خطر"
          placement="upper-left"
          accentColor="#EF4444"
          durationInFrames={105}
        />
      </Sequence>

      <Sequence from={1260} durationInFrames={120}>
        <HmkKineticCallout
          title="این فقط یه صداست"
          subtitle="نه یک تهدید واقعی"
          placement="upper-right"
          accentColor="#FBBF24"
          durationInFrames={120}
        />
      </Sequence>

      <Sequence from={1560} durationInFrames={180}>
        <MinimalLowerThird text="آرامش تو از هر پیام مهم‌تره" accentColor="#FBBF24" />
      </Sequence>

      <HmkBrandBadgeV2 position="bottom-center" />

      <HmkCaptionTrack
        cues={CAPTION_CUES}
        bottomOffsetPx={410}
        fontSize={48}
        audioEnvelope={AUDIO_ENVELOPE}
      />
    </AbsoluteFill>
  );
};

export const ReelNotifPalpitationV24Root: React.FC = () => {
  return (
    <Composition
      id="Reel-NotifPalpitation-V24-60s"
      component={ReelNotifPalpitationV24_60s}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};

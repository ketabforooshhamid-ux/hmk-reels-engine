import React from "react";
import {
  AbsoluteFill,
  Composition,
  Sequence,
  useCurrentFrame,
} from "remotion";
import { EmotionKeyframe, HmkActorRig } from "./HmkActorRig";
import { CameraKeyframe, HmkSceneStage } from "./HmkSceneStage";
import {
  HMK_FONT_FACE_CSS,
  HmkBrandSignature,
  HmkHookBanner,
  HmkKineticCallout,
} from "./HmkKineticType";

const EMOTION_TIMELINE: EmotionKeyframe[] = [
  { frame: 0, emotion: "depressed" },
  { frame: 146, emotion: "explaining" }, // 4.88s: diagnosis
  { frame: 270, emotion: "anxious" }, // 9.00s: illusion of control + heartbeat
  { frame: 963, emotion: "explaining" }, // 32.10s: echo metaphor
  { frame: 1179, emotion: "clarity" }, // 39.30s: compass reframe + golden bloom
];

const CAMERA_TIMELINE: CameraKeyframe[] = [
  { frame: 0, zoom: 1.0, panX: 0, panY: 0, tiltDeg: 0 },
  { frame: 146, zoom: 1.05, panX: -18, panY: 6, tiltDeg: 0.5 },
  { frame: 270, zoom: 1.16, panX: 0, panY: -22, tiltDeg: -0.8 },
  { frame: 616, zoom: 1.26, panX: 0, panY: -36, tiltDeg: -1.4 }, // Tight anxiety close-up
  { frame: 963, zoom: 1.08, panX: 28, panY: 0, tiltDeg: 0.7 }, // Pull back for echo
  { frame: 1179, zoom: 0.96, panX: 0, panY: 12, tiltDeg: 0 }, // Wide clarity
  { frame: 1860, zoom: 0.98, panX: 0, panY: 8, tiltDeg: 0 },
];

export const ReelRumination60s: React.FC = () => {
  const frame = useCurrentFrame();
  const isHook = frame < 146;
  const isClarity = frame >= 1179;

  return (
    <AbsoluteFill>
      <style>{HMK_FONT_FACE_CSS}</style>

      <HmkSceneStage
        cameraKeyframes={CAMERA_TIMELINE}
        emotionKeyframes={EMOTION_TIMELINE}
      >
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            top: 135,
          }}
        >
          <HmkActorRig keyframes={EMOTION_TIMELINE} scale={1.12} />
        </AbsoluteFill>
      </HmkSceneStage>

      {/* Beat 1 (0–4.88s): Hook */}
      <Sequence from={0} durationInFrames={146}>
        <HmkHookBanner
          headline="چرا هر چی بیشتر فکر می‌کنی، بیشتر گیر می‌افتی؟"
          accentWord="گیر می‌افتی؟"
          subline="تله‌ی پنهانِ نشخوار فکری"
          accentColor="#FBBF24"
          durationInFrames={146}
        />
      </Sequence>

      {/* Beat 2 (4.88–9.00s): Diagnosis */}
      <Sequence from={146} durationInFrames={124}>
        <HmkKineticCallout
          title="نشخوار فکری ≠ حلِ مسئله"
          subtitle="مغز این دو را با هم اشتباه می‌گیرد"
          placement="upper-left"
          accentColor="#F59E0B"
          durationInFrames={124}
        />
      </Sequence>

      {/* Beat 3 (9.00–20.53s): Illusion of Control */}
      <Sequence from={270} durationInFrames={346}>
        <HmkKineticCallout
          title="تکرارِ گذشته و سناریوهای آینده"
          subtitle="فقط یک توهمِ موقت از کنترل می‌سازد"
          placement="upper-right"
          accentColor="#F87171"
          durationInFrames={346}
        />
      </Sequence>

      {/* Beat 4 (20.53–32.10s): Nervous System Trap */}
      <Sequence from={616} durationInFrames={347}>
        <HmkKineticCallout
          title="سیستم عصبی در حالت آماده‌باش قفل می‌شود"
          subtitle="هر تکرار، فضا را تنگ‌تر می‌کند"
          placement="upper-left"
          accentColor="#EF4444"
          durationInFrames={347}
        />
      </Sequence>

      {/* Beat 5 (32.10–39.30s): Echo Metaphor */}
      <Sequence from={963} durationInFrames={216}>
        <HmkKineticCallout
          title="«دیگه فکر نکن» مثل داد زدن جلوی پژواک است"
          subtitle="فقط صدا را برمی‌گرداند"
          placement="top-center"
          accentColor="#F59E0B"
          durationInFrames={216}
        />
      </Sequence>

      {/* Beat 6 (39.30–44.68s): Compass Reframe */}
      <Sequence from={1179} durationInFrames={161}>
        <HmkKineticCallout
          title="راه‌حل: تنظیمِ قطب‌نما"
          subtitle="نه متوقف کردنِ موج‌ها"
          placement="upper-right"
          accentColor="#FBBF24"
          durationInFrames={161}
        />
      </Sequence>

      {/* Beat 7 (44.68–55.05s): Core Question */}
      <Sequence from={1340} durationInFrames={312}>
        <HmkKineticCallout
          title="الان دنبالِ حلِ مسئله‌ام، یا حسِ کنترل؟"
          subtitle="این یک سوال چرخه را می‌شکند"
          placement="top-center"
          accentColor="#FBBF24"
          durationInFrames={312}
        />
      </Sequence>

      {/* Beat 8 (55.05–62.00s): Step 0 CTA */}
      <Sequence from={1652} durationInFrames={208}>
        <HmkKineticCallout
          title="تمرینِ عملی در گامِ صفر"
          subtitle="مسیرِ کامل در hamidhmk.ir"
          placement="top-center"
          accentColor="#FDE68A"
          durationInFrames={208}
        />
      </Sequence>

      <HmkBrandSignature
        position={isHook ? "top-left" : "bottom-center"}
        accentColor={isClarity ? "#FBBF24" : "#FDE68A"}
        glow={isClarity}
      />
    </AbsoluteFill>
  );
};

export const ReelRuminationRoot: React.FC = () => (
  <Composition
    id="Reel-Rumination-60s"
    component={ReelRumination60s}
    durationInFrames={1860}
    fps={30}
    width={1080}
    height={1920}
  />
);

import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AngelCat,
  LEGO_PALETTE,
  QuadCat,
  RiggedHuman,
  StudioStage,
} from "./components";

export interface ReelCaptionCue {
  startSec: number;
  endSec: number;
  text: string;
}

export interface StorySoloReelProps {
  mode: "story" | "solo";
  /** Persian narrator label locked strictly to `حمید کتابفروش`. */
  speakerLabel?: "حمید کتابفروش";
  /** Mandatory captions from frame 1 (`[L-003]`). */
  cues: ReelCaptionCue[];
}

export const LEGO_REEL_FPS = 30;
export const LEGO_REEL_DURATION_SEC = 34;
export const LEGO_REEL_TOTAL_FRAMES = LEGO_REEL_FPS * LEGO_REEL_DURATION_SEC;

const DEFAULT_STORY_CUES: ReelCaptionCue[] = [
  { startSec: 0, endSec: 3.5, text: "گربه هم می‌فهمه کی حال یکی بدتره." },
  { startSec: 3.5, endSec: 7.5, text: "وقتی سریع راه‌حل می‌دیم، شنیدن قطع می‌شه." },
  { startSec: 7.5, endSec: 12.0, text: "نیاز واقعی، فقط یک لحظه دیده‌شدنه." },
  { startSec: 12.0, endSec: 17.0, text: "اگه الان فقط گوش بدی، چی تغییر می‌کنه؟" },
  { startSec: 17.0, endSec: 23.0, text: "وقتی عجله‌ی قضاوت بخوابه، نور دوباره برمی‌گرده." },
  { startSec: 23.0, endSec: 28.5, text: "این دقیقاً همون جاییه که رابطه نفس می‌کشه." },
  { startSec: 28.5, endSec: 34.0, text: "حالا از خودت بپرس، الان کی نیاز داره شنیده شه؟" },
];

const DEFAULT_SOLO_CUES: ReelCaptionCue[] = [
  { startSec: 0, endSec: 3.5, text: "وقتی سکوت می‌کنی، ذهن سریع قضاوت می‌سازه." },
  { startSec: 3.5, endSec: 7.5, text: "قرار نیست همیشه همه‌چیز رو توضیح بدی." },
  { startSec: 7.5, endSec: 12.5, text: "یه نفس کوتاه، قبل از واکنش، مسیر رو عوض می‌کنه." },
  { startSec: 12.5, endSec: 18.0, text: "قلبت دنبال جنگ نیست، دنبال آرامش امنه." },
  { startSec: 18.0, endSec: 24.0, text: "اگه الان یه جمله برای خودت داشتی، چی بود؟" },
  { startSec: 24.0, endSec: 29.0, text: "همین مکث کوچیک، شروع تغییر واقعیه." },
  { startSec: 29.0, endSec: 34.0, text: "برای همین گاهی بهترین جواب، یه سکوت گرمه." },
];

export const StorySoloReel: React.FC<StorySoloReelProps> = ({
  mode,
  speakerLabel = "حمید کتابفروش",
  cues,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;

  const activeCue =
    cues.find((c) => t >= c.startSec && t < c.endSec) ?? cues[0];

  // Smooth emotional heart-light progression across the clip
  const healedProgress = Math.min(1, Math.max(0, (t - 10) / 14));
  const minaMood = 0.22 + healedProgress * 0.72;
  const arashMood = 0.86 - Math.sin(t * 0.25) * 0.08;

  return (
    <AbsoluteFill style={{ backgroundColor: LEGO_PALETTE.studioBgTop }}>
      {/* Layer 1: 100% code-driven 3D stage (NO AI images/video) */}
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{
          position: mode === "story" ? [0, 2.35, 6.2] : [0, 1.85, 4.9],
          fov: 38,
        }}
      >
        <StudioStage>
          {mode === "story" ? (
            <>
              <RiggedHuman
                position={[-1.08, 0, -0.15]}
                rotationY={0.28}
                mood={minaMood}
                pose={healedProgress < 0.45 ? "distressed" : "comforted"}
                phaseOffset={0}
                torsoColor={LEGO_PALETTE.shirtCream}
                legsColor={LEGO_PALETTE.pantsDenim}
                hairColor={LEGO_PALETTE.hairBrown}
              />
              <RiggedHuman
                position={[1.08, 0, -0.15]}
                rotationY={-0.28}
                mood={arashMood}
                pose={t < 11 ? "talk" : "listen"}
                phaseOffset={1.9}
                torsoColor={LEGO_PALETTE.shirtTeal}
                legsColor={LEGO_PALETTE.pantsSlate}
                hairColor={LEGO_PALETTE.hairDark}
              />
              <QuadCat
                targets={[
                  { x: -1.08, z: -0.15, mood: minaMood },
                  { x: 1.08, z: -0.15, mood: arashMood },
                ]}
                startPosition={[0.15, 0, 1.05]}
                walkDurationSec={4.5}
              />
            </>
          ) : (
            <AngelCat position={[0, 0.05, 0]} scale={1.18} />
          )}
        </StudioStage>
      </ThreeCanvas>

      {/* Layer 2: 2D HUD strictly outside 3D camera (no forbidden meta labels) */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 60,
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 20px",
          borderRadius: 999,
          backgroundColor: "rgba(42, 36, 30, 0.86)",
          color: "#F8F3E8",
          fontFamily: "Vazirmatn, sans-serif",
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: "0.06em",
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill={LEGO_PALETTE.heartWarm} aria-hidden="true">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
        <span>HAMIDHMK.IR</span>
      </div>

      {/* Layer 3: Safe-zone RTL Persian captions (`display: block`, frame 1 mandatory) */}
      <div
        dir="rtl"
        style={{
          position: "absolute",
          left: 104,
          right: 120,
          bottom: 305,
          textAlign: "center",
          fontFamily: "Vazirmatn, sans-serif",
        }}
      >
        <div
          style={{
            display: "inline-block",
            marginBottom: 14,
            padding: "6px 18px",
            borderRadius: 999,
            backgroundColor: "rgba(42, 36, 30, 0.92)",
            color: LEGO_PALETTE.heartWarm,
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          {speakerLabel}
        </div>
        <div
          style={{
            display: "block",
            backgroundColor: "rgba(32, 27, 23, 0.88)",
            border: `2px solid rgba(244, 192, 69, 0.42)`,
            borderRadius: 24,
            padding: "20px 28px",
            color: "#FFFBF2",
            fontSize: 48,
            lineHeight: 1.48,
            fontWeight: 800,
            textWrap: "balance" as React.CSSProperties["textWrap"],
          }}
        >
          {activeCue.text}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const LegoStory01Reel: React.FC = () => (
  <StorySoloReel mode="story" speakerLabel="حمید کتابفروش" cues={DEFAULT_STORY_CUES} />
);

export const LegoSolo01Reel: React.FC = () => (
  <StorySoloReel mode="solo" speakerLabel="حمید کتابفروش" cues={DEFAULT_SOLO_CUES} />
);

const DEFAULT_STORY_02_CUES: ReelCaptionCue[] = [
  { startSec: 0, endSec: 4.2, text: "گربه توی سکوت بعد از دعوا، سمت اونی می‌ره که صداش درنمیاد." },
  { startSec: 4.2, endSec: 8.6, text: "نه چون حق با اونه، چون نور سینه‌اش زودتر خاموش شده." },
  { startSec: 8.6, endSec: 13.8, text: "خیلی وقت‌ها سکوت یعنی ترس از خراب‌تر شدن، نه بی‌تفاوتی." },
  { startSec: 13.8, endSec: 18.6, text: "اگه الان توی همین سکوت گیر کردی، خودت رو مقصر ندون." },
  { startSec: 18.6, endSec: 23.8, text: "فقط بگو الان چه حسی داری، نه اینکه کی اشتباه کرد." },
  { startSec: 23.8, endSec: 28.8, text: "سکوت با یه جمله آروم می‌شکنه و فاصله کم می‌شه." },
  { startSec: 28.8, endSec: 34.0, text: "توی دعواهای تو، سکوت معمولا نشونه چیه؟" },
];

export const LegoStory02Reel: React.FC = () => (
  <StorySoloReel mode="story" speakerLabel="حمید کتابفروش" cues={DEFAULT_STORY_02_CUES} />
);

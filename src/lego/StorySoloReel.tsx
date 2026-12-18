import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AngelCat,
  EMOTION_PALETTE_V23,
  LEGO_PALETTE,
  QuadCat,
  RiggedHuman,
  StudioStage,
} from "./components";
import type { EmotionStateV23 } from "./components";

export interface ReelCaptionCue {
  startSec: number;
  endSec: number;
  text: string;
  emotion?: EmotionStateV23;
}

export interface StorySoloReelProps {
  mode: "story" | "solo";
  /** Persian speaker label locked strictly to `حمید کتابفروش`. */
  speakerLabel?: "حمید کتابفروش";
  /** Mandatory captions from frame 1 (`[L-003]`). */
  cues: ReelCaptionCue[];
  /** Enable V1 + V2.3 hybrid emotion aura, compass hook & 1-question rescuer */
  enableV23Hybrid?: boolean;
  /** Optional single therapeutic rescuer question shown during climax */
  rescuerQuestion?: string;
  rescuerStartSec?: number;
  rescuerEndSec?: number;
}

export const LEGO_REEL_FPS = 30;
export const LEGO_REEL_DURATION_SEC = 34;
export const LEGO_REEL_TOTAL_FRAMES = LEGO_REEL_FPS * LEGO_REEL_DURATION_SEC;

const DEFAULT_STORY_02_CUES: ReelCaptionCue[] = [
  { startSec: 0, endSec: 4.2, text: "گربه توی سکوت بعد از دعوا، سمت اونی می‌ره که صداش درنمیاد.", emotion: "hurt" },
  { startSec: 4.2, endSec: 8.6, text: "نه چون حق با اونه، چون نور سینه‌اش زودتر خاموش شده.", emotion: "depressed" },
  { startSec: 8.6, endSec: 13.8, text: "خیلی وقت‌ها سکوت یعنی ترس از خراب‌تر شدن، نه بی‌تفاوتی.", emotion: "anxious" },
  { startSec: 13.8, endSec: 18.6, text: "اگه الان توی همین سکوت گیر کردی، خودت رو مقصر ندون.", emotion: "hurt" },
  { startSec: 18.6, endSec: 23.8, text: "فقط بگو الان چه حسی داری، نه اینکه کی اشتباه کرد.", emotion: "clarity" },
  { startSec: 23.8, endSec: 28.8, text: "سکوت با یه جمله آروم می‌شکنه و فاصله کم می‌شه.", emotion: "heard" },
  { startSec: 28.8, endSec: 34.0, text: "توی دعواهای تو، سکوت معمولا نشونه چیه؟", emotion: "clarity" },
];

const DEFAULT_SOLO_CUES: ReelCaptionCue[] = [
  { startSec: 0, endSec: 4.0, text: "اگه زود دلخور می‌شی یا زیاد توضیح می‌دی، لوس نیستی.", emotion: "anxious" },
  { startSec: 4.0, endSec: 8.5, text: "مغزت فقط یه بار توی گذشته ترسیده که نکنه رهات کنن.", emotion: "hurt" },
  { startSec: 8.5, endSec: 13.0, text: "وقتی جواب پیام دیر می‌شه، قلبت صدای طرد شدن می‌شنوه.", emotion: "anxious" },
  { startSec: 13.0, endSec: 17.5, text: "برای همین هی چک می‌کنی و هی خودت رو ثابت می‌کنی.", emotion: "angry" },
  { startSec: 17.5, endSec: 22.5, text: "یه نفس عمیق بکش؛ سکوت بقیه همیشه یعنی رفتن نیست.", emotion: "clarity" },
  { startSec: 22.5, endSec: 28.0, text: "تو نیاز به جنگیدن برای دیده شدن نداری، فقط امنیت می‌خوای.", emotion: "heard" },
  { startSec: 28.0, endSec: 34.0, text: "الان وقتی کسی دیر جواب می‌ده، اولین فکری که میاد سراغت چیه؟", emotion: "clarity" },
];

/**
 * Unified V1 (warm sunlit cream & wood room, clean brand signature)
 * + V2.3 (owner-locked emotion heart/aura palette)
 * + V3.1/V3.2 (single therapeutic rescuer question & seamless CTA-to-hook loop).
 */
const HYBRID_V1_V23_CUES: ReelCaptionCue[] = [
  { startSec: 0.0, endSec: 3.4, text: "این بی‌تفاوتی نیست؛ ترس از دوباره شنیده نشدنه.", emotion: "hurt" },
  { startSec: 3.4, endSec: 7.4, text: "وقتی جوابت کوتاه می‌شه، قلبت می‌گه دیگه مهم نیستی.", emotion: "anxious" },
  { startSec: 7.4, endSec: 11.4, text: "یه جاهایی خشم پشت سکوت، فقط فریاد خسته‌تره.", emotion: "angry" },
  { startSec: 11.4, endSec: 15.8, text: "تا وقتی فقط دنبال مقصری، هر دو طرف تنهاتر می‌شن.", emotion: "depressed" },
  { startSec: 15.8, endSec: 20.6, text: "توقف کن؛ لازم نیست همین الان همه‌چیز رو حل کنی.", emotion: "clarity" },
  { startSec: 20.6, endSec: 25.4, text: "یه جمله ساده و آروم، راه شنیدن رو باز می‌کنه.", emotion: "heard" },
  { startSec: 25.4, endSec: 29.8, text: "از خودت بپرس: الان واقعاً از چی می‌ترسی؟", emotion: "clarity" },
  { startSec: 29.8, endSec: 34.0, text: "اگه می‌خوای پیجمو گم نکنی فالو کن... چون", emotion: "heard" },
];

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
}

export const StorySoloReel: React.FC<StorySoloReelProps> = ({
  mode,
  speakerLabel = "حمید کتابفروش",
  cues,
  enableV23Hybrid = false,
  rescuerQuestion,
  rescuerStartSec = 25.0,
  rescuerEndSec = 29.8,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  const activeCue =
    cues.find((c) => t >= c.startSec && t < c.endSec) ?? cues[cues.length - 1];

  const activeEmotion: EmotionStateV23 = activeCue.emotion ?? "heard";
  const emotionHex = enableV23Hybrid
    ? EMOTION_PALETTE_V23[activeEmotion]
    : LEGO_PALETTE.heartWarm;

  const cueAge = Math.max(0, t - activeCue.startSec);
  const cueEase = Math.min(1, cueAge / 0.2);
  const cueOpacity = 0.78 + cueEase * 0.22;
  const cueTranslateY = (1 - cueEase) * 8;

  const totalSec = durationInFrames / fps;
  const progressPct = Math.min(100, Math.max(0, (t / Math.max(1, totalSec)) * 100));

  const auraPulse = 0.13 + Math.sin(t * 1.45) * 0.04;

  const hookProgress = Math.min(1, Math.max(0, t / 2.4));
  const compassAngleDeg = (1 - Math.pow(1 - hookProgress, 3)) * 14;
  const hookOpacity = t < 2.4 ? 0.92 : Math.max(0, 0.92 - (t - 2.4) / 0.6);

  const healedProgress = Math.min(1, Math.max(0, (t - 10) / 14));
  const minaMood = 0.22 + healedProgress * 0.72;
  const arashMood = 0.86 - Math.sin(t * 0.25) * 0.08;

  const showRescuer =
    Boolean(rescuerQuestion) && t >= rescuerStartSec && t <= rescuerEndSec;
  const rescuerEase = showRescuer
    ? Math.min(1, (t - rescuerStartSec) / 0.25)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: LEGO_PALETTE.studioBgTop }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{
          position: mode === "story" ? [0, 2.45, 8.6] : [0, 2.1, 7.2],
          fov: 42,
        }}
      >
        <StudioStage>
          {mode === "story" ? (
            <>
              <RiggedHuman
                position={[-1.08, 0, -0.15]}
                rotationY={0.28}
                mood={minaMood}
                emotionColor={enableV23Hybrid ? emotionHex : undefined}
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
                emotionColor={enableV23Hybrid ? EMOTION_PALETTE_V23.heard : undefined}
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

      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `radial-gradient(circle at 50% 34%, ${hexToRgba(emotionHex, auraPulse)} 0%, ${hexToRgba(emotionHex, 0)} 44%)`,
        }}
      />

      {enableV23Hybrid && hookOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 196,
            left: "50%",
            width: 320,
            height: 320,
            marginLeft: -160,
            borderRadius: "50%",
            border: `2px solid ${hexToRgba(EMOTION_PALETTE_V23.clarity, 0.45 * hookOpacity)}`,
            transform: `rotate(${compassAngleDeg.toFixed(2)}deg)`,
            pointerEvents: "none",
          }}
        />
      )}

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
          backgroundColor: "rgba(42, 36, 30, 0.88)",
          color: "#F8F3E8",
          fontFamily: "Vazirmatn, sans-serif",
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: "0.06em",
          border: `1.5px solid ${hexToRgba(emotionHex, 0.55)}`,
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill={emotionHex} aria-hidden="true">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
        <span>HAMIDHMK.IR</span>
      </div>

      {showRescuer && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 156,
            left: 104,
            right: 120,
            textAlign: "center",
            fontFamily: "Vazirmatn, sans-serif",
            opacity: rescuerEase,
            transform: `translateY(${((1 - rescuerEase) * -10).toFixed(1)}px)`,
          }}
        >
          <div
            style={{
              display: "inline-block",
              backgroundColor: "rgba(32, 27, 23, 0.92)",
              border: `2px solid ${hexToRgba(EMOTION_PALETTE_V23.clarity, 0.8)}`,
              borderRadius: 20,
              padding: "14px 26px",
              color: "#FFFBF2",
              fontSize: 34,
              fontWeight: 800,
              lineHeight: 1.4,
            }}
          >
            {rescuerQuestion}
          </div>
        </div>
      )}

      <div
        dir="rtl"
        style={{
          position: "absolute",
          left: 104,
          right: 120,
          bottom: 305,
          textAlign: "center",
          fontFamily: "Vazirmatn, sans-serif",
          opacity: cueOpacity,
          transform: `translateY(${cueTranslateY.toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            marginBottom: 14,
            padding: "6px 18px",
            borderRadius: 999,
            backgroundColor: "rgba(42, 36, 30, 0.92)",
            color: emotionHex,
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          {speakerLabel}
        </div>
        <div
          style={{
            display: "block",
            position: "relative",
            overflow: "hidden",
            backgroundColor: "rgba(32, 27, 23, 0.90)",
            border: `2px solid ${hexToRgba(emotionHex, 0.56)}`,
            borderRadius: 24,
            padding: "20px 28px 26px",
            color: "#FFFBF2",
            fontSize: 48,
            lineHeight: 1.48,
            fontWeight: 800,
            textWrap: "balance" as React.CSSProperties["textWrap"],
          }}
        >
          {activeCue.text}
          <div
            style={{
              position: "absolute",
              right: 0,
              bottom: 0,
              height: 5,
              width: `${progressPct.toFixed(2)}%`,
              backgroundColor: emotionHex,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const LegoStory01Reel: React.FC = () => (
  <StorySoloReel mode="story" speakerLabel="حمید کتابفروش" cues={DEFAULT_STORY_02_CUES} />
);

export const LegoSolo01Reel: React.FC = () => (
  <StorySoloReel mode="solo" speakerLabel="حمید کتابفروش" cues={DEFAULT_SOLO_CUES} />
);

export const LegoStory02Reel: React.FC = () => (
  <StorySoloReel mode="story" speakerLabel="حمید کتابفروش" cues={DEFAULT_STORY_02_CUES} />
);

export const LegoTrialV1V23HybridReel: React.FC = () => (
  <StorySoloReel
    mode="story"
    speakerLabel="حمید کتابفروش"
    cues={HYBRID_V1_V23_CUES}
    enableV23Hybrid={true}
    rescuerQuestion="الان واقعاً از چی می‌ترسی؟"
    rescuerStartSec={25.0}
    rescuerEndSec={29.8}
  />
);

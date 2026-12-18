import React, { useEffect } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadVazirmatn } from "@remotion/google-fonts/Vazirmatn";

const { fontFamily: VAZIR_FONT } = loadVazirmatn("normal", {
  weights: ["400", "700", "800", "900"],
  subsets: ["arabic", "latin"],
});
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
 * Unified V3.5 (V1 sunlit room + V2.3 emotion palette + Obsidian #070B14 glass pop-ups
 * + loaded Vazirmatn font + spring physics + physical silence wall + foreground cat).
 */
const HYBRID_V1_V23_CUES: ReelCaptionCue[] = [
  { startSec: 0.0, endSec: 3.4, text: "این بی‌تفاوتی نیست؛ ترس از دوباره شنیده نشدنه.", emotion: "hurt" },
  { startSec: 3.4, endSec: 7.4, text: "وقتی جوابت کوتاه می‌شه، قلبت می‌گه دیگه مهم نیستی.", emotion: "anxious" },
  { startSec: 7.4, endSec: 11.4, text: "یه جاهایی خشم پشت سکوت، فقط فریاد خسته‌تره.", emotion: "angry" },
  { startSec: 11.4, endSec: 15.8, text: "تا وقتی فقط دنبال مقصری، هر دو طرف تنهاتر می‌شن.", emotion: "depressed" },
  { startSec: 15.8, endSec: 20.6, text: "توقف کن؛ لازم نیست همین الان همه‌چیز رو حل کنی.", emotion: "clarity" },
  { startSec: 20.6, endSec: 25.4, text: "یه جمله ساده و آروم، راه شنیدن رو باز می‌کنه.", emotion: "heard" },
  { startSec: 25.4, endSec: 29.8, text: "یه لحظه فقط با خودت روراست باش...", emotion: "clarity" },
  { startSec: 29.8, endSec: 34.0, text: "اگه می‌خوای پیجمو گم نکنی فالو کن... چون", emotion: "heard" },
];

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
}

/**
 * Deterministic slow breathing camera rig (ZERO sudden zooms or cuts).
 * Frames characters larger & lower to eliminate the dead beige center slab.
 */
const CameraRig: React.FC<{ mode: "story" | "solo"; t: number; totalSec: number }> = ({
  mode,
  t,
  totalSec,
}) => {
  const { camera } = useThree();

  useEffect(() => {
    const p = Math.min(1, Math.max(0, t / Math.max(1, totalSec)));
    // Subtle continuous emotional arc: slightly closer on conflict, calm breathe-out on clarity
    const arcDriftZ = mode === "story" ? -Math.sin(p * Math.PI) * 0.42 : -Math.sin(p * Math.PI) * 0.25;
    const swayX = Math.sin(t * 0.24) * 0.22;
    const swayY = Math.cos(t * 0.19) * 0.08;

    const baseZ = mode === "story" ? 7.35 : 6.4;
    const baseY = mode === "story" ? 1.88 : 1.72;
    const targetY = mode === "story" ? 1.15 : 0.9;

    camera.position.set(swayX, baseY + swayY, baseZ + arcDriftZ);
    camera.lookAt(swayX * 0.18, targetY, 0);
  }, [camera, mode, t, totalSec]);

  return null;
};

export const StorySoloReel: React.FC<StorySoloReelProps> = ({
  mode,
  speakerLabel = "حمید کتابفروش",
  cues,
  enableV23Hybrid = false,
  rescuerQuestion,
  rescuerStartSec = 25.4,
  rescuerEndSec = 29.8,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const totalSec = durationInFrames / fps;

  const activeCue =
    cues.find((c) => t >= c.startSec && t < c.endSec) ?? cues[cues.length - 1];

  const activeEmotion: EmotionStateV23 = activeCue.emotion ?? "heard";
  const emotionHex = enableV23Hybrid
    ? EMOTION_PALETTE_V23[activeEmotion]
    : LEGO_PALETTE.heartWarm;

  // Obsidian spring cue entrance (from HmkKineticTypeV2)
  const cueStartFrame = Math.floor(activeCue.startSec * fps);
  const cueSpring = spring({
    frame: Math.max(0, frame - cueStartFrame),
    fps,
    config: { damping: 20, stiffness: 135, mass: 0.9 },
  });
  const cueOpacity = 0.78 + cueSpring * 0.22;
  const cueTranslateY = (1 - cueSpring) * 14;
  const cueScale = 0.97 + cueSpring * 0.03;

  const progressPct = Math.min(100, Math.max(0, (t / Math.max(1, totalSec)) * 100));
  const auraPulse = 0.15 + Math.sin(t * 1.5) * 0.045;

  // V1.0 bold compass iris signature (0–2.0s, high contrast & unmistakable)
  const hookProgress = Math.min(1, Math.max(0, t / 1.8));
  const compassAngleDeg = (1 - Math.pow(1 - hookProgress, 3)) * 22;
  const hookOpacity = t < 1.8 ? 1 : Math.max(0, 1 - (t - 1.8) / 0.55);

  // Smooth emotional & physical arc: closed silence (0–12s) -> opening clarity (15–34s)
  const healedProgress = Math.min(1, Math.max(0, (t - 12.0) / 11.5));
  const smoothOpen = healedProgress * healedProgress * (3 - 2 * healedProgress);
  const minaMood = 0.18 + smoothOpen * 0.78;
  const arashMood = 0.78 + smoothOpen * 0.16;

  // 1-Question Therapeutic Rescuer (dedicated hero card above caption — ZERO hair overlap & ZERO duplicate!)
  const showRescuer =
    Boolean(rescuerQuestion) && t >= rescuerStartSec && t <= rescuerEndSec;
  const rescuerSpring = showRescuer
    ? spring({
        frame: Math.max(0, frame - Math.floor(rescuerStartSec * fps)),
        fps,
        config: { damping: 18, stiffness: 120, mass: 0.95 },
      })
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: LEGO_PALETTE.studioBgTop }}>
      {/* Layer 1: 100% code-driven 3D stage with architectural depth & silence wall metaphor */}
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{
          position: mode === "story" ? [0, 1.88, 7.35] : [0, 1.72, 6.4],
          fov: 46,
        }}
      >
        <CameraRig mode={mode} t={t} totalSec={totalSec} />
        <StudioStage wallOpenness={smoothOpen} emotionColor={emotionHex}>
          {mode === "story" ? (
            <>
              <RiggedHuman
                position={[-1.02, 0, -0.15]}
                rotationY={0.14}
                side={-1}
                openness={smoothOpen}
                mood={minaMood}
                emotionColor={enableV23Hybrid ? emotionHex : undefined}
                pose={
                  t < 11.4
                    ? "distressed"
                    : t < 15.8
                      ? "idle"
                      : "comforted"
                }
                phaseOffset={0}
                torsoColor={LEGO_PALETTE.shirtCream}
                legsColor={LEGO_PALETTE.pantsDenim}
                hairColor={LEGO_PALETTE.hairBrown}
                scale={1.06}
              />
              <RiggedHuman
                position={[1.02, 0, -0.15]}
                rotationY={-0.14}
                side={1}
                openness={0.3 + smoothOpen * 0.7}
                mood={arashMood}
                emotionColor={
                  enableV23Hybrid ? EMOTION_PALETTE_V23.heard : undefined
                }
                pose={t < 11.4 ? "talk" : "listen"}
                phaseOffset={1.9}
                torsoColor={LEGO_PALETTE.shirtTeal}
                legsColor={LEGO_PALETTE.pantsSlate}
                hairColor={LEGO_PALETTE.hairDark}
                scale={1.06}
              />
              {/* Clear foreground lane — zero leg clipping! */}
              <QuadCat
                targets={[
                  { x: -1.02, z: -0.15, mood: minaMood },
                  { x: 1.02, z: -0.15, mood: arashMood },
                ]}
                startPosition={[0.1, 0, 1.48]}
                walkDurationSec={4.6}
                scale={1.05}
              />
            </>
          ) : (
            <AngelCat position={[0, 0.05, 0]} scale={1.22} />
          )}
        </StudioStage>
      </ThreeCanvas>

      {/* Layer 1.5: V2.3 emotion-reactive radial aura */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `radial-gradient(circle at 50% 42%, ${hexToRgba(emotionHex, auraPulse)} 0%, ${hexToRgba(emotionHex, 0)} 48%)`,
        }}
      />

      {/* Layer 1.8: Bold V1 opening compass signature (0–2.0s, unmistakable scroll-stopper) */}
      {enableV23Hybrid && hookOpacity > 0.02 && (
        <div
          style={{
            position: "absolute",
            top: 170,
            left: "50%",
            width: 260,
            height: 260,
            marginLeft: -130,
            borderRadius: "50%",
            border: `4.5px solid ${hexToRgba("#B88212", 0.85 * hookOpacity)}`,
            boxShadow: `0 0 42px ${hexToRgba(EMOTION_PALETTE_V23.clarity, 0.35 * hookOpacity)}`,
            transform: `rotate(${compassAngleDeg.toFixed(2)}deg)`,
            pointerEvents: "none",
          }}
        >
          <div style={{ position: "absolute", top: -10, left: "50%", marginLeft: -3, width: 6, height: 22, backgroundColor: "#B88212", borderRadius: 3 }} />
          <div style={{ position: "absolute", bottom: -10, left: "50%", marginLeft: -3, width: 6, height: 22, backgroundColor: "#B88212", borderRadius: 3 }} />
          <div style={{ position: "absolute", left: -10, top: "50%", marginTop: -3, width: 22, height: 6, backgroundColor: "#B88212", borderRadius: 3 }} />
          <div style={{ position: "absolute", right: -10, top: "50%", marginTop: -3, width: 22, height: 6, backgroundColor: "#B88212", borderRadius: 3 }} />
        </div>
      )}

      {/* Layer 2: Clean top brand signature (generous safe gap above hair) */}
      <div
        style={{
          position: "absolute",
          top: 52,
          left: 52,
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "11px 22px",
          borderRadius: 999,
          backgroundColor: "rgba(7, 11, 20, 0.88)",
          backdropFilter: "blur(14px)",
          color: "#F8F3E8",
          fontFamily: VAZIR_FONT,
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: "0.08em",
          border: `1.5px solid ${hexToRgba(emotionHex, 0.65)}`,
          boxShadow: "0 8px 24px rgba(0,0,0,0.16)",
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill={emotionHex} aria-hidden="true">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
        <span>HAMIDHMK.IR</span>
      </div>

      {/* Layer 2.5: Dedicated 1-Question Therapeutic Rescuer card (empty middle-lower zone, ZERO hair overlap, ZERO duplicate) */}
      {showRescuer && (
        <div
          style={{
            position: "absolute",
            bottom: 430,
            left: 72,
            right: 72,
            direction: "rtl",
            textAlign: "center",
            padding: "22px 28px",
            borderRadius: 24,
            backgroundColor: "rgba(7, 11, 20, 0.90)",
            backdropFilter: "blur(16px)",
            border: `2px solid ${EMOTION_PALETTE_V23.clarity}`,
            boxShadow: `0 22px 48px rgba(7, 11, 20, 0.65), 0 0 36px ${hexToRgba(EMOTION_PALETTE_V23.clarity, 0.28)}`,
            color: EMOTION_PALETTE_V23.clarity,
            fontFamily: VAZIR_FONT,
            fontSize: 40,
            fontWeight: 900,
            lineHeight: 1.35,
            opacity: rescuerSpring,
            transform: `translateY(${((1 - rescuerSpring) * 18).toFixed(1)}px) scale(${(0.95 + rescuerSpring * 0.05).toFixed(3)})`,
          }}
        >
          {rescuerQuestion}
        </div>
      )}

      {/* Layer 3: Crisp RTL caption card (single clear band at bottom) */}
      <div
        style={{
          position: "absolute",
          bottom: 132,
          left: 64,
          right: 64,
          direction: "rtl",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            padding: "7px 20px",
            borderRadius: 999,
            backgroundColor: "rgba(7, 11, 20, 0.88)",
            backdropFilter: "blur(14px)",
            color: emotionHex,
            fontFamily: VAZIR_FONT,
            fontSize: 22,
            fontWeight: 700,
            border: `1px solid ${hexToRgba(emotionHex, 0.45)}`,
          }}
        >
          {speakerLabel}
        </div>
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            width: "100%",
            padding: "24px 30px 30px",
            borderRadius: 26,
            backgroundColor: "rgba(7, 11, 20, 0.89)",
            backdropFilter: "blur(14px)",
            color: "#F8FAFC",
            fontFamily: VAZIR_FONT,
            fontSize: 42,
            fontWeight: 800,
            lineHeight: 1.42,
            textAlign: "center",
            border: `1.5px solid ${hexToRgba(emotionHex, 0.62)}`,
            boxShadow: `0 22px 48px rgba(7, 11, 20, 0.62), 0 0 30px ${hexToRgba(emotionHex, 0.22)}`,
            opacity: cueOpacity,
            transform: `translateY(${cueTranslateY.toFixed(1)}px) scale(${cueScale.toFixed(3)})`,
          }}
        >
          {activeCue.text}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              right: 0,
              height: 6,
              width: `${progressPct.toFixed(2)}%`,
              backgroundColor: emotionHex,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const LegoStory02Reel: React.FC = () => (
  <StorySoloReel mode="story" cues={DEFAULT_STORY_02_CUES} />
);

export const LegoSoloReel: React.FC = () => (
  <StorySoloReel mode="solo" cues={DEFAULT_SOLO_CUES} />
);

export const LegoTrialV1V23HybridReel: React.FC = () => (
  <StorySoloReel
    mode="story"
    cues={HYBRID_V1_V23_CUES}
    enableV23Hybrid={true}
    rescuerQuestion="الان واقعاً از چی می‌ترسی؟"
    rescuerStartSec={25.4}
    rescuerEndSec={29.8}
  />
);

export const LegoStory01Reel = LegoStory02Reel;
export const LegoSolo01Reel = LegoSoloReel;

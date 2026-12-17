import React from "react";
import { V4StudioTemplate } from "./templates/V4StudioTemplate";
import { V4StudioEpisodeSpec } from "./templates/types";

export const EP33_FPS = 30;
export const EP33_TOTAL_FRAMES = 1230; // 41.0s

/**
 * Ep33 — Part 1 (Story / V4 Studio Method 1)
 * Psychological Angle: Role-Flip Emotional Savior Trap (راه‌حل‌فروشی و ناجی‌بازیِ عاطفی)
 * Unlike Ep31 (where Mina over-functioned for Arash), here ARASH jumps into "fix-it mode"
 * the moment Mina just wants to be heard. The unified natural-sized house cat silently observes
 * across all 4 scenes before looking directly at the camera to bridge to Part 2.
 *
 * NOTE: Zero Persian diacritics (harakat). Voice mapping locked in src/v4/config/voiceIdentity.ts.
 */
export const EP33_SPEC: V4StudioEpisodeSpec = {
  id: "ep33-emotional-fixer-p1-v4",
  track: "v4_studio",
  topicKey: "savior_trap_role_flip",
  companionSoloId: "ep34-emotional-fixer-p2-clay",
  partNumber: 1,
  totalParts: 2,
  titleFa: "وقتی راه‌حل‌ها بیشتر دورت می‌کنه",
  compositionId: "Reel-Ep33-EmotionalFixerP1-V4Studio",
  audioFile: "", // muxed via ffmpeg post-render for headless sandbox stability
  durationSec: 41.0,
  fps: EP33_FPS,
  sceneSettingFa: "قسمت ۱ • تلهٔ راه‌حل‌فروشی",
  bridgeBackFa: "ادامه در قسمت ۲ • چرا نصیحت، همدلی نیست؟",
  ctaKeyword: "گوش",
  shotSequence: [
    "WIDE_ASYMMETRIC",
    "COUCH_CONVERSATION",
    "NIGHT_PHONE_ROOM",
    "LOW_ANGLE_EXPANSION",
  ],
  sceneImages: [
    "assets/v4_scenes/ep33_s1_entry.jpg",
    "assets/v4_scenes/ep33_s2_fixing.jpg",
    "assets/v4_scenes/ep33_s3_night.jpg",
    "assets/v4_scenes/ep33_s4_cat_bridge.jpg",
  ],
  audioEnvelope: [],
  lines: [
    {
      index: 0,
      speaker: "mina",
      display_fa: "مینا",
      emotion: "depressed",
      text: "امروز سر کار همه‌چی روی سرم خراب شد، خیلی خسته‌ام.",
      startSec: 0.2,
      endSec: 4.8,
      startFrame: 6,
      endFrame: 144,
    },
    {
      index: 1,
      speaker: "arash",
      display_fa: "آرش",
      emotion: "explaining",
      text: "خب نباید این‌جوری کوتاه میومدی! الان سه تا راه دقیق بهت می‌گم.",
      startSec: 5.2,
      endSec: 10.6,
      startFrame: 156,
      endFrame: 318,
    },
    {
      index: 2,
      speaker: "arash",
      display_fa: "آرش",
      emotion: "explaining",
      text: "اولاً صبح ایمیل بزن، ثانیاً اصلاً حرص نخور، درست می‌شه دیگه!",
      startSec: 11.1,
      endSec: 16.5,
      startFrame: 333,
      endFrame: 495,
    },
    {
      index: 3,
      speaker: "mina",
      display_fa: "مینا",
      emotion: "neutral",
      text: "باشه آرش... حق با توئه. هیچی نیست، ولش کن.",
      startSec: 17.1,
      endSec: 21.8,
      startFrame: 513,
      endFrame: 654,
    },
    {
      index: 4,
      speaker: "mina",
      display_fa: "مینا",
      emotion: "depressed",
      text: "فقط می‌خواستم دو دقیقه بشنوه، نه این‌که فوری تعمیرم کنه.",
      startSec: 22.4,
      endSec: 28.0,
      startFrame: 672,
      endFrame: 840,
    },
    {
      index: 5,
      speaker: "narrator",
      display_fa: "راوی",
      emotion: "clarity",
      text: "دیدین؟ این‌بار آرش ناجی شد؛ اما با دفترچه‌ی راه‌حل!",
      startSec: 28.7,
      endSec: 34.4,
      startFrame: 861,
      endFrame: 1032,
    },
    {
      index: 6,
      speaker: "narrator",
      display_fa: "راوی",
      emotion: "clarity",
      text: "بیا قسمت بعدی تا بگم چرا عجله برای حل مسئله، گاهی از بی‌تحملیِ خودِ ناجیه.",
      startSec: 34.9,
      endSec: 40.8,
      startFrame: 1047,
      endFrame: 1224,
    },
  ],
};

export const ReelEp33_EmotionalFixerP1_V4Studio: React.FC = () => (
  <V4StudioTemplate spec={EP33_SPEC} />
);

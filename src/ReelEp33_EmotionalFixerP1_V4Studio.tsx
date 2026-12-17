import React from "react";
import { V4StudioTemplate } from "./templates/V4StudioTemplate";
import { V4StudioEpisodeSpec } from "./templates/types";
import envData from "../public/audio/ep33_env.json";

export const EP33_FPS = 30;
export const EP33_TOTAL_FRAMES = 934; // 31.13s exact audio-synced

const AUDIO_ENVELOPE: number[] = Array.isArray(envData)
  ? envData
  : ((envData as { rms?: number[] }).rms ?? []);

/**
 * Ep33 — Part 1 (Story / V4 Studio Method 1)
 * Cue-anchored to ep33_voice.wav (Mina: Aoede, Arash: Fenrir, Cat/Narrator: Charon -> HMK_v3).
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
  durationSec: 31.13,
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
  audioEnvelope: AUDIO_ENVELOPE,
  lines: [
    {
      index: 0,
      speaker: "mina",
      display_fa: "مینا",
      emotion: "depressed",
      text: "امروز سر کار همه‌چی روی سرم خراب شد، خیلی خسته‌ام.",
      startSec: 0.0,
      endSec: 3.9,
      startFrame: 0,
      endFrame: 117,
    },
    {
      index: 1,
      speaker: "arash",
      display_fa: "آرش",
      emotion: "explaining",
      text: "خب نباید این‌جوری کوتاه میومدی! الان سه تا راه دقیق بهت می‌گم.",
      startSec: 4.15,
      endSec: 7.75,
      startFrame: 125,
      endFrame: 233,
    },
    {
      index: 2,
      speaker: "arash",
      display_fa: "آرش",
      emotion: "explaining",
      text: "اولاً صبح ایمیل بزن، ثانیاً اصلاً حرص نخور، درست می‌شه دیگه!",
      startSec: 8.05,
      endSec: 11.55,
      startFrame: 242,
      endFrame: 347,
    },
    {
      index: 3,
      speaker: "mina",
      display_fa: "مینا",
      emotion: "neutral",
      text: "باشه آرش... حق با توئه. هیچی نیست، ولش کن.",
      startSec: 11.88,
      endSec: 14.95,
      startFrame: 356,
      endFrame: 449,
    },
    {
      index: 4,
      speaker: "mina",
      display_fa: "مینا",
      emotion: "depressed",
      text: "فقط می‌خواستم دو دقیقه بشنوه، نه این‌که فوری برام نسخه بپیچه.",
      startSec: 15.48,
      endSec: 19.2,
      startFrame: 464,
      endFrame: 576,
    },
    {
      index: 5,
      speaker: "narrator",
      display_fa: "راوی",
      emotion: "clarity",
      text: "دیدین؟ این‌بار آرش ناجی شد؛ اما با دفترچه‌ی راه‌حل!",
      startSec: 19.65,
      endSec: 24.65,
      startFrame: 590,
      endFrame: 740,
    },
    {
      index: 6,
      speaker: "narrator",
      display_fa: "راوی",
      emotion: "clarity",
      text: "بیا قسمت بعدی تا بگم چرا عجله برای حل مسئله، گاهی از بی‌تحملیِ خودِ ناجیه.",
      startSec: 25.18,
      endSec: 31.1,
      startFrame: 755,
      endFrame: 933,
    },
  ],
};

export const ReelEp33_EmotionalFixerP1_V4Studio: React.FC = () => (
  <V4StudioTemplate spec={EP33_SPEC} />
);

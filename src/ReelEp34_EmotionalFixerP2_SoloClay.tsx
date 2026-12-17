import React from "react";
import { SoloClayV4Template, SoloClayV4Spec } from "./templates/SoloClayV4Template";
import envData from "../public/audio/ep34_env.json";

export const EP34_FPS = 30;
export const EP34_TOTAL_FRAMES = 970; // 32.33s exact audio-synced

const AUDIO_ENVELOPE: number[] = Array.isArray(envData)
  ? envData
  : ((envData as { rms?: number[] }).rms ?? []);

/**
 * Ep34 — Part 2 (Solo Clay V4 — Upright Unified Cat / Hamid's Voice)
 * Cue-anchored to ep34_voice.wav (Charon -> HMK_v3).
 */
export const EP34_SPEC: SoloClayV4Spec = {
  brandHandle: "HAMIDHMK.IR",
  coverPill: "قسمت ۲ از ۲ • راه‌حل‌فروشی عاطفی",
  coverTitle: "چرا نصیحت، همدلی نیست؟",
  coverSubtitle: "وقتی عجله برای آرام‌کردن، طرف مقابل رو تنهاتر می‌کنه",
  totalFrames: EP34_TOTAL_FRAMES,
  fps: EP34_FPS,
  audioEnvelope: AUDIO_ENVELOPE,
  poses: [
    { pose: "explaining", startSec: 0, endSec: 10.4 },
    { pose: "concern", startSec: 10.4, endSec: 23.7 },
    { pose: "clarity", startSec: 23.7, endSec: 32.33 },
  ],
  comparison: {
    startSec: 5.05,
    endSec: 14.5,
    heading: "مرزِ دقیقِ دو واکنشِ نزدیک",
    leftTitle: "ناجی‌بازی عاطفی",
    leftBody: "فوری راه‌حل می‌دم تا ناراحتیش تموم شه",
    rightTitle: "همدلی واقعی",
    rightBody: "کنارش می‌شینم و فقط حرفش رو می‌شنوم",
    leftFocusSec: [5.05, 9.8],
    rightFocusSec: [9.8, 14.5],
  },
  signsHeader: "۳ نشانهٔ راه‌حل‌فروشیِ ناخودآگاه",
  signs: [
    {
      numberFa: "۱",
      title: "وسط درد‌دل می‌پری",
      detail: "قبل از تموم‌شدن جمله‌اش، نسخه می‌پیچی",
      startSec: 14.9,
      endSec: 18.5,
    },
    {
      numberFa: "۲",
      title: "از سکوت معذب می‌شی",
      detail: "تحملِ دیدنِ ناراحتیِ عزیزت برات سخته",
      startSec: 18.9,
      endSec: 23.3,
    },
    {
      numberFa: "۳",
      title: "آخرش ساکت می‌شه",
      detail: "دیگه فقط می‌گه «ولش کن، چیزی نیست»",
      startSec: 23.7,
      endSec: 27.3,
    },
  ],
  rescuerBadge: "یک سؤال کوتاه برای خودت",
  rescuerQuestion: "دفعه‌ی بعد قبل از نصیحت می‌تونی بپرسی: الان راهکار می‌خوای یا فقط شنیده شدن؟",
  rescuerStartSec: 27.85,
  rescuerEndSec: 32.33,
  captions: [
    {
      startSec: 0.0,
      endSec: 4.55,
      before: "دیدین وقتی مینا درد‌دل کرد، آرش چطور ",
      highlight: "فوری راه‌حل‌فروش",
      after: " شد؟",
    },
    {
      startSec: 5.05,
      endSec: 9.75,
      before: "عجله برای حل‌کردن حالِ بد، خیلی وقتا از ",
      highlight: "بی‌تحملیِ خودِ ما",
      after: " میاد.",
    },
    {
      startSec: 10.35,
      endSec: 14.5,
      before: "فرقِ نصیحت با همدلی یعنی ",
      highlight: "کنارش بشینی",
      after: " نه براش نسخه بپیچی.",
    },
    {
      startSec: 14.9,
      endSec: 18.5,
      before: "نشانه اول: ",
      highlight: "وسط درد‌دل می‌پری",
      after: " و راهکار می‌دی.",
    },
    {
      startSec: 18.9,
      endSec: 23.3,
      before: "نشانه دوم: دیدنِ ناراحتیِ طرف مقابل ",
      highlight: "مضطربت می‌کنه",
      after: ".",
    },
    {
      startSec: 23.7,
      endSec: 27.3,
      before: "نشانه سوم: دیگه برات تعریف نمی‌کنه و ",
      highlight: "ساکت می‌شه",
      after: ".",
    },
    {
      startSec: 27.85,
      endSec: 32.33,
      before: "قبل از راه‌حل بپرس: ",
      highlight: "راهکار می‌خوای",
      after: " یا فقط شنیده شدن؟",
    },
  ],
};

export const ReelEp34_EmotionalFixerP2_SoloClay: React.FC = () => (
  <SoloClayV4Template spec={EP34_SPEC} />
);

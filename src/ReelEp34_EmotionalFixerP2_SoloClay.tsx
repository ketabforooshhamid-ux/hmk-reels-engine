import React from "react";
import { SoloClayV4Template, SoloClayV4Spec } from "./templates/SoloClayV4Template";

export const EP34_FPS = 30;
export const EP34_TOTAL_FRAMES = 1140; // 38.0s

/**
 * Ep34 — Part 2 (Solo Clay V4 — Upright Unified Cat / Hamid's Voice)
 * Psychological Flip: Unsolicited Fixing vs. Real Emotional Presence.
 *
 * NOTE: Zero Persian diacritics (harakat). Voice identity locked in src/v4/config/voiceIdentity.ts
 * (narrator = Hamid / Charon -> RVC HMK_v3).
 */
export const EP34_SPEC: SoloClayV4Spec = {
  brandHandle: "HAMIDHMK.IR",
  coverPill: "قسمت ۲ از ۲ • راه‌حل‌فروشی عاطفی",
  coverTitle: "چرا نصیحت، همدلی نیست؟",
  coverSubtitle: "وقتی عجله برای آرام‌کردن، طرف مقابل رو تنهاتر می‌کنه",
  totalFrames: EP34_TOTAL_FRAMES,
  fps: EP34_FPS,
  audioEnvelope: [],
  poses: [
    { pose: "explaining", startSec: 0, endSec: 13.5 },
    { pose: "concern", startSec: 13.5, endSec: 26.5 },
    { pose: "clarity", startSec: 26.5, endSec: 38.0 },
  ],
  comparison: {
    startSec: 5.5,
    endSec: 16.5,
    heading: "مرزِ دقیقِ دو واکنشِ نزدیک",
    leftTitle: "ناجی‌بازی عاطفی",
    leftBody: "فوری راه‌حل می‌دم تا ناراحتیش تموم شه",
    rightTitle: "همدلی واقعی",
    rightBody: "کنارش می‌شینم و حالش رو بدون اصلاح می‌شنوم",
    leftFocusSec: [5.5, 11.0],
    rightFocusSec: [11.0, 16.5],
  },
  signsHeader: "۳ نشانهٔ راه‌حل‌فروشیِ ناخودآگاه",
  signs: [
    {
      numberFa: "۱",
      title: "وسط درد‌دل می‌پری",
      detail: "قبل از تموم‌شدن جمله‌اش، نسخه می‌پیچی",
      startSec: 17.0,
      endSec: 21.0,
    },
    {
      numberFa: "۲",
      title: "از سکوت معذب می‌شی",
      detail: "تحملِ دیدنِ ناراحتیِ عزیزت برات سخته",
      startSec: 21.2,
      endSec: 25.2,
    },
    {
      numberFa: "۳",
      title: "آخرش ساکت می‌شه",
      detail: "دیگه فقط می‌گه «ولش کن، چیزی نیست»",
      startSec: 25.4,
      endSec: 29.4,
    },
  ],
  rescuerBadge: "یک سؤال کوتاه برای خودت",
  rescuerQuestion: "دفعه‌ی بعد قبل از نصیحت می‌تونی بپرسی: الان راهکار می‌خوای یا فقط شنیده شدن؟",
  rescuerStartSec: 29.8,
  rescuerEndSec: 38.0,
  captions: [
    {
      startSec: 0.2,
      endSec: 5.2,
      before: "دیدین وقتی مینا درد‌دل کرد، آرش چطور ",
      highlight: "فوری تعمیرکار",
      after: " شد؟",
    },
    {
      startSec: 5.5,
      endSec: 10.8,
      before: "عجله برای حل‌کردن حالِ بد، خیلی وقتا از ",
      highlight: "بی‌تحملیِ خودِ ما",
      after: " میاد.",
    },
    {
      startSec: 11.1,
      endSec: 16.5,
      before: "فرقِ نصیحت با همدلی یعنی ",
      highlight: "کنارش بشینی",
      after: " نه اصلاحش کنی.",
    },
    {
      startSec: 17.0,
      endSec: 21.0,
      before: "نشانه اول: ",
      highlight: "وسط درد‌دل می‌پری",
      after: " و راهکار می‌دی.",
    },
    {
      startSec: 21.2,
      endSec: 25.2,
      before: "نشانه دوم: دیدنِ ناراحتیِ طرف مقابل ",
      highlight: "مضطربت می‌کنه",
      after: ".",
    },
    {
      startSec: 25.4,
      endSec: 29.4,
      before: "نشانه سوم: دیگه برات تعریف نمی‌کنه و ",
      highlight: "ساکت می‌شه",
      after: ".",
    },
    {
      startSec: 29.8,
      endSec: 37.8,
      before: "قبل از راه‌حل بپرس: ",
      highlight: "راهکار می‌خوای",
      after: " یا فقط شنیده شدن؟",
    },
  ],
};

export const ReelEp34_EmotionalFixerP2_SoloClay: React.FC = () => (
  <SoloClayV4Template spec={EP34_SPEC} />
);

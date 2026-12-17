import React from "react";
import { SoloClayV4Template, SoloClayV4Spec } from "./templates/SoloClayV4Template";
import envData from "./ep38_silence_anxiety_env.json";

export const EP38_FPS = 30;
export const EP38_TOTAL_FRAMES = 1020; // AUTO_SYNC_CUES_TO_AUDIO

const rawEnv: unknown = envData;
const AUDIO_ENVELOPE: number[] = Array.isArray(rawEnv)
  ? (rawEnv as number[])
  : Array.isArray((rawEnv as { rms?: unknown } | null)?.rms)
    ? ((rawEnv as { rms: number[] }).rms)
    : [];

/**
 * Ep38 — Solo Clay V4 test render (Unified Cat / Iapetus -> HMK_v3).
 * Topic: سکوت بعد از پیام (تله‌ی ذهن‌خوانی و اضطراب طردشدگی)
 */
export const EP38_SPEC: SoloClayV4Spec = {
  brandHandle: "HAMIDHMK.IR",
  coverPill: "تست قالب جدید • اضطراب طرد",
  coverTitle: "چرا سکوتِ بعد از پیام، وحشتناکه؟",
  coverSubtitle: "وقتی مغز جای خالیِ جواب رو با ترس قدیمی پر می‌کنه",
  totalFrames: EP38_TOTAL_FRAMES,
  fps: EP38_FPS,
  audioEnvelope: AUDIO_ENVELOPE,
  poses: [
    { pose: "explaining", startSec: 0, endSec: 11.2 },
    { pose: "concern", startSec: 11.2, endSec: 25.0 },
    { pose: "clarity", startSec: 25.0, endSec: 34.0 },
  ],
  comparison: {
    startSec: 5.5,
    endSec: 14.0,
    heading: "واقعیتِ سکوت در برابر ذهن‌خوانی",
    leftTitle: "ذهن‌خوانی منفی",
    leftBody: "جواب نداد؟ حتماً ازم دل‌سرد شده یا اشتباهی کردم",
    rightTitle: "واقعیتِ ساده",
    rightBody: "ممکنه فقط درگیر کار باشه یا نیاز به فاصله کوتاه داشته باشه",
    leftFocusSec: [5.5, 9.8],
    rightFocusSec: [9.8, 14.0],
  },
  signsHeader: "۳ نشانهٔ اضطرابِ بعد از سکوت",
  signs: [
    {
      numberFa: "۱",
      title: "مرور وسواسی پیام",
      detail: "هی برمی‌گردی و از آخرین جمله‌ی خودت ایراد می‌گیری",
      startSec: 14.4,
      endSec: 18.2,
    },
    {
      numberFa: "۲",
      title: "پیام دومِ عجولانه",
      detail: "برای آرام‌کردن خودت، سریع یه سوال اضافه می‌فرستی",
      startSec: 18.6,
      endSec: 22.4,
    },
    {
      numberFa: "۳",
      title: "پایان‌سازی در ذهن",
      detail: "قبل از رسیدن جواب، توی ذهنت خداحافظی رو تموم می‌کنی",
      startSec: 22.8,
      endSec: 26.8,
    },
  ],
  rescuerBadge: "مکثِ کوتاه قبل از پیام دوم",
  rescuerQuestion: "این وحشت مالِ همین پیامه، یا یه ترس قدیمی که دوباره بیدار شده؟",
  rescuerStartSec: 27.4,
  rescuerEndSec: 34.0,
  captions: [
    {
      startSec: 0.0,
      endSec: 5.2,
      before: "اگه تا دو ساعت جواب پیامت رو نده، مشکل از ",
      highlight: "سردیِ اون نیست",
      after: "؛ یه زنگ خطر قدیمیه.",
    },
    {
      startSec: 5.5,
      endSec: 10.2,
      before: "ذهن‌خوانی سکوت رو سریع ترجمه می‌کنه به ",
      highlight: "دل‌سردی و طرد",
      after: ".",
    },
    {
      startSec: 10.4,
      endSec: 14.0,
      before: "در حالی که واقعیت شاید فقط ",
      highlight: "درگیریِ لحظه‌ای",
      after: " یا یه فاصله‌ی کوتاه باشه.",
    },
    {
      startSec: 14.4,
      endSec: 18.2,
      before: "نشانه اول: از آخرین پیام خودت ",
      highlight: "ایراد می‌گیری",
      after: " و هی مرورش می‌کنی.",
    },
    {
      startSec: 18.6,
      endSec: 22.4,
      before: "نشانه دوم: برای آروم‌شدن، یه ",
      highlight: "پیام دوم عجولانه",
      after: " می‌فرستی.",
    },
    {
      startSec: 22.8,
      endSec: 26.8,
      before: "نشانه سوم: قبل از رسیدن جواب، توی ذهنت ",
      highlight: "خداحافظی رو تموم",
      after: " می‌کنی.",
    },
    {
      startSec: 27.4,
      endSec: 34.0,
      before: "از خودت بپرس: این وحشت مالِ همین پیامه یا یه ",
      highlight: "ترس قدیمی",
      after: "؟",
    },
  ],
};

export const ReelEp38_SilenceAnxiety_SoloClay: React.FC = () => (
  <SoloClayV4Template spec={EP38_SPEC} />
);

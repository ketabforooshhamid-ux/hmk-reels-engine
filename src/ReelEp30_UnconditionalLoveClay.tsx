import React from "react";
import { SoloClayV4Spec, SoloClayV4Template } from "./templates/SoloClayV4Template";
import envData from "../public/audio/uncond_love_env.json";

export const EP30_FPS = 30;
export const EP30_TOTAL_FRAMES = 1039;

const AUDIO_ENVELOPE: number[] = Array.isArray(envData)
  ? envData
  : ((envData as { rms?: number[] }).rms ?? []);

export const EP30_SPEC: SoloClayV4Spec = {
  brandHandle: "HAMIDHMK.IR",
  coverPill: "تحلیل سولو • قطب‌نمای روان",
  coverTitle: "عشقِ بی‌قید و شرط",
  coverSubtitle: "کجا مرز عشق واقعی با تحملِ بی‌احترامی اشتباه گرفته می‌شه؟",
  totalFrames: EP30_TOTAL_FRAMES,
  fps: EP30_FPS,
  audioEnvelope: AUDIO_ENVELOPE,
  poses: [
    { pose: "explaining", startSec: 0, endSec: 11.4 },
    { pose: "concern", startSec: 11.4, endSec: 27.3 },
    { pose: "clarity", startSec: 27.3, endSec: 34.7 },
  ],
  comparison: {
    startSec: 4.9,
    endSec: 11.15,
    heading: "مرزِ دقیقِ دو مفهومِ نزدیک",
    leftTitle: "بی‌مرزی",
    leftBody: "تحملِ بی‌احترامی به اسمِ دوست داشتن",
    rightTitle: "عشقِ بی‌قید و شرط",
    rightBody: "دوست داشتنِ آدم بدونِ شرط گذاشتن روی بودنش",
    leftFocusSec: [7.5, 9.2],
    rightFocusSec: [9.2, 11.15],
  },
  signsHeader: "۳ نشانهٔ عشقِ بی‌قید و شرطِ سالم",
  signs: [
    {
      numberFa: "۱",
      title: "عدمِ خودسانسوری",
      detail: "خودت رو سانسور نمی‌کنی تا دوست‌داشتنی بمونی",
      startSec: 11.4,
      endSec: 15.5,
    },
    {
      numberFa: "۲",
      title: "مرزگذاریِ محترمانه",
      detail: "وقتی اشتباه می‌کنه با احترام مرز می‌ذاری، نه قهر",
      startSec: 15.7,
      endSec: 21.8,
    },
    {
      numberFa: "۳",
      title: "آرامشِ بدونِ قربانی",
      detail: "آرامش رابطه به قیمت از بین رفتن خودت نیست",
      startSec: 22.1,
      endSec: 27.15,
    },
  ],
  rescuerBadge: "سؤال نجات • «عشق»",
  rescuerQuestion: "کی یاد گرفتی برای اینکه دوستت داشته باشن، باید خودت رو کوچیک کنی؟",
  rescuerStartSec: 27.45,
  rescuerEndSec: 34.63,
  captions: [
    { startSec: 0.0, endSec: 2.8, before: "عشق بی‌قید و شرط یعنی ", highlight: "دوست داشتنِ آدم" },
    { startSec: 2.85, endSec: 5.1, before: "بدونِ ", highlight: "شرط گذاشتن", after: " روی بودنش،" },
    { startSec: 5.3, endSec: 7.0, before: "نه تحمل کردنِ ", highlight: "بی‌احترامی." },
    { startSec: 7.55, endSec: 10.9, before: "فرق عشقِ واقعی با ", highlight: "بی‌مرزی", after: " دقیقاً همینه." },
    { startSec: 11.4, endSec: 12.6, highlight: "نشانه اول:" },
    { startSec: 12.7, endSec: 15.35, before: "خودت رو ", highlight: "سانسور نمی‌کنی", after: " تا بمونی." },
    { startSec: 15.75, endSec: 16.9, highlight: "نشانه دوم:" },
    { startSec: 17.0, endSec: 19.8, before: "با احترام ", highlight: "مرز می‌ذاری،" },
    { startSec: 19.9, endSec: 21.7, before: "نه اینکه ", highlight: "قهر کنی", after: " یا نابودش کنی." },
    { startSec: 22.1, endSec: 23.4, highlight: "نشانه سوم:" },
    { startSec: 23.5, endSec: 27.0, before: "آرامشِ رابطه به قیمتِ ", highlight: "نبودنِ خودت", after: " نیست." },
    { startSec: 27.5, endSec: 31.6, before: "کی یاد گرفتی باید خودت رو ", highlight: "کوچیک کنی؟" },
    { startSec: 32.2, endSec: 34.63, before: "کلمه ", highlight: "عشق", after: " رو بنویس تا برات بفرستم." },
  ],
};

export const ReelEp30_UnconditionalLoveClay: React.FC = () => (
  <SoloClayV4Template spec={EP30_SPEC} />
);

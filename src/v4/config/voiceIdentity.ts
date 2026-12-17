/**
 * Locked Canonical Voice Identity Mapping for HMK Reels Engine
 * Branch: feat/hmk-v3-plus-v4 (SINGLE ACTIVE BRANCH)
 *
 * 1. Zero Persian diacritics (harakat) in all TTS scripts.
 * 2. Natural unvocalized Tehrani Persian only — zero literal translationese.
 * 3. Narrator display label is strictly "حمید کتابفروش" (NEVER "راوی").
 * 4. Narrator ALWAYS uses Hamid's approved voice:
 *    Gemini Iapetus -> RVC HMK_v3 (rmvpe, pitch 0, index 0.55,
 *    rms_mix 0.72, protect 0.50, atempo 1.04, -13.0 LUFS).
 * 5. Mina (Aoede) and Arash (Fenrir) stay native Gemini TTS (no RVC).
 */
export type VoiceReleaseStatus = "OWNER_VOICE" | "TEMPORARY_VOICE" | "BLOCKED";

export interface VoiceIdentitySpec {
  role: "narrator" | "mina" | "arash";
  displayNameFa: string;
  ttsModel: "gemini-tts";
  ttsVoice: "Iapetus" | "Aoede" | "Fenrir";
  useRvcClone: boolean;
  requireRvcBeforePublish: boolean;
  rvcModelName?: string;
  rvcParams?: {
    f0Method: "rmvpe";
    pitch: number;
    indexRate: number;
    rmsMixRate: number;
    protect: number;
    tempo: number;
  };
  targetLufs: number;
  referenceSample?: string;
  allowHarakat: false;
}

export const LOCKED_VOICE_IDENTITY: Record<"narrator" | "mina" | "arash", VoiceIdentitySpec> = {
  narrator: {
    role: "narrator",
    displayNameFa: "حمید کتابفروش",
    ttsModel: "gemini-tts",
    ttsVoice: "Iapetus",
    useRvcClone: true,
    requireRvcBeforePublish: true,
    rvcModelName: "HMK_v3",
    rvcParams: {
      f0Method: "rmvpe",
      pitch: 0,
      indexRate: 0.55,
      rmsMixRate: 0.72,
      protect: 0.5,
      tempo: 1.04,
    },
    targetLufs: -13.0,
    referenceSample: "public/audio/ep37_voice.wav",
    allowHarakat: false,
  },
  mina: {
    role: "mina",
    displayNameFa: "مینا",
    ttsModel: "gemini-tts",
    ttsVoice: "Aoede",
    useRvcClone: false,
    requireRvcBeforePublish: false,
    targetLufs: -13.0,
    allowHarakat: false,
  },
  arash: {
    role: "arash",
    displayNameFa: "آرش",
    ttsModel: "gemini-tts",
    ttsVoice: "Fenrir",
    useRvcClone: false,
    requireRvcBeforePublish: false,
    targetLufs: -13.0,
    allowHarakat: false,
  },
} as const;

export const BANNED_PERSIAN_CALQUES: ReadonlyArray<{
  banned: string;
  naturalReplacementsFa: string[];
  reason: string;
}> = [
  {
    banned: "تعمیر کردن / تعمیرات کنه / تعمیرکار",
    naturalReplacementsFa: ["روبه‌راه کردن", "نسخه پیچیدن", "جمع‌وجور کردن قضیه", "راه‌حل‌فروش"],
    reason: "در فارسی «تعمیر» برای ماشین و اشیا به کار می‌رود، نه انسان و احساسات.",
  },
  {
    banned: "فضا نگه داشتن",
    naturalReplacementsFa: ["کنارش موندن و شنیدن", "بدون قضاوت گوش دادن"],
    reason: "ترجمه تحت‌اللفظی holding space است و معادل طبیعی فارسی ندارد.",
  },
  {
    banned: "آگاهانه عمل کردن",
    naturalReplacementsFa: ["حواست باشه", "به دقت ببینی", "قبلش یه مکث کنی"],
    reason: "عبارت ترجمه‌ای خشک برای be mindful است.",
  },
  {
    banned: "به صورت مؤثر",
    naturalReplacementsFa: ["واقعاً", "طوری که جواب بده"],
    reason: "حشو ترجمه‌ای (effectively) است.",
  },
];

export function evaluateNarratorVoiceStatus(hasPassedRvcHmkV3: boolean): VoiceReleaseStatus {
  return hasPassedRvcHmkV3 ? "OWNER_VOICE" : "TEMPORARY_VOICE";
}

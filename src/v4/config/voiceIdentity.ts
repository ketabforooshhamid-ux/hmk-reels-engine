/**
 * Locked Canonical Voice Identity Mapping for HMK Reels Engine
 * Branch: feat/hmk-v3-plus-v4 (MAIN & ONLY ACTIVE BRANCH)
 *
 * CRITICAL RULES:
 * 1. Zero Persian diacritics (harakat) in all TTS scripts (allowHarakat: false).
 * 2. Natural unvocalized Tehrani Persian only — zero literal translationese.
 * 3. Cat / Narrator ALWAYS uses Hamid's voice (Charon -> MANDATORY RVC HMK_v3).
 *    Raw `Charon` without RVC is STRICTLY `TEMPORARY_VOICE` and MUST NOT be
 *    published as final owner voice.
 * 4. Mina (Aoede) and Arash (Fenrir) ALWAYS keep their own distinct character voices.
 */
export type VoiceReleaseStatus = "OWNER_VOICE" | "TEMPORARY_VOICE" | "BLOCKED";

export interface VoiceIdentitySpec {
  role: "narrator" | "mina" | "arash";
  displayNameFa: string;
  ttsModel: "gemini-tts";
  ttsVoice: "Charon" | "Aoede" | "Fenrir";
  useRvcClone: boolean;
  /** Hard gate: if true, publishing without passing RVC is NOT allowed for final owner voice */
  requireRvcBeforePublish: boolean;
  rvcModelName?: string;
  targetLufs: number;
  allowHarakat: false;
}

export const LOCKED_VOICE_IDENTITY: Record<
  "narrator" | "mina" | "arash",
  VoiceIdentitySpec
> = {
  narrator: {
    role: "narrator",
    displayNameFa: "راوی (گربه / حمید)",
    ttsModel: "gemini-tts",
    ttsVoice: "Charon",
    useRvcClone: true,
    requireRvcBeforePublish: true,
    rvcModelName: "HMK_v3",
    targetLufs: -13.5,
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
    banned: "تعمیر کردن / تعمیرم کنه / تعمیرکار",
    naturalReplacementsFa: ["روبه‌راه کردن", "نسخه پیچیدن", "جمع‌وجور کردن قضیه", "راه‌حل‌فروش"],
    reason: "در فارسی «تعمیر» برای ماشین و اشیا به کار می‌رود، نه انسان و احساسات.",
  },
  {
    banned: "فضا نگه داشتن",
    naturalReplacementsFa: ["کنارش موندن و شنیدن", "بدون قضاوت گوش دادن"],
    reason: "ترجمه تحت‌اللفظی holding space است و لحن طبیعی تهرانی ندارد.",
  },
  {
    banned: "آگاهانه عمل کردن",
    naturalReplacementsFa: ["حواست باشه", "با دقت ببینی", "قبلش یه مکث کنی"],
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

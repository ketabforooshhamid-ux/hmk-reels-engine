/**
 * SINGLE SOURCE OF TRUTH (SSOT): Story-World Multi-Voice Cast Registry
 * Narrator ("narrator"): display label strictly "حمید کتابفروش".
 * Voice: Gemini Iapetus -> RVC HMK_v3 (0.55/0.72/0.50, 1.04x, -13.0 LUFS).
 * Characters: pure Google Gemini voices (no RVC).
 */
export interface VoiceCastMember {
  id: string;
  displayFa: string;
  geminiVoice: string;
  useRvc: boolean;
  accentColor: string;
  toneProfile: string;
  catchphrases: readonly string[];
}

export const HMK_VOICE_CAST: Record<string, VoiceCastMember> = {
  narrator: {
    id: "narrator",
    displayFa: "حمید کتابفروش",
    geminiVoice: "Iapetus",
    useRvc: true,
    accentColor: "#E6B84C",
    toneProfile: "گرم، صمیمی، تهرانی طبیعی، بدون مکث مصنوعی",
    catchphrases: [],
  },
  mina: {
    id: "mina",
    displayFa: "مینا",
    geminiVoice: "Aoede",
    useRvc: false,
    accentColor: "#C96846",
    toneProfile: "زنانه، دغدغه‌مند، محاوره‌ای تهرانی",
    catchphrases: [],
  },
  arash: {
    id: "arash",
    displayFa: "آرش",
    geminiVoice: "Fenrir",
    useRvc: false,
    accentColor: "#4E6166",
    toneProfile: "مردانه، تهرانی محاوره‌ای",
    catchphrases: [],
  },
  sara: {
    id: "sara",
    displayFa: "سارا",
    geminiVoice: "Kore",
    useRvc: false,
    accentColor: "#F6C453",
    toneProfile: "دوستانه، صمیمی، تهرانی محاوره‌ای",
    catchphrases: [],
  },
  critic: {
    id: "critic",
    displayFa: "صدای درونی",
    geminiVoice: "Orus",
    useRvc: false,
    accentColor: "#B94834",
    toneProfile: "سخت‌گیر، قضاوت‌گر",
    catchphrases: [],
  },
  partner: {
    id: "partner",
    displayFa: "طرف مقابل",
    geminiVoice: "Puck",
    useRvc: false,
    accentColor: "#3B2D26",
    toneProfile: "روزمره، محاوره‌ای",
    catchphrases: [],
  },
};

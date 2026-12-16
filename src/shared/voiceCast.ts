/**
 * SINGLE SOURCE OF TRUTH (SSOT): Story-World Multi-Voice Cast Registry
 * - Narrator ("narrator") ALWAYS uses Hamid's voice (Gemini Iapetus + RVC HMK_v3).
 * - Other characters use pure Google Gemini voices (no RVC) and can be enriched
 *   later with custom tone profiles & catchphrases (تیکه‌کلام).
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
    displayFa: "حمید (راوی)",
    geminiVoice: "Iapetus",
    useRvc: true,
    accentColor: "#FBBF24",
    toneProfile: "گرم، صمیمی، تهرانیِ طبیعی، مطمئن و درمانگرانه",
    catchphrases: [],
  },
  mina: {
    id: "mina",
    displayFa: "مینا",
    geminiVoice: "Aoede",
    useRvc: false,
    accentColor: "#C86D51",
    toneProfile: "زنانه، دغدغه‌مند، محاوره‌ای تهرانی",
    catchphrases: [],
  },
  arash: {
    id: "arash",
    displayFa: "آرش",
    geminiVoice: "Fenrir",
    useRvc: false,
    accentColor: "#4E6166",
    toneProfile: "مردانه، تهرانیِ محاوره‌ای",
    catchphrases: [],
  },
  sara: {
    id: "sara",
    displayFa: "سارا",
    geminiVoice: "Kore",
    useRvc: false,
    accentColor: "#F6C453",
    toneProfile: "دوستانه، صمیمی، تهرانیِ محاوره‌ای",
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

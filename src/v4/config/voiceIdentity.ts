/**
 * Locked Canonical Voice Identity Mapping for HMK Reels Engine
 * Branch: feat/hmk-v3-plus-v4 (MAIN & ONLY ACTIVE BRANCH)
 *
 * CRITICAL RULE:
 * - Zero Persian diacritics (harakat) in all TTS scripts.
 * - Natural unvocalized Tehrani Persian only.
 * - Cat / Narrator ALWAYS uses Hamid's voice (Charon -> RVC HMK_v3).
 * - Mina and Arash ALWAYS keep their own distinct character voices.
 */
export interface VoiceIdentitySpec {
  role: "narrator" | "mina" | "arash";
  displayNameFa: string;
  ttsModel: "gemini-tts";
  ttsVoice: "Charon" | "Aoede" | "Fenrir";
  useRvcClone: boolean;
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
    targetLufs: -13.0,
    allowHarakat: false,
  },
  arash: {
    role: "arash",
    displayNameFa: "آرش",
    ttsModel: "gemini-tts",
    ttsVoice: "Fenrir",
    useRvcClone: false,
    targetLufs: -13.0,
    allowHarakat: false,
  },
} as const;

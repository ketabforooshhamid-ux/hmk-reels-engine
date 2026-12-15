import {
  V4CaptionCue,
  V4CharacterVoiceConfig,
  V4DialogueLine,
  V4PaletteConfig,
  V4SceneConfig,
} from "../../types";

export const V4_EP03_FPS = 30;
export const V4_EP03_TOTAL_FRAMES = 1929; // 64.3s

export const V4_EP03_PALETTE: V4PaletteConfig = {
  sunlitOchre: "#F6C453",
  warmHoney: "#FBE192",
  goldenCream: "#FFF6DC",
  amberShadow: "#D98A2B",
  espressoInk: "#231A16",
  terracotta: "#C86D51",
  sageSlate: "#4E6166",
  paperBase: "#F3E8D2",
};

export const V4_EP03_VOICES: Record<string, V4CharacterVoiceConfig> = {
  narrator: {
    characterId: "narrator",
    displayNameFa: "راوی (حمید)",
    displayNameEn: "Narrator (Owner)",
    role: "narrator",
    sourceType: "owner_recording",
  },
  mina: {
    characterId: "mina",
    displayNameFa: "مینا",
    displayNameEn: "Mina",
    role: "character",
    sourceType: "gemini_tts",
    geminiModel: "gemini-3.8-flash-tts",
    geminiVoiceName: "Kore",
    stylePrompt:
      "با صدای گرم، نگران و خسته یک زن جوان تهرانی در نیمه‌شب بخوان:",
  },
  arash: {
    characterId: "arash",
    displayNameFa: "آرش",
    displayNameEn: "Arash",
    role: "character",
    sourceType: "gemini_tts",
    geminiModel: "gemini-3.8-flash-tts",
    geminiVoiceName: "Fenrir",
    stylePrompt:
      "با لحن خسته، دفاعی و فاصله‌گیر یک مرد تهرانی بخوان:",
  },
};

export const V4_EP03_SCENES: V4SceneConfig[] = [
  {
    id: "ep03-scene-1-night-phone",
    index: 0,
    titleEn: "2 AM Rescue Text",
    titleFa: "تله‌یِ ناجی‌بازی",
    shotSize: "NIGHT_PHONE_ROOM",
    startFrame: 0,
    endFrame: 570, // 0s - 19.0s
    dominantBgHex: "#232933",
    accentHex: "#F6C453",
    sunbeamOpacity: 0.14,
    camera: {
      zoomFrom: 1.0,
      zoomTo: 1.04,
      panXFrom: 8,
      panXTo: -10,
      panYFrom: 0,
      panYTo: -6,
    },
    motionGraphicTextFa: "تله‌یِ ناجی‌بازی",
  },
  {
    id: "ep03-scene-2-couch-burnout",
    index: 1,
    titleEn: "Fixing Instead of Loving",
    titleFa: "ترس از بی‌ارزش شدن",
    shotSize: "COUCH_CONVERSATION",
    startFrame: 570,
    endFrame: 1120, // 19.0s - 37.33s
    dominantBgHex: "#E9D8BE",
    accentHex: "#C86D51",
    sunbeamOpacity: 0.42,
    camera: {
      zoomFrom: 1.02,
      zoomTo: 1.0,
      panXFrom: -10,
      panXTo: 10,
      panYFrom: 0,
      panYTo: 4,
    },
    motionGraphicTextFa: "ترس از بی‌ارزش شدن",
  },
  {
    id: "ep03-scene-3-three-signs",
    index: 2,
    titleEn: "Three Signs of the Trap",
    titleFa: "سه نشانه‌یِ این باج‌دهی",
    shotSize: "ECU_COLLAGE",
    startFrame: 1120,
    endFrame: 1480, // 37.33s - 49.33s
    dominantBgHex: "#F6C453",
    accentHex: "#C86D51",
    sunbeamOpacity: 0.24,
    camera: {
      zoomFrom: 1.04,
      zoomTo: 1.0,
      panXFrom: 0,
      panXTo: 0,
      panYFrom: 6,
      panYTo: -4,
    },
    motionGraphicTextFa: "همه رو تعمیر می‌کنی...",
  },
  {
    id: "ep03-scene-4-self-rescue",
    index: 3,
    titleEn: "Loving Without Rescuing",
    titleFa: "عشقِ بدونِ ناجی‌بازی",
    shotSize: "LOW_ANGLE_EXPANSION",
    startFrame: 1480,
    endFrame: 1929, // 49.33s - 64.3s
    dominantBgHex: "#FFF6DC",
    accentHex: "#F6C453",
    sunbeamOpacity: 0.85,
    camera: {
      zoomFrom: 1.0,
      zoomTo: 0.97,
      panXFrom: 0,
      panXTo: 0,
      panYFrom: 8,
      panYTo: -6,
    },
    motionGraphicTextFa: "عشقِ واقعی",
  },
];

export const V4_EP03_DIALOGUE_LINES: V4DialogueLine[] = [
  {
    id: "line_01_narrator",
    speakerId: "narrator",
    startSec: 0.6,
    endSec: 4.97,
    textFa: "آدم‌های بیش‌ازحد مهربون، یه تلهٔ پنهون دارن که بهت نمی‌گن.",
    emotionHint: "warm_reflective",
  },
  {
    id: "line_02_narrator",
    speakerId: "narrator",
    startSec: 5.35,
    endSec: 10.24,
    textFa: "اونا عاشق تو نیستن؛ معتادِ نجات‌دادن و تعمیرکردنِ آدمان.",
    emotionHint: "steady_analytical",
  },
  {
    id: "line_03_mina",
    speakerId: "mina",
    startSec: 10.62,
    endSec: 18.88,
    textFa: "ساعت دو نصفه شبه، بازم پیام داده حالش بده؛ اگه الان جواب ندم یعنی تنهاش گذاشتم؟",
    emotionHint: "anxious_rescue",
  },
  {
    id: "line_04_arash",
    speakerId: "arash",
    startSec: 19.26,
    endSec: 27.43,
    textFa: "مینا من فقط خسته‌م؛ دنبال مشاور و درمانگر نیستم، یه لحظه دست از تعمیرکردنم بردار.",
    emotionHint: "tired_defensive",
  },
  {
    id: "line_05_narrator",
    speakerId: "narrator",
    startSec: 27.81,
    endSec: 37.02,
    textFa: "اسم این رفتار دلسوزی نیست؛ ترس از بی‌ارزش شدن تو رابطه‌ست. مغز یاد گرفته اگه بهت محتاج نباشن، دوستت ندارن.",
    emotionHint: "piercing_warm",
  },
  {
    id: "line_06_narrator",
    speakerId: "narrator",
    startSec: 37.4,
    endSec: 49.13,
    textFa: "جذب به آدم‌های آسیب‌دیده، اضطراب وقتی کمکی ازت نمی‌خوان، و خستگی وسط شلوغی؛ همه رو تعمیر می‌کنی، اما وقتی خودت می‌شکنی هیشکی نیست.",
    emotionHint: "steady_empathetic",
  },
  {
    id: "line_07_mina",
    speakerId: "mina",
    startSec: 49.51,
    endSec: 53.29,
    textFa: "شاید وقتشه به‌جای نجات‌دادن همه، یه بارم خودم رو نجات بدم.",
    emotionHint: "calm_grounded",
  },
  {
    id: "line_08_narrator",
    speakerId: "narrator",
    startSec: 53.67,
    endSec: 63.29,
    textFa: "عشق واقعی جایی شروع می‌شه که دوست‌داشتنت ربطی به نجات‌دادن نداشته باشه. تو الان داری کی رو به قیمت خودت تعمیر می‌کنی؟",
    emotionHint: "warm_resolution",
  },
];

export const V4_EP03_CAPTIONS: V4CaptionCue[] = V4_EP03_DIALOGUE_LINES.map((l) => ({
  startSec: l.startSec,
  endSec: l.endSec,
  speaker: l.speakerId,
  text: l.textFa,
  emphasis:
    l.id === "line_02_narrator" ||
    l.id === "line_05_narrator" ||
    l.id === "line_08_narrator",
}));

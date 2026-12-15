import {
  V4CaptionCue,
  V4CharacterVoiceConfig,
  V4DialogueLine,
  V4PaletteConfig,
  V4SceneConfig,
} from "../../types";

export const V4_EP02_FPS = 30;
export const V4_EP02_TOTAL_FRAMES = 1080; // 36.0s

export const V4_EP02_PALETTE: V4PaletteConfig = {
  sunlitOchre: "#F6C453",
  warmHoney: "#FBE192",
  goldenCream: "#FFF6DC",
  amberShadow: "#D98A2B",
  espressoInk: "#231A16",
  terracotta: "#C86D51",
  sageSlate: "#4E6166",
  paperBase: "#F3E8D2",
};

export const V4_EP02_VOICES: Record<string, V4CharacterVoiceConfig> = {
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
      "با صدای گرم، نگران و کمی مضطرب یک زن جوان تهرانی بخوان. لحن واقعی و احساسی باشد:",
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
      "با لحن کلافه، دفاعی و فاصله‌گیر یک مرد تهرانی بخوان:",
  },
};

export const V4_EP02_SCENES: V4SceneConfig[] = [
  {
    id: "ep02-scene-1-two-fears",
    index: 0,
    titleEn: "Two Colliding Fears",
    titleFa: "دو ترسِ هم‌زمان",
    shotSize: "WIDE_ASYMMETRIC",
    startFrame: 0,
    endFrame: 240, // 0s - 8s
    dominantBgHex: "#FBE192",
    accentHex: "#F6C453",
    sunbeamOpacity: 0.68,
    camera: {
      zoomFrom: 1.0,
      zoomTo: 1.03,
      panXFrom: 10,
      panXTo: -8,
      panYFrom: 0,
      panYTo: -4,
    },
    motionGraphicTextFa: "دو ترسِ هم‌زمان",
  },
  {
    id: "ep02-scene-2-chase-withdraw",
    index: 1,
    titleEn: "Chase and Withdraw",
    titleFa: "پیامِ بی‌جواب، سکوتِ سنگین",
    shotSize: "OTS_SPLIT_DEPTH",
    startFrame: 240,
    endFrame: 540, // 8s - 18s
    dominantBgHex: "#E8C97A",
    accentHex: "#4E6166",
    sunbeamOpacity: 0.38,
    camera: {
      zoomFrom: 1.02,
      zoomTo: 1.05,
      panXFrom: -12,
      panXTo: 10,
      panYFrom: 0,
      panYTo: 6,
    },
    motionGraphicTextFa: "وقتی نزدیک می‌شی، عقب می‌ره",
  },
  {
    id: "ep02-scene-3-wound-cycle",
    index: 2,
    titleEn: "The Attachment Trap",
    titleFa: "چرخه‌یِ تعقیب و گریز",
    shotSize: "ECU_COLLAGE",
    startFrame: 540,
    endFrame: 810, // 18s - 27s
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
    motionGraphicTextFa: "تله‌یِ دلبستگی",
  },
  {
    id: "ep02-scene-4-seeing-the-fear",
    index: 3,
    titleEn: "Seeing the Fear Behind Silence",
    titleFa: "توقفِ چرخه",
    shotSize: "LOW_ANGLE_EXPANSION",
    startFrame: 810,
    endFrame: 1080, // 27s - 36s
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
    motionGraphicTextFa: "امنیتِ واقعی",
  },
];

export const V4_EP02_DIALOGUE_LINES: V4DialogueLine[] = [
  {
    id: "line_01_narrator",
    speakerId: "narrator",
    startSec: 0.6,
    endSec: 4.3,
    textFa: "توی بعضی رابطه‌ها هر چی یکی بیشتر نزدیک می‌شه، اون یکی بیشتر عقب می‌ره.",
    emotionHint: "warm_reflective",
  },
  {
    id: "line_02_narrator",
    speakerId: "narrator",
    startSec: 4.7,
    endSec: 7.6,
    textFa: "این لج‌بازی نیست؛ برخوردِ دو تا ترسِ قدیمیه.",
    emotionHint: "gentle_observant",
  },
  {
    id: "line_03_mina",
    speakerId: "mina",
    startSec: 8.5,
    endSec: 12.2,
    textFa: "آرش، سه ساعته آنلاین بودی ولی جواب ندادی... نکنه ازم سرد شدی؟",
    emotionHint: "anxious_pursuit",
  },
  {
    id: "line_04_arash",
    speakerId: "arash",
    startSec: 12.7,
    endSec: 16.4,
    textFa: "مینا همه‌ش حس می‌کنم دارم خفه می‌شم؛ یکم بهم فضا بده.",
    emotionHint: "avoidant_defensive",
  },
  {
    id: "line_05_narrator",
    speakerId: "narrator",
    startSec: 18.3,
    endSec: 22.3,
    textFa: "اضطرابی می‌ترسه رها شه، پس می‌چسبه؛ اجتنابی می‌ترسه بلعیده شه، پس فرار می‌کنه.",
    emotionHint: "steady_analytical",
  },
  {
    id: "line_06_narrator",
    speakerId: "narrator",
    startSec: 22.7,
    endSec: 26.5,
    textFa: "و هر دو با همین رفتار، دقیقاً همون زخمی رو بیدار می‌کنن که ازش می‌ترسن.",
    emotionHint: "piercing_warm",
  },
  {
    id: "line_07_mina",
    speakerId: "mina",
    startSec: 27.4,
    endSec: 30.8,
    textFa: "من فقط می‌خوام بدونم هستی، حتی وقتی به سکوت نیاز داری.",
    emotionHint: "calm_grounded",
  },
  {
    id: "line_08_narrator",
    speakerId: "narrator",
    startSec: 31.3,
    endSec: 35.4,
    textFa: "امنیتِ رابطه از تعقیب و فرار نمیاد؛ از این میاد که ترسِ پشتِ سکوت رو ببینی.",
    emotionHint: "warm_resolution",
  },
];

export const V4_EP02_CAPTIONS: V4CaptionCue[] = V4_EP02_DIALOGUE_LINES.map((l) => ({
  startSec: l.startSec,
  endSec: l.endSec,
  speaker: l.speakerId,
  text: l.textFa,
  emphasis: l.id === "line_06_narrator" || l.id === "line_08_narrator",
}));

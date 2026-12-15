import {
  V4_EP01_CAPTIONS,
  V4_EP01_PALETTE,
  V4_EP01_SCENES,
} from "./config";
import {
  V4CaptionCue,
  V4CharacterVoiceConfig,
  V4DialogueLine,
  V4PaletteConfig,
  V4SceneConfig,
} from "../../types";

export const V4_EP01_FPS = 30;
export const V4_EP01_TOTAL_FRAMES = 1080; // 36.0s prototype

/**
 * Warm Yellow Dominant Studio Palette (HMK V4)
 * Editable at parameter level without touching scene/character code.
 */
export const V4_EP01_PALETTE: V4PaletteConfig = {
  sunlitOchre: "#F6C453",
  warmHoney: "#FBE192",
  goldenCream: "#FFF6DC",
  amberShadow: "#DQ8A2B",
  espressoInk: "#231A16",
  terracotta: "#C86D51",
  sageSlate: "#4E6166",
  paperBase: "#F3E8D2",
};

/**
 * Separate Audio Track & Voice Identity Configuration
 * - Narrator: Owner-provided recording ONLY (never generic TTS).
 * - Characters: Independently configurable Google/Gemini TTS voices.
 */
export const V4_EP01_VOICES: Record<string, V4CharacterVoiceConfig> = {
  narrator: {
    characterId: "narrator",
    displayNameFa: "راوی (حمید)",
    displayNameEn: "Narrator (Owner)",
    role: "narrator",
    sourceType: "owner_recording",
  },
  mina: {
    characterId: "mina",
    displayNameFa: "مٛ�نا",
    displayNameEn: "Mina",
    role: "character",
    sourceType: "gemini_tts",
    geminiModel: "gemini-3.8-flash-tts",
    geminiVoiceName: "Kore",
    stylePrompt:
      "با صدای گرم، طبیعی و کمی مرددِ یک زن جوانِ تهرانی بخوان. لحن آرام و واقعی باشد:",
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
      "با لحن معمولی، کمی شتاب‌زده و حواس‌پرتِ یک مردِ تهرانی بخوان:",
  },
};

export const V4_EP01_SCENES: V4SceneConfig[] = [
  {
    id: "scene-1-cafe-window",
    index: 0,
    titleEn: "The Sunlit Café Window",
    titleFa: "صندلیِ خالیِ ندارِ پنجر؇",
    shotSize: "WIDE_ASYMMETRIC",
    startFrame: 0,
    endFrame: 240, // 0s - 8s
    dominantBgHex: "#FBE192",
    accentHex: "#F6C453",
    sunbeamOpacity: 0.72,
    camera: {
      zoomFrom: 1.0,
      zoomTo: 1.03,
      panXFrom: 12,
      panXTo: -8,
      panYFrom: 0,
      panYTo: -6,
    },
    motionGraphicTextFa: "صندلیِ خالیِ کنارِ پنجر؇",
  },
  {
    id: "scene-2-invisible-shrinking",
    index: 1,
    titleEn: "The Invisible Shrinking",
    titleFa: "کمی شدنِ بی‌صدا",
    shotSize: "OTS_SPLIT_DEPTH",
    startFrame: 240,
    endFrame: 540, // 8s - 18s
    dominantBgHex: "#E8C97A",
    accentHex: "#4E6166",
    sunbeamOpacity: 0.42,
    camera: {
      zoomFrom: 1.02,
      zoomTo: 1.06,
      panXFrom: -14,
      panXTo: 10,
      panYFrom: 0,
      panYTo: 8,
    },
    motionGraphicTextFa: "وقتی جای خودت را تنگ می‌کنی",
  },
  {
    id: "scene-3-quiet-weight-ecu",
    index: 2,
    titleEn: "The Quiet Weight (Collage ECU)",
    titleFa: "مکثِ سنگین",
    shotSize: "ECU_COLLAGE",
    startFrame: 540,
    endFrame: 810, // 18s - 27s
    dominantBgHex: "#F6C453",
    accentHex: "#C86D51",
    sunbeamOpacity: 0.25,
    camera: {
      zoomFrom: 1.04,
      zoomTo: 1.0,
      panXFrom: 0,
      panXTo: 0,
      panYFrom: 6,
      panYTo: -4,
    },
    motionGraphicTextFa: "بله گفتنِ اجباری",
  },
  {
    id: "scene-4-choosing-your-seat",
    index: 3,
    titleEn: "Choosing Your Own Seat",
    titleFa: "انتخابِ جایِ خودت",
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
      panYFrom: 10,
      panYTo: -8,
    },
    motionGraphicTextFa: "این صندلی مالِ خودته",
  },
];

export const V4_EP01_DIALOGUE_LINES: V4DialogueLine[] = [
  {
    id: "line_01_narrator",
    speakerId: "narrator",
    startSec: 0.6,
    endSec: 4.4,
    textFa: "بعضی وقت‌ها قبل از اینکه کسی بره، خودمون جایِ خودمون رو خالی می‌کنیم.",
    emotionHint: "warm_reflective",
  },
  {
    id: "line_02_narrator",
    speakerId: "narrator",
    startSec: 4.7,
    endSec: 7.6,
    textFa: "فقط برای اینکه صلحِ ظاهریِ میز به هم نخوره.",
    emotionHint: "gentle_observant",
  },
  {
    id: "line_03_arash",
    speakerId: "arash",
    startSec: 8.6,
    endSec: 11.8,
    textFa: "مینا، من فقط ده دقیقه وقت دارم؛ زود بگو چی شده، بعداً مفصل حرف می‌زنیم.",
    emotionHint: "rushed_distracted",
  },
  {
    id: "line_04_mina",
    speakerId: "mina",
    startSec: 12.3,
    endSec: 15.2,
    textFa: "نه، چیزِ مهمی نیست... فقط می‌خواستم مطمئن شم حالت خوبه.",
    emotionHint: "hesitant_self_minimizing",
  },
  {
    id: "line_05_narrator",
    speakerId: "narrator",
    startSec: 15.6,
    endSec: 21.8,
    textFa: "لبخندِ سریع، کوتاه کردنِ حرف، و قورت دادنِ خواسته‌ای که قرار بود بگی.",
    emotionHint: "steady_empathetic",
  },
  {
    id: "line_06_narrator",
    speakerId: "narrator",
    startSec: 22.3,
    endSec: 26.5,
    textFa: "هر بار که به جایِ «نه» می‌گی «مهم نیست»، یک تکه از حضورت کم می‌شه.",
    emotionHint: "piercing_warm",
  },
  {
    id: "line_07_mina",
    speakerId: "mina",
    startSec: 27.6,
    endSec: 30.8,
    textFa: "راستش... این بار برایِ من مهمه. می‌خوام سرِ فرصت حرف بزنیم.",
    emotionHint: "calm_grounded",
  },
  {
    id: "line_08_narrator",
    speakerId: "narrator",
    startSec: 31.3,
    endSec: 35.4,
    textFa: "آرامشِ واقعی از راضی نگه داشتنِ همه نمیاد؛ از این میاد که سرِ جایِ خودت بمونی.",
    emotionHint: "warm_resolution",
  },
];

export const V4_EP01_CAPTIONS: V4CaptionCue[] = V4_EP01_DIALOGUE_LINES.map((l) => ({
  startSec: l.startSec,
  endSec: l.endSec,
  speaker: l.speakerId,
  text: l.textFa,
  emphasis: l.id === "line_06_narrator" || l.id === "line_08_narrator",
}));

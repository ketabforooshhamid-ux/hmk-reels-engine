import React from "react";
import { V4StudioTemplate } from "./templates/V4StudioTemplate";
import { V4StudioEpisodeSpec } from "./templates/types";
import envData from "../public/audio/savior_p1_env.json";

export const EP31_FPS = 30;
export const EP31_TOTAL_FRAMES = 1264; // 42.13s

const AUDIO_ENVELOPE: number[] = Array.isArray(envData)
  ? envData
  : ((envData as { rms?: number[] }).rms ?? []);

export const EP31_SPEC: V4StudioEpisodeSpec = {
  id: "ep31-savior-trap-p1-v4",
  track: "v4_studio",
  topicKey: "savior_trap",
  companionSoloId: "ep32-savior-trap-p2-clay",
  partNumber: 1,
  totalParts: 2,
  titleFa: "وقتی مینا خودش رو حذف کرد",
  compositionId: "Reel-Ep31-SaviorTrapP1-V4Studio",
  audioFile: "", // muxed via ffmpeg post-render for headless sandbox stability
  durationSec: 42.13,
  fps: EP31_FPS,
  sceneSettingFa: "قسمت ۱ • تلهٔ ناجی‌بازی",
  bridgeBackFa: "ادامه در قسمت ۲ • چرا مینا خودش رو کوچیک کرد؟",
  ctaKeyword: "ناجی",
  shotSequence: [
    "WIDE_ASYMMETRIC",
    "COUCH_CONVERSATION",
    "NIGHT_PHONE_ROOM",
    "LOW_ANGLE_EXPANSION",
  ],
  sceneImages: [
    "assets/v4_scenes/ep31_s1_cafe.jpg",
    "assets/v4_scenes/ep31_s2_couch.jpg",
    "assets/v4_scenes/ep31_s3_night.jpg",
    "assets/v4_scenes/ep31_s4_cat_bridge.jpg",
  ],
  audioEnvelope: AUDIO_ENVELOPE,
  lines: [
    {
      index: 0,
      speaker: "arash",
      display_fa: "آرش",
      emotion: "anxious",
      text: "ببخشید باز دیر کردم، امروز سر کار همه‌چی ریخته بود به هم.",
      startSec: 0.0,
      endSec: 4.35,
      startFrame: 0,
      endFrame: 131,
    },
    {
      index: 1,
      speaker: "mina",
      display_fa: "مینا",
      emotion: "explaining",
      text: "نه عزیزم، اصلاً مهم نیست! بذار اصلاً کار فردات رو هم جمع‌وجور کنم.",
      startSec: 4.85,
      endSec: 10.75,
      startFrame: 146,
      endFrame: 323,
    },
    {
      index: 2,
      speaker: "arash",
      display_fa: "آرش",
      emotion: "neutral",
      text: "راستی امشبم حوصله‌ی شام و حرف زدن ندارم، فقط بذار یکم تنها باشم.",
      startSec: 11.6,
      endSec: 17.0,
      startFrame: 348,
      endFrame: 510,
    },
    {
      index: 3,
      speaker: "mina",
      display_fa: "مینا",
      emotion: "explaining",
      text: "باشه آرش جان، هرجور راحتی. فقط بگو چی حالت رو بهتر می‌کنه، من درستش می‌کنم.",
      startSec: 17.35,
      endSec: 23.7,
      startFrame: 521,
      endFrame: 711,
    },
    {
      index: 4,
      speaker: "mina",
      display_fa: "مینا",
      emotion: "depressed",
      text: "اصلاً اشکال نداره... من که خسته نیستم... فقط اگه ناراحت شه چی؟",
      startSec: 24.0,
      endSec: 30.25,
      startFrame: 720,
      endFrame: 908,
    },
    {
      index: 5,
      speaker: "narrator",
      display_fa: "راوی",
      emotion: "clarity",
      text: "اون‌جا که مینا گفت اشکال نداره، من از گوشه‌ی اتاق نگاهش می‌کردم.",
      startSec: 30.7,
      endSec: 36.1,
      startFrame: 921,
      endFrame: 1083,
    },
    {
      index: 6,
      speaker: "narrator",
      display_fa: "راوی",
      emotion: "clarity",
      text: "این مهربونی نبود؛ بیا تو قسمت بعدی برات بگم دقیقاً چه اتفاقی می‌افتاد.",
      startSec: 36.75,
      endSec: 42.1,
      startFrame: 1103,
      endFrame: 1263,
    },
  ],
};

export const ReelEp31_SaviorTrapP1_V4Studio: React.FC = () => (
  <V4StudioTemplate spec={EP31_SPEC} />
);

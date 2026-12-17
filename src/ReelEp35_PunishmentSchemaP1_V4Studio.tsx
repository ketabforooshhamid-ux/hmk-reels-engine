import React from "react";
import { V4StudioTemplate } from "./templates/V4StudioTemplate";
import { V4StudioEpisodeSpec } from "./templates/types";
import envData from "../public/audio/ep35_env.json";

export const EP35_FPS = 30;
export const EP35_TOTAL_FRAMES = 1252; // 41.72s exact audio-synced

const AUDIO_ENVELOPE: number[] = Array.isArray(envData)
  ? envData
  : ((envData as { rms?: number[] }).rms ?? []);

/**
 * Ep35 — Punishment Schema (Part 1 — Aggressive Negative Hook + Matched SFX + Seamless Loop)
 *
 * voiceStatus: TEMPORARY_VOICE (base Charon pending external HMK_v3 RVC conversion).
 * Audio mastered to -13.5 LUFS with heartbeat, whoosh, tick, silence_drop & clarity_chime.
 */
export const EP35_SPEC: V4StudioEpisodeSpec = {
  id: "ep35-punishment-schema-p1-v4",
  track: "v4_studio",
  topicKey: "punishment_schema",
  companionSoloId: "ep36-punishment-schema-p2-clay",
  partNumber: 1,
  totalParts: 2,
  titleFa: "هر اشتباه، حکمِ اعدام نیست!",
  compositionId: "Reel-Ep35-PunishmentSchemaP1-V4Studio",
  audioFile: "", // muxed via ffmpeg post-render for headless sandbox stability
  durationSec: 41.72,
  fps: EP35_FPS,
  sceneSettingFa: "قسمت ۱ • تو خودت جلادِ خودتی!",
  bridgeBackFa: "ادامه در پیج • میدونی چرا به خودت دروغ میگی؟",
  ctaKeyword: "تنبیه",
  voiceStatus: "TEMPORARY_VOICE",
  shotSequence: [
    "WIDE_ASYMMETRIC",
    "NIGHT_PHONE_ROOM",
    "LOW_ANGLE_EXPANSION",
  ],
  sceneImages: [
    "assets/v4_scenes/ep35_s1_spill.jpg",
    "assets/v4_scenes/ep35_s2_night.jpg",
    "assets/v4_scenes/ep35_s3_cat_bridge.jpg",
  ],
  audioEnvelope: AUDIO_ENVELOPE,
  lines: [
    {
      index: 0,
      speaker: "narrator",
      display_fa: "راوی",
      emotion: "angry",
      text: "مثل کبک سرتو کردی زیر برف و داری به خودت دروغ می‌گی!",
      startSec: 0.0,
      endSec: 3.45,
      startFrame: 0,
      endFrame: 104,
    },
    {
      index: 1,
      speaker: "narrator",
      display_fa: "راوی",
      emotion: "clarity",
      text: "تو اسمِ مجازاتِ خودت و عزیزانت رو گذاشتی مسئولیت‌پذیری.",
      startSec: 3.6,
      endSec: 7.07,
      startFrame: 108,
      endFrame: 212,
    },
    {
      index: 2,
      speaker: "mina",
      display_fa: "مینا",
      emotion: "depressed",
      text: "ببخشید آرش، دستم خورد چای ریخت... الان سریع تمیزش می‌کنم.",
      startSec: 7.39,
      endSec: 11.75,
      startFrame: 222,
      endFrame: 353,
    },
    {
      index: 3,
      speaker: "arash",
      display_fa: "آرش",
      emotion: "angry",
      text: "آخه چرا هیچ‌وقت حواست نیست؟ همیشه باید این‌جوری خرابکاری کنی؟",
      startSec: 12.1,
      endSec: 17.2,
      startFrame: 363,
      endFrame: 516,
    },
    {
      index: 4,
      speaker: "mina",
      display_fa: "مینا",
      emotion: "depressed",
      text: "حق با توئه... من واقعاً لایقِ این نیستم که راحت بشینم. باید تاوانِ اشتباهمو بدم.",
      startSec: 17.55,
      endSec: 25.04,
      startFrame: 527,
      endFrame: 751,
    },
    {
      index: 5,
      speaker: "narrator",
      display_fa: "راوی",
      emotion: "clarity",
      text: "دیدین؟ یک فنجون چای ریخت، اما تو ذهنِ مینا حکمِ اعدام صادر شد.",
      startSec: 25.42,
      endSec: 30.35,
      startFrame: 763,
      endFrame: 911,
    },
    {
      index: 6,
      speaker: "narrator",
      display_fa: "راوی",
      emotion: "clarity",
      text: "این اسمش وجدان نیست، طرحواره تنبیه هست.",
      startSec: 30.55,
      endSec: 34.4,
      startFrame: 917,
      endFrame: 1032,
    },
    {
      index: 7,
      speaker: "narrator",
      display_fa: "راوی",
      emotion: "clarity",
      text: "بیا یه سر تو پیج تا قسمت بعدی رو ببینی... ولی اینارو ولش، می‌دونی تو یه دروغ‌گویی؟ چون—",
      startSec: 34.7,
      endSec: 41.72,
      startFrame: 1041,
      endFrame: 1252,
    },
  ],
};

export const ReelEp35_PunishmentSchemaP1_V4Studio: React.FC = () => (
  <V4StudioTemplate spec={EP35_SPEC} />
);

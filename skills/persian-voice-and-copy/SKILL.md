---
name: persian-voice-and-copy
description: Locked Persian copywriting, pronunciation, and Iapetus + HMK_v3 (-13.0 LUFS) voiceover rules for hamidhmk.ir Reels on branch lego-solo-story.
---

# Persian Voice & Copy (`lego-solo-story`)

> All legacy `Charon` and `-13.5 LUFS` instructions are retired. Use **`Iapetus` + `HMK_v3` at `-13.0 LUFS`**.

## 1. Narrator Identity & Voice Lock (`OWNER_VOICE`)
- **On-Screen Label:** Strictly **`حمید کتابفروش`** (never `راوی`).
- **TTS Engine:** Gemini TTS **`Iapetus`** ONLY (no `Charon`, `edge-tts`, or `gTTS`).
- **Diacritics Rule:** **Zero** full-text diacritics (harakat). Write natural, unvocalized Tehrani Persian.
- **Ambiguous Words:** Apply `scripts/pronunciation_map.json` (15 mapped words) prior to TTS synthesis.
- **Articulation Check:** Always verify crisp «بود» pronunciation (`[L-013]`).
- **Resilience:** Retry with API key rotation. CI secret: `GEMINI_API_KEY: ${{ secrets.GEMINI || secrets.GEMINI_API_KEY }}`.

## 2. Locked RVC & Mastering Specs
- Pre-gate: `agate=-38dB`, `-6dB`
- Local RVC: `downloads/rvc_model_v3/HMK_v3.pth` + `HMK_v3.index`
  - `rmvpe`, `pitch=0`, `index_rate=0.55`, `rms_mix_rate=0.72`, `protect=0.50`, CI chunk `20s`
- Tempo: `atempo=1.04`
- Post-gate: `-40dB`
- Studio EQ: `180Hz +2.5dB`, `420Hz -1.5dB`, `3200Hz +2.0dB`
- Loudness: **`loudnorm=I=-13.0:TP=-1.0:LRA=9`**

## 3. Dialogue Cast (No RVC, `-13.0 LUFS`)
- Mina: `Aoede`
- Arash: `Fenrir`
- Sara: `Kore`
- Critic: `Orus`
- Partner: `Puck`

## 4. Persian Copy Rules
- **Pacing:** `1.85–2.05` words/sec, `4–5` words/cue, `350–500ms` pauses, `32–38s` total.
- **Therapeutic Structure:** 1-Question Therapeutic Rescuer + seamless CTA-to-hook loop.
- **Banned Translation Calques (Never Use):**
  - `تعمیر کردن` / `تعمیرم کنه` / `تعمیرکار`
  - `فضا نگه داشتن`
  - `آگاهانه عمل کردن`
  - `به صورت مؤثر`

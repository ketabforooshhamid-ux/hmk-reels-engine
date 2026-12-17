---
name: persian-voice-and-copy
description: Locked voice identity mapping, mandatory HMK_v3 RVC release gate, zero-harakat rule, and natural Persian anti-translationese guardrail.
---

# Persian Voice Identity & Natural Copy Guardrail

## Locked Voice Mapping (`src/v4/config/voiceIdentity.ts`)
- **Cat / Narrator (`narrator`):** Gemini TTS `Charon` → **MANDATORY RVC `HMK_v3`** (`-13.5 LUFS`).
  - Raw `Charon` without RVC is **`TEMPORARY_VOICE`** and must NEVER be presented or released as Hamid's real voice.
- **Mina (`mina`):** Gemini TTS `Aoede` (`-13.0 LUFS`).
- **Arash (`arash`):** Gemini TTS `Fenrir` (`-13.0 LUFS`).
- **Zero Diacritics:** Never add Persian short vowels (harakat) to TTS scripts (`allowHarakat: false`).

## Banned Translationese (Calques)
Never use literal English-to-Persian translations in dialogue, narration, cards, or captions:

- ❌ `تعمیر کردن` / `تعمیرم کنه` / `تعمیرکار` (for humans/feelings) → ✅ `روبه‌راه کردن`, `نسخه پیچیدن`, `جمع‌وجور کردن قضیه`, `راه‌حل‌فروش`
- ❌ `فضا نگه داشتن` (*holding space*) → ✅ `کنارش موندن و شنیدن`, `بدون قضاوت گوش دادن`
- ❌ `آگاهانه عمل کردن` (*be mindful*) → ✅ `حواست باشه`, `با دقت ببینی`, `قبلش یه مکث کنی`
- ❌ `به صورت مؤثر` (*effectively*) → ✅ `واقعاً`, `طوری که جواب بده`

# HMK Reels — Hard Audio Fallback Policy

1. **Primary Voice (Required Target):** Hamid's cloned voice via **RVC `HMK_v3`** (`mix.wav` / RVC processed from `Gemini TTS Iapetus`, unvocalized Tehrani Persian, zero diacritics).
2. **Fallback Voice (When RVC/Recording Is Unavailable):** **Clean Google / Gemini TTS (`Iapetus`)** directly — normalized to **`-13.0 LUFS`**, `48kHz`, stereo AAC `160k`.
3. **Hard Ban:** **NEVER** generate or upload synthetic noise, white-noise wind/breeze, buzzing, or raw synthesized hum as an audio substitute on Instagram Reels. If neither RVC nor Google TTS audio is supplied, the workflow **must fail fast** before publishing.
4. **Active Branches on `hmk-reels-engine`:** Strictly `main` and `ig-hamidhmk.ir`. All legacy/test branches are archived in `ketabforooshhamid-ux/hmk-reels-archive-old-versions-and-tests`.

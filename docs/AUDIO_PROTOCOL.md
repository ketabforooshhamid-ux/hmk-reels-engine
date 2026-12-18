# Audio & Voice Protocol (`lego-solo-story` — Locked)

> Replaces all legacy `Charon` / `-13.5 LUFS` instructions. `Iapetus` + `HMK_v3` at `-13.0 LUFS` is the single locked `OWNER_VOICE` standard.

## 1. Owner Voice (`OWNER_VOICE` — Label: `حمید کتابفروش`)
- **Never** label the narrator as `راوی`. Always display **`حمید کتابفروش`**.
- **TTS Model:** Gemini TTS **`Iapetus`** ONLY (no `Charon`, `edge-tts`, or `gTTS`).
- **Text Prep:** Zero full-text diacritics (natural unvocalized Tehrani Persian). Apply `scripts/pronunciation_map.json` (15 ambiguous words) before synthesis.
- **Reliability:** Automatic retry with API key rotation. CI secret mapping: `GEMINI_API_KEY: ${{ secrets.GEMINI || secrets.GEMINI_API_KEY }}`.

## 2. Locked RVC & Mastering Pipeline
1. **Pre-Gate:** `agate=-38dB`, `-6dB` cleanup.
2. **Local RVC (`HMK_v3`):**
   - Model: `downloads/rvc_model_v3/HMK_v3.pth`
   - Index: `downloads/rvc_model_v3/HMK_v3.index`
   - Method: `rmvpe`
   - `pitch`: `0`
   - `index_rate`: `0.55`
   - `rms_mix_rate`: `0.72`
   - `protect`: `0.50`
   - CI chunk size: `20s`
3. **Tempo:** `atempo=1.04`
4. **Post-Gate:** `-40dB`
5. **Studio Mic EQ:** `180Hz +2.5dB`, `420Hz -1.5dB`, `3200Hz +2.0dB`
6. **Loudness Normalization:** `loudnorm=I=-13.0:TP=-1.0:LRA=9`

## 3. Dialogue Cast (`content/VOICE_CAST.json` v1.2 — No RVC, `-13.0 LUFS`)
- **Mina:** `Aoede`
- **Arash:** `Fenrir`
- **Sara:** `Kore`
- **Critic:** `Orus`
- **Partner:** `Puck`

## 4. Speech Quality, SFX & Muxing
- **Articulation:** Verify crisp pronunciation of «بود» (`[L-013]`).
- **Pacing:** `1.85–2.05` words/sec, `4–5` words/cue, `350–500ms` breathing pauses.
- **BGM & SFX:** `cueIndex`-anchored (zero lag), `-29dB` bed, `58–115 BPM`, `0.25–0.40s` `silence_drop` before key insight, `-5dB` smart ducking.
- **Muxing:** Render video **muted** in Remotion; mux externally with `ffmpeg -shortest -movflags +faststart`, final file **`< 7 MB`**.

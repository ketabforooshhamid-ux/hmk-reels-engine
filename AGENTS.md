# HMK Agent Entry Contract

This repository is stateless by design. Never assume conversation memory contains the production contract.

Before any planning, code change, render, or publish action, read:
1. `BOOT_AND_HANDOFF.md`
2. `DIRECTOR_PROTOCOL.md`
3. `docs/AUDIO_PROTOCOL.md`
4. `content/VOICE_CAST.json`
5. `src/shared/brandTokens.ts` and `src/shared/characterDNA.ts`

## User command routing
- `ادمک: <موضوع>` → exactly one Adamak V3+V4 video.
- `برتر: <موضوع>` → exactly two complementary BarterMotion V4 videos.
- `هر دو: <موضوع>` → one Adamak V3+V4 + exactly two BarterMotion V4 videos.
- Topic without a style prefix defaults to `both`.
- In `content/QUEUE.json`, encode these as `style_mode: "adamak" | "bartermotion" | "both"`.

## Non-negotiable separation
- Adamak: original V3 `HmkActorRigV2` silhouette/heart/compass/acting + V4 Studio stage/palette/typography/cards. One narrator only. Gemini Charon → RVC HMK_v3. No character dialogue or second voice.
- BarterMotion: separate V4 Studio storytelling track with exactly two visibly animated characters plus narrator voiceover. The two characters use native Gemini voices; narrator remains Charon → RVC HMK_v3.
- Never replace one track with the other's template. Never merge their styles into a hybrid multi-voice Adamak.

## Fail-closed and publishing
- Missing Gemini key, Charon, RVC runtime, HMK_v3 .pth, HMK_v3 .index, fonts, source text, cue/timeline, scientific evidence, template, or QA signal = BLOCKED. Do not substitute or continue.
- Every output must have `trial_reel: true`. Instagram calls must always use `--trial`; normal Reel publishing and automatic promotion are forbidden.
- Do not merge to `main`, change the published legacy versions, or overwrite archived work without explicit owner authorization.
- Report actual test results and exact commit IDs. Never report a test as PASS unless it ran.

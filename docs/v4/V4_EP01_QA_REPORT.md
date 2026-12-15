# HMK V4 Prototype Ep01 — Build, Render & QA Report

- **Branch:** `feat/hmk-v4-studio-pipeline`
- **Composition:** `HmkV4-Ep01-Prototype` (`1080x1920`, `30fps`, `1080` frames / `36.0s`)
- **Entry Point:** `src/v4/index.ts` -> `src/v4/RootV4.tsx` -> `src/v4/episodes/ep01/HmkV4Ep01.tsx`

## Test & Verification Results
| Check | Command | Result | Notes |
| --- | --- | --- | --- |
| V4 TypeScript Strict Check | `npx tsc --noEmit --skipLibCheck ... src/v4/index.ts` | **PASS** | 0 errors in V4 code |
| V4 Remotion Webpack Bundle | `npx remotion bundle src/v4/index.ts --out-dir /tmp/v4_bundle` | **PASS** | Cleanly bundled to `/tmp/v4_bundle` |
| V4 Multi-Track Audio Pipeline | `python3 scripts/v4_audio_pipeline.py ...` | **PASS (with audio blockers)** | Generated 4 separate stems + `-14 LUFS` mix (`v4_ep01_mix.wav`) |
| Repo-wide `npm run build` | `npm run build` (`tsc --noEmit`) | **FAIL (pre-existing V3)** | Fails on pre-existing malformed `src/ep14_people_pleasing_env.json` (not modified per V4 safety rules) |
| Remotion MP4 Render | `npx remotion render src/v4/index.ts HmkV4-Ep01-Prototype ...` | **BLOCKED (Sandbox Browser)** | `ERR_BLOCKED_BY_ADMINISTRATOR at http://localhost:3000/index.html` on local Chrome/Chromium; `ECONNRESET` downloading Remotion Headless Shell |
| Contact Sheet & IG Transcode | `ffmpeg ...` | **BLOCKED** | Depends on rendered MP4 |
| Instagram Trial Reel Publish | `scripts/ig_publish.py` | **NOT EXECUTED** | Blocked by missing rendered MP4, missing owner/Gemini audio tracks, and V4 no-publish safety boundary |

## Remaining Blockers
1. **Sandbox Browser Policy (`ERR_BLOCKED_BY_ADMINISTRATOR`):** Local Chrome/Chromium in this VM blocks `http://localhost:3000`, preventing `npx remotion render` from rendering frames in this environment. Must be rendered on a runner/machine where Remotion's headless browser can access `localhost` (e.g., GitHub Actions or owner's local machine).
2. **Owner-Provided Narration Recording:** `public/audio/v4_ep01_owner_narration.wav` was not provided; `v4_ep01_track_01_narration.wav` is a silent placeholder (owner narration was never substituted without generic TTS).
3. **`GEMINI_API_KEY` Missing:** Required to synthesize Mina (`gemini-3.8-flash-tts`, `Kore`) and Arash (`gemini-3.8-flash-tts`, `Fenrir`) dialogue stems.

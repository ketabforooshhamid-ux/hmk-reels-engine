# HMK V4 — 4-Stage Resumable Anti-Rate-Limit Pipeline

Instead of running scenario, TTS, render, and Instagram publish inside one fragile step, every episode progresses through 4 checkpointed states in `queue/keywords.json`:

`pending` → `script_ready` → `voice_ready` → `render_ready` → `published`

| Stage | Goal | Typical Time | Rate-Limit Guard | Failure Recovery |
| --- | --- | --- | --- | --- |
| **1. Scenario** | Generate validated `episode_spec.json` (zero forbidden words, zero diacritics) | `~10 sec` | Batch max 1–2 items/run, JSON-only output | Retries only Stage 1; zero render waste |
| **2. Voice** | Primary: RVC `HMK_v3` → Fallback: clean **Google/Gemini TTS (`Iapetus`)** at `-13 LUFS` (NO synthetic noise) | `~20–40 sec` | Exponential backoff on 429; cached audio artifact | Resumes from `script_ready` without re-scripting |
| **3. Render** | Fast isolated 2D V4 Remotion render (`src/v4/index.ts`, `--concurrency=4`, `< 5 MB` MP4) | `~2.5 min` | Single `concurrency` group (never double-renders) | Resumes from `voice_ready` |
| **4. Publish** | Upload **1** `render_ready` Trial Reel (`share_to_feed=false`) every 4 hours | `~45 sec` | 6 posts/24h (well below Meta limits); idempotent permalink lock | Retries only publish; never duplicates posts |

**Why this fits a 4-hour cadence:** Total active compute per Reel is under **4 minutes**, leaving **>3h 55m** buffer per slot for retries, backoff, or manual review without hitting Gemini, GitHub Actions, or Instagram limits.

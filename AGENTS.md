# HMK Reels Engine — Stateless Agent Entrypoint

> **ACTIVE BRANCH:** `feat/hmk-v3-plus-v4` (MAIN & ONLY active branch).
> Legacy templates (`SoloV34Template.tsx`, `StoryV4Template.tsx`) and older branches are **archived & read-only**.

## Mandatory Reading Order (Zero-Memory Agents)

Before scripting, designing, rendering, or publishing any Reel, read these files in order:

1. `docs/STATELESS_ENGINE_BIBLE.md` — Locked Method 1 + Hybrid I2V architecture, unified Cat Identity ID, IG/YT safe zones, Trial Reel API recipe.
2. `skills/hmk-reels-director/SKILL.md` — 6-stage production workflow, two-track system (`SoloClayV4Template` + `V4StudioTemplate`), dynamic motion rules.
3. `skills/dopamine-story-retention/SKILL.md` — Illusion-of-Story pacing (3–7s eye/ear resets), matched SFX, aggressive negative opening/cover hooks, and seamless hook-loop ending.
4. `skills/persian-voice-and-copy/SKILL.md` — Locked voice mapping (`narrator`: `Charon` -> mandatory RVC `HMK_v3`, `mina`: `Aoede`, `arash`: `Fenrir`), zero harakat, and banned translationese calques.
5. `skills/design-taste-guardrail/SKILL.md` — Anti-slop layout, safe-zone, typography, and motion craft gates.
6. `graphify/INDEX.md` — Auto-generated Obsidian/`ommirout`-compatible knowledge graph linking every episode, template, config, skill, and doc.

## One-Command Sync & Verification

Whenever ANY file changes, run:

```bash
npm run sync:all
```

This runs:
- `node scripts/sync_graphify.mjs` — Rebuilds `graphify/GRAPH.json` + `graphify/INDEX.md` and fails on banned Persian calques in active Ep30+ episodes.
- `npm run build` (`tsc --noEmit`) — Verifies zero TypeScript errors.

GitHub Actions (`.github/workflows/sync-and-graphify.yml`) also runs this automatically on every push to `feat/hmk-v3-plus-v4`.

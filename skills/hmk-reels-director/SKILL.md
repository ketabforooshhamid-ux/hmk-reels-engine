---
name: hmk-reels-director
description: Direct, design, script, voice, and render vertical Instagram Reels (1080x1920, 30fps, RTL Persian) for hamidhmk.ir using the locked feat/hmk-v3-plus-v4 two-track stop-motion clay architecture (SoloClayV4Template + V4StudioTemplate Method 1 / Hybrid I2V) with Dopamine-Story 3–7s retention pacing.
---

# HMK Reels Director (Canonical V4 — Locked)

## Two-Track System
1. **سولو (`src/templates/SoloClayV4Template.tsx`, Default):** Upright matte slate-blue polymer clay cat speaking directly to the viewer (psychology breakdown, symmetric comparison cards, 3 signs, 1-question rescuer).
2. **داستان (`src/templates/V4StudioTemplate.tsx`, Opt-In):** Full-frame `9:16` stop-motion clay & knitted-wool scenes (`sceneImages[]` or animated I2V MP4 clips in `sceneVideos[]`). Zero SVG characters. The cat is ALWAYS a natural-sized, passive four-legged house cat silently witnessing Mina & Arash.

## Unified Cat Visual Identity ID
- Matte slate-blue Russian-Blue/British-Shorthair polymer clay fur with subtle fingerprints.
- Glossy green-amber glass eyes, pink-gray nose, delicate whiskers.
- Chunky terracotta-rust hand-knitted scarf with embossed **golden heart charm**.

## Dopamine-Story Pacing & Loop Law (See `skills/dopamine-story-retention/SKILL.md`)
- **3–7s Attention Resets:** Every 3–7 seconds trigger an eye reset (cut/pop/card focus/reaction) OR an ear reset (matched SFX/silence drop).
- **Aggressive Opening & Cover Hook:** Lead with sharp negative/pattern-interrupt wording (zero warm-up fluff). Match cover copy to the hook's edge.
- **Seamless Negative-Hook Loop:** After inviting viewers to check the page for Part 2, pivot directly into the opening hook sentence so `end -> 0.0s` loops seamlessly (*«بیا یه سر تو پیج تا قسمت بعدی رو ببینی… ولی اینارو ولش، می‌دونی تو یه دروغ‌گویی؟ چون—»* → *«مثل کبک سرتو کردی زیر برف و داری به خودت دروغ می‌گی!»*).

## 6-Stage Execution Gate
1. **Script & Storyboard:** Spoken Tehrani Persian, zero harakat, zero banned calques (see `skills/persian-voice-and-copy/SKILL.md`), zero internal engine labels on viewer frames.
2. **Voice, SFX & RVC Gate:** Generate base voices (`Charon`/`Aoede`/`Fenrir`), run mandatory `HMK_v3` RVC on `narrator` (`OWNER_VOICE`), layer matched SFX, master to `-13.5 LUFS`, extract 30fps RMS envelope JSON.
3. **Visuals / Hybrid I2V Clips:** Generate clean `9:16` stop-motion keyframes with calm top `28–30%` headroom and bottom `25%` clear floor. Optionally animate keyframes into muted MP4 clips (`sceneVideos[]`).
4. **Cue-Anchored TSX:** Never hardcode guessed frames; derive cues from final audio envelope.
5. **QA & Graphify Sync:** Run `npm run sync:all` and inspect rendered `npx remotion still` frames for zero face overlap and IG/YT safe zones.
6. **Render, Mux & Trial Reel Publish:** Render video-only (`audioFile: ""`), mux mastered WAV with `ffmpeg`, upload `< 7 MB` MP4, publish strictly as **Trial Reel** (`share_to_feed: false`, `trial_params: {"graduation_strategy": "MANUAL"}`), and verify `is_shared_to_feed: false`.

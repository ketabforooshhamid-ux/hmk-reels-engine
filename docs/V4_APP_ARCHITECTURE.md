# HMK Reels Engine — V4 App Architecture

`hmk-reels-engine` is a **template + JSON** 2D editorial Reels application built for `hamidhmk.ir`.

## Core Directories (V4 App)
- `src/v4/schema.ts`: Strict TypeScript schema for JSON-driven episodes (`EpisodeV4`, `ShotV4`, camera angles, acting poses, visual props, and `trialParams`).
- `src/v4/RiggedHeroV4.tsx`: Articulated forward-kinematics (FK) 2D skeletal rig with locked cast identity:
  - **Hero (`variant="hero"`)**: Man (navy editorial coat, short beard shadow, golden heart brand spotlight).
  - **Partner (`variant="partner"`)**: Woman (rose-burgundy editorial coat, flowing dark chestnut hair with follow-through sway, subtle pearl earrings).
- `src/v4/StoryTemplateV4.tsx`: Single reusable template rendering 6 camera angles (`closeup`, `wide`, `two_shot`, `top_down`, `side_split`, `over_shoulder`), concrete story props, 2–4 word bottom captions, and clean end CTA strictly after the story ends.
- `src/v4/brain/`: Locked storytelling-first rules (`story_patterns.json`, `hamid_voice_lexicon.json`).
- `episodes/`: Episode data as pure JSON files (e.g., `kw-003-stonewalling.json`).
- `scripts/qa_gate_v4.py`: Real QA gate validating JSON rules, forbidden words, hero framing (`>= 45%`, opening hook `>= 65%`), pacing (`<= 3.5s` avg shot), and rendered MP4 via `ffprobe`.
- `scripts/publish_trial_reel.py`: True Instagram Trial Reels publisher enforcing `trial_params: {"graduation_strategy": "MANUAL"}`.

## Verified Production Pipeline
1. **Voiceover**: Native `Iapetus` (`fa-IR`, zero diacritics, unvocalized colloquial Tehrani Persian) → `RVC HMK_v3` via `.github/workflows/hmk-rvc-single.yml` (~1m 54s).
2. **Render**: `HmkV4-StoryTemplate` via `.github/workflows/hmk-v4-editorial.yml` (~2m on GitHub CPU, `1080×1920`, `H.264`).
3. **QA Gate**: `python3 scripts/qa_gate_v4.py episodes/<ep>.json <out>.mp4` + keyframe inspection.
4. **Publish**: True Trial Reel (`trial_params: {"graduation_strategy": "MANUAL"}`). Never rely on `share_to_feed: false` alone.

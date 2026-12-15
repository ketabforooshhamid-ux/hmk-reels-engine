# HMK V4 Studio Pipeline — Technical, Visual & Design Roadmap

نقشه راه مصوب برای توسعه و ارتقای موتور ریلز `hmk-reels-engine` (شاخه `feat/hmk-v4-studio-pipeline`) هم‌راستا با استانداردهای `hmk-reels-director`، `design-taste-frontend`، `motion-graphics` و `cinematic-camera`.

| Phase | Timeframe | Core Focus | Concrete Deliverable |
| :--- | :--- | :--- | :--- |
| **Phase 1** | Week 1 (Immediate) | Audio-First Timing & Lip-Sync | Owner/RVC `HMK_v3` narration, `silencedetect`-locked `config.ts`, real `audioEnergy` lip-sync, `-12.5 LUFS` + subtle SFX |
| **Phase 2** | Weeks 2–3 | Characters, Locations & Camera | 3 new `V4Backgrounds` scenes, reactive `V4CharacterPose` body language, unified `cinematic-camera` parallax world |
| **Phase 3** | Week 4 | Reels Hook & CI Automation | `HAMIDHMK.IR` 1.2s hook + CTA loop, automated QA gate in `render-v4.yml`, auto audio-mux `< 7 MB` in CI |
| **Phase 4** | Month 2+ | Scale & Data Feedback | Reusable episode templates + 48–72h Trial Reel retention/reach optimization loop |

---

## Phase 1 — Audio-First Foundation & Real Lip-Sync (Week 1)
1. **Audio-First Timeline Lock:** Generate dialogue/narration audio first, extract exact speech onset/offset timestamps via `ffmpeg silencedetect`, and generate `config.ts` directly from those timestamps (eliminating high `atempo` speedups).
2. **Real `audioEnergy` Lip-Sync:** Export a 30fps amplitude envelope JSON from the mastered audio track and feed it to `V4CharacterMina` and `V4CharacterArash` instead of `Math.sin(frame)`.
3. **Brand Voice & Sound Design:** Route narrator audio through `owner_recording` or `HMK_v3` RVC, add subtle ambient room/café bed and transition SFX, and master at `-12.5 LUFS`.

## Phase 2 — Visual, Character & Camera Upgrade (Weeks 2–3)
1. **Expand `V4Backgrounds` Scene Library:** Add 3 distinct environments alongside the sunlit café:
   - Nighttime phone-lit room (for texting/ghosting/anxious waiting beats)
   - Living room / couch conversation (for intimate/avoidant withdrawal beats)
   - Car interior / evening commute (for internal monologue beats)
2. **Expressive Body Language (`V4CharacterPose`):** Add reactive poses (curled shoulders, averted gaze, phone-checking, head turns across front and 3/4 views with strict two-eye perspective geometry).
3. **Continuous Camera Rig (`cinematic-camera`):** Replace hard scene resets with a shared world canvas (`World Canvas`) featuring subtle foreground/midground/background parallax and zero flat gradient orbs.

## Phase 3 — Reels Retention Mechanics & CI Automation (Week 4)
1. **1.2s Hook & Seamless CTA Loop:** Standardize the `HAMIDHMK.IR` visual+sonic opening stamp, immediate visual/text tension in the first 1.5s, and seamless closing CTA looping back into frame 0.
2. **Automated V4 QA Gate:** Add an automated check in `.github/workflows/render-v4.yml` validating Instagram safe zones (`top >= 190px`, `bottom <= 1560px`), subtitle legibility, and keyframe stills before artifact upload.
3. **End-to-End CI Audio Mux & Compression:** Support bundling mastered audio and `< 7 MB` H.264/AAC compression directly inside the GitHub Actions workflow.

## Phase 4 — Templates & Trial Reel Data Loop (Month 2+)
1. **Reusable Episode Archetypes:** Standardize templates for 2-character dialogue, internal monologue, chat/texting drama, and clinical reframe episodes.
2. **48–72h Trial Reel Feedback Loop:** Review non-follower views, average watch time, shares, and saves on published Trial Reels to calibrate hooks, palettes, and pacing for upcoming episodes.

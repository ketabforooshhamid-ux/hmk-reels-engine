# HMK V3+V4 Repair Audit

**Repair branch:** `fix/hmk-v3-plus-v4-verified-pipeline`  
**Base commit:** `b01bbb799626ab32e2bc50470205bcc46c63ae49`  
**Audit date:** 2026-12-16  
**Merge status:** NOT MERGED  
**Publishing status:** test dispatches use `publish=false`; no normal Reel publishing.

## 1. Verified baseline defects

### 1.1 Adamak visual track was routed to the wrong actor system
The inspected V4 trial artifact from the prior `render-v34-trial` workflow showed the illustrated V4 human actor, while the required Adamak contract is the original V3 silhouette actor. The active `SoloV34Template` also used `HmkStylizedActorV34` rather than the preserved V3 rig. The dynamic Story template separately used only a circle and a speaker initial, not acting characters.

**Correction:** `SoloV34Template` now composes `HmkActorRigV2` inside `HmkStageV34`. V3 actor geometry, heart, compass and acting remain the actor layer; the V4 Studio stage, palette, typography and editorial cards are the surrounding visual layer. The Solo template has one `<Audio>` stream only. `StoryV4Template` now renders two `HmkStylizedActorV34` actors with separate character accents, active-speaker emphasis and per-character audio envelopes; the narrator remains voiceover.

### 1.2 Actual V3 voice chain was present, but the new queue did not enforce it completely
The earlier successful workflow logs explicitly showed Gemini Charon synthesis, the HMK_v3 model and retrieval index, and the locked RVC parameters:
- index rate: 0.58
- RMS mix: 0.68
- protect: 0.46

The prior queue path used only the first Gemini key for planning, and the voice pipeline could proceed without a valid retrieval index.

**Corrections:** planner now rotates through active Gemini keys on quota/permission failure; voice conversion requires both HMK_v3 model and index and checks the produced RVC output. No Iapetus/edge-tts substitution is permitted in the manual workflow. Adamak is one continuous Charon → RVC HMK_v3 narrator file; BarterMotion remains a separate story track where native Gemini character voices are permitted.

### 1.3 Caption timing and density were inadequate
The previous queue divided total runtime equally between the model's cue count. A two-cue script therefore produced two long caption blocks and ignored detected pauses.

**Correction:** Adamak requires 10–16 short cues, each an exact ordered phrase from the spoken script. Timing is weighted by phrase length and snapped to detected silence boundaries where available. The generated audio envelope is checked against 30fps.

### 1.4 Fonts and visible internal labels were not locked across templates
The Story and shared-cover paths did not consistently inject local Vazirmatn CSS, and the narrator display label could expose internal wording.

**Correction:** local `HMK_V2_FONT_CSS` is loaded by both templates and the shared cover; the visible narrator name is `حمید`; the extra internal narrator label was removed. Public-facing generated text is blocked if it contains internal prompt/production labels.

### 1.5 The workflow did not have a complete generated-output gate
The queue render path lacked a single fail-closed contract for style, voice, source traceability, WAV format, loudness, MP4 dimensions/fps/duration, and visual QA frames.

**Correction:** added:
- `scripts/validate_boot_contract.py`
- `scripts/validate_generated_episode.py`
- `scripts/validate_generated_knowledge.mjs`
- Crossref DOI metadata verification and HMK knowledge-schema/source traceability
- real ebur128 integrated loudness and true-peak measurement
- MP4 checks for audio/video streams, 1080×1920, 30fps, duration and file size
- five QA frames per rendered video
- Trial-only job flags and `ig_publish.py --trial`

## 2. Locked user-facing command contract

| Command | Required output |
|---|---|
| `ادمک: <موضوع>` | One Adamak V3+V4 video |
| `برتر: <موضوع>` | Exactly two complementary BarterMotion V4 videos |
| `هر دو: <موضوع>` or topic only | One Adamak + exactly two BarterMotion videos |

The command mapping is stored in `AGENTS.md`, `.github/copilot-instructions.md`, `BOOT_AND_HANDOFF.md`, `DIRECTOR_PROTOCOL.md`, and `README.md`. The boot contract requires agents to read the files; it does not rely on conversational memory.

## 3. Real workflow tests

| Run | Commit | Result | Verified finding |
|---|---|---|---|
| #10 / `49758381435` | `7ae5296b1b616c16fbad4bb4e94b11144ff5ee32` | FAIL at render | Planner, Charon/RVC synthesis, asset checks and TypeScript passed; render exposed an unregistered actor emotion in the V4 atmosphere map. |
| #11 / `49760719624` | `43030e042b6a4ee0f555e7b9c56aa86db02a94e3` | BLOCKED at boot gate | The boot validator compared the word Trial case-sensitively; corrected to case-insensitive routing validation. |
| #12 / `49761049676` | `b34d585dcdde1863c6ba22cb3f709303272aa62e` | FAIL at syntax/regression preflight | Boot, RVC model/index, Gemini Charon preflight and fonts passed. `validate_knowledge.mjs` passed. `validate_qa.mjs` failed because its positive fixture omitted `voiceIdentityStatus`, so the correct fail-closed default `TEMPORARY_VOICE` capped Audio & Captions at 50. |\n| #13 / `49762183996` | `94ebb6c2dd9e210badfc798e8dc65507ec689768` | CANCELLED | Cancelled after later commits added cue-linked enumeration and the two-actor BarterMotion template; it was stale and not used for acceptance. |\n| #14 / `49762255780` | `94ebb6c2dd9e210badfc798e8dc65507ec689768` | FAIL during Gemini planner call | Boot, RVC model/index, Charon preflight, fonts, Python/Node syntax, knowledge regression and six-axis QA passed. The planner request timed out at 90 seconds; `TimeoutError` was not caught. Added bounded timeout handling and model/key rotation; no voice fallback was used. |

A failure is recorded as a failure; no failed run is described as PASS. The QA engine was corrected so any axis below 85 blocks release; the positive unit fixture now explicitly supplies `OWNER_VOICE`, and a negative test verifies that `TEMPORARY_VOICE` is capped at 50 and blocks release.

## 4. Branch protection and preservation

At the time of this audit:
- `main` = `ec5b53f80d73724aceab4bd6ec30bcc53727de73`
- `feat/hmk-v3-plus-v4` = `b01bbb799626ab32e2bc50470205bcc46c63ae49`
- Repair work is isolated on `fix/hmk-v3-plus-v4-verified-pipeline`.

Neither `main` nor the original feature branch has been modified by this repair. Existing legacy episode files and prior branches are retained. No merge has been performed.

## 5. Remaining acceptance gates

1. Final workflow must pass boot, Python/Node syntax, RVC, Gemini, fonts, scientific knowledge/DOI traceability, generated-asset checks, TypeScript, rendering, ffprobe, ebur128 and five-frame visual sampling for each of the three outputs.
2. The three MP4s must be inspected as actual rendered files, not inferred from source code.
3. Voice identity and pronunciation still require owner listening; technical RVC execution and loudness do not prove subjective voice likeness.
4. Publication remains disabled during validation. If later published, every post must use Trial mode; normal publishing and automatic promotion remain prohibited.\n5. Final visual acceptance must confirm the three sign cards expand into the center during their own spoken cue windows and return to the grid; the two BarterMotion actors must be visible and animated.

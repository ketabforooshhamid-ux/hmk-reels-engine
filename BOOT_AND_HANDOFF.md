# Boot & Handoff Guide (`hamidhmk.ir` Reels Engine)

> **Purpose:** If a session hits a context/rate limit or a new AI resumes work, follow this exact boot sequence so **zero rules, visual standards, or memory** are lost. GitHub (`ketabforooshhamid-ux/hmk-reels-engine`, branch `main`) is the **Single Source of Truth**.

---

## 1. Mandatory Boot Sequence (Read in Exact Order)

Before proposing ideas, writing scripts, or editing code, the resuming AI **MUST** read these files from the repository in order:

1. **`BOOT_AND_HANDOFF.md`** (this file) — Entry point, state-color rules, and current status.
2. **`DIRECTOR_PROTOCOL.md`** — Mandatory Two-Stage `5-5-5 + 3-Camp` reasoning engine and production gates.
3. **`memory/GRAPH_INDEX.md`** — Knowledge graph linking brand rules, visual components, audio assets, and episodes.
4. **`memory/SELF_LEARNING.md`** — Chronological verified production lessons (`[L-001]` .. `[L-007]+`) to prevent repeating past bugs.
5. **Core Engine Files (`src/`):**
   - `src/HmkActorRigV2.tsx` (V2.3 sleek coatless actor + emotional palettes)
   - `src/HmkSceneStageV2.tsx` (V2.3 stage lighting, procedural compass, camera cuts)
   - `src/HmkCaptionTrack.tsx` (IG-safe Persian subtitles)
   - `src/HmkKineticTypeV2.tsx` (RTL-safe typography & lower thirds)

> **Memory Sync Rule:** Never leave decisions, state changes, or lessons only in chat memory. Always commit updates back to `memory/SELF_LEARNING.md`, `memory/GRAPH_INDEX.md`, and code in `ketabforooshhamid-ux/hmk-reels-engine` (`main`).

---

## 2. Non-Negotiable Visual & Actor Rules (V2.3)

### A. Emotional State & Color Mapping (STRICT)
Never improvise actor or stage colors. Use these exact states in `HmkActorRigV2.tsx` and `HmkSceneStageV2.tsx`:
- **`neutral` (Default):** **Empty black void (`#04060A`)** — minimal cool slate rim (`#64748B`), subtle silver heart (`#CBD5E1`, low glow). Default for calm/opening hooks unless depression is explicitly depicted.
- **`anxious`:** **Yellow / Amber (`#F59E0B` / `#FCD34D`)** — used **only** during anxiety (`اضطراب`).
- **`angry`:** **Red (`#DC2626` / `#FCA5A5`)** — used **only** during anger (`خشم`).
- **`depressed`:** **Deep Blue (`#2563EB` / `#60A5FA`)** — used **only** when depicting depression and deep sadness (`افسردگی و غم عمیق`).
- **`numb`:** **Frost Blue (`#0EA5E9` / `#93C5FD`)** — emotional detachment/numbness.
- **`explaining` / `clarity`:** **Warm Gold (`#F59E0B` -> `#FBBF24`)** — insight, reframing, and release.

### B. Silhouette, Framing & Safe Zones
- **Sleek Minimalist Actor:** **No bulky/triangular coat or clothing flaps.** Keep the expressive **luminous brow + eye-slit visor** head details.
- **Centering & Head Safety:** Center actor on `x = 540` (`HEART_CENTER_Y = 465` in `1080x1920`). Ensure `0–3.2s` opening zoom never crops the head.
- **60%+ Negative Space:** Dark void `#04060A` / `#070B14`; Single Focal Anchor on heart circle; sequential staggered prop reveal.
- **Literal Props + RTL HTML/Flex:** Render concrete physical mechanisms (e.g., animated spinning slot machine for variable reward) so the video passes the **90% Zero-Word Mute Test**. Use HTML/Flex (`dir="rtl"`) instead of cramped SVG `<text>` for Persian comparison cards.
- **IG-Safe Subtitles (`HmkCaptionTrack.tsx`):** Always mount from frame 1 synced to audio `silencedetect` (`fontSize: 48`, `fontWeight: 700`, `bottomOffsetPx: 410`, glassmorphic backdrop).

---

## 3. Reasoning & Execution Protocol

1. **Two-Stage `5-5-5 + 3-Camp` (Never Skip):**
   - **Stage A:** Run `5-5-5` + `3-Camp` to generate 3 distinct creative/technical candidates.
   - **Stage B:** Run `5-5-5` + `3-Camp` *again* to evaluate those 3 candidates and pick the strongest before coding/rendering.
2. **Remotion Render & Audio Muxing:**
   - Render video-only in Remotion (`npx remotion render src/index.ts <CompId> video.mp4 --concurrency=2 --log=error`) to avoid headless `<Audio>` fetch errors.
   - Voiceover: Google TTS (`Charon`) + RVC `HMK_v2` (Drive ID: `15JYDWCg-K73GltOugozpHOgfhC-XuPNB`) with `-38dB` noise gate, mastered to `-15 LUFS`.
   - Mux externally via `ffmpeg` and transcode an IG-ready MP4 (`libx264 -crf 24 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart`, `< 10 MB`).
3. **Instagram Publishing (Composio):**
   - Account: `hamidhmk.ir` (`ig_user_id: 39949602818018437`, toolkit account `instagram_matta-rubbed`).
   - Host IG MP4 on a direct-fetchable HTTPS URL (e.g., public Google Drive `uc?export=download&id=...` for files `< 25 MB`), create container via `INSTAGRAM_POST_IG_USER_MEDIA` (`media_type: "REELS"`), and publish via `INSTAGRAM_POST_IG_USER_MEDIA_PUBLISH` (`max_wait_seconds: 180`).

---

## 4. Current Project State (As of 2026-12-10)

- **Episode 1 (`src/ReelRumination60s.tsx`):** Published (1,401+ views; strong dark void + heart anchor).
- **Episode 2 (`src/ReelSabotageV2_60s.tsx`):** Published earlier (387 views; pre-V2.3 coat + missing subtitles; queued for V2.3 upgrade if Hamid requests).
- **Episode 3 (`src/ReelBreadcrumbingV22_60s.tsx`):** **Completed V2.3** (default `neutral` dark opening, `anxious` yellow, `angry` red, centered sleek actor, literal spinning slot machine + RTL cards, fixed captions) and **published to `@hamidhmk.ir`**.
- **Next Recommended Action:** Confirm Ep3 live post performance/caption on `@hamidhmk.ir`, sync `user:hmk-reels-director` skill references with V2.3 code, or start Episode 4 using Section 1 & 3 above.

# Raqib Logo (رقیب لوگو)

Standalone branch (`raqib-logo`) containing the **Raqib Logo** warm sunlit AngelCat Reels style and deterministic headless Chromium + `ffmpeg` renderer (reference episode: `ep29_internalized_shame`).

- `STYLE_PROFILE.md` — full visual, motion, typography, safe-zone, and audio specification
- `styleProfile.json` — machine-readable style tokens
- `render_video.py` — fast CDP JPEG frame renderer piped directly to `ffmpeg`
- `scene.html` — complete 1080×1920 Remotion-style HTML/SVG/CSS template (next commit)

This branch is intentionally isolated from `main`, `feat/hmk-v3-plus-v4`, and `lego-solo-story`.

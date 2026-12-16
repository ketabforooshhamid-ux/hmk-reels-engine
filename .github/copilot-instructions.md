# HMK Reels Engine — Copilot Instructions

Always read `/AGENTS.md`, `/BOOT_AND_HANDOFF.md`, `/DIRECTOR_PROTOCOL.md`, and `/docs/AUDIO_PROTOCOL.md` before making a plan or code change. This project does not rely on conversational memory.

Use the exact user command routing and production contracts in AGENTS.md. Keep Adamak V3+V4 and BarterMotion V4 as separate versioned tracks. Adamak is the original V3 silhouette with V4 Studio appearance and a single Charon→RVC HMK_v3 narrator; do not add character dialogue or a second voice. BarterMotion is the separate Studio story track.

Fail closed on missing inputs or QA failures. Every generated output is Trial-only; never publish a normal Reel or merge to main without explicit owner approval. Run real validation, render, ffprobe and visual-frame checks before reporting PASS.

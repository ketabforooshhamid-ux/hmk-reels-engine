# HMK Reels Engine

Autonomous vertical psychological video production for **hamidhmk.ir**.

## Start here
This repository is stateless by design. Agents must read:
- `AGENTS.md`
- `BOOT_AND_HANDOFF.md`
- `DIRECTOR_PROTOCOL.md`
- `docs/AUDIO_PROTOCOL.md`

## Style commands
| User command | Output |
|---|---|
| `ادمک: <موضوع>` | One Adamak V3+V4 video |
| `برتر: <موضوع>` | Two complementary BarterMotion V4 videos |
| `هر دو: <موضوع>` or topic only | One Adamak + two BarterMotion videos |

Queue equivalent: `style_mode: "adamak" | "bartermotion" | "both"`.

## Locked production contracts
- **Adamak V3+V4:** preserve the V3 `HmkActorRigV2` silhouette, heart, compass and acting; apply V4 Studio stage, palette, typography and editorial cards. Single narrator only: Gemini Charon → RVC HMK_v3.
- **BarterMotion V4:** separate Studio story template with two visibly animated characters plus narrator voiceover; character voices use native Gemini. Narrator remains Charon → RVC HMK_v3.
- Missing model/index/font/evidence/voice/asset/QA = BLOCKED. No silent fallback.
- All generated videos are Trial Reels only. No normal publishing or automatic promotion.

## Branch policy
Repair and beta work stays on its own feature branch. `main` and published legacy versions remain unchanged unless the owner explicitly authorizes a merge.

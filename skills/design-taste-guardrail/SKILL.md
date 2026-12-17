---
name: design-taste-guardrail
description: Anti-slop UI, typography, forbidden on-screen labels, safe-zone, and brand-signature guardrails for hamidhmk.ir Reels on branch lego-solo-story.
---

# Design Taste Guardrail (`lego-solo-story`)

Prevents visual clutter, broken Persian wrapping, forbidden meta labels, and performance regressions.

## 1. Forbidden On-Screen Labels (STRICT)
**Never** render any of the following strings anywhere on screen (titles, pills, subtitles, debug tags, or footers):
- `لگو` / `لوگو`
- `قسمت ۱` / `قسمت ۲` / `قسمت ۱ از ۲` (all episode-numbering badges are REMOVED)
- `راوی` (always use `حمید کتابفروش`)
- `استودیو V4` / `V4 STUDIO`
- `Solo Clay V4` / `سولو خمیری`

## 2. Brand Signature & Header
- Single subtle brand pill top-left: **`HAMIDHMK.IR`** with minimal golden heart SVG (`top: 56px, left: 60px`).
- Zero stacked pills, zero eyebrow clutter, zero competing headers.

## 3. Caption Typography & Safe Zones
- **Visibility:** Mandatory from **frame 1** (`[L-003]`).
- **Fonts:** `HmkFonts` / `VazirmatnLocal` (`48–52px`).
- **Layout Engine:** **`display: block`** (NEVER `display: flex` on RTL Persian text containers — prevents broken spacing/wrapping) with `textWrap: "balance"`.
- **Safe Margins:** `104px` left/right, `bottom >= 305px`, `right >= 120px`, top `28–30%` headroom.

## 4. Visual Restraint & Render Performance
- Warm sunlit studio palette (`#F3EBD9`–`#E0CFB4`) with crisp figure-ground contrast for golden (`#f4c045`) and cool-gray (`#6b7c88`) heart lights.
- Keep all 2D HUD overlays outside the 3D camera.
- Zero per-frame full-screen `backdropFilter: blur(...)`.
- QA gate requires **`>= 85/100`** and inspection of **`6+` `remotion still` frames**.

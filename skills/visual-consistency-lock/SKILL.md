---
name: visual-consistency-lock
description: Mandatory visual consistency, canonical character reference-sheet (image_references), warm cream-studio palette lock, and Instagram/YouTube safe-zone UI lock for all hamidhmk.ir reels.
---

# Visual Consistency Lock (Zero-Drift Standard)

This skill exists to prevent the #1 brand defect caught in our feed audit (Ep36 dark-night drift & Solo/Story cat mismatch).

## 1. Why Drift Happens (Root Causes — Banned Forever)
1. **Text-only image generation** without passing canonical character/scene reference images in `image_references`.
2. **Palette flipping** between warm cream plaster studio (`#EAE3D5`–`#F2ECE0`, seen in Ep33 & Ep35) and random dark charcoal kitchens (`#121518`, seen in Ep36).
3. **Hand-coding custom UI chrome** per episode instead of using the locked templates (`V4StudioTemplate.tsx` for Story, `SoloClayV4Template.tsx` for Solo).
4. **Solo vs. Story cat mismatch** (chibi nose-less bipedal mascot with brown paws in Ep34 vs. natural Russian-Blue clay cat with pink-gray nose and green-amber eyes in Ep33/Ep35).

## 2. Canonical Palette & Lighting Lock (NON-NEGOTIABLE)
- **Studio Backdrop:** Warm cream matte plaster (`#EAE3D5` to `#F2ECE0`), soft natural daylight from left window, gentle contact shadows.
- **Primary Wood/Props:** Warm oak/walnut wood furniture, ceramic tea mugs, woven rug hint.
- **Signature Accent:** Terracotta knit (`#C96846`) + Embossed Golden Heart (`#E6B84C`).
- **Strictly Banned:** Dark charcoal night backgrounds, heavy red screen vignettes, neon glows, random room changes across episodes.

## 3. Canonical Character Anchors (Pass in `image_references` EVERY Time!)
- **Master Story Reference:** `public/assets/v4_scenes/ep33_s1_entry.jpg` and `public/assets/v4_scenes/ep35_s1_spill.jpg`
- **Mina:** Cream chunky-knit wool sweater, terracotta knit headscarf/snood, dark clay bun, blue jeans, brown flats.
- **Arash:** Slate-blue chunky-knit cardigan, terracotta knit scarf, full neatly trimmed dark beard, dark charcoal trousers.
- **Unified Blue Cat (Story AND Solo):**
  - Matte slate-blue Russian-Blue polymer clay fur, glossy green-amber glass eyes, pink-gray nose, delicate whiskers, chunky terracotta knit scarf, embossed golden heart charm.
  - **Story Mode:** Natural-sized four-legged passive house cat silently watching.
  - **Solo Mode:** Must match the **exact same head, eyes, nose, whiskers, fur color, terracotta scarf, and heart charm** — never a nose-less chibi mascot with brown mittens.

## 4. Locked UI Chrome & Safe Zones
- **Brand pill (`hamidhmk.ir`):** Top-left ONLY (`top: 56px, left: 60px`). **NEVER top-right** (overlaps Instagram's `+` icon).
- **Right edge (`right >= 120px`):** Keep clear of Like / Comment / Repost / Share / Bookmark icons.
- **Bottom edge (`bottom >= 290px`):** Keep clear of avatar, handle, and caption preview.
- **Templates ONLY:**
  - Story episodes MUST use `V4StudioTemplate.tsx`.
  - Solo episodes MUST use `SoloClayV4Template.tsx`.
  - Zero ad-hoc UI wrappers inside individual episode `.tsx` files.

## 5. Zero AI Video Generation
- Do NOT use AI video generation tools for scenes (watermarks, drift, free-tier GIF fallbacks).
- Bring crisp static `9:16` stop-motion clay stills to life **100% inside Remotion code** (smooth push-in, audio-RMS breathing zoom, drifting warm dust motes, golden heart glow pulse, SFX-synced micro-shake, spring popups).

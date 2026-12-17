---
name: visual-consistency-lock
description: Enforce 100% code-driven 3D rig DNA, warm sunlit studio palette, dual-form cat, safe zones, and caption layout on branch lego-solo-story.
---

# Visual Consistency Lock (`lego-solo-story`)

Replaces all legacy AI-still / `image_references` / clay-V4 consistency rules. Every frame is generated deterministically in code with `@remotion/three` + `Three.js`.

## 1. Zero AI Image Rule
- Never generate per-episode AI images, AI videos, or pass `image_references`.
- All characters, props, lighting, and backgrounds are reusable procedural 3D components.

## 2. Locked Aesthetic & Studio DNA
- **Geometry:** Satin-matte ABS `RoundedBoxGeometry` (clean micro-bevels, zero raw sharp cubes, zero glossy plastic blowout).
- **Studio Palette:** Warm sunlit studio `#F3EBD9`–`#E0CFB4` with soft grounded shadows.
- **Heart Lights (Emotional Core):**
  - Calm / Regulated / Warm: `#f4c045`
  - Hurt / Dim / Low: `#6b7c88`
- **Bone Hierarchy (Human Characters):** `hipBone -> spineBone -> headBone`, `shoulderL/R` (smooth continuous animation, zero teleporting or robotic popping).

## 3. Shared Dual-Form Cat DNA
- **Story Mode (`quadruped_4_legs`):** Four-legged cat with natural, non-repetitive empathetic walk cycle moving toward the human character with the lowest chest heart-light.
- **Solo Mode (`bipedal_2_legs_angelic`):** Upright two-legged angelic cat with translucent golden wings.

## 4. Layout, HUD & Caption Lock
- **HUD Separation:** Place all 2D overlays/HUD outside the 3D camera transform.
- **Brand Pill:** `HAMIDHMK.IR` + minimal golden heart SVG at `top: 56px, left: 60px`.
- **Headroom:** Keep top `28–30%` clear of focal heads.
- **Captions:** Mandatory from frame 1 (`[L-003]`), `HmkFonts`/`VazirmatnLocal`, `48–52px`, **`display: block`** (never `flex` on Persian caption containers), `textWrap: "balance"`.
- **Safe Margins:** `left/right: 104px`, `bottom >= 305px`, `right >= 120px`.
- **Performance Guard:** Zero per-frame full-screen `backdropFilter: blur(...)`.

## 5. Verification Before Delivery
- Capture and inspect at least **`6` `remotion still` frames** covering hook, midpoint, emotional heart-light shift, cat movement, and CTA loop.
- Run style registry CI check.

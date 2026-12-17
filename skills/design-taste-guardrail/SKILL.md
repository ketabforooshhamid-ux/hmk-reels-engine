---
name: design-taste-guardrail
description: Anti-slop layout, safe-zone, typography, and motion craft guardrail for 1080x1920 vertical Persian psychology Reels.
---

# Design Taste & Anti-Slop Guardrail (9:16 Vertical Reels)

## Safe Zones (IG Reels & YT Shorts)
- **Top Headroom:** Keep top `28–30%` visually calm so callout pills (`topPx: 195`) never collide with characters' faces or heads.
- **Side Margins:** Equal `104px` left/right margins on `V4CaptionTrack.tsx` (`textWrap: "balance"`) to clear right-side action icons while remaining centered.
- **Bottom Margin:** Lift caption bar to `bottomOffsetPx: 305–310` and inset progress bar to `bottom: 24, left: 56, right: 56`.

## Zero Internal Labels on Viewer-Facing Frames
- Never display `"استودیو V4"`, `"V4 STUDIO"`, `"Solo Clay V4"`, or `"سولو خمیری"` in titles, pills, covers, or captions.
- Use only viewer-meaningful Persian titles (`قسمت ۱ از ۲`, `تلهٔ راه‌حل‌فروشی`).

## Dynamic Scale & Motion Restraint
- Follow *The Illusion of Life* restraint: silky `22`-frame cubic crossfades, slow-in/slow-out push-in (`1.0 -> 1.055`), zero sudden zooms or violent shakes.
- Make active popups unmistakably legible: Callout pills `40–42px` (`0.84 -> 1.09 -> 1.02`, breathing `±2.2%`), Captions `48–52px`, Solo comparison active card `1.085 ± 2.2%` vs inactive `0.93`.
- Always visually inspect `npx remotion still` frames at every scene boundary before publishing.

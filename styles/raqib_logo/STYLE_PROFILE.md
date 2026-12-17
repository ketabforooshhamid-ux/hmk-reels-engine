# Raqib Logo (رقیب لوگو) — Style Profile

A dedicated, standalone vertical Reels visual style for `@hamidhmk.ir` kept strictly separate from Style 1 (`HmkActorRigV2` / V3.2 dark-void) and `lego-solo-story`.

## Visual Identity
- **Backdrop:** Warm sunlit cream studio gradient (`#F7EFE0` → `#EADDC6` → `#D9C4A4`)
- **Primary Accent:** Terracotta `#C96846` (deep `#A54E31`)
- **Secondary / Emotional Heart:** Warm gold `#F4C045` ↔ muted slate `#6B7C88` during hurt/shame beats
- **Ink:** Espresso `#231A16` (soft `#5A493E`)
- **Cards:** Soft cream glass `rgba(255, 250, 240, 0.90)` with gentle terracotta border tint
- **Typography (Persian RTL):**
  - Display / Headings / Captions: `Noto Kufi Arabic` (weight `700`)
  - Supporting copy: `Noto Naskh Arabic` (weight `600`)

## 5-Layer Scene Stack (1080×1920 @ 30fps)
1. Sunlit volumetric diagonal window beams + warm halo spotlight
2. Arched studio alcove + floor plane + woven circular rug + floating golden dust motes
3. Hero SVG **AngelCat** (slate Russian Blue fur, knitted terracotta scarf, translucent wings, floating halo, audio-reactive chest heart, blinking eyes, reactive brows & mouth, gentle breathing squash-and-stretch)
4. 2D HUD outside camera zoom:
   - Top-left dark espresso brand pill (`HAMIDHMK.IR` + golden heart SVG at `top: 56px`, `left: 60px`)
   - Top-right topic pill (`top: 58px`, `right: 60px`)
   - Content zone strictly `top >= 195px` clearing the hero head
   - Bottom captions inside equal `104px` horizontal margins, `bottom: 305px` with word-level golden highlight
5. Subtle corner vignette + bottom progress bar (`#F4C045` → `#C96846`)

## Motion & Audio Rules
- **Curves:** `springPop` (damped overshoot), `easeOutCubic`, `easeInOutCubic`
- **Camera push:** Subtle `1.00 → 1.045` across the clip (HUD stays locked outside camera zoom)
- **Audio mastering:** `-13.0 LUFS / -1.0 dBTP`, `44100Hz` mono/stereo AAC `128k`
- **RMS envelope:** 30fps normalized amplitude drives breathing scale, head bob, scarf sway, mouth opening, and heart aura pulse
- **Forbidden on-screen labels:** `لگو`, `لوگو`, `قسمت ۱`, `قسمت ۲`, `راوی`, `استودیو V4`, `Solo Clay V4`

## How to Render Locally
```bash
# 1. Master audio & extract 30fps RMS envelope into audio_env.json
# 2. Run headless Chromium CDP JPEG renderer piped to ffmpeg
python3 styles/raqib_logo/render_video.py
```

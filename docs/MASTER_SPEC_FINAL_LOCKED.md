# HMK Reels Engine — Master Spec Final Locked (`lego-3d` V1.0)

> **وضعیت:** قفل‌شده با تأیید مالک (`2026-12-18`) — منبع واحد حقیقت برای ساخت و نگهداری موتور توسط GPT و همهٔ ایجنت‌ها.  
> **شاخهٔ فعالِ تولید:** `lego-solo-story` | **آپلود:** فقط **Trial Reel** (`is_shared_to_feed: false`, `graduation_strategy: MANUAL`).

---

## تصمیم‌های قفل‌شدهٔ مالک (غیرقابل تغییر بدون دستور مستقیم)
1. **موتور و استایل نهایی:** `lego-3d` (`@remotion/three`, بدون عکس AI در هر اپیزود) با الگوی `STORY -> SOLO (همان موضوع) -> موضوع بعدی`.
2. **تم و نورپردازی اصلی:** **تم گرم و روشنِ اتاق آفتاب‌گیر** (`#F3EBD9` تا `#E0CFB4`، چوب و نور پنجرهٔ گرم، سایه‌های تماسی شعاعی AO، ذرات نور معلق).
3. **نقشهٔ رنگ احساسات (بازگشت قفل‌شده به استاندارد V2.3):**
   - `anxious` (اضطراب / فشار): **زرد / کهربایی (`#F59E0B`)**
   - `angry` (خشم): **قرمز (`#DC2626`)**
   - `depressed` / `numb` (فقط غم عمیق / افسردگی واقعی): **آبی عمیق (`#2563EB`)**
   - `clarity` / `heard` (وضوح / شنیده‌شدن): **طلایی گرم (`#FBBF24` / `#f4c045`)**
   - `hurt` / `dim` (آسیب‌دیده / خاموش در `Story`): **خاکستری-آبی سرد (`#6b7c88`)**
4. **صدا و هویت گوینده:** `Gemini TTS Iapetus` (بدون اعراب کل متن + فقط `scripts/pronunciation_map.json` روی کلمات ابهام‌دار مثل `مغز` و چک تلفظ `بود`) → `RVC HMK_v3` (`rmvpe`, `pitch=0`, `index_rate=0.55`, `rms_mix_rate=0.72`, `protect=0.50`, `atempo=1.04`, `post-gate -40dB`, `loudnorm=I=-13.0:TP=-1.0:LRA=9`). لیبل روی صفحه فقط **`حمید کتابفروش`** (ممنوعیت مطلق: `راوی`، `لگو`، `لوگو`، `قسمت ۱`، `قسمت ۲`، `استودیو V4`).
5. **مرز انجماد شاخه‌ها:** هیچ شاخهٔ جدیدی برای تغییر سلیقه‌ای ساخته نمی‌شود. همهٔ شاخه‌های دیگر در `docs/LEGACY_ARCHIVE.md` به‌عنوان آرشیو `read-only` فریز شده‌اند.

---

## بخش ۱: ممیزی ۵-۵-۵ (واقعیت زندهٔ مخزن در ۲۰۲۶-۱۲-۱۸)
- **محور ۱ (معماری و شاخه‌ها):** ۱۶ شاخهٔ موازی و ۲۰ سند در `docs/`؛ ناهماهنگی بین `main` (`STYLE_PROFILE.md` V4 Obsidian و `TRIAL_COMPETITION_REGISTRY.json` قدیمی)، `feat/hmk-engine-style-organization` (مدل دوتایی `adamak-v3-v4` + `bartarmotion-v4-studio`) و `lego-solo-story` (جدیدترین Trialهای واقعی).
- **محور ۲ (هویت و زبان بصری):** دوگانگی رنگ `anxious` (زرد در `[L-007]/[L-009]` vs قرمز در `[L-010]/V4`)، حذف بی‌سروصدای `0–2.5s` امضای قطب‌نما، نبود `HmkGhostSilhouette` و `HmkTactileProps` در V4، و فقدان کاور ثابت گرید اینستاگرام.
- **محور ۳ (داستان‌گویی و ریتم):** کم‌رنگ‌شدن ماتریس V2.8 (`Mirror Confession`, `Sunk Cost + Zeigarnik`, `Fundamental Attribution Error`, `Peak-End Inversion`)، دورشدن از ریتم طلایی V3.2 (`32–38s`, `1.85–2.05 w/s`, `350–500ms` مکث واقعی)، و نیاز به `0–3.2s` خلوت با ۶۰٪ فضای منفی.
- **محور ۴ (صدا و اجرا):** جایگزینی `sfx_engine.py` (ضربان قلب `58–115 BPM` + `silence_drop` + `cueIndex ducking -5dB`) در بعضی اپیزودها، و تفاوت پرفورمنس در `backdropFilter: blur` فریم‌به‌فریم (`~35%` کندتر).
- **محور ۵ (داده و سنجش):** `ep21` (`main` V3.2) رکورددار فعلی ویو (**4,281**)، `ep29` (`v4-obsidian-cinematic`) **1,254**، `Lego-Story-01` **1,115** (۲ سیو)، و `Lego-Solo-01 V2` **889 ویو با 11 سیو** (بهترین سیگنال سیو). ۳ ریلز جدید (`Ep4 v1`, `Story-02`, `Ep4 v2`) در صف `pending`.

## بخش ۲: برنامه‌ریزی ۵-۵-۵ (ادغام میراث V1–V3.2 داخل `lego-3d`)
1. **هستهٔ ثابت و امضا:** `HAMIDHMK.IR` با آیکون قلب طلایی مینیمال در گوشهٔ امن بالا-چپ + الگوی کاور واحد برای گرید پیج + گیت اجباری `0–3.2s` خلوت + زیرنویس `display: block` در ناحیه امن پایین.
2. **ارتقای حرکتی و فیزیکی `lego-3d`:** پیاده‌سازی ۳ شکاف ثبت‌شده در `docs/LEARNING_LOG.md`: `orbit_dolly_with_rack_focus` (دوربین زنده به‌جای ثابت)، `rigid_body_bounce_with_bone_follow_through` (برخورد اشیا)، و `brick_slide_wipe` + مونتاژ کلمه کلیدی موضوع.
3. **بازگرداندن میراث روایی:** الزام انتخاب ۱–۲ مدل از ماتریس V2.8 + پایان با **یک سؤال درمانی کوتاه** + چرخهٔ اجباری `STORY -> SOLO` + ریتم `32–38s` (یا حداکثر `45–55s` فقط برای `STORY` دوشخصیتی).
4. **بازگرداندن مهندسی صدا و QA:** `sfx_engine.py` با لنگر `cueIndex` و `silence_drop`، پرهیز از `backdropFilter: blur` فریم‌به‌فریم، رندر تصویری-فقط (`--concurrency=2`) + mux خارجی `ffmpeg` و پاس‌کردن `qa_gate.py`.
5. **حاکمیت و لیگ یکپارچه:** یک رجیستری واحد (`memory/TRIAL_COMPETITION_REGISTRY.json` در `main` هماهنگ با `LEARNING_LOG.md`)؛ هیچ ترفیع یا تغییر استایل بدون نتیجهٔ **Trial Reel** در بازهٔ ۲۴ ساعته.

## بخش ۳: قرارداد اجرایی ۵-۵-۵ برای GPT (چک‌لیست پیاده‌سازی)
- **مرحله ۱ (قفل اسناد و آرشیو):** ثبت همین سند، فریز مستنداتی ۱۴ شاخهٔ غیرفعال در `docs/LEGACY_ARCHIVE.md` و یکسان‌سازی `memory/TRIAL_COMPETITION_REGISTRY.json` روی `main` (انجام‌شده).
- **مرحله ۲ (پلی‌فیکس رندر و پرفورمنس):** اطمینان از صفر بودن `backdropFilter: blur` فریم‌به‌فریم در کامپوننت‌های مشترک `HmkCaptionTrack.tsx` و لایه‌های `src/lego/`، و قفل `display: block` روی زیرنویس برای جلوگیری از شکستن ستون با `<em>`.
- **مرحله ۳ (ارتقای صحنهٔ `lego-3d`):** افزودن حرکت `orbit_dolly_with_rack_focus`، برخورد `rigid_body_bounce` روی پِراپ‌های استعاره‌ای و `brick_slide_wipe` با حفظ نور اتاق آفتاب‌گیر (`#F3EBD9`–`#E0CFB4`) و رنگ احساسات V2.3 (`anxious=#F59E0B`, `angry=#DC2626`).
- **مرحله ۴ (اتصال صدا و داستان):** اجرای اجباری `tts_gemini.py` (بدون اعراب + `pronunciation_map.json`) → `HMK_v3` → `sfx_engine.py --tsx-file` (با `silence_drop` و ضربان قلب) → چک تلفظ «بود».
- **مرحله ۵ (گیت QA و انتشار Trial):** اجرای `qa_gate.py` + `league.py` (`propose-topic` → `gate` → `register`) + انتشار صرفاً Trial Reel + ثبت آمار ۲۴ ساعته در `LEARNING_LOG.md` و `TRIAL_COMPETITION_REGISTRY.json`.

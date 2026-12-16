# HMK Motion-Graphics & Visual Style Profile — Adamak V3+V4 (`v34`)

پروفایل رسمی استایل **آدمک V3+V4 (`adamak-v3-v4` / `--style v34`)** برای کانال **@hamidhmk.ir** روی شاخه‌ی مستقل `feat/hmk-v3-plus-v4`.

## ۱. هویت بصری و ساختار صحنه (`src/v34/`)
- **شاخه‌ی مرجع:** `feat/hmk-v3-plus-v4`
- **ماژول‌های اختصاصی استایل:**
  - `src/v34/styleV34.ts` — پالت `V34_PALETTE` و اتمسفر احساسی `V34_EMOTION_ATMOSPHERE`
  - `src/v34/HmkStageV34.tsx` — صحنه‌ی کاغذیِ گرم و نورپردازی بافت‌دار
  - `src/v34/HmkStylizedActorV34.tsx` — کاراکتر آدمک استایلایزشده با جوهر قهوه‌ای و قلب طلایی/احساسی
  - `src/v34/PropsV34.tsx` — کارت‌های ادیتوریال و پراپ‌های صحنه (`V34EditorialPropsStage`)
- **کامپوننت‌های مشترک با تم `v34_editorial`:**
  - `<HmkBrandSignatureHook theme="v34_editorial" ... />`
  - `<HmkTherapeuticRescuer theme="v34_editorial" ... />`
  - `<HmkCaptionTrack theme="v34_editorial" ... />`

## ۲. پالت رنگی رسمی (`V34_PALETTE`)
| نقش رنگ | کد رنگ | کاربرد |
| :--- | :--- | :--- |
| `goldenCream` | `#FFF6DC` | پس‌زمینه‌ی گرم کاغذی |
| `warmHoney` | `#FBE192` | هاله‌ی ملایم و نور توضیح |
| `sunlitOchre` | `#F6C453` | قلب گرم و تاکید مثبت/وضوح |
| `espressoInk` | `#231A16` | خطوط اصلی، بدنه‌ی کاراکتر و تیتر |
| `espressoSoft` | `#3B2D26` | متن فرعی و جزئیات |
| `terracotta` | `#C86D51` | فشار روانی، اضطراب و نوار پیشرفت |
| `sageSlate` | `#4E6166` | مکث، فاصله‌گذاری و سوگواری/سکون |

## ۳. استاندارد صدا و زیرنویس
- **متن گفتار (TTS):** فارسی محاوره‌ای تهرانی **بدون هیچ‌گونه اعراب (حرکت‌گذاری)**.
- **موتور صدا:** Gemini TTS (`Iapetus` یا `Charon`) → تبدیل صدا با `HMK_v3` در `scripts/voiceover_pipeline.py` → افکت صوتی و میکس با `scripts/sfx_engine.py`.
- **خروجی نهایی:** ویدیوی عمودی `1080×1920` (۳۰ فریم بر ثانیه)، حجم زیر ۷ مگابایت، مناسب انتشار آزمایشی (Trial Reel) با راهبرد `MANUAL`.

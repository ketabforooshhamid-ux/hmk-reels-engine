# HMK 3.0 — Phase 0: Baseline Audit & Asset Preservation

**تاریخ ممیزی:** ۱۳ دسامبر ۲۰۲۶ (۲۲ آذر ۱۴۰۵)  
**مخزن هدف:** `ketabforooshhamid-ux/hmk-reels-engine` (شاخه مرجع: `main`)  
**وضعیت:** ممیزی کامل بدون هیچ‌گونه تغییر در کد اصلی یا انتشار خودکار

---

## ۱. خلاصه اجرایی (Executive Summary)

موتور فعلی `hmk-reels-engine` (نسخه `2.2.0` در `package.json`، استاندارد عملیاتی `V3.1`) یک پایپ‌لاین فعال و عملیاتی برای تولید ریلزهای عمودی روان‌شناختی (`1080x1920`، `30fps`، فارسی راست‌به‌چپ) است. رندر مرجع اپیزود `Reel-Ep14-PeoplePleasing-60s` بدون تغییر کد در **۲۴۹ ثانیه** با خروجی `9.8 MB` (پیش از فشرده‌سازی نهایی) و نتیجه QA مکانیکی **`PASS (16 cues, 0 warnings)`** با موفقیت انجام شد.

با این حال، ممیزی فنی نشان داد چند شکاف زیرساختی و ریسک مهم وجود دارد که پیش از اجرای فازهای ۱ تا ۶ باید مدیریت شوند:
1. ابزار `tsc` (`typescript`) در `package.json` نصب نیست و اجرای `npm run build` (`tsc --noEmit`) با خطای `tsc: not found` متوقف می‌شود.
2. محیط فعلی فاقد `.git` محلی است و ثبت تغییرات پیشین از طریق GitHub API انجام شده است؛ برای توسعه شاخه‌ای (ایجاد شاخه مستقل + PR + Rollback) باید مخزن به‌صورت کلون کامل یا شاخه‌سازی رسمی مدیریت شود.
3. فایل‌های صوتی (`.wav`)، خروجی‌های ویدئویی (`.mp4`) و مدل‌های RVC (`.pth`، `.index`) در `.gitignore` قرار دارند و بخشی از دارایی‌های تصویری/صوتی خارج از GitHub نگهداری می‌شوند.
4. در سیستم بازیگری فعلی (`HmkActorRigV2`)، حالت‌های رفتاری پیشرفته مثل تردید، انجماد هیجانی، تعامل دو شخصیت هماهنگ، حرکت ثانویه پیشرفته و واکنش به اشیا |
| **صحنه و دوربین** | `HmkSceneStageV2.tsx` (۵۰۳ خط)، `HmkSceneStage.tsx` (۲۶۲ خط) | `hookLock`, `downcastWeight`, `overShoulderProp`, `claustrophobicPressure` و حرکت ملایم دوربین | نیازمند ساختار روایی کامل‌تر (تنوع اندازه نما، حرکت هدفمند، انتقال سینمایی، تدوین مبتنی بر اطلاعات/هیجان) |
| **اشیای ملموس** | `HmkTactileProps.tsx` (۴۶۱ خط) | `TactileHeartTether`, `TactileBreadcrumbPool`, `TactileQueueBadge`, `TactileHourglassBadge`, `TactileReadReceiptBadge`, `TactileBoundaryWall` | اتصال به واکنش‌پذیری شخصیت و اشیای استعاری جدید بر پایه Knowledge-to-Visual |
| **زیرنویس و تایپوگرافی** | `HmkCaptionTrack.tsx` (۱۴۲ خط)، `HmkKineticTypeV2.tsx` (۵۰۶ خط)، `HmkBrandSignatureHook.tsx` (۱۶۹ خط)، `HmkTherapeuticRescuer.tsx` (۱۶۷ خط) | فونت محلی `Vazirmatn`، هایلایت همگام با `audioEnvelope`، امضای برند و سؤال نجات‌بخش | سالم و آماده استفاده مجدد |
| **صدا و افکت** | `scripts/sfx_engine.py` (۳۰۹ خط)، `scripts/voiceover_pipeline.py` (۲۱۷ خط)، `scripts/tts_gemini.py` (۱۱۴ خط) | سنتز `ambient_bed`, `lub_dub`, `ui_tick`, `typing_dots`, `lock_click`, `whoosh`, `clarity_chime`, `silence_drop`، میکس `-12.5 LUFS`، RVC با `rmvpe` و `agate` | فاقد Sound Motif ساختاریافته، قوانین سکوت معنادار در لایه کارگردانی و اتصال مستقیم به استوری‌بورد |
| **کنترل کیفیت (QA)** | `scripts/qa_gate.py` (۱۶۱ خط)، `scripts/render_and_qa.sh` (۶۳ خط) | بررسی `audioEnvelope`، فونت، Safe Zone، زمان‌بندی زیرنویس (`<=72` کاراکتر)، همگام‌سازی `sfx_cues`، `LUFS` و فلگ `--v3` | فاقد لایه **Visual QA** خودکار و **Educational QA** (صحت علمی، تفکیک استعاره از واقعیت، عدم برچسب‌زنی نادرست) |
| **دانش و استوری‌بورد** | `memory/EPISODES_REGISTRY.json`, `docs/HMK_Visual_and_Actor_Bible_V2.md` | رجیستری اپیزودها و کتابچه بصری V2 | فاقد موتور **Knowledge-to-Visual** و سیستم **Storyboard Intelligence** پیش از رندر |

---

## ۴. فهرست دارایی‌ها (محلی و خارج از GitHub)

### ۴.۱ دارایی‌های داخل مخزن
- **فونت‌ها (`public/fonts/`):** `Vazirmatn-Regular.woff2` (50KB)، `Vazirmatn-Bold.woff2` (50KB)، `Vazirmatn-ExtraBold.woff2` (50KB)
- **تصاویر پایه:** `public/assets/compass_base.jpg`, `public/compass_atmosphere_v23.jpg`
- **تصاویر اپیزودها (`public/images/`):** پوشه‌های `ep12` (۵ تصویر)، `ep13` (۴ تصویر)، `ep14` (۴ تصویر)، `ep15` (۴ تصویر)
- **اسکریپت‌ها و مستندات:** `scripts/*.py`, `scripts/*.sh`, `docs/HMK_Visual_and_Actor_Bible_V2.md`, `memory/*`

### ۴.۲ دارایی‌های خارج از GitHub (`.gitignore` / محیط اجرا)
- **مدل و موتور صدای RVC:**
  - پوشه `downloads/rvc_model/`: `HMK_v2.pth` (53MB)، `HMK_v2.index` (34MB) — نکته: مدل `HMK_v3` به‌صورت محلی در این محیط نیست و در صورت نیاز از GitHub Releases (`voice-models`) توسط `scripts/bootstrap_rvc.sh` دریافت می‌شود.
  - محیط `rvc_repo/` و `rvc_infer_env/` (با پایتون ایزوله و `rmvpe.pt` / `hubert_base`).
- **فایل‌های صوتی (`public/audio/*.wav`) و خروجی‌ها (`out/*.mp4`):** همگی در `.gitignore` هستند (`*.wav`, `*.mp4`, `*.pth`, `*.index`) و روی سیستم محلی برای اپیزودهای `ep08` تا `ep15` موجودند.

---

## ۵. بررسی GitHub Actions و Secrets (بدون افشای مقادیر)

فایل گردش‌کار فعال: `.github/workflows/auto-reel.yml` (اجرای دستی `workflow_dispatch` و زمان‌بندی دوشنبه/پنج‌شنبه).  
**نام Secretهای استفاده‌شده در گردش‌کار:**
1. `GITHUB_TOKEN` (دریافت مدل صوتی از Release)
2. `GEMINI_API_KEY` (تولید TTS در صورت نبود فایل صوتی)
3. `IG_USER_ID` (شناسه حساب اینستاگرام برای انتشار)
4. `IG_ACCESS_TOKEN` (توکن انتشار اینستاگرام)

*(هیچ مقدار محرمانه‌ای خوانده یا نمایش داده نشد.)*

---

## ۶. فهرست اپیزودهای ثبت‌شده و وضعیت رندر مرجع

مجموعاً **۱۳ اپیزود اصلی** (`ep01` تا `ep15` به‌جز `ep07` که با شناسه `Reel-NotifPalpitation-V24-60s` تعریف شده و در `Root.tsx` نیاز به تطبیق دارد) و **۶ کامپوزیشن تست** در `src/Root.tsx` ثبت شده‌اند:
- اپیزودهای دارای پایپ‌لاین V3.1 و دارایی محلی کامل: `ep08`, `ep09`, `ep10`, `ep11`, `ep12`, `ep13`, `ep14`, `ep15`
- اپیزودهای کاندید پایلوت فاز ۶: `Reel-Rumination-60s` (`ep01`, 1860 فریم / 62s) و `Reel-Ghosting-V24-60s` (`ep04`, 1710 فریم / 57s)

### نتیجه رندر مرجع (بدون تغییر کد)
- **کامپوزیشن:** `Reel-Ep14-PeoplePleasing-60s` (`1080x1920`, `30fps`, `1465` فریم / `48.83s`)
- **زمان رندر:** `249` ثانیه (`--concurrency=2`)
- **خروجی ویدئو:** فایل MP4 به حجم `9.8 MB` (در رندر خام Remotion، پیش از فشرده‌سازی FFmpeg به `<7 MB`)
- **نتیجه QA مکانیکی:** `PASS (16 cues, 0 warnings)`
- **فریم‌های مرجع بررسی‌شده:** فریم `15` (هوک و امضای برند بدون نقص) و فریم `1122` (تداخل خفیفِ گذار هنگام محو شدن کارت ۳ مثال هم‌زمان با ورود کاراکتر — نکته ثبت‌شده برای بهبود در فازهای ۳ و ۵)

---

## ۷. ریسک‌های شناسایی‌شده

1. **ریسک نبود `tsc` در محیط محلی:** `npm run build` شکست می‌خورد؛ برای تست TypeScript در فازهای بعدی باید تکلیف نصب `typescript` در `devDependencies` (رایگان و متن‌باز) با تأیید مالک روشن شود.
2. **ریسک همگام‌سازی شاخه در محیط بدون `.git`:** چون مسیر کاری محلی کلون گیت نیست، برای رعایت دقیق «کار روی شاخه مستقل + PR + Rollback» بهتر است پیش از فاز ۱ مخزن با `git` واقعی روی شاخه جدید (مثلاً `feat/hmk-3.0`) مقداردهی یا کلون شود.
3. **ریسک نبود فایل‌های صوتی اپیزودهای قدیمی (`ep01` و `ep04`) روی دیسک:** برای پایلوت فاز ۶ (`Rumination` و `Ghosting`) باید پیش از اجرا بررسی شود که صوت مرجع آن‌ها از کجا بازیابی یا بازتولید می‌شود.
4. **ریسک هزینه اتفاقی:** به دلیل وجود `GEMINI_API_KEY` در گردش‌کار، هر اسکریپت یا تست خودکار در فازهای ۱ تا ۶ باید کاملاً آفلاین و بدون فراخوانی API پولی طراحی شود.

---

## ۸. نقشه دقیق مراحل بعدی (Phase 1 تا Phase 6)

- **Phase 1 — Knowledge Engineering:** طراحی اسکیما و سند `GLOBAL_MOTION_BENCHMARK.md` + `KNOWLEDGE_TO_VISUAL_SPEC.md` + اعتبارسنجی یک مفهوم واقعی روان‌شناختی از منبع علمی تا طرح تصویری (کاملاً آفلاین).
- **Phase 2 — Storyboard Intelligence:** پیاده‌سازی `src/storyboard/` و `docs/HMK_STORYBOARD_SPEC.md` با ساختار انعطاف‌پذیر (غیرمحدود به ۷ سکانس) + تولید و اعتبارسنجی استوری‌بورد یک اپیزود موجود.
- **Phase 3 — Character Acting Upgrade:** توسعه ماژولار در `src/acting/` پشت feature flag بدون دست‌زدن به رفتار پیش‌فرض `HmkActorRigV2` + تست مستقل ۱۰ رفتار جدید و اثبات عدم تخریب.
- **Phase 4 — Cinematography & Sound Narrative:** توسعه `src/cinematography/` و ارتقای `sfx_engine.py` برای Sound Motif و سکوت معنادار بر پایه FFmpeg فعلی + رندر آزمایشی.
- **Phase 5 — Educational & Visual QA:** توسعه `qa_gate.py` و تدوین `docs/HMK_EDUCATIONAL_QA.md` برای پوشش سه لایه مکانیکی، بصری و آموزشی.
- **Phase 6 — Pilot & Regression:** مقایسه کامل دو اپیزود `Rumination` و `Ghosting` (نسخه قدیم در برابر نسخه جدید HMK 3.0) و ارائه `docs/HMK_3_0_PILOT_REPORT.md` برای تأیید نهایی مالک.

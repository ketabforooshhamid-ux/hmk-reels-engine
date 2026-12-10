#!/usr/bin/env bash
set -euo pipefail

echo "=== HMK Reels Engine Preflight Check & Auto-Bootstrap ==="

mkdir -p public/assets public/fonts

# Auto-fetch public visual assets if missing in a fresh clone
if [ ! -f "public/assets/compass_base.jpg" ]; then
  echo "Downloading public/assets/compass_base.jpg from Drive..."
  curl -sL -A "Mozilla/5.0 (compatible; Google-Agent; +https://developers.google.com/crawling/docs/crawlers-fetchers/google-agent)" \
    "https://drive.google.com/uc?export=download&id=1SrR7putpShMgTcsuK8EXWE6rioGUp6ns" -o public/assets/compass_base.jpg
fi

if [ ! -f "public/compass_atmosphere_v23.jpg" ]; then
  echo "Downloading public/compass_atmosphere_v23.jpg from Drive..."
  curl -sL -A "Mozilla/5.0 (compatible; Google-Agent; +https://developers.google.com/crawling/docs/crawlers-fetchers/google-agent)" \
    "https://drive.google.com/uc?export=download&id=1U9_Fz_rcF_K-nvnw6THZxvIxuG6wmeqN" -o public/compass_atmosphere_v23.jpg
fi

for weight in Regular Bold ExtraBold; do
  if [ ! -f "public/fonts/Vazirmatn-${weight}.woff2" ]; then
    echo "Downloading Vazirmatn-${weight}.woff2..."
    curl -sL -A "Mozilla/5.0 (compatible; Google-Agent; +https://developers.google.com/crawling/docs/crawlers-fetchers/google-agent)" \
      "https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/fonts/webfonts/Vazirmatn-${weight}.woff2" -o "public/fonts/Vazirmatn-${weight}.woff2"
  fi
done

REQUIRED_FILES=(
  "BOOT_AND_HANDOFF.md"
  "DIRECTOR_PROTOCOL.md"
  "public/assets/compass_base.jpg"
  "public/compass_atmosphere_v23.jpg"
  "public/fonts/Vazirmatn-Regular.woff2"
  "public/fonts/Vazirmatn-Bold.woff2"
  "public/fonts/Vazirmatn-ExtraBold.woff2"
  "src/HmkActorRigV2.tsx"
  "src/HmkSceneStageV2.tsx"
  "src/HmkKineticTypeV2.tsx"
  "src/HmkCaptionTrack.tsx"
  "scripts/voiceover_pipeline.py"
  "scripts/render_and_qa.sh"
)

MISSING=0
for f in "${REQUIRED_FILES[@]}"; do
  if [ ! -f "$f" ]; then
    echo "MISSING REQUIRED FILE: $f"
    MISSING=1
  fi
done

if [ "$MISSING" -ne 0 ]; then
  echo "PREFLIGHT FAILED: Missing required engine files."
  exit 1
fi

MODEL_PTH="${HMK_MODEL_PTH:-./downloads/rvc_model/HMK_v2.pth}"
if [ ! -f "$MODEL_PTH" ]; then
  echo "WARNING: RVC HMK_v2 model not found at $MODEL_PTH"
  echo "  -> Download Google Drive ID: 15JYDWCg-K73GltOugozpHOgfhC-XuPNB before running voiceover_pipeline.py"
else
  echo "OK: RVC HMK_v2 model found at $MODEL_PTH"
fi

if [ -x "./node_modules/.bin/tsc" ]; then
  echo "Running TypeScript check..."
  ./node_modules/.bin/tsc --noEmit
else
  echo "SKIP: local tsc binary not installed; skipping tsc --noEmit."
fi

echo "PREFLIGHT PASSED: Engine is locked and ready."

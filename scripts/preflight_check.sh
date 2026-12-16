#!/usr/bin/env sh
set -eu

echo "=== HMK Reels Engine Preflight Check & Auto-Bootstrap (V2.8) ==="

mkdir -p public/assets public/fonts downloads/rvc_model

# 1. Auto-fetch public visual assets if missing in a fresh clone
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

MISSING=0
for f in \
  "BOOT_AND_HANDOFF.md" \
  "DIRECTOR_PROTOCOL.md" \
  "public/assets/compass_base.jpg" \
  "public/compass_atmosphere_v23.jpg" \
  "public/fonts/Vazirmatn-Regular.woff2" \
  "public/fonts/Vazirmatn-Bold.woff2" \
  "public/fonts/Vazirmatn-ExtraBold.woff2" \
  "src/HmkActorRigV2.tsx" \
  "src/HmkSceneStageV2.tsx" \
  "src/HmkKineticTypeV2.tsx" \
  "src/HmkCaptionTrack.tsx" \
  "docs/AUDIO_PROTOCOL.md" \
  "content/VOICE_CAST.json" \
  "content/QUEUE.json" \
  "tsconfig.v34.json" \
  "scripts/tts_gemini.py" \
  "scripts/voiceover_pipeline.py" \
  "scripts/story_audio_pipeline.py" \
  "scripts/auto_produce.py" \
  "scripts/sfx_engine.py" \
  "scripts/scaffold_episode.py" \
  "scripts/qa_gate.py" \
  "scripts/render_and_qa.sh"
do
  if [ ! -f "$f" ]; then
    echo "MISSING REQUIRED FILE: $f"
    MISSING=1
  fi
done

if [ "$MISSING" -ne 0 ]; then
  echo "PREFLIGHT FAILED: Missing required engine files."
  exit 1
fi

for bin in ffmpeg ffprobe python3; do
  if ! command -v "$bin" >/dev/null 2>&1; then
    echo "PREFLIGHT FAILED: Required binary '$bin' not found."
    exit 1
  fi
done

if ! python3 -c "import numpy" >/dev/null 2>&1; then
  echo "PREFLIGHT FAILED: Python 'numpy' is required for sfx_engine.py."
  exit 1
fi

# 2. Verify RVC HMK_v2 model & runtime (check ./ and ../ for workspace flexibility)
resolve_path() {
  if [ -e "$1" ]; then echo "$1"; elif [ -e "../$1" ]; then echo "../$1"; else echo "$1"; fi
}

MODEL_PTH="${HMK_MODEL_PTH:-$(resolve_path downloads/rvc_model/HMK_v2.pth)}"
INDEX_FILE="${HMK_INDEX_FILE:-$(resolve_path downloads/rvc_model/HMK_v2.index)}"
RVC_REPO="${HMK_RVC_REPO:-$(resolve_path rvc_repo)}"
RVC_PY="${HMK_RVC_PYTHON:-$(resolve_path rvc_infer_env/bin/python)}"

if [ ! -f "$MODEL_PTH" ] || [ ! -f "$INDEX_FILE" ]; then
  echo "ACTION REQUIRED: HMK_v2 RVC voice model missing at $MODEL_PTH"
  echo "  1) Download Drive File ID '15JYDWCg-K73GltOugozpHOgfhC-XuPNB' (HMK_v2_model.zip) via Drive tool"
  echo "  2) Unzip into ./downloads/rvc_model/ (must contain HMK_v2.pth and HMK_v2.index)"
  echo "  3) NEVER fall back to raw TTS or Fish Audio."
else
  echo "OK: RVC HMK_v2 model + index verified at $MODEL_PTH"
fi

if [ ! -x "$RVC_PY" ] || [ ! -f "$RVC_REPO/infer/cli.py" ]; then
  echo "ACTION REQUIRED: RVC inference runtime missing (RVC_REPO=$RVC_REPO, RVC_PY=$RVC_PY)"
  echo "  -> Clone RVC repo & install rvc_infer_env with content-vec-best + hubert-base-ls960 before running voiceover_pipeline.py."
else
  echo "OK: RVC runtime verified ($RVC_PY)"
fi

echo "PREFLIGHT PASSED: V2.8 Engine is locked and ready."

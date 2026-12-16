#!/usr/bin/env bash
set -euo pipefail

# HMK V4 — Sunlit Paper Studio (`v4-sunlit-studio`) Render & QA Runner
# Usage: bash scripts/v4_render_and_qa.sh [ep_dir] [composition_id] [out_name]
# Example: bash scripts/v4_render_and_qa.sh ep04 HmkV4-Ep04-Entitlement hmk-v4-ep04-entitlement

EP_DIR="${1:-ep04}"
COMP_ID="${2:-HmkV4-Ep04-Entitlement}"
OUT_NAME="${3:-hmk-v4-${EP_DIR}}"

OUT_DIR="./out/v4/${EP_DIR}"
AUDIO_DIR="${OUT_DIR}/audio"
QA_DIR="${OUT_DIR}/qa"
mkdir -p "${OUT_DIR}" "${AUDIO_DIR}" "${QA_DIR}" public/fonts

PY_BIN="python3"
if [ -x "./rvc_infer_env/bin/python" ]; then
  PY_BIN="./rvc_infer_env/bin/python"
fi

echo "=== [1/6] Ensuring Vazirmatn Fonts in public/fonts ==="
for weight in Regular Bold ExtraBold; do
  if [ ! -s "public/fonts/Vazirmatn-${weight}.woff2" ]; then
    curl -fsSL "https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/fonts/webfonts/Vazirmatn-${weight}.woff2" \
      -o "public/fonts/Vazirmatn-${weight}.woff2"
  fi
done

echo "=== [2/6] V4 Multi-Track Audio Pipeline (HMK_v3 RVC Narrator + Timeline Lock) ==="
MANIFEST_PATH="src/v4/episodes/${EP_DIR}/audio_manifest.json"
CONFIG_PATH="src/v4/episodes/${EP_DIR}/config.ts"
ENVELOPE_PATH="src/v4/episodes/${EP_DIR}/audio_envelope.json"
if [ -f "${MANIFEST_PATH}" ]; then
  "${PY_BIN}" scripts/v4_audio_pipeline.py \
    --manifest "${MANIFEST_PATH}" \
    --out-dir "${AUDIO_DIR}" \
    --lock-timeline \
    --config-ts "${CONFIG_PATH}" \
    --envelope-out "${ENVELOPE_PATH}"
else
  echo "Warning: ${MANIFEST_PATH} not found; skipping audio generation."
fi

echo "=== [3/6] TypeScript Check (V4 Sunlit Paper Studio) ==="
npx tsc --noEmit --skipLibCheck --jsx react-jsx --target ES2022 --module commonjs \
  --moduleResolution node --esModuleInterop --strict --resolveJsonModule \
  src/types/remotion-timer.d.ts src/v4/index.ts

echo "=== [4/6] Remotion V4 Render (${COMP_ID}) ==="
RAW_MP4="${OUT_DIR}/${OUT_NAME}_raw.mp4"
FINAL_MP4="${OUT_DIR}/${OUT_NAME}.mp4"
IG_MP4="${OUT_DIR}/${OUT_NAME}_ig.mp4"

npx remotion render src/v4/index.ts "${COMP_ID}" "${RAW_MP4}" \
  --codec=h264 --crf=18 --concurrency=2 --log=error

echo "=== [5/6] Muxing Audio & Transcoding IG-Ready MP4 (<7MB) ==="
MIX_WAV="${AUDIO_DIR}/${EP_DIR}_mix.wav"
if [ -s "${MIX_WAV}" ]; then
  ffmpeg -y -i "${RAW_MP4}" -i "${MIX_WAV}" \
    -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 160k -shortest "${FINAL_MP4}" -loglevel error
  ffmpeg -y -i "${FINAL_MP4}" -c:v libx264 -preset fast -crf 25 -pix_fmt yuv420p \
    -c:a aac -b:a 96k -movflags +faststart "${IG_MP4}" -loglevel error
else
  cp "${RAW_MP4}" "${FINAL_MP4}"
  cp "${RAW_MP4}" "${IG_MP4}"
fi

echo "=== [6/6] Extracting 5 QA Frames ==="
for t in 1 12 22 40 55; do
  ffmpeg -y -ss "$t" -i "${IG_MP4}" -frames:v 1 "${QA_DIR}/frame-${t}s.png" -loglevel error || true
done

ls -lh "${FINAL_MP4}" "${IG_MP4}" "${QA_DIR}"

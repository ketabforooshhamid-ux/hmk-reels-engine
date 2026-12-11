#!/usr/bin/env bash
set -euo pipefail

# Usage: ./scripts/render_and_qa.sh <CompositionId> <audio_mix.wav> <output_basename>
COMP_ID="${1:?Usage: render_and_qa.sh <CompositionId> <audio_mix.wav> <output_basename>}"
AUDIO_WAV="${2:?Missing audio_mix.wav path}"
OUT_NAME="${3:?Missing output_basename}"

OUT_DIR="${HMK_OUT_DIR:-./artifacts/file_generation/ttl=63d/output}"
QA_DIR="${OUT_DIR}/qa_${OUT_NAME}"
mkdir -p "${OUT_DIR}" "${QA_DIR}"

RAW_MP4="${OUT_DIR}/${OUT_NAME}_raw.mp4"
FINAL_MP4="${OUT_DIR}/${OUT_NAME}.mp4"
IG_MP4="${OUT_DIR}/${OUT_NAME}_ig.mp4"

REMOTION_BIN="npx remotion"
if [[ -x "./node_modules/.bin/remotion" ]]; then
  REMOTION_BIN="./node_modules/.bin/remotion"
fi

echo "[1/4] Rendering Remotion video-only (--concurrency=2)..."
${REMOTION_BIN} render src/index.ts "${COMP_ID}" "${RAW_MP4}" --concurrency=2 --log=error

echo "[2/4] Muxing mastered -15 LUFS audio..."
ffmpeg -y -i "${RAW_MP4}" -i "${AUDIO_WAV}" -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 160k -shortest "${FINAL_MP4}"

echo "[3/4] Transcoding IG-ready MP4 (<10MB, faststart)..."
ffmpeg -y -i "${FINAL_MP4}" -c:v libx264 -preset medium -crf 24 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "${IG_MP4}"

echo "[4/4] Extracting 5 MANDATORY Visual QA frames..."
for t in 1.5 8 20 35 52; do
  ffmpeg -y -ss "${t}" -i "${IG_MP4}" -frames:v 1 "${QA_DIR}/qa_${t}s.png" -loglevel error
done

echo "============================================================"
echo "QA FRAMES READY in ${QA_DIR}"
echo "MANDATORY CHECK BEFORE UPLOAD:"
echo "  1. Two slim eyes + luminous brow (NO white mouth box)"
echo "  2. Colors: neutral=slate, depressed=blue (dim heart), anxious=red, explaining/clarity=yellow-gold"
echo "  3. Compass + top-right spotlight atmosphere visible"
echo "  4. Zero rope-like lines above actor head"
echo "  5. Persian subtitles readable (48px, bottom 410px)"
echo "============================================================"
ls -lh "${IG_MP4}" "${QA_DIR}"

#!/usr/bin/env bash
set -euo pipefail

OUT_DIR="./artifacts/file_generation/ttl=63d/output"
AUDIO_DIR="${OUT_DIR}/v4_ep01_audio"
mkdir -p "${OUT_DIR}" "${AUDIO_DIR}"

echo "=== [1/5] TypeScript Check (V4 Scope) ==="
npx tsc --noEmit --jsx react-jsx --target ES2022 --module commonjs --moduleResolution node --esModuleInterop --strict src/v4/index.ts

echo "=== [2/5] V4 Multi-Track Audio Pipeline ==="
python3 scripts/v4_audio_pipeline.py \
  --manifest src/v4/episodes/ep01/audio_manifest.json \
  --out-dir "${AUDIO_DIR}"

echo "=== [3/5] Remotion V4 Render (HmkV4-Ep01-Prototype) ==="
RAW_MP4="${OUT_DIR}/v4_ep01_raw.mp4"
FINAL_MP4="${OUT_DIR}/v4_ep01_prototype.mp4"
IG_MP4="${OUT_DIR}/v4_ep01_prototype_ig.mp4"

npx remotion render src/v4/index.ts HmkV4-Ep01-Prototype "${RAW_MP4}" --concurrency=2 --log=error

echo "=== [4/5] Muxing Audio & Transcoding IG-ready MP4 (<7MB) ==="
ffmpeg -y -i "${RAW_MP4}" -i "${AUDIO_DIR}/v4_ep01_mix.wav" -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 160k -shortest "${FINAL_MP4}" -loglevel error
ffmpeg -y -i "${FINAL_MP4}" -c:v libx264 -preset fast -crf 28 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart "${IG_MP4}" -loglevel error

echo "=== [5/5] Generating Storyboard Contact Sheet (12 frames across 36s) ==="
CONTACT_SHEET="${OUT_DIR}/v4_ep01_contact_sheet.png"
ffmpeg -y -i "${FINAL_MP4}" -vf "fps=1/3,scale=360:640,tile=4x3" -frames:v 1 "${CONTACT_SHEET}" -loglevel error

ls -lh "${FINAL_MP4}" "${IG_MP4}" "${CONTACT_SHEET}" "${AUDIO_DIR}"

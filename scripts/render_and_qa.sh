#!/usr/bin/env bash
set -eu

# Usage: ./scripts/render_and_qa.sh <CompositionId> <audio_mix.wav> <output_basename> [episode_tsx_path] [sfx_cues.json]
COMP_ID="${1:?Usage: render_and_qa.sh <CompositionId> <audio_mix.wav> <output_basename> [episode_tsx_path] [sfx_cues.json]}"
AUDIO_WAV="${2:?Missing audio_mix.wav path}"
OUT_NAME="${3:?Missing output_basename}"
TSX_FILE="${4:-}"
SFX_CUES="${5:-}"

OUT_DIR="${HMK_OUT_DIR:-./artifacts/file_generation/ttl=63d/output}"
QA_DIR="${OUT_DIR}/qa_${OUT_NAME}"
mkdir -p "${OUT_DIR}" "${QA_DIR}"

RAW_MP4="${OUT_DIR}/${OUT_NAME}_raw.mp4"
FINAL_MP4="${OUT_DIR}/${OUT_NAME}.mp4"
IG_MP4="${OUT_DIR}/${OUT_NAME}_ig.mp4"

REMOTION_BIN="npx remotion"
if [ -x "./node_modules/.bin/remotion" ]; then
  REMOTION_BIN="./node_modules/.bin/remotion"
fi

if [ -z "${TSX_FILE}" ] && [ -f "src/Root.tsx" ]; then
  COMP_SYM=$(python3 - << 'PY' "${COMP_ID}"
import re, sys
root = open("src/Root.tsx", encoding="utf-8").read()
m = re.search(rf'id="{re.escape(sys.argv[1])}"[^>]*component=\{{([A-Za-z0-9_]+)\}}', root, re.S)
if not m:
    m = re.search(rf'id="{re.escape(sys.argv[1])}".*?component=\{{([A-Za-z0-9_]+)\}}', root, re.S)
print(m.group(1) if m else "")
PY
)
  if [ -n "${COMP_SYM}" ] && [ -f "src/${COMP_SYM}.tsx" ]; then
    TSX_FILE="src/${COMP_SYM}.tsx"
  fi
fi

if [ -n "${TSX_FILE}" ] && [ -f "scripts/qa_gate.py" ]; then
  echo "[0/4] Running Mechanical QA Gate on ${TSX_FILE}..."
  if [ -n "${SFX_CUES}" ] && [ -f "${SFX_CUES}" ]; then
    python3 scripts/qa_gate.py "${TSX_FILE}" --audio-wav "${AUDIO_WAV}" --sfx-cues "${SFX_CUES}"
  else
    python3 scripts/qa_gate.py "${TSX_FILE}" --audio-wav "${AUDIO_WAV}"
  fi
fi

echo "[1/4] Rendering Remotion video-only (--concurrency=2)..."
${REMOTION_BIN} render src/index.ts "${COMP_ID}" "${RAW_MP4}" --concurrency=2 --log=error

echo "[2/4] Muxing mastered audio (-14 LUFS)..."
ffmpeg -y -i "${RAW_MP4}" -i "${AUDIO_WAV}" -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 160k -shortest "${FINAL_MP4}"

echo "[3/4] Transcoding IG-ready MP4 (<7MB for Drive/IG upload, faststart)..."
ffmpeg -y -i "${FINAL_MP4}" -c:v libx264 -preset fast -crf 31 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart "${IG_MP4}"

echo "[4/4] Extracting 5 dynamic Visual QA frames..."
QA_TIMESTAMPS=$(python3 - << 'PY' "${IG_MP4}"
import subprocess, sys
mp4 = sys.argv[1]
out = subprocess.check_output([
    "ffprobe", "-v", "error", "-show_entries", "format=duration",
    "-of", "default=noprint_wrappers=1:nokey=1", mp4
], text=True).strip()
dur = max(4.0, float(out or 30.0))
pts = [
    min(1.5, dur * 0.1),
    round(dur * 0.25, 2),
    round(dur * 0.50, 2),
    round(dur * 0.75, 2),
    round(max(0.5, dur - 1.5), 2),
]
print(" ".join(str(p) for p in pts))
PY
)
for t in ${QA_TIMESTAMPS}; do
  ffmpeg -y -ss "${t}" -i "${IG_MP4}" -frames:v 1 "${QA_DIR}/qa_${t}s.png" -loglevel error
done

ls -lh "${IG_MP4}" "${QA_DIR}"

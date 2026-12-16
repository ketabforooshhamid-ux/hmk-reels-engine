#!/usr/bin/env bash
set -euo pipefail

# Bootstrap RVC runtime + pretrained base weights + HMK voice model from GitHub Releases.
# Works on fresh Ubuntu runners (GitHub Actions) without Google Drive OAuth.

REPO_SLUG="${GITHUB_REPOSITORY:-ketabforooshhamid-ux/hmk-reels-engine}"
MODEL_NAME="${HMK_MODEL_NAME:-HMK_v3}"
RELEASE_TAG="${HMK_VOICE_RELEASE_TAG:-voice-models}"

RVC_REPO="${HMK_RVC_REPO:-./rvc_repo}"
RVC_VENV="${HMK_RVC_VENV:-./rvc_infer_env}"
MODEL_DIR="${HMK_MODEL_DIR:-./downloads/rvc_model}"

echo "[1/4] Checking RVC repository..."
if [ ! -d "${RVC_REPO}/infer" ]; then
  git clone --depth 1 https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI.git "${RVC_REPO}"
fi

echo "[2/4] Checking Python RVC inference environment..."
if [ ! -x "${RVC_VENV}/bin/python" ]; then
  python3 -m venv "${RVC_VENV}"
  "${RVC_VENV}/bin/pip" install --upgrade pip wheel
  "${RVC_VENV}/bin/pip" install --no-cache-dir \
    torch==2.4.1+cpu torchaudio==2.4.1+cpu --index-url https://download.pytorch.org/whl/cpu
  "${RVC_VENV}/bin/pip" install --no-cache-dir \
    "numpy<2" "faiss-cpu>=1.8.0" "librosa>=0.10.2,<0.11" "einops>=0.8.0" \
    "ffmpeg-python>=0.2.0" "av>=13.0.0" "scipy" "soundfile" \
    "transformers>=4.40.0,<4.50.0" "safetensors" "praat-parselmouth" "pyworld" "torchcrepe"
fi

echo "[3/4] Checking RVC base weights (hubert_base & rmvpe.pt)..."
mkdir -p "${RVC_REPO}/assets/rmvpe" "${RVC_REPO}/assets/hubert_base"
if [ ! -f "${RVC_REPO}/assets/rmvpe/rmvpe.pt" ]; then
  curl -fsSL -L "https://huggingface.co/lj1995/VoiceConversionWebUI/resolve/main/rmvpe.pt" \
    -o "${RVC_REPO}/assets/rmvpe/rmvpe.pt"
fi
if [ ! -f "${RVC_REPO}/assets/hubert_base/pytorch_model.bin" ]; then
  curl -fsSL -L "https://huggingface.co/facebook/hubert-base-ls960/resolve/main/config.json" \
    -o "${RVC_REPO}/assets/hubert_base/config.json"
  curl -fsSL -L "https://huggingface.co/facebook/hubert-base-ls960/resolve/main/pytorch_model.bin" \
    -o "${RVC_REPO}/assets/hubert_base/pytorch_model.bin"
  curl -fsSL -L "https://huggingface.co/facebook/hubert-base-ls960/resolve/main/preprocessor_config.json" \
    -o "${RVC_REPO}/assets/hubert_base/preprocessor_config.json"
fi

echo "[4/4] Checking ${MODEL_NAME} voice model..."
mkdir -p "${MODEL_DIR}"
if [ ! -s "${MODEL_DIR}/${MODEL_NAME}.pth" ] || [ ! -s "${MODEL_DIR}/${MODEL_NAME}.index" ]; then
  if command -v gh >/dev/null 2>&1; then
    gh release download "${RELEASE_TAG}" \
      --repo "${REPO_SLUG}" \
      --pattern "${MODEL_NAME}*" \
      --dir "${MODEL_DIR}" \
      --clobber
  else
    curl -fsSL -L \
      -A "Mozilla/5.0 (compatible; Google-Agent; +https://developers.google.com/crawling/docs/crawlers-fetchers/google-agent)" \
      "https://github.com/${REPO_SLUG}/releases/download/${RELEASE_TAG}/${MODEL_NAME}_model.zip" \
      -o "${MODEL_DIR}/${MODEL_NAME}_model.zip"
  fi
  if [ -f "${MODEL_DIR}/${MODEL_NAME}_model.zip" ] && [ ! -f "${MODEL_DIR}/${MODEL_NAME}.pth" ]; then
    unzip -o "${MODEL_DIR}/${MODEL_NAME}_model.zip" -d "${MODEL_DIR}"
  fi
fi

test -s "${MODEL_DIR}/${MODEL_NAME}.pth"
test -s "${MODEL_DIR}/${MODEL_NAME}.index"
test -s "${RVC_REPO}/infer/cli.py"
test -x "${RVC_VENV}/bin/python"
echo "PASS: RVC runtime + HMK model + retrieval index verified."
ls -lh "${MODEL_DIR}"
echo "RVC bootstrap complete."

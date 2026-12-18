@echo off
setlocal EnableExtensions
REM ============================================================
REM HMK Reels Engine - Ultra-Gentle Local Windows Runner (main)
REM Low CPU priority, single-frame concurrency, zero Actions quota
REM ============================================================
set "COMP_ID=%~1"
if "%COMP_ID%"=="" set "COMP_ID=Lego-Story-01"

REM Throttle CPU threads so Windows stays cool and responsive
set "OMP_NUM_THREADS=2"
set "OPENBLAS_NUM_THREADS=2"
set "MKL_NUM_THREADS=2"
set "UV_THREADPOOL_SIZE=2"

cd /d "%~dp0\.."
echo [HMK] Repo root: %CD%
echo [HMK] Composition: %COMP_ID%
echo [HMK] Mode: Ultra-Gentle (LOW priority, concurrency=1, threads=2)
echo.

echo [1/4] Installing dependencies (if needed)...
start "" /low /wait /b cmd /c "npm install --no-audit --no-fund --legacy-peer-deps"
if errorlevel 1 (
  echo [ERROR] npm install failed.
  pause
  exit /b 1
)

echo [2/4] Running TypeScript check (tsc --noEmit)...
start "" /low /wait /b cmd /c "npx tsc --noEmit"
if errorlevel 1 (
  echo [ERROR] TypeScript check failed. Stopping before render.
  pause
  exit /b 1
)

echo [3/4] Running brand and config QA check...
python -c "import json, sys; sys.path.insert(0, 'scripts'); from qa_gate import check_forbidden_labels; cfg=json.load(open('src/lego/pipelineConfig.json', encoding='utf-8')); cast=json.load(open('content/VOICE_CAST.json', encoding='utf-8')); assert cfg['active_branch']=='main'; assert cast['narrator']['voice']=='Iapetus'; assert check_forbidden_labels('حمید کتابفروش')==[]; print('[OK] QA contract passed')"
if errorlevel 1 (
  echo [ERROR] QA contract failed.
  pause
  exit /b 1
)

echo.
set /p DO_RENDER="Run gentle muted Remotion render now for %COMP_ID%? (y/N): "
if /I not "%DO_RENDER%"=="y" (
  echo [DONE] Typecheck and QA passed. Skipped render.
  pause
  exit /b 0
)

if not exist "out" mkdir "out"
echo [4/4] Rendering %COMP_ID% (muted, --concurrency=1, LOW priority)...
start "" /low /wait /b cmd /c "npx remotion render src/index.ts %COMP_ID% out\%COMP_ID%_muted.mp4 --muted --concurrency=1"
if errorlevel 1 (
  echo [ERROR] Remotion render failed.
  pause
  exit /b 1
)

echo.
echo [DONE] Muted video saved to: out\%COMP_ID%_muted.mp4
echo When audio WAV is ready, mux gently with:
echo   ffmpeg -y -threads 1 -i out\%COMP_ID%_muted.mp4 -i out\voiceover_final.wav -c:v copy -c:a aac -shortest -movflags +faststart out\%COMP_ID%_trial.mp4
pause

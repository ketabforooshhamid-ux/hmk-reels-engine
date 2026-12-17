#!/usr/bin/env python3
"""Free-tier Trial audio mastering and 30fps envelope extraction; standard library + FFmpeg only."""
import argparse
import array
import json
import math
import re
import subprocess
import wave
from pathlib import Path

MASTER_FILTER = (
    "agate=threshold=-40dB:ratio=8:attack=5:release=60,"
    "highpass=f=75,lowpass=f=14500,"
    "equalizer=f=180:width_type=o:width=1.2:g=2.5,"
    "equalizer=f=420:width_type=o:width=1.0:g=-1.5,"
    "equalizer=f=3200:width_type=o:width=1.2:g=2.0,"
    "acompressor=threshold=-18dB:ratio=3:attack=8:release=80:makeup=3,"
    "loudnorm=I=-13:TP=-1.0:LRA=9"
)

def run(cmd):
    p = subprocess.run(cmd, text=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    if p.returncode:
        raise SystemExit(f"Command failed ({p.returncode}): {' '.join(cmd)}\n{p.stderr[-5000:]}")
    return p

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--input-wav', required=True)
    ap.add_argument('--output-wav', required=True)
    ap.add_argument('--cues-json', required=True)
    ap.add_argument('--envelope-json', required=True)
    args = ap.parse_args()
    src, out = Path(args.input_wav), Path(args.output_wav)
    out.parent.mkdir(parents=True, exist_ok=True)
    run(['ffmpeg','-y','-i',str(src),'-af',MASTER_FILTER,'-ar','44100','-ac','1','-c:a','pcm_s16le',str(out)])

    with wave.open(str(out), 'rb') as wf:
        rate, width, channels, frames = wf.getframerate(), wf.getsampwidth(), wf.getnchannels(), wf.getnframes()
        if width != 2:
            raise SystemExit(f'Expected 16-bit PCM after mastering, got sample width {width}')
        raw = wf.readframes(frames)
    samples = array.array('h'); samples.frombytes(raw)
    if channels > 1:
        mono = array.array('h')
        for i in range(0, len(samples), channels):
            mono.append(int(sum(samples[i:i+channels]) / channels))
        samples = mono
    per_frame = max(1, round(rate / 30))
    rms_values = []
    for i in range(0, len(samples), per_frame):
        chunk = samples[i:i+per_frame]
        if not chunk:
            continue
        rms = math.sqrt(sum(float(v)*float(v) for v in chunk) / len(chunk))
        rms_values.append(rms)
    sorted_rms = sorted(rms_values)
    p95 = sorted_rms[min(len(sorted_rms)-1, int((len(sorted_rms)-1)*0.95))] if sorted_rms else 1.0
    scale = max(1.0, p95 * 1.25)
    envelope, smooth = [], 0.0
    for value in rms_values:
        target = max(0.0, min(1.0, value / scale))
        alpha = 0.58 if target > smooth else 0.26
        smooth += (target - smooth) * alpha
        envelope.append(round(smooth, 4))
    Path(args.envelope_json).write_text(json.dumps(envelope), encoding='utf-8')

    detect = run(['ffmpeg','-i',str(out),'-af','silencedetect=noise=-35dB:d=0.12','-f','null','-'])
    silences, active_start = [], None
    for line in detect.stderr.splitlines():
        m = re.search(r'silence_start:\s*([0-9.]+)', line)
        if m:
            active_start = float(m.group(1))
        m = re.search(r'silence_end:\s*([0-9.]+)', line)
        if m and active_start is not None:
            silences.append({'start': round(active_start,3), 'end': round(float(m.group(1)),3)})
            active_start = None
    Path(args.cues_json).write_text(json.dumps({'silences': silences}, ensure_ascii=False, indent=2), encoding='utf-8')
    duration = frames / float(rate)
    print(f'Audio master ready: {duration:.2f}s, {len(envelope)} envelope frames, {len(silences)} silence spans')

if __name__ == '__main__':
    main()

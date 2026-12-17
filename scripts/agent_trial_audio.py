#!/usr/bin/env python3
"""Free-tier Trial audio mastering and envelope extraction."""
import argparse,array,json,math,re,subprocess,wave
from pathlib import Path
MASTER_FILTER=("agate=threshold=-40dB:ratio=8:attack=5:release=60,highpass=f=75,lowpass=f=14500,equalizer=f=180:width_type=o:width=1.2:g=2.5,equalizer=f=420:width_type=o:width=1.0:g=-1.5,equalizer=f=3200:width_type=o:width=1.2:g=2.0,acompressor=threshold=-18dB:ratio=3:attack=8:release=80:makeup=3,loudnorm=I=-14:TP=-1.0:LRA=9")
def run(cmd):
 p=subprocess.run(cmd,text=True,stdout=subprocess.PIPE,stderr=subprocess.PIPE)
 if p.returncode: raise SystemExit(f"Command failed: {' '.join(cmd)}\n{p.stderr[-4000:]}")
 return p
def main():
 ap=argparse.ArgumentParser()
 for x in ("input-wav","output-wav","cues-json","envelope-json"): ap.add_argument("--"+x,required=True)
 a=ap.parse_args(); src,out=Path(a.input_wav),Path(a.output_wav); out.parent.mkdir(parents=True,exist_ok=True)
 run(["ffmpeg","-y","-i",str(src),"-af",MASTER_FILTER,"-ar","44100","-ac","1","-c:a","pcm_s16le",str(out)])
 with wave.open(str(out),"rb") as wf:
  rate,width,channels,frames=wf.getframerate(),wf.getsampwidth(),wf.getnchannels(),wf.getnframes()
  if width!=2: raise SystemExit("Expected 16-bit PCM")
  raw=wf.readframes(frames)
 samples=array.array("h"); samples.frombytes(raw)
 if channels>1: samples=array.array("h",[int(sum(samples[i:i+channels])/channels) for i in range(0,len(samples),channels)])
 step=max(1,round(rate/30)); rms=[]
 for i in range(0,len(samples),step):
  chunk=samples[i:i+step]
  if chunk:rms.append(math.sqrt(sum(float(v)*float(v) for v in chunk)/len(chunk))/32768)
 scale=max(.025,sorted(rms)[min(len(rms)-1,int((len(rms)-1)*.95))]*1.25)
 env=[]; smooth=0.0
 for v in rms:
  target=max(0.0,min(1.0,v/scale)); smooth+=(target-smooth)*(.58 if target>smooth else .26); env.append(round(smooth,4))
 Path(a.envelope_json).write_text(json.dumps(env),encoding="utf-8")
 detect=run(["ffmpeg","-i",str(out),"-af","silencedetect=noise=-35dB:d=0.12","-f","null","-"])
 silences=[]; start=None
 for line in detect.stderr.splitlines():
  m=re.search(r"silence_start:\\s*([0-9.]+)",line)
  if m:start=float(m.group(1))
  m=re.search(r"silence_end:\\s*([0-9.]+)",line)
  if m and start is not None:silences.append({"start":round(start,3),"end":round(float(m.group(1)),3)});start=None
 Path(a.cues_json).write_text(json.dumps({"silences":silences},ensure_ascii=False,indent=2),encoding="utf-8")
 print(f"Audio master ready: {frames/rate:.2f}s; {len(env)} envelope frames; {len(silences)} pauses")
if __name__=="__main__":main()

#!/usr/bin/env python3
"""Fail-closed V4 audio wrapper: never allow silent narrator/character tracks."""
import argparse,json,os,subprocess,sys,wave
from pathlib import Path
def wav_duration(path):
    if not path.is_file() or path.stat().st_size<64: raise RuntimeError("Missing/empty WAV: "+str(path))
    with wave.open(str(path),"rb") as w:
        ch,rate,n,width=w.getnchannels(),w.getframerate(),w.getnframes(),w.getsampwidth()
        if ch<1 or rate<8000 or n<1 or width not in (1,2,3,4): raise RuntimeError("Invalid WAV: "+str(path))
        raw=w.readframes(n)
    import audioop
    if audioop.rms(raw,width)<=0 or audioop.max(raw,width)<=0: raise RuntimeError("Silent WAV rejected: "+str(path))
    return n/rate
def main():
    p=argparse.ArgumentParser(); p.add_argument("--manifest",required=True); p.add_argument("--out-dir",required=True); p.add_argument("--owner-narration",required=True); a=p.parse_args()
    mp,out,owner=Path(a.manifest),Path(a.out_dir),Path(a.owner_narration)
    if not mp.is_file() or not owner.is_file(): raise SystemExit("Manifest and owner narration are mandatory.")
    if not os.environ.get("GEMINI_API_KEY","").strip(): raise SystemExit("Gemini key missing; character silence fallback forbidden.")
    m=json.loads(mp.read_text(encoding="utf-8")); duration=float(m["duration_sec"])
    if m["narrator"].get("source_type")!="owner_recording" or Path(m["narrator"]["required_file"]).name!=owner.name: raise SystemExit("Owner narration contract mismatch.")
    if not m.get("characters") or not m.get("dialogue_lines"): raise SystemExit("Character dialogue configuration missing.")
    wav_duration(owner); out.mkdir(parents=True,exist_ok=True)
    subprocess.run([sys.executable,"scripts/v4_audio_pipeline.py","--manifest",str(mp),"--out-dir",str(out),"--owner-narration",str(owner)],check=True)
    report_path=out/(m["episode_id"]+"_audio_report.json")
    if not report_path.is_file(): raise SystemExit("Audio report missing.")
    report=json.loads(report_path.read_text(encoding="utf-8"))
    if report.get("blockers"): raise SystemExit("Audio blockers: "+"; ".join(map(str,report["blockers"])))
    required=["narration"]+["char_"+x for x in m["characters"]]+["sfx_bed"]
    for name in required:
        t=report.get("tracks",{}).get(name)
        if not t or not str(t.get("status","")).startswith("READY_"): raise SystemExit("Track not ready: "+name)
        if abs(wav_duration(Path(t.get("path","")))-duration)>0.5: raise SystemExit("Track duration mismatch: "+name)
    if abs(wav_duration(out/(m["episode_id"]+"_mix.wav"))-duration)>0.5: raise SystemExit("Final mix duration mismatch.")
    print("STRICT_AUDIO_QA=PASS tracks="+str(len(required)))
if __name__=="__main__": main()

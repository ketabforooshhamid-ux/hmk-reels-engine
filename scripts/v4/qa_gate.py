"""Fail-closed technical QA for V4 rendered candidate MP4s."""
import argparse,json,re,subprocess
from pathlib import Path
def run(c): return subprocess.run(c,check=True,text=True,capture_output=True)
def main():
 p=argparse.ArgumentParser(); p.add_argument("--video",required=True); p.add_argument("--expected-duration",type=float,required=True); p.add_argument("--report",required=True); a=p.parse_args()
 f=Path(a.video)
 if not f.is_file() or f.stat().st_size<100000: raise SystemExit("MP4 missing or too small.")
 d=json.loads(run(["ffprobe","-v","error","-show_streams","-show_format","-of","json",str(f)]).stdout); s=d.get("streams",[])
 v=[x for x in s if x.get("codec_type")=="video"]; au=[x for x in s if x.get("codec_type")=="audio"]
 if len(v)!=1 or len(au)!=1: raise SystemExit("Expected exactly one video and one audio stream.")
 v,au=v[0],au[0]
 if (v.get("width"),v.get("height"))!=(1080,1920): raise SystemExit("Wrong frame dimensions.")
 rate=v.get("avg_frame_rate","")
 if rate!="30/1": raise SystemExit("Wrong frame rate: "+rate)
 vd=float(v.get("duration") or d["format"]["duration"]); ad=float(au.get("duration") or d["format"]["duration"])
 if abs(vd-a.expected_duration)>0.35 or abs(ad-vd)>0.35: raise SystemExit("Duration or audio/video alignment failed.")
 vol=run(["ffmpeg","-hide_banner","-i",str(f),"-map","0:a:0","-af","volumedetect","-f","null","-"])
 m=re.search(r"mean_volume:\s*(-?[\d.]+)\s*dB",vol.stderr)
 if not m or float(m.group(1))<=-45: raise SystemExit("Audio silent or below audibility threshold.")
 hashes=run(["ffmpeg","-v","error","-i",str(f),"-vf","fps=1,scale=32:32,format=gray","-f","framemd5","-"])
 hs=[x.split(",")[-1].strip() for x in hashes.stdout.splitlines() if x and not x.startswith("#")]
 if len(hs)<int(a.expected_duration*.8) or len(set(hs))<max(8,int(a.expected_duration*.2)): raise SystemExit("Insufficient sampled frame diversity.")
 report={"status":"TECHNICAL_PASS_CANDIDATE_ONLY","release_approved":False,"human_creative_review_required":True,"width":v["width"],"height":v["height"],"frame_rate":rate,"video_duration_sec":round(vd,3),"audio_duration_sec":round(ad,3),"audio_mean_volume_db":float(m.group(1)),"sampled_frames":len(hs),"unique_sampled_frames":len(set(hs)),"not_automatically_certified":["artistic quality","storytelling","acting","cinematography","caption readability","semantic voice synchronization"]}
 Path(a.report).write_text(json.dumps(report,indent=2),encoding="utf-8"); print(json.dumps(report,ensure_ascii=False,indent=2))
if __name__=="__main__": main()

#!/usr/bin/env python3
"""Trial-only Instagram publisher. Refuses ordinary Reel publishing."""
import argparse,json,os,sys,time,urllib.error,urllib.parse,urllib.request
from pathlib import Path
VERSION="v21.0"
def request(url,method="GET",params=None,headers=None,body=None):
 if params and method=="GET":url+="?"+urllib.parse.urlencode(params)
 elif params and body is None:
  body=urllib.parse.urlencode(params).encode();headers={**(headers or {}),"Content-Type":"application/x-www-form-urlencoded"}
 req=urllib.request.Request(url,data=body,headers=headers or {},method=method)
 try:
  with urllib.request.urlopen(req,timeout=180) as res:return json.loads(res.read().decode())
 except urllib.error.HTTPError as e:sys.exit(f"Meta API HTTP {e.code}: {e.read().decode(errors='replace')}")
def main():
 p=argparse.ArgumentParser();p.add_argument("--mp4",required=True);p.add_argument("--caption-file",required=True);p.add_argument("--trial",action="store_true");p.add_argument("--dry-run",action="store_true");a=p.parse_args()
 if not a.trial:sys.exit("BLOCKED: This branch permits Trial Reels only. --trial is mandatory.")
 mp4=Path(a.mp4)
 if not mp4.is_file():sys.exit("MP4 not found")
 caption=Path(a.caption_file).read_text(encoding="utf-8").strip();size=mp4.stat().st_size
 if size>7340032:sys.exit(f"BLOCKED: MP4 exceeds 7 MiB ({size} bytes)")
 if a.dry_run:print(f"DRY_RUN_OK trial_only=true size={size}");return
 uid=os.environ.get("IG_USER_ID","").strip();token=os.environ.get("IG_ACCESS_TOKEN","").strip()
 if not uid or not token:sys.exit("BLOCKED: IG_USER_ID and IG_ACCESS_TOKEN secrets required")
 base=f"https://graph.facebook.com/{VERSION}/{uid}"
 init=request(base+"/media","POST",{"media_type":"REELS","upload_type":"resumable","caption":caption,"trial_params":json.dumps({"graduation_strategy":"MANUAL"}),"access_token":token})
 cid=init.get("id");uri=init.get("uri") or f"https://rupload.facebook.com/ig-api-upload/{VERSION}/{cid}"
 if not cid:sys.exit(f"Container creation failed: {init}")
 data=mp4.read_bytes();uploaded=request(uri,"POST",headers={"Authorization":f"OAuth {token}","offset":"0","file_size":str(size),"Content-Type":"application/octet-stream"},body=data)
 print(f"UPLOAD={uploaded}")
 for n in range(36):
  st=request(f"https://graph.facebook.com/{VERSION}/{cid}",params={"fields":"status_code,status","access_token":token});code=st.get("status_code");print(f"CONTAINER_STATUS={code}")
  if code=="FINISHED":break
  if code in ("ERROR","EXPIRED"):sys.exit(f"Container failed: {st}")
  time.sleep(5)
 else:sys.exit("Timed out waiting for container")
 pub=request(base+"/media_publish","POST",{"creation_id":cid,"access_token":token});mid=pub.get("id")
 if not mid:sys.exit(f"Publish failed: {pub}")
 print(f"PUBLISHED_TRIAL_MEDIA_ID={mid}")
if __name__=="__main__":main()

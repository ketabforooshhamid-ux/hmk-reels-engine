#!/usr/bin/env python3
"""Branch-local QA for the self-contained GPT-6 Trial composition."""
import argparse,re,sys,wave
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('source');p.add_argument('--audio-wav',required=True);a=p.parse_args()
s=Path(a.source).read_text(encoding='utf-8'); errors=[]; warnings=[]
cue_re=re.compile(r'startSec:\s*([0-9.]+),\s*endSec:\s*([0-9.]+),\s*text:"([^"]+)"')
cues=[(float(x),float(y),z) for x,y,z in cue_re.findall(s)]
if len(cues)<16: errors.append(f'Expected at least 16 caption cues, found {len(cues)}')
if not re.search(r'top:(?:19[0-9]|2[0-9]{2}|[3-9][0-9]{2})',s): errors.append('Missing safe-zone-aware top positioning')
if 'fontFamily={FONT}' not in s or 'Noto Sans Arabic' not in s: errors.append('Missing installed Noto Persian font binding')
if 'HmkCaptionTrack' not in s: errors.append('Missing caption track')
if 'FinalQuestion' not in s or 'واقعاً نمی‌خوام کمک بگیرم' not in s: errors.append('Missing non-diagnostic closing reflection question')
if any(x in s for x in ['HmkSceneStageV2','staticFile(','compass_atmosphere','HMK_V2_FONT_CSS']): errors.append('Unexpected external compass/font asset dependency')
words=[len(z.split()) for _,_,z in cues]
if words and sum(words)/len(words)>5.5: errors.append(f'Caption density too high: {sum(words)/len(words):.1f} words/cue')
if words and max(words)>6: errors.append(f'Longest cue too dense: {max(words)} words')
gaps=[cues[i+1][0]-cues[i][1] for i in range(len(cues)-1)]
if gaps and sum(gaps)/len(gaps)<0.25: errors.append(f'Average caption pause too short: {sum(gaps)/len(gaps):.2f}s')
if any(cues[i+1][0]<cues[i][1] for i in range(len(cues)-1)): errors.append('Caption cues overlap')
try:
 with wave.open(a.audio_wav,'rb') as w: duration=w.getnframes()/w.getframerate()
 if not 15<=duration<=90: errors.append(f'Audio duration outside 15-90s: {duration:.2f}s')
except Exception as e: errors.append(f'Audio WAV unreadable: {e}')
pub=Path('scripts/ig_publish.py').read_text(encoding='utf-8')
if 'if not a.trial' not in pub or 'trial_params' not in pub: errors.append('Publisher is not locked to Trial-only mode')
print(f'GPT-6 Trial QA: {len(cues)} cues; avg {sum(words)/max(1,len(words)):.1f} words/cue; avg pause {sum(gaps)/max(1,len(gaps)):.2f}s')
if warnings:
 for x in warnings: print('WARN:',x)
if errors:
 for x in errors: print('FAIL:',x)
 print('RESULT: FAIL');sys.exit(1)
print(f'Audio duration: {duration:.2f}s; self-contained stage; Trial-only publisher verified')
print('RESULT: PASS')

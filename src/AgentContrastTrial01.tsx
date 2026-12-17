import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import envData from "./agent_contrast_trial_01_env.json";

export const AGENT_CONTRAST_FPS = 30;
export const AGENT_CONTRAST_TOTAL_FRAMES = Math.max(30, envData.length);
const BASE_DURATION = 38.2;
const scale = (AGENT_CONTRAST_TOTAL_FRAMES / 30) / BASE_DURATION;
const f = (sec: number) => Math.round(sec * 30 * scale);
const FONT = "'Noto Sans Arabic', 'DejaVu Sans', sans-serif";

export const AGENT_CONTRAST_CUES: CaptionCue[] = [
 {startSec:0.05,endSec:1.55,text:"همیشه «خودم» گفتن،",emphasis:true},
 {startSec:1.95,endSec:3.45,text:"نشونهٔ استقلال نیست.",emphasis:true},
 {startSec:3.85,endSec:5.65,text:"شاید از پسِ همه‌چی برمیای؛",emphasis:true},
 {startSec:6.05,endSec:7.45,text:"اما کمک گرفتن،"},
 {startSec:7.85,endSec:9.25,text:"حسِ خطر میاره."},
 {startSec:9.65,endSec:10.95,text:"قبل از ناامیدی،",emphasis:true},
 {startSec:11.35,endSec:13.35,text:"نیازت رو پنهان می‌کنی."},
 {startSec:13.75,endSec:15.0,text:"وقتی خسته‌ای،"},
 {startSec:15.4,endSec:16.8,text:"می‌گی «چیزی نیست»."},
 {startSec:17.2,endSec:18.4,text:"وقتی ناراحتی،"},
 {startSec:18.8,endSec:20.2,text:"شوخی می‌کنی."},
 {startSec:20.6,endSec:22.4,text:"همه به تو تکیه می‌کنن؛",emphasis:true},
 {startSec:22.8,endSec:24.0,text:"اما تو تنهایی."},
 {startSec:24.4,endSec:25.8,text:"این تشخیص نیست؛"},
 {startSec:26.2,endSec:27.4,text:"فقط یه الگوه."},
 {startSec:27.8,endSec:29.1,text:"دفعهٔ بعد، مکث کن."},
 {startSec:29.5,endSec:31.0,text:"قبل از «خودم» گفتن،"},
 {startSec:31.4,endSec:33.0,text:"از خودت بپرس:"},
 {startSec:33.4,endSec:35.0,text:"نمی‌خوام کمک بگیرم،",emphasis:true},
 {startSec:35.4,endSec:38.0,text:"یا می‌ترسم؟",emphasis:true},
];
const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
 {frame:0,emotion:"anxious",stageX:22,stageY:2,facingDeg:-7,handPose:"closed",heartGlow:0.9},
 {frame:f(4.4),emotion:"anxious",stageX:-28,stageY:0,facingDeg:8,handPose:"temple",heartGlow:0.98},
 {frame:f(10),emotion:"anxious",stageX:30,stageY:4,facingDeg:-10,handPose:"closed",heartGlow:0.95},
 {frame:f(14.4),emotion:"explaining",stageX:-16,stageY:0,facingDeg:5,handPose:"open",heartGlow:0.82},
 {frame:f(20.2),emotion:"anxious",stageX:28,stageY:1,facingDeg:-8,handPose:"closed",heartGlow:0.9},
 {frame:f(26.4),emotion:"clarity",stageX:0,stageY:0,facingDeg:0,handPose:"reach",heartGlow:1},
 {frame:f(33),emotion:"clarity",stageX:0,stageY:-2,facingDeg:0,handPose:"open",heartGlow:1},
];

const SceneLabel: React.FC<{frame:number;start:number;end:number;eyebrow:string;headline:string;subline?:string;accent?:string}> = ({frame,start,end,eyebrow,headline,subline,accent="#5EEAD4"}) => {
 const {fps}=useVideoConfig();
 if(frame<start||frame>end)return null;
 const enter=spring({frame:frame-start,fps,config:{damping:17,stiffness:170}});
 const exit=interpolate(frame,[end-8,end],[1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
 return <div style={{position:"absolute",top:230,left:62,right:62,opacity:enter*exit,transform:"translateY("+interpolate(enter,[0,1],[22,0])+"px)",direction:"rtl",textAlign:"center",fontFamily:FONT,zIndex:30}}>
  <div style={{color:accent,fontSize:26,fontWeight:800,marginBottom:14,letterSpacing:0.3}}>{eyebrow}</div>
  <div style={{background:"rgba(5,10,20,0.91)",border:"1px solid rgba(94,234,212,0.36)",borderRadius:28,padding:"26px 24px",boxShadow:"0 22px 64px rgba(0,0,0,0.5)"}}>
   <div style={{color:"#F8FAFC",fontSize:50,lineHeight:1.4,fontWeight:900}}>{headline}</div>
   {subline?<div style={{color:"#CBD5E1",fontSize:32,lineHeight:1.45,fontWeight:700,marginTop:12}}>{subline}</div>:null}
  </div>
 </div>;
};

const ThreeMoments: React.FC<{frame:number}> = ({frame}) => {
 const {fps}=useVideoConfig(); const start=f(14.4),end=f(26.4);
 if(frame<start||frame>end)return null;
 const moments=[{label:"خسته‌ای",answer:"«چیزی نیست»",n:"۱"},{label:"ناراحتی",answer:"شوخی می‌کنی",n:"۲"},{label:"همه به تو تکیه می‌کنن",answer:"اما تو تنهایی",n:"۳"}];
 const active=frame<f(18.1)?0:frame<f(21.7)?1:2;
 const enter=spring({frame:frame-start,fps,config:{damping:18,stiffness:150}});
 return <div style={{position:"absolute",top:225,left:68,right:68,direction:"rtl",zIndex:32,opacity:enter,fontFamily:FONT}}>
  <div style={{textAlign:"center",color:"#5EEAD4",fontSize:28,fontWeight:900,marginBottom:18}}>سه لحظهٔ آشنا</div>
  {moments.map((m,i)=>{const on=i===active;return <div key={m.n} style={{display:"flex",alignItems:"center",gap:16,marginBottom:13,padding:on?"18px 20px":"12px 18px",borderRadius:20,background:on?"rgba(13,45,51,0.96)":"rgba(7,13,25,0.78)",border:on?"2px solid #5EEAD4":"1px solid rgba(148,163,184,0.2)",opacity:on?1:0.48,transform:on?"scale(1.02)":"scale(0.98)"}}>
   <div style={{width:42,height:42,borderRadius:14,display:"grid",placeItems:"center",background:on?"#5EEAD4":"rgba(148,163,184,0.15)",color:"#07111B",fontSize:23,fontWeight:900}}>{m.n}</div>
   <div style={{flex:1}}><div style={{color:"#CBD5E1",fontSize:24,fontWeight:700}}>{m.label}</div><div style={{color:on?"#F8FAFC":"#94A3B8",fontSize:34,fontWeight:900,marginTop:4}}>{m.answer}</div></div>
  </div>;})}
 </div>;
};

const ThreadMotif: React.FC<{frame:number}> = ({frame}) => {
 const pulse=0.5+Math.sin(frame*0.075)*0.12;
 const snapped=frame>f(4.4)&&frame<f(14.4),released=frame>=f(26.4);
 return <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,zIndex:2,pointerEvents:"none"}}>
  <path d={snapped?"M250 1320 C360 1120 420 1050 500 1010":"M250 1320 C360 1120 420 1050 540 955"} fill="none" stroke={released?"#5EEAD4":"#FB7185"} strokeWidth="5" strokeDasharray={snapped?"12 20":"none"} opacity={pulse}/>
  <circle cx="250" cy="1320" r="17" fill={released?"#5EEAD4":"#FB7185"} opacity={0.8}/>
  <circle cx="540" cy="955" r="12" fill="#F8FAFC" opacity={pulse}/>
 </svg>;
};

const FinalQuestion: React.FC<{frame:number}> = ({frame}) => {
 const {fps}=useVideoConfig(); const start=f(33); if(frame<start)return null;
 const enter=spring({frame:frame-start,fps,config:{damping:16,stiffness:140}});
 return <div style={{position:"absolute",top:1260,left:76,right:76,zIndex:36,opacity:enter,transform:"translateY("+(1-enter)*28+"px)",padding:"22px 24px",borderRadius:24,border:"1px solid rgba(94,234,212,.6)",background:"rgba(5,18,27,.94)",boxShadow:"0 18px 48px rgba(0,0,0,.5)",textAlign:"center",direction:"rtl",fontFamily:FONT}}>
  <div style={{fontSize:26,color:"#5EEAD4",fontWeight:800,marginBottom:8}}>فقط یک سؤال از خودت بپرس</div>
  <div style={{fontSize:38,color:"#FFFFFF",fontWeight:900,lineHeight:1.5}}>واقعاً نمی‌خوام کمک بگیرم، یا می‌ترسم؟</div>
 </div>;
};

export const AgentContrastTrial01: React.FC = () => {
 const frame=useCurrentFrame();
 const zoom=interpolate(frame,[0,f(4.4),f(14.4),f(26.4),AGENT_CONTRAST_TOTAL_FRAMES],[1.08,1.15,1.05,1,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
 const tint=frame<f(14.4)?"rgba(251,113,133,.10)":"rgba(94,234,212,.08)";
 return <AbsoluteFill style={{backgroundColor:"#050A13",overflow:"hidden"}}>
  <AbsoluteFill style={{background:"radial-gradient(ellipse at 50% 44%, rgba(20,70,78,.36) 0%, rgba(5,10,19,0) 58%), linear-gradient(155deg,#0B1624 0%,#050A13 52%,#101827 100%)"}}/>
  <AbsoluteFill style={{background:"linear-gradient(0deg,rgba(2,6,14,.72),transparent 38%,transparent 70%,rgba(2,6,14,.3))",opacity:.8}}/>
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,opacity:.22}}>
   {Array.from({length:12},(_,i)=><circle key={i} cx={540} cy={955} r={170+i*34} fill="none" stroke="#5EEAD4" strokeWidth="1" opacity={.6-i*.035}/>)}
   <path d="M0 1320 Q540 1120 1080 1320" fill="none" stroke="#5EEAD4" strokeWidth="2"/>
   <path d="M0 1370 Q540 1170 1080 1370" fill="none" stroke="#5EEAD4" strokeWidth="1"/>
  </svg>
  <div style={{position:"absolute",inset:0,background:tint,pointerEvents:"none"}}/>
  <div style={{position:"absolute",inset:0,transform:"scale("+zoom+")",transformOrigin:"50% 47%"}}>
   <ThreadMotif frame={frame}/>
   <HmkBrandSignatureHook heartCenterX={540} heartCenterY={955} brandTopPx={118}/>
   <div style={{position:"absolute",left:228,top:600,transform:"scale(0.9)",transformOrigin:"top left",pointerEvents:"none",zIndex:12}}>
    <HmkActorRigV2 keyframes={ACTOR_KEYFRAMES} audioEnvelope={envData}/>
   </div>
  </div>
  <SceneLabel frame={frame} start={0} end={f(4.4)} eyebrow="یک بازنگری کوتاه" headline="«خودم.»" subline="همیشه نشونهٔ استقلال نیست." accent="#FB7185"/>
  <SceneLabel frame={frame} start={f(4.4)} end={f(14.4)} eyebrow="شاید مسئله این نیست که قوی‌ای" headline="شاید کمک گرفتن،" subline="برای تو بویِ خطر می‌ده." accent="#FB7185"/>
  <ThreeMoments frame={frame}/>
  <SceneLabel frame={frame} start={f(26.4)} end={f(33)} eyebrow="این تشخیص نیست؛ فقط یک الگوست" headline="استقلال یا ترس؟" subline="این دو تا همیشه یکی نیستن." accent="#5EEAD4"/>
  <FinalQuestion frame={frame}/>
  <HmkCaptionTrack cues={AGENT_CONTRAST_CUES} audioEnvelope={envData} bottomOffsetPx={355} fontFamily={FONT} fontSizePx={54}/>
  <div style={{position:"absolute",bottom:112,left:0,right:0,textAlign:"center",fontFamily:FONT,color:"#E2E8F0",fontSize:21,fontWeight:800,letterSpacing:.2,zIndex:40,textShadow:"0 2px 12px #000"}}>حمید کتابفروش  •  روان‌شناسی دقیق، تحول انسانی</div>
 </AbsoluteFill>;
};

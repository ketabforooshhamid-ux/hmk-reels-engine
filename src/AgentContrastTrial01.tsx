import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkBrandBadgeV2 } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./agent_contrast_trial_01_env.json";

export const AGENT_CONTRAST_FPS = 30;
export const AGENT_CONTRAST_TOTAL_FRAMES = Math.max(30, envData.length);
const BASE_DURATION = 38.2;
const scale = (AGENT_CONTRAST_TOTAL_FRAMES / 30) / BASE_DURATION;
const f = (sec: number) => Math.round(sec * 30 * scale);

export const AGENT_CONTRAST_CUES: CaptionCue[] = [
 {startSec:0.05,endSec:2.55,text:"چرا گفتنِ «کمکم کن» این‌قدر سخته؟",emphasis:true},
 {startSec:2.8,endSec:5.25,text:"شاید از پسِ همه‌چی برمیای؛",emphasis:true},
 {startSec:5.45,endSec:8.2,text:"اما کمک گرفتن، یه حسِ خطر میاره."},
 {startSec:8.5,endSec:11.6,text:"قبل از اینکه کسی ناامیدت کنه،",emphasis:true},
 {startSec:11.8,endSec:14.2,text:"خودت نیازت رو پنهان می‌کنی."},
 {startSec:14.55,endSec:17.0,text:"وقتی خسته‌ای؛ می‌گی چیزی نیست."},
 {startSec:17.2,endSec:20.0,text:"وقتی ناراحتی؛ شوخی می‌کنی."},
 {startSec:20.2,endSec:23.35,text:"وقتی همه به تو تکیه می‌کنن،",emphasis:true},
 {startSec:23.55,endSec:26.2,text:"اما تو کسی رو برای تکیه نداری."},
 {startSec:26.55,endSec:29.4,text:"این تشخیص نیست؛ یه الگوه.",emphasis:true},
 {startSec:29.65,endSec:33.0,text:"دفعهٔ بعد که گفتی «خودم»، مکث کن."},
 {startSec:33.25,endSec:38.0,text:"نمی‌خوام کمک بگیرم، یا می‌ترسم؟",emphasis:true},
];

const CAMERA_CUTS: CameraCut[] = [
 NARRATIVE_CAMERA.hookLock(0,f(4.4)),
 NARRATIVE_CAMERA.claustrophobicPressure(f(4.4),f(14.4)),
 NARRATIVE_CAMERA.explainingPan(f(14.4),f(26.4)),
 NARRATIVE_CAMERA.clarityRelease(f(26.4),AGENT_CONTRAST_TOTAL_FRAMES),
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
 return <div style={{position:"absolute",top:205,left:72,right:72,opacity:enter*exit,transform:"translateY("+interpolate(enter,[0,1],[22,0])+"px)",direction:"rtl",textAlign:"center",fontFamily:HMK_V2_FONT,zIndex:30}}>
  <div style={{color:accent,fontSize:23,fontWeight:800,marginBottom:12}}>{eyebrow}</div>
  <div style={{background:"rgba(5,10,20,0.9)",border:"1px solid rgba(94,234,212,0.32)",borderRadius:26,padding:"25px 26px",boxShadow:"0 22px 64px rgba(0,0,0,0.48)"}}>
   <div style={{color:"#F8FAFC",fontSize:39,lineHeight:1.42,fontWeight:900}}>{headline}</div>
   {subline?<div style={{color:"#CBD5E1",fontSize:25,lineHeight:1.5,fontWeight:700,marginTop:12}}>{subline}</div>:null}
  </div>
 </div>;
};

const ThreeMoments: React.FC<{frame:number}> = ({frame}) => {
 const {fps}=useVideoConfig(); const start=f(14.4),end=f(26.4);
 if(frame<start||frame>end)return null;
 const moments=[
  {label:"خسته‌ای",answer:"«چیزی نیست»",n:"۱"},
  {label:"ناراحتی",answer:"شوخی می‌کنی",n:"۲"},
  {label:"همه به تو تکیه می‌کنن",answer:"اما تو تنهایی",n:"۳"},
 ];
 const active=frame<f(18.1)?0:frame<f(21.7)?1:2;
 const enter=spring({frame:frame-start,fps,config:{damping:18,stiffness:150}});
 return <div style={{position:"absolute",top:200,left:74,right:74,direction:"rtl",zIndex:32,opacity:enter,fontFamily:HMK_V2_FONT}}>
  <div style={{textAlign:"center",color:"#5EEAD4",fontSize:24,fontWeight:900,marginBottom:16}}>سه لحظهٔ آشنا</div>
  {moments.map((m,i)=>{const on=i===active;return <div key={m.n} style={{display:"flex",alignItems:"center",gap:16,marginBottom:13,padding:on?"18px 20px":"12px 18px",borderRadius:20,background:on?"rgba(13,45,51,0.96)":"rgba(7,13,25,0.72)",border:on?"2px solid #5EEAD4":"1px solid rgba(148,163,184,0.2)",opacity:on?1:0.48,transform:on?"scale(1.02)":"scale(0.98)"}}>
   <div style={{width:42,height:42,borderRadius:14,display:"grid",placeItems:"center",background:on?"#5EEAD4":"rgba(148,163,184,0.15)",color:"#07111B",fontSize:23,fontWeight:900}}>{m.n}</div>
   <div style={{flex:1}}><div style={{color:"#CBD5E1",fontSize:20,fontWeight:700}}>{m.label}</div><div style={{color:on?"#F8FAFC":"#94A3B8",fontSize:28,fontWeight:900,marginTop:4}}>{m.answer}</div></div>
  </div>;})}
 </div>;
};

const ThreadMotif: React.FC<{frame:number}> = ({frame}) => {
 const pulse=0.5+Math.sin(frame*0.075)*0.12;
 const snapped=frame>f(4.4)&&frame<f(14.4),released=frame>=f(26.4);
 return <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,zIndex:2,pointerEvents:"none"}}>
  <path d={snapped?"M250 1120 C360 950 420 930 500 880":"M250 1120 C360 950 420 930 540 770"} fill="none" stroke={released?"#5EEAD4":"#FB7185"} strokeWidth="5" strokeDasharray={snapped?"12 20":"none"} opacity={pulse}/>
  <circle cx="250" cy="1120" r="17" fill={released?"#5EEAD4":"#FB7185"} opacity={0.8}/>
  <circle cx="540" cy="770" r="12" fill="#F8FAFC" opacity={pulse}/>
 </svg>;
};

export const AgentContrastTrial01: React.FC = () => {
 const frame=useCurrentFrame();
 return <AbsoluteFill style={{backgroundColor:"#050A13"}}>
  <style>{HMK_V2_FONT_CSS}</style>
  <HmkSceneStageV2 cameraCuts={CAMERA_CUTS} actorKeyframes={ACTOR_KEYFRAMES} cameraMode="gentle_drift" stageTheme="charcoal_heart" showCompassBackdrop>
   <AbsoluteFill style={{background:"radial-gradient(circle at 50% 42%, rgba(20,70,78,0.28) 0%, rgba(5,10,19,0) 52%)",pointerEvents:"none"}}/>
   <ThreadMotif frame={frame}/>
   <HmkBrandSignatureHook heartCenterX={540} heartCenterY={770} brandTopPx={118}/>
   <div style={{position:"absolute",left:228,top:415,transform:"scale(0.78)",transformOrigin:"top left",pointerEvents:"none",zIndex:12}}>
    <HmkActorRigV2 keyframes={ACTOR_KEYFRAMES} audioEnvelope={envData}/>
   </div>
   <SceneLabel frame={frame} start={0} end={f(4.4)} eyebrow="یه سؤالِ صادقانه" headline="چرا گفتنِ «کمکم کن»" subline="این‌قدر سخته؟" accent="#FB7185"/>
   <SceneLabel frame={frame} start={f(4.4)} end={f(14.4)} eyebrow="شاید مسئله این نیست که قوی‌ای" headline="شاید کمک گرفتن،" subline="برای تو بویِ خطر می‌ده." accent="#FB7185"/>
   <ThreeMoments frame={frame}/>
   <SceneLabel frame={frame} start={f(26.4)} end={f(33)} eyebrow="این تشخیص نیست؛ فقط یک الگوست" headline="استقلال یا ترس؟" subline="این دو تا همیشه یکی نیستن." accent="#5EEAD4"/>
   <HmkTherapeuticRescuer startFrame={f(33)} endFrame={AGENT_CONTRAST_TOTAL_FRAMES} top={1065} question="نمی‌خوام کمک بگیرم، یا می‌ترسم؟"/>
   <HmkCaptionTrack cues={AGENT_CONTRAST_CUES} audioEnvelope={envData} bottomOffsetPx={355}/>
   <HmkBrandBadgeV2 position="bottom-center" glow={frame>=f(26.4)}/>
  </HmkSceneStageV2>
 </AbsoluteFill>;
};

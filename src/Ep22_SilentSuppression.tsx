import React from "react";
import { AbsoluteFill, Composition, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkBrandBadgeV2 } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep22_silent_env.json";

export const EP22_FPS = 30;
export const EP22_TOTAL_FRAMES = 2364;

const f = (sec: number) => Math.round(sec * EP22_FPS);

export const EP22_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.03, endSec: 3.93, text: "آدم‌هایِ همیشه‌آروم که می‌گن «ولش کن، مهم نیست»،", emphasis: true },
  { startSec: 4.3, endSec: 6.1, text: "صبور و بی‌توقع نیستن؛", emphasis: true },
  { startSec: 6.57, endSec: 12.8, text: "معتادِ قورت‌دادنِ خشمن و با سکوتشون به ترس از دعوا باج می‌دن.", emphasis: true },
  { startSec: 13.5, endSec: 18.7, text: "تا یه حرفی دلشونو می‌شکنه، مغزشون سریع صلحِ ظاهری رو انتخاب می‌کنه." },
  { startSec: 19.37, endSec: 21.67, text: "اسمِ این رفتار بزرگواری نیست؛", emphasis: true },
  { startSec: 21.93, endSec: 25.37, text: "ترس از اینکه اگه صداشون دربیاد، تنها بمونن.", emphasis: true },
  { startSec: 26.13, endSec: 31.9, text: "اما هر «مهم نیست»ی که قورت می‌دی، تو بدنت جمع می‌شه تا یه روز یهو ببُری." },
  { startSec: 32.83, endSec: 37.57, text: "سه تا نشونهٔ این باج‌دهی رو تو خودت یا اونی که برات مهمّه چک کن." },
  { startSec: 38.03, endSec: 42.57, text: "اولش، جملهٔ همیشگیِ «بی‌خیال، حوصله ندارم»؛", emphasis: true },
  { startSec: 43.0, endSec: 46.0, text: "تا حقت خورده می‌شه، صورتشو پاک می‌کنی." },
  { startSec: 46.7, endSec: 49.97, text: "دومش، خندهٔ عصبی وقتی گلوت بغض داره؛", emphasis: true },
  { startSec: 50.23, endSec: 52.77, text: "لبخند می‌زنی که طرفت ناراحت نشه." },
  { startSec: 53.4, endSec: 57.17, text: "سومش، فاصله‌گرفتنِ بی‌دلیل بعد از چند هفته؛", emphasis: true },
  { startSec: 57.43, endSec: 60.83, text: "دعوا نمی‌کنی، فقط یهو سرد و گم می‌شی." },
  { startSec: 61.57, endSec: 67.43, text: "اونی که دوستت داره، صلحِ دروغی نمی‌خواد؛ می‌خواد واقعاً بدونه چی تو دلت می‌گذره.", emphasis: true },
  { startSec: 68.0, endSec: 71.93, text: "تو یا کدوم عزیزت همیشه پشتِ «مهم نیست» قایم می‌شین؟", emphasis: true },
  { startSec: 72.33, endSec: 78.79, text: "اگه برات جالب بود یه سر به پیجم بزن یا فالو کن؛ چون یادت نره..." },
];

const EP22_NARRATIVE_CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, f(19.0)),
  NARRATIVE_CAMERA.claustrophobicPressure(f(19.0), f(32.5)),
  NARRATIVE_CAMERA.explainingPan(f(32.5), f(61.2)),
  NARRATIVE_CAMERA.clarityRelease(f(61.2), EP22_TOTAL_FRAMES),
];

const EP22_ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "closed", heartGlow: 1.0 },
  { frame: f(6.57), emotion: "anxious", stageX: 0, stageY: 0, facingDeg: -8, handPose: "temple", heartGlow: 1.0 },
  { frame: f(19.37), emotion: "explaining", stageX: -145, stageY: -8, facingDeg: 14, handPose: "open", heartGlow: 1.0 },
  { frame: f(32.83), emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.96 },
  { frame: f(38.03), emotion: "clarity", stageX: 150, stageY: 0, facingDeg: -14, handPose: "reach", heartGlow: 1.0 },
  { frame: f(46.7), emotion: "clarity", stageX: -150, stageY: 0, facingDeg: 14, handPose: "reach", heartGlow: 1.0 },
  { frame: f(53.4), emotion: "clarity", stageX: 150, stageY: 0, facingDeg: -14, handPose: "reach", heartGlow: 1.0 },
  { frame: f(61.57), emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach", heartGlow: 1.0 },
  { frame: f(72.33), emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.95 },
];

function getInterpolatedStagePos(frame: number): { x: number; y: number; color: string } {
  let x = 0;
  let y = 0;
  for (let i = 0; i < EP22_ACTOR_KEYFRAMES.length - 1; i++) {
    const a = EP22_ACTOR_KEYFRAMES[i];
    const b = EP22_ACTOR_KEYFRAMES[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const p = interpolate(frame, [a.frame, b.frame], [0, 1], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      x = interpolate(p, [0, 1], [a.stageX ?? 0, b.stageX ?? 0]);
      y = interpolate(p, [0, 1], [a.stageY ?? 0, b.stageY ?? 0]);
      break;
    }
  }
  const color = frame < f(19.37) ? "239, 68, 68" : frame < f(38.03) ? "245, 158, 11" : "251, 191, 36";
  return { x, y, color };
}

interface PopItemDef {
  id: number;
  badge: string;
  title: string;
  subtitle: string;
  shortLabel: string;
  popStart: number;
  holdEnd: number;
  dockEnd: number;
}

const POP_ITEMS: PopItemDef[] = [
  {
    id: 1,
    badge: "نشونهٔ ۱ از ۳",
    title: "«بی‌خیال، حوصله ندارم»",
    subtitle: "تا حقت خورده می‌شه، صورتشو پاک می‌کنی",
    shortLabel: "۱. بی‌خیالِ تکراری",
    popStart: f(37.9),
    holdEnd: f(45.6),
    dockEnd: f(46.5),
  },
  {
    id: 2,
    badge: "نشونهٔ ۲ از ۳",
    title: "خندهٔ عصبیِ پُربغض",
    subtitle: "لبخند می‌زنی که طرفت ناراحت نشه",
    shortLabel: "۲. خندهٔ عصبی با بغض",
    popStart: f(46.6),
    holdEnd: f(52.4),
    dockEnd: f(53.3),
  },
  {
    id: 3,
    badge: "نشونهٔ ۳ از ۳",
    title: "فاصله‌گرفتنِ یهو و سرد",
    subtitle: "دعوا نمی‌کنی، فقط یهو سرد و گم می‌شی",
    shortLabel: "۳. سردشدنِ بی‌دلیل",
    popStart: f(53.4),
    holdEnd: f(60.4),
    dockEnd: f(61.3),
  },
];

const CentralBoldHook: React.FC<{ frame: number }> = ({ frame }) => {
  const start = f(0.03);
  const end = f(18.7);
  if (frame < start || frame > end) return null;
  const opacity = interpolate(frame, [start, start + 10, end - 10, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(frame, [start, start + 12], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        top: 235,
        left: 90,
        width: 900,
        padding: "22px 28px",
        borderRadius: 24,
        background: "rgba(18, 21, 28, 0.88)",
        border: "2px solid rgba(239, 68, 68, 0.72)",
        boxShadow: "0 20px 50px rgba(239, 68, 68, 0.22)",
        opacity,
        transform: `scale(${scale})`,
        direction: "rtl",
        textAlign: "center",
        fontFamily: HMK_V2_FONT,
        pointerEvents: "none",
      }}
    >
      <div style={{ fontSize: 38, fontWeight: 900, color: "#F8FAFC", marginBottom: 6 }}>
        تلهٔ <span style={{ color: "#EF4444" }}>«ولش کن، مهم نیست»</span>
      </div>
      <div style={{ fontSize: 24, fontWeight: 600, color: "#CBD5E1" }}>
        صبوری نیست؛ قورت‌دادنِ خشم برای فرار از دعواست
      </div>
    </div>
  );
};

const ReframeIlluminatedCard: React.FC<{ frame: number; heartX: number; heartY: number }> = ({
  frame,
  heartX,
  heartY,
}) => {
  const start = f(19.37);
  const end = f(31.9);
  if (frame < start || frame > end) return null;
  const opacity = interpolate(frame, [start, start + 10, end - 10, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dist = Math.hypot(heartX - 310, heartY - 400);
  const glowStrength = Math.max(0.25, Math.min(1, 1 - (dist - 200) / 500));
  return (
    <div
      style={{
        position: "absolute",
        top: 290,
        left: 70,
        width: 490,
        padding: "22px 26px",
        borderRadius: 22,
        background: "rgba(17, 20, 27, 0.9)",
        border: `2px solid rgba(245, 158, 11, ${0.4 + 0.55 * glowStrength})`,
        boxShadow: `0 18px 45px rgba(245, 158, 11, ${0.15 + 0.25 * glowStrength})`,
        opacity,
        direction: "rtl",
        textAlign: "right",
        fontFamily: HMK_V2_FONT,
        pointerEvents: "none",
      }}
    >
      <div style={{ fontSize: 30, fontWeight: 900, color: "#FBBF24", marginBottom: 8 }}>
        صلحِ ظاهری به قیمتِ خودت
      </div>
      <div style={{ fontSize: 22, fontWeight: 500, color: "#E2E8F0", lineHeight: 1.45 }}>
        هر «مهم نیست»ی که قورت می‌دی، یه روزی یهو منفجر می‌شه.
      </div>
    </div>
  );
};

const ShareTransferBanner: React.FC<{ frame: number }> = ({ frame }) => {
  const start = f(61.57);
  const end = f(72.0);
  if (frame < start || frame > end) return null;
  const opacity = interpolate(frame, [start, start + 10, end - 10, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        top: 215,
        left: 85,
        width: 910,
        padding: "18px 26px",
        borderRadius: 22,
        background: "rgba(16, 20, 28, 0.92)",
        border: "2px solid rgba(251, 191, 36, 0.8)",
        boxShadow: "0 16px 40px rgba(251, 191, 36, 0.2)",
        opacity,
        direction: "rtl",
        textAlign: "center",
        fontFamily: HMK_V2_FONT,
        pointerEvents: "none",
      }}
    >
      <div style={{ fontSize: 25, fontWeight: 800, color: "#FDE68A", lineHeight: 1.45 }}>
        بفرست برای اونی که می‌گه «ولش کن، مهم نیست»؛ اما تو نمی‌خوای ولش کنی چون برات مهمه 🤍
      </div>
    </div>
  );
};

const PopOutAndCornerDockChecklist: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const boxShowStart = f(32.83);
  const boxHideEnd = f(61.4);
  if (frame < boxShowStart || frame > boxHideEnd) return null;

  const boxOpacity = interpolate(frame, [boxShowStart, boxShowStart + 10, boxHideEnd - 10, boxHideEnd], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activeItem = POP_ITEMS.find((it) => frame >= it.popStart && frame <= it.dockEnd);
  const isPopped = Boolean(activeItem);

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 205,
          right: 56,
          width: 430,
          padding: "16px 20px",
          borderRadius: 20,
          background: "rgba(14, 17, 23, 0.9)",
          border: isPopped ? "2px solid rgba(251, 191, 36, 0.85)" : "1.5px solid rgba(148, 163, 184, 0.28)",
          boxShadow: isPopped ? "0 14px 36px rgba(251, 191, 36, 0.22)" : "0 10px 26px rgba(0, 0, 0, 0.5)",
          transform: `scale(${isPopped ? 1.05 : 1.0})`,
          transformOrigin: "top right",
          opacity: boxOpacity,
          direction: "rtl",
          fontFamily: HMK_V2_FONT,
        }}
      >
        <div style={{ fontSize: 21, fontWeight: 800, color: "#FBBF24", marginBottom: 8 }}>
          سه نشونهٔ قورت‌دادنِ خشم
        </div>
        {POP_ITEMS.map((item) => {
          const docked = frame >= item.dockEnd;
          const active = frame >= item.popStart && frame < item.dockEnd;
          return (
            <div
              key={item.id}
              style={{
                fontSize: 19,
                fontWeight: active || docked ? 700 : 500,
                color: docked ? "#E2E8F0" : active ? "#FDE68A" : "rgba(148,163,184,0.45)",
                padding: "4px 0",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span>{docked ? "✓" : active ? "●" : "○"}</span>
              <span>{item.shortLabel}</span>
            </div>
          );
        })}
      </div>

      {activeItem && (() => {
        const enter = spring({
          frame: frame - activeItem.popStart,
          fps,
          config: { damping: 14, stiffness: 140 },
        });
        const dockP = frame > activeItem.holdEnd
          ? interpolate(frame, [activeItem.holdEnd, activeItem.dockEnd], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
          : 0;
        const cardScale = interpolate(dockP, [0, 1], [enter, 0.45]);
        const cardY = interpolate(dockP, [0, 1], [1095, 250]);
        const cardX = interpolate(dockP, [0, 1], [0, 240]);
        const cardOpacity = interpolate(dockP, [0, 0.7, 1], [1, 0.8, 0]);
        return (
          <div
            style={{
              position: "absolute",
              top: cardY,
              left: 90 + cardX,
              width: 900,
              padding: "26px 32px",
              borderRadius: 26,
              background: "rgba(15, 18, 24, 0.95)",
              border: "2px solid rgba(251, 191, 36, 0.82)",
              boxShadow: "0 22px 54px rgba(0, 0, 0, 0.68)",
              transform: `scale(${cardScale})`,
              opacity: cardOpacity,
              direction: "rtl",
              textAlign: "right",
              fontFamily: HMK_V2_FONT,
            }}
          >
            <div style={{ fontSize: 21, fontWeight: 700, color: "#FBBF24", marginBottom: 6 }}>
              {activeItem.badge}
            </div>
            <div style={{ fontSize: 36, fontWeight: 900, color: "#F8FAFC", marginBottom: 6 }}>
              {activeItem.title}
            </div>
            <div style={{ fontSize: 26, fontWeight: 500, color: "#CBD5E1", lineHeight: 1.4 }}>
              {activeItem.subtitle}
            </div>
          </div>
        );
      })()}
    </AbsoluteFill>
  );
};

export const Ep22_SilentSuppression: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pos = getInterpolatedStagePos(frame);
  const heartX = 540 + pos.x;
  const heartY = 760 + pos.y;

  const rescuerStart = f(67.8);
  const rescuerEnd = f(72.1);

  return (
    <AbsoluteFill style={{ backgroundColor: "#080A0F" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={EP22_NARRATIVE_CAMERA_CUTS}
        actorKeyframes={EP22_ACTOR_KEYFRAMES}
        cameraMode="gentle_drift"
        showCompassBackdrop
      >
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 42%, rgba(28, 32, 40, 0.42) 0%, rgba(10, 12, 16, 0.82) 72%, rgba(6, 7, 10, 0.94) 100%)",
            pointerEvents: "none",
          }}
        />

        <AbsoluteFill
          style={{
            background: `radial-gradient(circle 460px at ${heartX}px ${heartY}px, rgba(${pos.color}, 0.28) 0%, rgba(${pos.color}, 0.10) 42%, rgba(0, 0, 0, 0) 78%)`,
            pointerEvents: "none",
          }}
        />

        <HmkBrandSignatureHook
          heartCenterX={540}
          heartCenterY={760}
          brandTopPx={152}
        />

        <div
          style={{
            position: "absolute",
            left: 140,
            top: 233,
            transform: "scale(0.78)",
            transformOrigin: "top left",
            pointerEvents: "none",
          }}
        >
          <HmkActorRigV2
            keyframes={EP22_ACTOR_KEYFRAMES}
            audioEnvelope={envData}
          />
        </div>

        <div
          style={{
            position: "absolute",
            left: heartX - 24,
            top: heartY - 24,
            width: 48,
            height: 48,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(${pos.color}, 0.72) 0%, rgba(${pos.color}, 0) 72%)`,
            pointerEvents: "none",
          }}
        />

        <CentralBoldHook frame={frame} />
        <ReframeIlluminatedCard frame={frame} heartX={heartX} heartY={heartY} />
        <PopOutAndCornerDockChecklist frame={frame} fps={fps} />
        <ShareTransferBanner frame={frame} />

        <HmkTherapeuticRescuer
          startFrame={rescuerStart}
          endFrame={rescuerEnd}
          top={1075}
          question="تو یا کدوم عزیزت پشتِ «مهم نیست» قایم می‌شین؟"
        />

        <HmkCaptionTrack
          cues={EP22_CAPTION_CUES}
          audioEnvelope={envData}
          bottomOffsetPx={370}
        />

        <HmkBrandBadgeV2
          position="bottom-center"
          glow={frame >= EP22_TOTAL_FRAMES - 120}
        />
      </HmkSceneStageV2>
    </AbsoluteFill>
  );
};

export const Ep22SilentSuppressionRoot: React.FC = () => (
  <Composition
    id="Ep22-SilentSuppression"
    component={Ep22_SilentSuppression}
    durationInFrames={EP22_TOTAL_FRAMES}
    fps={EP22_FPS}
    width={1080}
    height={1920}
  />
);

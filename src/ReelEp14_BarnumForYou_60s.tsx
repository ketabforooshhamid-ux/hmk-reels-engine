import React from "react";
import { AbsoluteFill, Composition, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkKineticCallout } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import envData from "./ep14_barnum_for_you_audio_envelope.json";

export const EP14_BARNUM_FPS = 30;
export const EP14_BARNUM_TOTAL_FRAMES = 1445;

const SNAP_BREAK_FRAME = 266; // 8.88s: exact transition from Golden Trap to Cold Analytical Reality

const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 266),
  NARRATIVE_CAMERA.claustrophobicPressure(266, 633),
  NARRATIVE_CAMERA.explainingPan(633, 1104),
  NARRATIVE_CAMERA.clarityRelease(1104, EP14_BARNUM_TOTAL_FRAMES),
];

// [L-015] Actor wrapped at left=140, top=233, scale=0.78 -> dead-center x=540, feet at y=1035 in floor circle, head top at y=614
const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 59, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: -5, handPose: "open" },
  { frame: 170, emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 5, handPose: "closed" },
  { frame: 266, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach" },
  { frame: 380, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 485, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: -12, handPose: "open" },
  { frame: 515, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach" },
  { frame: 615, emotion: "explaining", stageX: 0, stageY: 0, facingDeg: -12, handPose: "open" },
  { frame: 640, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open" },
  { frame: 850, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach" },
  { frame: 1048, emotion: "neutral", stageX: 0, stageY: 0, facingDeg: 6, handPose: "open" },
  { frame: 1104, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "reach" },
];

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 1.35, text: "این ویدیو رو رد نکن..." },
  { startSec: 1.9, endSec: 3.45, text: "دقیقاً برای کسیه که الان داره این رو می‌بینه." },
  { startSec: 3.45, endSec: 5.1, text: "این روزا بیشتر از اونی که نشون می‌دی، خسته‌ای." },
  { startSec: 5.6, endSec: 8.2, text: "و یه نفر هست که بهش فکر می‌کنی، ولی چیزی نمی‌گی." },
  { startSec: 8.85, endSec: 12.1, text: "صبر کن! اگه الان سر تکون دادی، تلهٔ من کار کرد!" },
  { startSec: 12.55, endSec: 17.4, text: "سالِ ۱۹۴۹، یه روانشناس به ۳۹ دانشجو یه تحلیل شخصیتِ اختصاصی داد؛" },
  { startSec: 17.4, endSec: 21.0, text: "اما همه یک برگهٔ یکسان داشتن و میانگینِ دقت شد ۴ از ۵!" },
  { startSec: 21.05, endSec: 26.25, text: "این ایمان یا فال رو کم‌ارزش نمی‌کنه؛ فقط نشون می‌ده ذهنِ ما جاهای خالی رو پر می‌کنه و معنی می‌سازه." },
  { startSec: 26.5, endSec: 31.2, text: "پس پیامِ واقعیِ امروزت اینه: منتظرِ نشونه نمون؛" },
  { startSec: 31.2, endSec: 34.6, text: "همین الان یه جمله بنویس که دلت می‌خواد یکی بهت بگه و بفرستش برای خودت." },
  { startSec: 34.95, endSec: 36.6, text: "«دقیقاً همین رو لازم داشتم»... حدس می‌زدم!" },
  { startSec: 36.8, endSec: 47.65, text: "اگر برات جالب بود یه سر به پیجم بزن یا اگر می‌خوای گمم نکنی فالو کن؛ چون یادت نره..." },
];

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
    badge: "یافتهٔ ۱ از ۲",
    title: "آزمایش فورر (۱۹۴۹): ۳۹ دانشجو = ۱ برگه",
    subtitle: "همه فکر کردن تحلیلِ اختصاصیِ خودشه!",
    shortLabel: "۱. ۳۹ دانشجو = ۱ برگهٔ یکسان",
    popStart: 380,
    holdEnd: 485,
    dockEnd: 510,
  },
  {
    id: 2,
    badge: "یافتهٔ ۲ از ۲",
    title: "میانگینِ دقت: ۴ از ۵",
    subtitle: "ذهن جاهای خالی رو پر می‌کنه و معنی می‌سازه",
    shortLabel: "۲. دقت ۴ از ۵ — ذهن معنی می‌سازه",
    popStart: 515,
    holdEnd: 615,
    dockEnd: 640,
  },
];

// Illusion of Life helper: Anticipation -> Squash & Stretch -> Follow-through & Settle
function getIllusionOfLifeActorTransform(frame: number): string {
  let sx = 1;
  let sy = 1;
  let tx = 0;
  let ty = 0;
  let rot = 0;

  const hookBeats = [4, 59, 105, 170, 266, 1048];
  for (const b of hookBeats) {
    if (frame >= b && frame < b + 16) {
      const t = frame - b;
      const pulse = Math.sin((t / 16) * Math.PI);
      sy += (b === 266 ? 0.05 : 0.032) * pulse;
      sx -= (b === 266 ? 0.035 : 0.022) * pulse;
      ty -= (b === 266 ? 10 : 5) * pulse;
    }
  }

  for (const item of POP_ITEMS) {
    const antStart = item.popStart - 10;
    if (frame >= antStart && frame <= item.dockEnd + 14) {
      if (frame < item.popStart) {
        const p = interpolate(frame, [antStart, item.popStart], [0, 1], {
          easing: Easing.inOut(Easing.quad),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        sx = 1 + 0.055 * p;
        sy = 1 - 0.065 * p;
        ty = 12 * p;
        tx = 8 * p;
        rot = 2.2 * p;
      } else if (frame < item.popStart + 22) {
        const t = frame - item.popStart;
        const p = interpolate(t, [0, 8, 22], [0, 1, 0.35], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        sx = 1 - 0.05 * p;
        sy = 1 + 0.075 * p;
        ty = -14 * p;
        rot = -1.5 * p;
      } else if (frame < item.holdEnd) {
        const breath = Math.sin((frame - item.popStart) * 0.14);
        sx = 1 + 0.01 * breath;
        sy = 1 - 0.01 * breath;
        ty = -4 + 2 * breath;
      } else if (frame < item.dockEnd) {
        const p = interpolate(frame, [item.holdEnd, (item.holdEnd + item.dockEnd) / 2, item.dockEnd], [0, 1, 0.55], {
          easing: Easing.inOut(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        tx = -16 * p;
        ty = 4 * p;
        rot = -2.4 * p;
        sx = 1 + 0.03 * p;
        sy = 1 - 0.03 * p;
      } else {
        const t = frame - item.dockEnd;
        const decay = Math.exp(-t * 0.28) * Math.cos(t * 0.65);
        tx = -9 * decay;
        rot = -1.4 * decay;
        sy = 1 + 0.025 * decay;
        sx = 1 - 0.02 * decay;
      }
      break;
    }
  }

  return `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
}

const GoldenTrapAmbientProp: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= SNAP_BREAK_FRAME) return null;

  const particles = Array.from({ length: 14 }, (_, i) => {
    const baseX = ((i * 73) % 960) + 60;
    const baseY = ((i * 137) % 1400) + 180;
    const driftY = Math.sin(frame * 0.04 + i) * 28 - frame * 0.45;
    const driftX = Math.cos(frame * 0.03 + i * 1.7) * 16;
    const size = 6 + (i % 4) * 3;
    const opacity = 0.28 + 0.25 * Math.sin(frame * 0.08 + i);
    return { baseX, baseY, driftX, driftY, size, opacity };
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 34%, rgba(251, 191, 36, 0.24) 0%, rgba(217, 119, 6, 0.1) 48%, rgba(12, 8, 2, 0.36) 100%)",
        }}
      />
      {particles.map((p, idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            left: p.baseX + p.driftX,
            top: p.baseY + p.driftY,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            backgroundColor: "#FDE68A",
            boxShadow: "0 0 14px rgba(251, 191, 36, 0.75)",
            opacity: p.opacity,
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          top: 235,
          left: 80,
          width: 920,
          borderRadius: 24,
          padding: "22px 30px",
          background: "linear-gradient(135deg, rgba(120, 53, 15, 0.72), rgba(15, 10, 4, 0.84))",
          border: "2px solid rgba(251, 191, 36, 0.65)",
          boxShadow: "0 16px 40px rgba(245, 158, 11, 0.22)",
          direction: "rtl",
          fontFamily: HMK_V2_FONT,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 30, fontWeight: 700, color: "#FDE68A", marginBottom: 8 }}>
          🕯️ پیامِ امروز
        </div>
        <div style={{ fontSize: 40, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.35 }}>
          {frame < 105
            ? "برای کسیه که الان داره این رو می‌بینه..."
            : frame < 170
            ? "بیشتر از اونی که نشون می‌دی، خسته‌ای..."
            : "به یه نفر فکر می‌کنی، ولی چیزی نمی‌گی..."}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SnapBreakFlashProp: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < SNAP_BREAK_FRAME || frame > SNAP_BREAK_FRAME + 8) return null;
  const op = interpolate(frame, [SNAP_BREAK_FRAME, SNAP_BREAK_FRAME + 8], [0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#E0F2FE",
        opacity: op,
        pointerEvents: "none",
      }}
    />
  );
};

const PopOutAndCornerDockProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < 370 || frame > 795) return null;

  const dockedItems = POP_ITEMS.filter((item) => frame >= item.dockEnd);
  const activeItem = POP_ITEMS.find((item) => frame >= item.popStart && frame < item.dockEnd);

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {dockedItems.length > 0 && (
        <div
          style={{
            position: "absolute",
            top: 230,
            left: 50,
            width: 405,
            backgroundColor: "rgba(9, 13, 22, 0.92)",
            border: "2px solid rgba(56, 189, 248, 0.5)",
            borderRadius: 20,
            padding: "16px 20px",
            boxShadow: "0 14px 36px rgba(0, 0, 0, 0.55)",
            direction: "rtl",
            fontFamily: HMK_V2_FONT,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 800, color: "#38BDF8", marginBottom: 10 }}>
            اثر بارنوم (فورر ۱۹۴۹)
          </div>
          {dockedItems.map((it) => (
            <div
              key={it.id}
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: "#F8FAFC",
                marginBottom: 8,
                padding: "6px 10px",
                borderRadius: 10,
                backgroundColor: "rgba(56, 189, 248, 0.14)",
              }}
            >
              ✓ {it.shortLabel}
            </div>
          ))}
        </div>
      )}

      {activeItem && (() => {
        const popSpring = spring({
          frame: frame - activeItem.popStart,
          fps,
          config: { damping: 14, stiffness: 180, mass: 0.8 },
        });
        const dockT =
          frame >= activeItem.holdEnd
            ? interpolate(frame, [activeItem.holdEnd, activeItem.dockEnd], [0, 1], {
                easing: Easing.inOut(Easing.cubic),
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            : 0;

        const left = interpolate(dockT, [0, 1], [80, 50]);
        const top = interpolate(dockT, [0, 1], [260, 230]);
        const width = interpolate(dockT, [0, 1], [920, 405]);
        const scale = interpolate(popSpring, [0, 1], [0.72, 1]) * interpolate(dockT, [0, 1], [1, 0.65]);
        const opacity = interpolate(dockT, [0, 0.85, 1], [1, 0.9, 0]);

        return (
          <div
            style={{
              position: "absolute",
              left,
              top,
              width,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
              opacity,
              backgroundColor: "rgba(10, 16, 28, 0.96)",
              border: "3px solid #38BDF8",
              borderRadius: 26,
              padding: "24px 30px",
              boxShadow: "0 20px 55px rgba(56, 189, 248, 0.28)",
              direction: "rtl",
              fontFamily: HMK_V2_FONT,
              zIndex: 60,
            }}
          >
            <div style={{ fontSize: 24, fontWeight: 800, color: "#38BDF8", marginBottom: 8 }}>
              {activeItem.badge}
            </div>
            <div style={{ fontSize: 38, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.3 }}>
              {activeItem.title}
            </div>
            <div style={{ fontSize: 26, fontWeight: 600, color: "#CBD5E1", marginTop: 10 }}>
              {activeItem.subtitle}
            </div>
          </div>
        );
      })()}
    </AbsoluteFill>
  );
};

const PhoneNoteCardProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 815 || frame > 1042) return null;

  const enter = spring({ frame: frame - 815, fps, config: { damping: 16, stiffness: 160 } });
  const noteText = "تو اونقدر که فکر می‌کنی عقب نیستی.";
  const charsVisible = Math.floor(
    interpolate(frame, [855, 985], [0, noteText.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 240,
        left: 110,
        width: 860,
        transform: `scale(${interpolate(enter, [0, 1], [0.85, 1])})`,
        backgroundColor: "rgba(15, 23, 42, 0.95)",
        border: "2.5px solid #FBBF24",
        borderRadius: 26,
        padding: "24px 30px",
        boxShadow: "0 20px 50px rgba(0,0,0,0.65)",
        direction: "rtl",
        fontFamily: HMK_V2_FONT,
      }}
    >
      <div style={{ fontSize: 24, fontWeight: 700, color: "#FBBF24", marginBottom: 12 }}>
        📝 یادداشتِ امروز برای خودم
      </div>
      <div style={{ fontSize: 38, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.4 }}>
        {noteText.slice(0, charsVisible)}
        <span style={{ color: "#FBBF24", opacity: frame % 16 < 8 ? 1 : 0 }}>|</span>
      </div>
    </div>
  );
};

const CommentBubbleProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 1045 || frame > 1130) return null;

  const pop = spring({ frame: frame - 1045, fps, config: { damping: 13, stiffness: 200 } });

  return (
    <div
      style={{
        position: "absolute",
        top: 250,
        left: 130,
        width: 820,
        transform: `scale(${interpolate(pop, [0, 1], [0.75, 1])})`,
        backgroundColor: "rgba(15, 23, 42, 0.96)",
        border: "2.5px solid #38BDF8",
        borderRadius: 28,
        padding: "24px 30px",
        boxShadow: "0 20px 50px rgba(56, 189, 248, 0.25)",
        direction: "rtl",
        fontFamily: HMK_V2_FONT,
      }}
    >
      <div style={{ fontSize: 36, fontWeight: 900, color: "#FFFFFF" }}>
        «دقیقاً همین رو لازم داشتم 🥹»
      </div>
      {frame >= 1072 && (
        <div style={{ fontSize: 28, fontWeight: 800, color: "#FBBF24", marginTop: 12 }}>
          ↩ حدس می‌زدم. 😉
        </div>
      )}
    </div>
  );
};

export const ReelEp14_BarnumForYou_60s: React.FC = () => {
  const frame = useCurrentFrame();
  const envArr = (envData as { envelope: number[] }).envelope;
  const mouthOpen = envArr[Math.min(frame, envArr.length - 1)] ?? 0;
  const actorTransform = getIllusionOfLifeActorTransform(frame);

  return (
    <AbsoluteFill style={{ backgroundColor: frame < SNAP_BREAK_FRAME ? "#140E05" : "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2 cuts={CAMERA_CUTS} accentColor={frame < SNAP_BREAK_FRAME ? "#FBBF24" : "#38BDF8"}>
        <div
          style={{
            position: "absolute",
            left: 140,
            top: 233,
            width: 800,
            height: 1120,
            transform: `scale(0.78) ${actorTransform}`,
            transformOrigin: "center bottom",
          }}
        >
          <HmkActorRigV2 keyframes={ACTOR_KEYFRAMES} mouthOpen={mouthOpen} />
        </div>
      </HmkSceneStageV2>

      <GoldenTrapAmbientProp />
      <SnapBreakFlashProp />

      {frame < 250 && (
        <HmkBrandSignatureHook
          hookLine="این ویدیو رو رد نکن؛ دقیقاً برای توئه"
          startFrame={0}
          endFrame={105}
        />
      )}

      {frame >= SNAP_BREAK_FRAME && frame <= 368 && (
        <HmkKineticCallout
          title="تلهٔ من بود! 🎯"
          subtitle="اگه الان سر تکون دادی، اثر بارنوم کار کرد"
          placement="upper-left"
          topPx={245}
          accentColor="#38BDF8"
          startFrame={SNAP_BREAK_FRAME}
          endFrame={368}
        />
      )}

      <PopOutAndCornerDockProp />
      <PhoneNoteCardProp />
      <CommentBubbleProp />

      {frame >= 633 && frame <= 795 && (
        <HmkTherapeuticRescuer
          question="ذهنِ ما جاهای خالی رو پر می‌کنه؛ حالا چه جمله‌ای می‌خوای امروز برای خودت بسازی؟"
          startFrame={645}
          endFrame={790}
          badgeLabel="آگاهی"
          top={230}
        />
      )}

      {frame >= 1130 && frame <= 1440 && (
        <HmkKineticCallout
          title="گمم نکنی ← فالو کن"
          subtitle="چون یادت نره؛ این ویدیو رو رد نکن..."
          placement="upper-left"
          topPx={245}
          accentColor="#EF4444"
          startFrame={1130}
          endFrame={1440}
        />
      )}

      <HmkCaptionTrack cues={CAPTION_CUES} audioEnvelope={envData} />

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 4,
          width: `${(frame / EP14_BARNUM_TOTAL_FRAMES) * 100}%`,
          backgroundColor: frame < SNAP_BREAK_FRAME ? "rgba(251, 191, 36, 0.75)" : "rgba(56, 189, 248, 0.65)",
        }}
      />
    </AbsoluteFill>
  );
};

export const ReelEp14BarnumForYouRoot: React.FC = () => {
  return (
    <Composition
      id="Reel-Ep14-BarnumForYou-60s"
      component={ReelEp14_BarnumForYou_60s}
      durationInFrames={EP14_BARNUM_TOTAL_FRAMES}
      fps={EP14_BARNUM_FPS}
      width={1080}
      height={1920}
    />
  );
};

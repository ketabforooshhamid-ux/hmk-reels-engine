import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HmkBrandBadgeV2 } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import { ControlCircleCard } from "./components/ControlCircleCard";
import { FutureRoomBubble } from "./components/FutureRoomBubble";
import { PriceTagScaleProp } from "./components/PriceTagScaleProp";
import envData from "./ep28_price_tag_trap_env.json";

export const EP28_PRICE_TAG_FPS = 30;
export const EP28_PRICE_TAG_TOTAL_FRAMES = 1125; // 37.5s

const f = (sec: number) => Math.round(sec * EP28_PRICE_TAG_FPS);

// Cue timings aligned to ep28_PriceTagTrap_Brief.md (update from final mix.wav via silencedetect)
export const EP28_PRICE_TAG_CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.25, endSec: 1.55, text: "ساعت دو شبه.", emphasis: true },
  { startSec: 1.75, endSec: 4.00, text: "قیمت یخچال می‌گردم... و عقبم.", emphasis: true },
  { startSec: 4.25, endSec: 6.80, text: "ته ذهن پسر ۲۵ ساله یه قصه‌ست:" },
  { startSec: 7.05, endSec: 9.80, text: "وقتی همه‌چیزو بخرم، زندگی شروع می‌شه.", emphasis: true },
  { startSec: 10.10, endSec: 12.50, text: "ولی زندگی همین الان داره می‌گذره.", emphasis: true },
  { startSec: 12.80, endSec: 15.60, text: "اعتراف: شب‌ها نمی‌گردم که بخرم؛" },
  { startSec: 15.85, endSec: 18.20, text: "می‌گردم ببینم چقدر عقبم.", emphasis: true },
  { startSec: 18.45, endSec: 21.00, text: "اینجا قیمت، حکم ارزش من می‌شه.", emphasis: true },
  { startSec: 21.30, endSec: 23.60, text: "اسمش: تله برچسب قیمت.", emphasis: true },
  { startSec: 23.85, endSec: 26.30, text: "قیمت دست من نیست؛ معناش چرا." },
  { startSec: 26.55, endSec: 29.00, text: "نیاز امروز رو از قصه جدا کن.", emphasis: true },
  { startSec: 29.30, endSec: 31.60, text: "عدد رو بلند به یه نفر بگو." },
  { startSec: 31.85, endSec: 34.70, text: "این عدد، قیمت یخچاله؛ ارزش تو نیست.", emphasis: true },
  { startSec: 35.00, endSec: 37.30, text: "تو کدوم رو عقب انداختی؟", emphasis: true },
];

const cueStart = (idx: number, lead = 5) =>
  Math.max(0, f(EP28_PRICE_TAG_CAPTION_CUES[idx].startSec) - lead);
const cueEnd = (idx: number) => f(EP28_PRICE_TAG_CAPTION_CUES[idx].endSec);

const EP28_CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, cueEnd(1)),
  NARRATIVE_CAMERA.overShoulderProp(cueStart(2), cueEnd(4), "right"),
  NARRATIVE_CAMERA.claustrophobicPressure(cueStart(5), cueEnd(7)),
  NARRATIVE_CAMERA.explainingPan(cueStart(8), cueEnd(10)),
  NARRATIVE_CAMERA.lowAngleRelease(cueStart(11), EP28_PRICE_TAG_TOTAL_FRAMES),
];

const EP28_ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "anxious", facingDeg: 0, handPose: "temple", spineBendDeg: -2, heartGlow: 0.92 },
  { frame: cueStart(2), emotion: "anxious", facingDeg: 6, gazeY: -4, handPose: "open", heartGlow: 0.9 },
  { frame: cueStart(5), emotion: "anxious", facingDeg: -4, handPose: "fist", spineBendDeg: 6, orbitSpread: 0.62, heartGlow: 0.88 },
  { frame: cueStart(8), emotion: "explaining", facingDeg: 0, handPose: "open", orbitSpread: 1.34, heartGlow: 0.96 },
  { frame: cueStart(11), emotion: "clarity", facingDeg: 0, handPose: "reach", heartGlow: 1.0 },
];

const PunchChip: React.FC<{
  startFrame: number;
  endFrame: number;
  text: string;
  accent?: string;
}> = ({ startFrame, endFrame, text, accent = "#FBBF24" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < startFrame || frame > endFrame) return null;

  const enter = spring({ frame: frame - startFrame, fps, config: { damping: 14, stiffness: 190 } });
  const exit = interpolate(frame, [endFrame - 5, endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 1085,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: enter * exit,
        transform: `translateY(${(1 - enter) * 12}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: HMK_V2_FONT,
          fontSize: 34,
          fontWeight: 900,
          color: "#F8FAFC",
          background: "rgba(15, 23, 42, 0.88)",
          border: `1.5px solid ${accent}`,
          borderRadius: 999,
          padding: "10px 28px",
          direction: "rtl",
          boxShadow: "0 12px 32px rgba(0,0,0,0.45)",
        }}
      >
        {text}
      </div>
    </div>
  );
};

const TrapNameCard: React.FC<{ startFrame: number; endFrame: number }> = ({
  startFrame,
  endFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < startFrame || frame > endFrame) return null;

  const enter = spring({ frame: frame - startFrame, fps, config: { damping: 15, stiffness: 170 } });
  const exit = interpolate(frame, [endFrame - 6, endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 215,
        left: 84,
        right: 84,
        opacity: enter * exit,
        transform: `translateY(${(1 - enter) * -12}px)`,
        direction: "rtl",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: "rgba(15, 23, 42, 0.90)",
          border: "1.5px solid rgba(251, 191, 36, 0.55)",
          borderRadius: 22,
          padding: "14px 24px",
          textAlign: "center",
          boxShadow: "0 14px 36px rgba(0, 0, 0, 0.45)",
        }}
      >
        <div
          style={{
            fontFamily: HMK_V2_FONT,
            fontSize: 32,
            fontWeight: 900,
            color: "#FDE68A",
          }}
        >
          تلهٔ برچسبِ قیمت
        </div>
        <div
          style={{
            fontFamily: HMK_V2_FONT,
            fontSize: 20,
            fontWeight: 700,
            color: "#CBD5E1",
            marginTop: 4,
          }}
        >
          معنا دست منه — نه قیمت بازار
        </div>
      </div>
    </div>
  );
};

export const Ep28_PriceTagTrap: React.FC = () => {
  const frame = useCurrentFrame();

  const phoneGlowStart = f(3.2);
  const phoneGlowEnd = cueEnd(1);
  const roomStart = cueStart(2);
  const roomEnd = cueEnd(4);
  const scaleStart = cueStart(5);
  const scaleHeavy = cueStart(7);
  const scaleRelease = cueStart(12);
  const scaleEnd = cueEnd(12);
  const controlStart = cueStart(8);
  const controlEnd = cueEnd(10);
  const rescuerStart = cueStart(13);
  const rescuerEnd = EP28_PRICE_TAG_TOTAL_FRAMES;

  const heartColor =
    frame >= cueStart(8) ? "251, 191, 36" : "239, 68, 68";

  const controlRows = [
    { label: "قیمت بازار", mark: "✗" as const, ok: false, triggerFrame: cueStart(9) },
    { label: "نرخ ارز", mark: "✗" as const, ok: false, triggerFrame: cueStart(9) + 18 },
    { label: "معنای قیمت", mark: "✓" as const, ok: true, triggerFrame: cueStart(9) + 34 },
    { label: "اولویت امروز", mark: "✓" as const, ok: true, triggerFrame: cueStart(10) },
    { label: "گفتن عدد", mark: "✓" as const, ok: true, triggerFrame: cueStart(11) },
  ];

  const ghostOpacity = interpolate(
    frame,
    [scaleStart, scaleStart + 18, scaleEnd - 12, scaleEnd],
    [0, 0.42, 0.42, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <HmkSceneStageV2
        cameraCuts={EP28_CAMERA_CUTS}
        actorKeyframes={EP28_ACTOR_KEYFRAMES}
        cameraMode="gentle_drift"
        showCompassBackdrop
      >
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 42%, rgba(28, 32, 40, 0.42) 0%, rgba(10, 12, 16, 0.84) 72%, rgba(5, 7, 11, 0.96) 100%)",
            pointerEvents: "none",
          }}
        />

        <AbsoluteFill
          style={{
            background: `radial-gradient(circle 440px at 540px 770px, rgba(${heartColor}, 0.24) 0%, rgba(${heartColor}, 0.08) 44%, rgba(0, 0, 0, 0) 78%)`,
            pointerEvents: "none",
          }}
        />

        {ghostOpacity > 0.02 && (
          <svg
            width={160}
            height={280}
            viewBox="0 0 160 280"
            style={{
              position: "absolute",
              right: 95,
              top: 520,
              opacity: ghostOpacity,
              pointerEvents: "none",
            }}
          >
            <circle cx={80} cy={46} r={24} fill="#64748B" />
            <path d="M36 190 C36 110, 124 110, 124 190 Z" fill="#475569" />
          </svg>
        )}

        <div
          style={{
            position: "absolute",
            left: 228,
            top: 415,
            transform: "scale(0.86)",
            transformOrigin: "top center",
            pointerEvents: "none",
          }}
        >
          <HmkActorRigV2 keyframes={EP28_ACTOR_KEYFRAMES} audioEnvelope={envData} />
        </div>
      </HmkSceneStageV2>

      {/* HUD & Props strictly outside HmkSceneStageV2 so camera drift never crops them */}
      <HmkBrandSignatureHook heartCenterX={540} heartCenterY={770} brandTopPx={118} />

      {frame >= phoneGlowStart && frame <= phoneGlowEnd && (
        <div
          style={{
            position: "absolute",
            top: 245,
            left: 84,
            padding: "10px 18px",
            borderRadius: 16,
            background: "rgba(15, 23, 42, 0.86)",
            border: "1px solid rgba(239, 68, 68, 0.45)",
            fontFamily: HMK_V2_FONT,
            fontSize: 22,
            fontWeight: 700,
            color: "#FCA5A5",
            direction: "rtl",
          }}
        >
          لیست قیمت یخچال • ۰۲:۰۰ بامداد
        </div>
      )}

      <FutureRoomBubble
        startFrame={roomStart}
        endFrame={roomEnd}
        lifePassingFrame={cueStart(4)}
      />

      <PriceTagScaleProp
        startFrame={scaleStart}
        heavyFrame={scaleHeavy}
        releaseFrame={scaleRelease}
        endFrame={scaleEnd}
      />

      <TrapNameCard startFrame={controlStart} endFrame={controlEnd} />

      <ControlCircleCard
        startFrame={controlStart}
        endFrame={controlEnd}
        rows={controlRows}
        topPx={995}
      />

      <PunchChip startFrame={0} endFrame={cueEnd(1)} text="۰۲:۰۰ — عقبم؟" accent="#EF4444" />
      <PunchChip startFrame={roomStart} endFrame={roomEnd} text="وقتی بخرم ← شروع" accent="#F59E0B" />
      <PunchChip startFrame={scaleStart} endFrame={cueEnd(7)} text="قیمت = حکم" accent="#EF4444" />
      <PunchChip startFrame={cueStart(11)} endFrame={cueEnd(12)} text="این عدد ≠ ارزشِ تو" accent="#FDE68A" />

      <HmkTherapeuticRescuer
        startFrame={rescuerStart}
        endFrame={rescuerEnd}
        top={1060}
        question="تو کدوم رو عقب انداختی؟"
      />

      <HmkCaptionTrack
        cues={EP28_PRICE_TAG_CAPTION_CUES}
        audioEnvelope={envData}
        bottomOffsetPx={360}
      />

      <HmkBrandBadgeV2
        position="bottom-center"
        glow={frame >= EP28_PRICE_TAG_TOTAL_FRAMES - 120}
      />
    </AbsoluteFill>
  );
};

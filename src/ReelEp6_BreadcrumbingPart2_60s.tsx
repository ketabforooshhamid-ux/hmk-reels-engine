import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import {
  CameraCut,
  HmkSceneStageV2,
  NARRATIVE_CAMERA,
} from "./HmkSceneStageV2";
import {
  HMK_V2_FONT,
  HMK_V2_FONT_CSS,
  HmkBrandBadgeV2,
  HmkKineticCallout,
} from "./HmkKineticTypeV2";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HmkGhostSilhouette } from "./HmkGhostSilhouette";
import { TactileBreadcrumbPool, TactileHeartTether } from "./HmkTactileProps";
import ep6Envelope from "./ep6_breadcrumbing_part2_env.json";

export const EP6_FPS = 30;
export const EP6_DURATION_SEC = 54;
export const EP6_TOTAL_FRAMES = EP6_DURATION_SEC * EP6_FPS; // 1620

// Locked 1:1 to silencedetect of ep6_breadcrumbing_part2_vo.wav (53.86s)
const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 1.63, text: "تو به اون دل نبستی؛", emphasis: true },
  { startSec: 1.76, endSec: 4.04, text: "تو فقط دلت نمی‌آد وقتِ تلف‌شده‌ت رو ببازی.", emphasis: true },
  { startSec: 4.42, endSec: 6.55, text: "برای همین، هر بار که می‌خوای بری،" },
  { startSec: 6.55, endSec: 8.79, text: "با یه پیامِ نصفه‌و‌نیمه برمی‌گردی سرِ خط." },
  { startSec: 9.27, endSec: 12.02, text: "ساعت‌ها گوشی رو چک می‌کنی و توی دلت می‌گی:" },
  { startSec: 12.48, endSec: 15.08, text: "این همه صبر کردم، یعنی همه‌ش الکی بود؟", emphasis: true },
  { startSec: 15.87, endSec: 18.05, text: "پس وقتی وسطِ شب فقط یه استیکر" },
  { startSec: 18.05, endSec: 20.07, text: "یا یه حال‌پرسیِ سرد می‌فرسته،" },
  { startSec: 20.43, endSec: 22.32, text: "مغزت همون خُرده‌نون رو می‌گیره" },
  { startSec: 22.55, endSec: 24.4, text: "تا مجبور نشه قبول کنه باخته.", emphasis: true },
  { startSec: 25.04, endSec: 26.05, text: "اما واقعیت اینه:", emphasis: true },
  { startSec: 26.16, endSec: 27.98, text: "اون بهت امید نمی‌ده که بمونه؛" },
  { startSec: 28.29, endSec: 30.39, text: "فقط می‌خواد مطمئن شه هنوز توی صفی.", emphasis: true },
  { startSec: 31.03, endSec: 34.26, text: "و هر چی بیشتر برای جبرانِ گذشته‌ت صبر کنی،" },
  { startSec: 34.41, endSec: 36.82, text: "صورت‌حسابِ این انتظار سنگین‌تر می‌شه.", emphasis: true },
  { startSec: 37.49, endSec: 38.96, text: "موندن توی رابطه‌ی نیمه‌کاره،" },
  { startSec: 39.22, endSec: 40.1, text: "وفاداری نیست؛", emphasis: true },
  { startSec: 40.4, endSec: 41.97, text: "فرار از قبولِ یه ضرره.", emphasis: true },
  { startSec: 42.49, endSec: 45.35, text: "روزی که بپذیری اون زمانِ رفته برنمی‌گرده،" },
  { startSec: 45.69, endSec: 47.18, text: "دیگه با خُرده‌نون سیر نمی‌شی؛" },
  { startSec: 47.64, endSec: 48.32, text: "آزاد می‌شی.", emphasis: true },
  { startSec: 48.94, endSec: 52.21, text: "برای دریافت تمرینِ خروج از تلهٔ هزینهٔ ازدست‌رفته،" },
  { startSec: 52.47, endSec: 53.69, text: "عدد «۶» رو کامنت کن.", emphasis: true },
];

// V2.8 Narrative Cinematography
const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 270),
  NARRATIVE_CAMERA.overShoulderProp(270, 750, "right"),
  {
    ...NARRATIVE_CAMERA.claustrophobicPressure(750, 1275),
    glassWallGap: 265,
    hardCut: true, // Zero-frame snap cut at "اما واقعیت اینه"
  },
  NARRATIVE_CAMERA.explainingPan(1275, 1410, 1),
  NARRATIVE_CAMERA.lowAngleRelease(1410, EP6_TOTAL_FRAMES),
];

// V2.8 Keyframes (Candle-yellow hook -> Mirror Confession reach -> Red Sunk-Cost trap -> Gold Tether Snap)
const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 140, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0, heartGlow: 0.72 },
  { frame: 150, emotion: "neutral", stageX: -14, stageY: 142, facingDeg: 4, handPose: "reach", gazeX: 3, gazeY: 1, heartGlow: 0.62 },
  // Act 2: Mirror Confession + Breadcrumb Pool lure + Ghost Silhouette
  { frame: 270, emotion: "neutral", stageX: -58, stageY: 144, facingDeg: 14, handPose: "reach", gazeX: 10, gazeY: -2, heartGlow: 0.68 },
  { frame: 560, emotion: "neutral", stageX: -48, stageY: 146, facingDeg: 12, handPose: "closed", gazeX: 10, gazeY: 0, heartGlow: 0.54 },
  // Act 3: Hard cut to Red Anxiety Sunk-Cost Trap
  { frame: 750, emotion: "anxious", stageX: 0, stageY: 148, facingDeg: -6, handPose: "fist", gazeX: -5, gazeY: -2, heartGlow: 0.94 },
  { frame: 1030, emotion: "anxious", stageX: -12, stageY: 150, facingDeg: 8, handPose: "temple", gazeX: 6, gazeY: 2, heartGlow: 0.98 },
  // Act 4A: Tether Snap -> Warm Gold Explaining
  { frame: 1275, emotion: "explaining", stageX: -18, stageY: 140, facingDeg: 4, handPose: "open", gazeX: 2, gazeY: -2, heartGlow: 0.95 },
  // Act 4B: Low-Angle Gold Clarity Release
  { frame: 1410, emotion: "clarity", stageX: 0, stageY: 132, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: -2, heartGlow: 1.0 },
  { frame: EP6_TOTAL_FRAMES, emotion: "clarity", stageX: 0, stageY: 132, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0, heartGlow: 1.0 },
];

/** Act 3 Editorial Contrast Card (790-1260f): Sunk Cost Trap vs Loyalty */
const SunkCostContrastCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < 790 || frame > 1260) return null;

  const localFrame = frame - 790;
  const enter = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 190 } });
  const exit = interpolate(frame, [1235, 1260], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        top: 230,
        left: 72,
        right: 72,
        padding: "20px 24px",
        borderRadius: 24,
        background: "rgba(9, 13, 22, 0.9)",
        border: "1.5px solid rgba(239, 68, 68, 0.55)",
        boxShadow: "0 20px 48px rgba(0, 0, 0, 0.78)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 18,
        opacity: enter * exit,
        transform: `scale(${interpolate(enter, [0, 1], [0.95, 1])})`,
        zIndex: 28,
      }}
    >
      <div style={{ flex: 1, padding: "12px 14px", borderRadius: 16, background: "rgba(30, 41, 59, 0.45)", opacity: 0.58 }}>
        <div style={{ fontFamily: HMK_V2_FONT, fontSize: 20, fontWeight: 700, color: "#94A3B8", marginBottom: 6 }}>
          تصورِ تو
        </div>
        <div style={{ fontFamily: HMK_V2_FONT, fontSize: 23, fontWeight: 800, color: "#CBD5E1", textDecoration: "line-through" }}>
          وفاداری به رابطه
        </div>
      </div>

      <div style={{ fontFamily: HMK_V2_FONT, fontSize: 26, fontWeight: 900, color: "#EF4444" }}>
        ≠
      </div>

      <div style={{ flex: 1, padding: "12px 14px", borderRadius: 16, background: "rgba(239, 68, 68, 0.14)", border: "1px solid rgba(239, 68, 68, 0.5)" }}>
        <div style={{ fontFamily: HMK_V2_FONT, fontSize: 20, fontWeight: 700, color: "#FCA5A5", marginBottom: 6 }}>
          واقعیتِ روانی
        </div>
        <div style={{ fontFamily: HMK_V2_FONT, fontSize: 23, fontWeight: 800, color: "#F8FAFC" }}>
          فرار از قبولِ ضرر
        </div>
      </div>
    </div>
  );
};

export const ReelEp6_BreadcrumbingPart2_60s: React.FC = () => {
  const frame = useCurrentFrame();

  // V2.8 Dyadic Ghost Silhouette + Tactile Breadcrumb Pool + Heart Tether choreography
  const ghostX = interpolate(frame, [270, 620, 750, 1275, 1360], [780, 835, 855, 865, 950], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ghostOpacity = interpolate(frame, [265, 315, 1275, 1360], [0, 0.52, 0.45, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const poolOpacity = interpolate(frame, [285, 330, 1245, 1290], [0, 0.88, 0.78, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tetherOpacity = interpolate(frame, [300, 345], [0, 0.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>
      <HmkSceneStageV2 cameraCuts={CAMERA_CUTS} actorKeyframes={ACTOR_KEYFRAMES}>
        <HmkGhostSilhouette
          x={ghostX}
          y={540}
          scale={0.66}
          opacity={ghostOpacity}
          rimColor={frame < 750 ? "#F59E0B" : "#EF4444"}
          tiltDeg={frame > 1275 ? 10 : -4}
        />

        <TactileBreadcrumbPool x={700} y={1270} opacity={poolOpacity} />

        <TactileHeartTether
          fromX={interpolate(frame, [270, 560, 750, 1030, 1275], [482, 492, 540, 528, 522], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
          fromY={interpolate(frame, [270, 560, 750, 1030, 1275], [1009, 1011, 1018, 1020, 1005], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
          toX={ghostX}
          toY={520}
          color={frame < 750 ? "#F59E0B" : "#EF4444"}
          tension={frame < 750 ? 0.55 : 0.94}
          snapFrame={1275}
          opacity={tetherOpacity}
        />

        <div
          style={{
            position: "absolute",
            left: 140,
            top: 410,
            width: 800,
            height: 1020,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <HmkActorRigV2 keyframes={ACTOR_KEYFRAMES} audioEnvelope={ep6Envelope} />
        </div>
      </HmkSceneStageV2>

      {/* HUD Overlays mounted OUTSIDE HmkSceneStageV2 so camera zoom/pan never crops them */}
      <SunkCostContrastCard />

      <HmkKineticCallout
        title="تلهٔ وقتِ تلف‌شده"
        subtitle="موندن برای جبرانِ صبرِ قبلی"
        startFrame={120}
        endFrame={265}
        accentColor="#F59E0B"
        topPx={230}
      />

      <HmkCaptionTrack cues={CAPTION_CUES} audioEnvelope={ep6Envelope} />
      <HmkBrandBadgeV2 handle="hamidhmk.ir" />
    </AbsoluteFill>
  );
};

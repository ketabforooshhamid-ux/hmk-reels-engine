import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  ActorV2Keyframe,
  getActorHeartPosition,
  HmkActorRigV2,
} from "./HmkActorRigV2";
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
import {
  TactileBreadcrumbPool,
  TactileHeartTether,
  TactileQueueBadge,
} from "./HmkTactileProps";
import ep6Envelope from "./ep6_breadcrumbing_part2_env.json";

export const EP6_FPS = 30;
export const EP6_DURATION_SEC = 58;
export const EP6_TOTAL_FRAMES = EP6_DURATION_SEC * EP6_FPS; // 1740

// Locked 1:1 to silencedetect of ep6_breadcrumbing_part2_vo.wav (57.80s)
const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 1.27, text: "تو به اون دل نبستی؛", emphasis: true },
  { startSec: 1.56, endSec: 3.94, text: "فقط دلت نمی‌آد وقتِ تلف‌شده‌ت رو ببازی.", emphasis: true },
  { startSec: 4.62, endSec: 6.72, text: "برای همین، هر بار که می‌خوای بری،" },
  { startSec: 7.01, endSec: 9.49, text: "با یه پیامِ نصفه‌و‌نیمه برمی‌گردی سرِ خط." },
  { startSec: 10.35, endSec: 12.94, text: "ساعت‌ها گوشی رو چک می‌کنی و توی دلت می‌گی:" },
  { startSec: 13.47, endSec: 16.23, text: "این همه صبر کردم، یعنی همه‌ش الکی بود؟", emphasis: true },
  { startSec: 17.43, endSec: 19.95, text: "پس وقتی وسطِ شب، فقط یه استیکر" },
  { startSec: 19.95, endSec: 22.37, text: "یا یه احوال‌پرسیِ خشک و بی‌رمق می‌فرسته،" },
  { startSec: 22.69, endSec: 24.3, text: "مغزت همون خُرده‌نون رو می‌گیره" },
  { startSec: 24.52, endSec: 26.36, text: "تا مجبور نشه قبول کنه باخته.", emphasis: true },
  { startSec: 27.16, endSec: 28.01, text: "اما واقعیت اینه:", emphasis: true },
  { startSec: 28.71, endSec: 30.44, text: "اون بهت امید نمی‌ده که بمونه؛" },
  { startSec: 31.02, endSec: 32.79, text: "فقط می‌خواد مطمئن شه هنوز توی صفی.", emphasis: true },
  { startSec: 33.9, endSec: 36.57, text: "و هر چی بیشتر به امیدِ جبرانِ گذشته‌ت صبر کنی،" },
  { startSec: 36.84, endSec: 38.97, text: "تاوانِ این انتظار سنگین‌تر می‌شه.", emphasis: true },
  { startSec: 39.98, endSec: 42.66, text: "موندن توی یه رابطه‌ی نیمه‌کاره وفاداری نیست؛", emphasis: true },
  { startSec: 43.17, endSec: 45.06, text: "فرار از قبولِ یه ضرره.", emphasis: true },
  { startSec: 46.14, endSec: 49.5, text: "روزی که بپذیری اون زمانِ رفته دیگه برنمی‌گرده،" },
  { startSec: 49.77, endSec: 51.25, text: "دیگه با خُرده‌نون سیر نمی‌شی؛" },
  { startSec: 51.9, endSec: 52.62, text: "آزاد می‌شی.", emphasis: true },
  { startSec: 53.71, endSec: 56.38, text: "برای دریافتِ تمرینِ خروج از تله‌ی هزینه‌ی ازدست‌رفته،" },
  { startSec: 56.62, endSec: 57.75, text: "عددِ «۶» رو کامنت کن.", emphasis: true },
];

// V2.9 Narrative Cinematography
const CAMERA_CUTS: CameraCut[] = [
  NARRATIVE_CAMERA.hookLock(0, 300),
  NARRATIVE_CAMERA.overShoulderProp(300, 810, "right"),
  {
    ...NARRATIVE_CAMERA.claustrophobicPressure(810, 1365),
    glassWallGap: 265,
    hardCut: true,
  },
  NARRATIVE_CAMERA.explainingPan(1365, 1548, 1),
  NARRATIVE_CAMERA.lowAngleRelease(1548, EP6_TOTAL_FRAMES),
];

// V2.9 Keyframes
const ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: 0, emotion: "neutral", stageX: 0, stageY: 140, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0, heartGlow: 0.72 },
  { frame: 165, emotion: "neutral", stageX: -14, stageY: 142, facingDeg: 4, handPose: "reach", gazeX: 3, gazeY: 1, heartGlow: 0.62 },
  // Act 2: Mirror Confession + Breadcrumb Shards + Distant Figure
  { frame: 300, emotion: "neutral", stageX: -58, stageY: 144, facingDeg: 14, handPose: "reach", gazeX: 10, gazeY: -2, heartGlow: 0.68 },
  { frame: 600, emotion: "neutral", stageX: -48, stageY: 146, facingDeg: 12, handPose: "closed", gazeX: 10, gazeY: 0, heartGlow: 0.54 },
  // Act 3: Hard cut to Red Anxiety Sunk-Cost Trap
  { frame: 810, emotion: "anxious", stageX: 0, stageY: 148, facingDeg: -6, handPose: "fist", gazeX: -5, gazeY: -2, heartGlow: 0.94 },
  { frame: 1110, emotion: "anxious", stageX: -12, stageY: 150, facingDeg: 8, handPose: "temple", gazeX: 6, gazeY: 2, heartGlow: 0.98 },
  // Act 4A: Tether Snap -> Warm Gold Explaining
  { frame: 1365, emotion: "explaining", stageX: -18, stageY: 140, facingDeg: 4, handPose: "open", gazeX: 2, gazeY: -2, heartGlow: 0.95 },
  // Act 4B: Low-Angle Gold Clarity Release
  { frame: 1548, emotion: "clarity", stageX: 0, stageY: 132, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: -2, heartGlow: 1.0 },
  { frame: EP6_TOTAL_FRAMES, emotion: "clarity", stageX: 0, stageY: 132, facingDeg: 0, handPose: "open", gazeX: 0, gazeY: 0, heartGlow: 1.0 },
];

/** Act 3 Editorial Contrast Card (850-1350f): Sunk Cost Trap vs Loyalty */
const SunkCostContrastCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < 850 || frame > 1350) return null;

  const localFrame = frame - 850;
  const enter = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 190 } });
  const exit = interpolate(frame, [1325, 1350], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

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
        background: "rgba(9, 13, 22, 0.92)",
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

  // Exact pixel-locked heart center on 1080x1920 stage
  const heartPos = getActorHeartPosition(frame, ACTOR_KEYFRAMES, ep6Envelope, 140, 410);

  // Distant Figure appears ONLY for Act 2 breadcrumbing (295..805) and Act 4A snap moment (1310..1395)
  const ghostX = interpolate(frame, [300, 660, 805, 1310, 1395], [780, 825, 845, 845, 920], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const act2Ghost = interpolate(frame, [295, 335, 765, 805], [0, 0.52, 0.48, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const snapGhost = interpolate(frame, [1305, 1335, 1365, 1395], [0, 0.44, 0.44, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ghostOpacity = Math.max(act2Ghost, snapGhost);

  // Breadcrumb shards appear strictly during Act 2 message/sticker lure (315..780)
  const crumbOpacity = interpolate(frame, [315, 355, 740, 780], [0, 0.92, 0.88, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Tether connects exact heart center to distant figure's cold glint when present, or snaps at 1365
  const tetherOpacity = Math.max(
    interpolate(frame, [320, 360, 765, 805], [0, 0.85, 0.82, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    interpolate(frame, [1310, 1335], [0, 0.85], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <style>{HMK_V2_FONT_CSS}</style>
      <HmkSceneStageV2 cameraCuts={CAMERA_CUTS} actorKeyframes={ACTOR_KEYFRAMES}>
        <HmkGhostSilhouette
          x={ghostX}
          y={540}
          scale={0.66}
          opacity={ghostOpacity}
          rimColor={frame < 810 ? "#F59E0B" : "#EF4444"}
          tiltDeg={frame > 1365 ? 10 : -4}
        />

        <TactileBreadcrumbPool x={680} y={660} opacity={crumbOpacity} />

        <TactileHeartTether
          fromX={heartPos.x}
          fromY={heartPos.y}
          toX={ghostX - 24}
          toY={555}
          color={frame < 810 ? "#F59E0B" : "#EF4444"}
          tension={frame < 810 ? 0.55 : 0.94}
          snapFrame={1365}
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

      {/* Queue Indicator locked to Cue 13: "فقط می‌خواد مطمئن شه هنوز توی صفی." (31.02s..32.79s) */}
      <div
        style={{
          position: "absolute",
          top: 190,
          left: 0,
          right: 0,
          pointerEvents: "none",
        }}
      >
        <TactileQueueBadge
          startFrame={915}
          endFrame={1055}
          label="در صفِ انتظار"
          accentColor="#EF4444"
        />
      </div>

      <HmkKineticCallout
        title="تلهٔ وقتِ تلف‌شده"
        subtitle="موندن برای جبرانِ صبرِ قبلی"
        startFrame={125}
        endFrame={290}
        accentColor="#F59E0B"
        topPx={230}
      />

      <HmkCaptionTrack cues={CAPTION_CUES} audioEnvelope={ep6Envelope} />
      <HmkBrandBadgeV2 />
    </AbsoluteFill>
  );
};

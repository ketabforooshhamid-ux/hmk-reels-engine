import React from "react";
import { loadFont } from "@remotion/google-fonts/Vazirmatn";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { HMK_V4_PALETTE as P } from "./palette";

const { fontFamily: VAZIR } = loadFont("normal", {
  weights: ["400", "700", "800", "900"],
  subsets: ["arabic", "latin"],
});

export const HMK_V4_PILOT_FPS = 30;
export const HMK_V4_PILOT_DURATION_SEC = 32;
export const HMK_V4_PILOT_TOTAL_FRAMES =
  HMK_V4_PILOT_FPS * HMK_V4_PILOT_DURATION_SEC;

interface CaptionBeat {
  startSec: number;
  endSec: number;
  text: string;
  accent?: "gold" | "coral" | "teal";
}

const CAPTION_BEATS: CaptionBeat[] = [
  { startSec: 0.0, endSec: 2.2, text: "فقط گفتی «نه»...", accent: "coral" },
  { startSec: 2.4, endSec: 5.8, text: "ولی سریع شروع کردی به توضیح", accent: "coral" },
  { startSec: 6.0, endSec: 9.8, text: "هر جمله، یک وزنه‌ی تازه", accent: "coral" },
  { startSec: 10.0, endSec: 13.8, text: "تا طرفِ مقابل دلخور نشه", accent: "coral" },
  { startSec: 14.0, endSec: 18.2, text: "تو آرامش می‌خواستی، نه بازجویی", accent: "gold" },
  { startSec: 18.6, endSec: 22.8, text: "یک جمله‌ی کوتاه کافیه", accent: "teal" },
  { startSec: 23.0, endSec: 25.4, text: "«الان نمی‌رسم» — تمام.", accent: "teal" },
];

const EXCUSE_BUBBLES = [
  { label: "ببخشید...", dropSec: 0.15, w: 184, h: 58, color: "#F47E6E" },
  { label: "منظورم این بود", dropSec: 2.5, w: 226, h: 58, color: "#EF6A58" },
  { label: "اگه ناراحت شدی", dropSec: 4.8, w: 238, h: 58, color: "#E85D4A" },
  { label: "قول می‌دم جبران کنم", dropSec: 7.2, w: 262, h: 58, color: "#DE4E3B" },
  { label: "واقعاً تقصیر من نبود", dropSec: 9.5, w: 274, h: 58, color: "#CC4130" },
];

/** Minimal editorial figure carrying emotional posture */
const EditorialFigure: React.FC<{
  x: number;
  y: number;
  stress: number;
  release: number;
}> = ({ x, y, stress, release }) => {
  const slump = stress * (1 - release);
  const headTilt = interpolate(slump, [0, 1], [0, 14]);
  const shoulderDrop = interpolate(slump, [0, 1], [0, 22]);
  const heartColor =
    release > 0.45 ? P.teal : slump > 0.45 ? P.coral : P.gold;
  const heartGlow =
    release > 0.45
      ? "rgba(13, 148, 136, 0.28)"
      : slump > 0.45
      ? "rgba(232, 93, 74, 0.28)"
      : "rgba(245, 158, 11, 0.26)";

  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx={0} cy={-78 + shoulderDrop} r={66} fill={heartGlow} />
      <ellipse cx={0} cy={92} rx={48} ry={10} fill="rgba(30, 36, 48, 0.12)" />
      <line x1={-16} y1={12} x2={-22} y2={90} stroke={P.ink} strokeWidth={14} strokeLinecap="round" />
      <line x1={16} y1={12} x2={22} y2={90} stroke={P.ink} strokeWidth={14} strokeLinecap="round" />
      <path
        d={`M -34 ${-96 + shoulderDrop} Q 0 ${-110 + shoulderDrop} 34 ${-96 + shoulderDrop} L 28 18 Q 0 26 -28 18 Z`}
        fill={P.ink}
      />
      <circle cx={0} cy={-54 + shoulderDrop * 0.75} r={14 + release * 3} fill={heartColor} />
      <circle
        cx={0}
        cy={-54 + shoulderDrop * 0.75}
        r={23 + release * 5}
        fill="none"
        stroke={heartColor}
        strokeOpacity={0.42}
        strokeWidth={3}
      />
      <path
        d={`M -32 ${-86 + shoulderDrop} Q ${-60 - release * 8} ${-48 + slump * 18} ${-50 + slump * 12} ${-10 + slump * 22}`}
        fill="none"
        stroke={P.ink}
        strokeWidth={12}
        strokeLinecap="round"
      />
      <path
        d={`M 32 ${-86 + shoulderDrop} Q ${60 + release * 8} ${-48 + slump * 18} ${50 - slump * 12} ${-10 + slump * 22}`}
        fill="none"
        stroke={P.ink}
        strokeWidth={12}
        strokeLinecap="round"
      />
      <g transform={`translate(${slump * 6}, ${-134 + shoulderDrop}) rotate(${headTilt})`}>
        <circle cx={0} cy={0} r={30} fill={P.ink} />
        <path
          d="M -16 -14 A 20 20 0 0 1 12 -18"
          fill="none"
          stroke="rgba(255, 248, 238, 0.28)"
          strokeWidth={4}
          strokeLinecap="round"
        />
      </g>
    </g>
  );
};

export const VisualMetaphorReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const release = spring({
    frame: Math.max(0, Math.round((sec - 18.2) * fps)),
    fps,
    config: { damping: 14, stiffness: 90, mass: 0.9 },
  });

  const loopFade = interpolate(sec, [31.2, 32.0], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const droppedWeight = EXCUSE_BUBBLES.reduce((acc, b) => {
    const t = spring({
      frame: Math.max(0, Math.round((sec - b.dropSec) * fps)),
      fps,
      config: { damping: 13, stiffness: 160, mass: 0.8 },
    });
    return acc + t;
  }, 0);

  const normalizedStress = Math.min(1, droppedWeight / EXCUSE_BUBBLES.length);
  const targetTiltDeg = interpolate(normalizedStress, [0, 1], [-4, -19.5]);
  const currentTiltDeg =
    targetTiltDeg * (1 - release) + Math.sin(sec * 1.4) * (1 - normalizedStress * 0.6) * 0.6;

  const camScale = 1 + Math.sin(sec * 0.65) * 0.008;

  const pivotX = 540;
  const pivotY = 740;
  const beamHalf = 278;
  const tiltRad = (Math.abs(currentTiltDeg) * Math.PI) / 180;
  const sign = currentTiltDeg < 0 ? 1 : -1;
  const lX = pivotX - beamHalf * Math.cos(tiltRad);
  const lY = pivotY + sign * beamHalf * Math.sin(tiltRad);
  const rX = pivotX + beamHalf * Math.cos(tiltRad);
  const rY = pivotY - sign * beamHalf * Math.sin(tiltRad);

  const activeCaption = CAPTION_BEATS.find(
    (c) => sec >= c.startSec && sec <= c.endSec
  );

  const captionOpacity = activeCaption
    ? interpolate(
        sec,
        [
          activeCaption.startSec,
          activeCaption.startSec + 0.18,
          activeCaption.endSec - 0.16,
          activeCaption.endSec,
        ],
        [0, 1, 1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      )
    : 0;

  const accentColor =
    activeCaption?.accent === "teal"
      ? P.teal
      : activeCaption?.accent === "gold"
      ? P.gold
      : P.coral;

  const rescuerOpacity = interpolate(
    sec,
    [25.2, 25.6, 28.5, 28.9],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const ctaOpacity = interpolate(sec, [28.7, 29.1, 31.6, 32.0], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const progressPct = Math.min(100, (sec / HMK_V4_PILOT_DURATION_SEC) * 100);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${P.bgTop} 0%, ${P.bgBottom} 100%)`,
        fontFamily: VAZIR,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${P.gridDot} 2px, transparent 2px)`,
          backgroundSize: "44px 44px",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            release > 0.35
              ? "radial-gradient(circle at 50% 42%, rgba(13, 148, 136, 0.14) 0%, transparent 62%)"
              : `radial-gradient(circle at 38% 46%, rgba(232, 93, 74, ${0.06 + normalizedStress * 0.10}) 0%, transparent 58%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          height: 6,
          width: `${progressPct}%`,
          background: release > 0.35 ? P.teal : P.coral,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 64,
          display: "flex",
          alignItems: "center",
          gap: 10,
          opacity: 0.85,
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: release > 0.35 ? P.teal : P.gold,
          }}
        />
        <span
          style={{
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "0.09em",
            color: P.ink,
          }}
        >
          HAMIDHMK.IR
        </span>
      </div>

      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camScale})`,
          transformOrigin: "50% 50%",
        }}
      >
        <line x1={120} y1={1322} x2={960} y2={1322} stroke={P.woodShadow} strokeWidth={4} strokeLinecap="round" />
        <EditorialFigure x={540} y={1230} stress={normalizedStress} release={release} />
        <path d="M 480 842 L 600 842 L 560 740 L 520 740 Z" fill={P.brassDark} opacity={0.92} />
        <rect x={445} y={838} width={190} height={18} rx={9} fill={P.ink} />
        <line x1={lX} y1={lY} x2={rX} y2={rY} stroke={P.brass} strokeWidth={16} strokeLinecap="round" />
        <circle cx={pivotX} cy={pivotY} r={22} fill={P.ink} />
        <circle cx={pivotX} cy={pivotY} r={10} fill={release > 0.35 ? P.teal : P.gold} />
        <line x1={lX} y1={lY} x2={lX} y2={lY + 86} stroke={P.brassDark} strokeWidth={5} />
        <path
          d={`M ${lX - 146} ${lY + 86} Q ${lX} ${lY + 122} ${lX + 146} ${lY + 86}`}
          fill={P.coralSoft}
          stroke={P.brassDark}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <line x1={rX} y1={rY} x2={rX} y2={rY + 86} stroke={P.brassDark} strokeWidth={5} />
        <path
          d={`M ${rX - 120} ${rY + 86} Q ${rX} ${rY + 116} ${rX + 120} ${rY + 86}`}
          fill={P.tealSoft}
          stroke={P.brassDark}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <g transform={`translate(${rX}, ${rY + 46})`}>
          <rect x={-92} y={-32} width={184} height={64} rx={18} fill={P.teal} stroke="#FFFFFF" strokeWidth={3} />
          <text x={0} y={9} textAnchor="middle" fill="#FFFFFF" fontFamily={VAZIR} fontSize={28} fontWeight={800}>
            الان نمی‌رسم
          </text>
        </g>

        {EXCUSE_BUBBLES.map((bubble, i) => {
          const drop = spring({
            frame: Math.max(0, Math.round((sec - bubble.dropSec) * fps)),
            fps,
            config: { damping: 14, stiffness: 155, mass: 0.8 },
          });
          if (drop <= 0.02) return null;
          const startY = -120;
          const restY = lY + 52 - i * 66;
          const floatUpY = release * (380 + i * 70);
          const y = interpolate(drop, [0, 1], [startY, restY]) - floatUpY;
          const xDrift = Math.sin(sec * 2.4 + i) * release * 55;
          const opacity = interpolate(release, [0, 0.72, 1], [1, 0.25, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const bubbleScale = interpolate(drop, [0, 1], [0.82, 1]);

          return (
            <g key={bubble.label} transform={`translate(${lX + xDrift}, ${y}) scale(${bubbleScale})`} opacity={opacity}>
              <rect
                x={-bubble.w / 2}
                y={-bubble.h / 2}
                width={bubble.w}
                height={bubble.h}
                rx={18}
                fill={bubble.color}
                stroke="#FFFFFF"
                strokeWidth={2.5}
              />
              <text x={0} y={9} textAnchor="middle" fill="#FFFFFF" fontFamily={VAZIR} fontSize={25} fontWeight={700}>
                {bubble.label}
              </text>
            </g>
          );
        })}

        {release > 0.1 && release < 0.98 && (
          <circle
            cx={pivotX}
            cy={pivotY}
            r={interpolate(release, [0.1, 0.98], [40, 340], { easing: Easing.out(Easing.cubic) })}
            fill="none"
            stroke={P.teal}
            strokeWidth={6}
            strokeOpacity={interpolate(release, [0.1, 0.98], [0.55, 0])}
          />
        )}
      </svg>

      {rescuerOpacity > 0.01 && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 230,
            left: 72,
            right: 72,
            opacity: rescuerOpacity,
            transform: `translateY(${(1 - rescuerOpacity) * -18}px)`,
            background: P.cardBg,
            backdropFilter: "blur(14px)",
            border: `2px solid ${P.teal}`,
            borderRadius: 28,
            padding: "28px 34px",
            boxShadow: P.cardShadow,
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 800, color: P.tealDeep, marginBottom: 10 }}>
            یک سوال ساده
          </div>
          <div style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.45, color: P.ink }}>
            توضیح اضافه می‌دی تا بفهمن،
            <br />
            یا فقط تا ناراحت نشن؟
          </div>
        </div>
      )}

      {activeCaption && captionOpacity > 0.01 && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            bottom: 350,
            left: 72,
            right: 72,
            display: "flex",
            justifyContent: "center",
            opacity: captionOpacity,
            transform: `translateY(${(1 - captionOpacity) * 16}px)`,
          }}
        >
          <div
            style={{
              background: P.cardBg,
              backdropFilter: "blur(14px)",
              border: `1.5px solid ${P.cardBorder}`,
              borderRight: `7px solid ${accentColor}`,
              borderRadius: 24,
              padding: "20px 34px",
              boxShadow: P.cardShadow,
              fontSize: 44,
              fontWeight: 900,
              lineHeight: 1.38,
              color: P.ink,
              textAlign: "center",
              maxWidth: "100%",
            }}
          >
            {activeCaption.text}
          </div>
        </div>
      )}

      {ctaOpacity > 0.01 && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            bottom: 310,
            left: 72,
            right: 72,
            opacity: ctaOpacity,
            transform: `translateY(${(1 - ctaOpacity) * 18}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 16,
            alignItems: "center",
          }}
        >
          <div style={{ fontSize: 38, fontWeight: 900, color: P.ink, textAlign: "center" }}>
            توی رابطه‌هات کدومشی؟
          </div>
          <div style={{ display: "flex", gap: 16, width: "100%", justifyContent: "center" }}>
            <div
              style={{
                flex: 1,
                background: P.coralSoft,
                border: `2px solid ${P.coral}`,
                borderRadius: 20,
                padding: "18px 20px",
                textAlign: "center",
                fontSize: 28,
                fontWeight: 800,
                color: P.coralDeep,
              }}
            >
              ۱) توضیح می‌دم
            </div>
            <div
              style={{
                flex: 1,
                background: P.tealSoft,
                border: `2px solid ${P.teal}`,
                borderRadius: 20,
                padding: "18px 20px",
                textAlign: "center",
                fontSize: 28,
                fontWeight: 800,
                color: P.tealDeep,
              }}
            >
              ۲) کوتاه می‌گم نه
            </div>
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, color: P.inkMuted }}>
            عددش رو کامنت کن 👇
          </div>
        </div>
      )}

      {loopFade > 0.01 && (
        <div style={{ position: "absolute", inset: 0, background: P.bgTop, opacity: loopFade * 0.85 }} />
      )}
    </AbsoluteFill>
  );
};

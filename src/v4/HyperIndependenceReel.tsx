import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Vazirmatn";
import { HMK_V4_PALETTE } from "./palette";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "600", "800"],
  subsets: ["arabic", "latin"],
});

export const HMK_V4_KW002_FPS = 30;
export const HMK_V4_KW002_DURATION_SEC = 31;
export const HMK_V4_KW002_TOTAL_FRAMES =
  HMK_V4_KW002_FPS * HMK_V4_KW002_DURATION_SEC;

interface CaptionBeat {
  startSec: number;
  endSec: number;
  text: string;
  accent: "coral" | "gold" | "teal";
}

const CAPTION_BEATS: CaptionBeat[] = [
  { startSec: 0.0, endSec: 3.1, text: "هی می‌گی: ولش کن، خودم انجامش می‌دم...", accent: "coral" },
  { startSec: 3.2, endSec: 6.9, text: "اما تا کی می‌تونی همه‌ی بارها رو تنهایی بکشی؟", accent: "coral" },
  { startSec: 7.0, endSec: 11.4, text: "اوایل حس قدرت داره...", accent: "gold" },
  { startSec: 11.5, endSec: 17.2, text: "ولی کم‌کم بقیه هم عادت می‌کنن فقط تماشا کنن", accent: "coral" },
  { startSec: 17.4, endSec: 22.2, text: "کمک خواستن ضعف نیست؛ یعنی خودت هم مهمی", accent: "teal" },
  { startSec: 22.4, endSec: 25.5, text: "دفعه بعد، فقط یکی از کارها رو بسپار.", accent: "teal" },
];

const BOX_ITEMS = [
  { label: "کارهای خونه", dropSec: 0.25, color: "#E85D4A", w: 230, h: 66 },
  { label: "دردسرهای بقیه", dropSec: 3.2, color: "#F0715E", w: 214, h: 64 },
  { label: "تصمیم‌های سخت", dropSec: 6.2, color: "#DE4E3B", w: 240, h: 66 },
  { label: "همه‌ی انتظارها", dropSec: 9.4, color: "#CC4130", w: 206, h: 62 },
  { label: "استرسِ بی‌صدا", dropSec: 12.6, color: "#B83728", w: 224, h: 64 },
];

const SimpleFigure: React.FC<{
  x: number;
  y: number;
  slump: number;
  heartGlow: number;
  color: string;
  armLift: number;
}> = ({ x, y, slump, heartGlow, color, armLift }) => {
  const headTilt = interpolate(slump, [0, 1], [0, 12]);
  const shoulderDrop = interpolate(slump, [0, 1], [0, 18]);

  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={0} cy={142} rx={68} ry={14} fill="rgba(30,36,48,0.08)" />
      <line x1={-22} y1={72} x2={-26} y2={138} stroke={color} strokeWidth={13} strokeLinecap="round" />
      <line x1={22} y1={72} x2={26} y2={138} stroke={color} strokeWidth={13} strokeLinecap="round" />
      <path
        d={`M -40 ${-16 + shoulderDrop} Q 0 ${-28 + shoulderDrop} 40 ${-16 + shoulderDrop} L 34 74 Q 0 84 -34 74 Z`}
        fill={color}
      />
      <circle
        cx={0}
        cy={26 + shoulderDrop * 0.45}
        r={14 + heartGlow * 14}
        fill={HMK_V4_PALETTE.gold}
        opacity={0.18 + heartGlow * 0.42}
      />
      <circle
        cx={0}
        cy={26 + shoulderDrop * 0.45}
        r={8 + heartGlow * 3}
        fill={HMK_V4_PALETTE.gold}
        opacity={0.78 + heartGlow * 0.22}
      />
      <line
        x1={-36}
        y1={-4 + shoulderDrop}
        x2={-58}
        y2={-48 - armLift * 24 + shoulderDrop}
        stroke={color}
        strokeWidth={12}
        strokeLinecap="round"
      />
      <line
        x1={36}
        y1={-4 + shoulderDrop}
        x2={58}
        y2={-48 - armLift * 24 + shoulderDrop}
        stroke={color}
        strokeWidth={12}
        strokeLinecap="round"
      />
      <g transform={`translate(0, ${-56 + shoulderDrop}) rotate(${headTilt})`}>
        <circle cx={0} cy={0} r={32} fill={color} />
      </g>
    </g>
  );
};

export const HyperIndependenceReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const release = spring({
    frame: Math.max(0, Math.round((sec - 17.4) * fps)),
    fps,
    config: { damping: 16, stiffness: 90 },
  });

  const loopFade = interpolate(sec, [30.2, 31.0], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activeBoxes = BOX_ITEMS.reduce((acc, b) => {
    const t = spring({
      frame: Math.max(0, Math.round((sec - b.dropSec) * fps)),
      fps,
      config: { damping: 14, stiffness: 120 },
    });
    return acc + (sec >= b.dropSec ? t : 0);
  }, 0);

  const stress = Math.min(1, activeBoxes / 5) * (1 - release);
  const wobble = Math.sin(sec * 3.8) * stress * 6.5;

  const helperEnter = spring({
    frame: Math.max(0, Math.round((sec - 12.0) * fps)),
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  const mainX = interpolate(release, [0, 1], [540, 390]);
  const helperX = interpolate(release, [0, 1], [820, 690]);

  const activeCaption = CAPTION_BEATS.find(
    (b) => sec >= b.startSec && sec <= b.endSec
  );

  const accentColor =
    activeCaption?.accent === "teal"
      ? HMK_V4_PALETTE.teal
      : activeCaption?.accent === "gold"
      ? HMK_V4_PALETTE.gold
      : HMK_V4_PALETTE.coral;

  const rescuerOpacity = interpolate(
    sec,
    [25.6, 26.0, 28.5, 28.8],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const ctaOpacity = interpolate(sec, [28.7, 29.1, 30.6, 31.0], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const progressPct = Math.min(100, (sec / HMK_V4_KW002_DURATION_SEC) * 100);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${HMK_V4_PALETTE.bgTop} 0%, ${HMK_V4_PALETTE.bgBottom} 100%)`,
        fontFamily,
        direction: "rtl",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 52,
          left: 72,
          right: 72,
          height: 8,
          borderRadius: 99,
          background: "rgba(30,36,48,0.08)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progressPct}%`,
            borderRadius: 99,
            background: release > 0.2 ? HMK_V4_PALETTE.teal : HMK_V4_PALETTE.coral,
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          top: 86,
          right: 72,
          fontSize: 30,
          fontWeight: 600,
          color: HMK_V4_PALETTE.inkSoft,
          opacity: 0.85,
        }}
      >
        hamidhmk.ir
      </div>

      <div
        style={{
          position: "absolute",
          top: 210,
          left: 64,
          right: 64,
          minHeight: 150,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        {activeCaption && (
          <div
            style={{
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.38,
              color: HMK_V4_PALETTE.ink,
              background: "rgba(255,255,255,0.72)",
              padding: "22px 36px",
              borderRadius: 28,
              borderBottom: `6px solid ${accentColor}`,
              boxShadow: "0 14px 40px rgba(30,36,48,0.07)",
            }}
          >
            {activeCaption.text}
          </div>
        )}
      </div>

      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <line
          x1={100}
          y1={1342}
          x2={980}
          y2={1342}
          stroke="rgba(30,36,48,0.10)"
          strokeWidth={4}
          strokeLinecap="round"
        />

        {release > 0.05 && (
          <circle
            cx={540}
            cy={1020}
            r={interpolate(release, [0.05, 0.98], [60, 420], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
            fill="none"
            stroke={HMK_V4_PALETTE.teal}
            strokeWidth={6}
            strokeOpacity={interpolate(release, [0.05, 0.98], [0.5, 0])}
          />
        )}

        <SimpleFigure
          x={mainX}
          y={1195}
          slump={stress}
          heartGlow={release}
          color={HMK_V4_PALETTE.ink}
          armLift={0.6 + release * 0.2}
        />

        {helperEnter > 0.01 && (
          <g opacity={helperEnter}>
            <SimpleFigure
              x={helperX}
              y={1195}
              slump={0}
              heartGlow={release * 0.9}
              color={HMK_V4_PALETTE.teal}
              armLift={release * 0.7}
            />
          </g>
        )}

        {BOX_ITEMS.map((box, i) => {
          if (sec < box.dropSec) return null;
          const drop = spring({
            frame: Math.max(0, Math.round((sec - box.dropSec) * fps)),
            fps,
            config: { damping: 13, stiffness: 125 },
          });

          const sharedToHelper = i >= 3;
          const targetX = sharedToHelper
            ? interpolate(release, [0, 1], [mainX, helperX])
            : mainX;

          const baseStackIdx = sharedToHelper
            ? Math.round(interpolate(release, [0, 1], [i, i - 3]))
            : i;

          const startY = 480;
          const restY = 1045 - baseStackIdx * 74;
          const y = interpolate(drop, [0, 1], [startY, restY]);
          const boxRotate = sharedToHelper
            ? wobble * (1 - release)
            : wobble * (0.35 + i * 0.12);

          return (
            <g
              key={box.label}
              transform={`translate(${targetX}, ${y}) rotate(${boxRotate})`}
            >
              <rect
                x={-box.w / 2}
                y={-box.h / 2}
                width={box.w}
                height={box.h}
                rx={18}
                fill={sharedToHelper && release > 0.35 ? HMK_V4_PALETTE.teal : box.color}
                opacity={0.96}
              />
              <text
                x={0}
                y={10}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize={28}
                fontWeight={700}
                fontFamily={fontFamily}
              >
                {box.label}
              </text>
            </g>
          );
        })}
      </svg>

      {rescuerOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            bottom: 240,
            left: 68,
            right: 68,
            opacity: rescuerOpacity,
            background: "rgba(255,255,255,0.92)",
            borderRadius: 34,
            padding: "36px 40px",
            textAlign: "center",
            boxShadow: "0 20px 55px rgba(30,36,48,0.12)",
            border: `3px solid ${HMK_V4_PALETTE.teal}`,
          }}
        >
          <div style={{ fontSize: 30, fontWeight: 600, color: HMK_V4_PALETTE.teal, marginBottom: 14 }}>
            یک سوال ساده
          </div>
          <div style={{ fontSize: 46, fontWeight: 800, color: HMK_V4_PALETTE.ink, lineHeight: 1.4 }}>
            توی سختی‌ها کمک می‌خوای،
            <br />
            یا تنهایی می‌بری جلو؟
          </div>
        </div>
      )}

      {ctaOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            bottom: 220,
            left: 68,
            right: 68,
            opacity: ctaOpacity,
            background: HMK_V4_PALETTE.ink,
            color: "#FFFFFF",
            borderRadius: 34,
            padding: "38px 36px",
            textAlign: "center",
            boxShadow: "0 22px 60px rgba(30,36,48,0.22)",
          }}
        >
          <div style={{ fontSize: 42, fontWeight: 800, marginBottom: 22 }}>
            تو کدومشی؟
          </div>
          <div
            style={{
              display: "flex",
              gap: 20,
              justifyContent: "center",
              marginBottom: 20,
            }}
          >
            <div
              style={{
                flex: 1,
                background: HMK_V4_PALETTE.teal,
                padding: "18px 16px",
                borderRadius: 20,
                fontSize: 32,
                fontWeight: 700,
              }}
            >
              ۱) کمک می‌خوام
            </div>
            <div
              style={{
                flex: 1,
                background: HMK_V4_PALETTE.coral,
                padding: "18px 16px",
                borderRadius: 20,
                fontSize: 32,
                fontWeight: 700,
              }}
            >
              ۲) تنهایی می‌برم
            </div>
          </div>
          <div style={{ fontSize: 30, fontWeight: 600, opacity: 0.9 }}>
            عددش رو کامنت کن 👇
          </div>
        </div>
      )}

      {loopFade > 0.01 && (
        <AbsoluteFill
          style={{
            background: HMK_V4_PALETTE.bgTop,
            opacity: loopFade,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

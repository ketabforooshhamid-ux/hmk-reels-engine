import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { HMK_V4_PALETTE as P } from "../palette";
import { DepthCardV4, type DepthCardTone } from "./DepthCardV4";
import {
  MOTION_SPRINGS,
  MOTION_TIMING,
  REELS_SAFE_ZONE,
  toPersianDigits,
} from "./motionTokens";

export interface KineticStatBar {
  label: string;
  value: number;
  max?: number;
  displayValue?: string;
  color?: string;
}

export interface KineticStatPopupProps {
  title: string;
  value: number;
  unit?: string;
  subtitle?: string;
  prefix?: string;
  decimals?: number;
  usePersianDigits?: boolean;
  enterFrame?: number;
  exitFrame?: number;
  bars?: KineticStatBar[];
  tone?: DepthCardTone;
  accentColor?: string;
  fontFamily?: string;
  placement?: "top" | "inline";
  style?: React.CSSProperties;
}

export const KineticStatPopup: React.FC<KineticStatPopupProps> = ({
  title,
  value,
  unit = "",
  subtitle,
  prefix = "",
  decimals = 0,
  usePersianDigits = true,
  enterFrame = 0,
  exitFrame,
  bars,
  tone = "linen",
  accentColor = P.goldDeep,
  fontFamily = "'Vazirmatn', 'IRANSansX', system-ui, sans-serif",
  placement = "inline",
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - enterFrame);

  const countProgress = spring({
    frame: Math.max(0, localFrame - 2),
    fps,
    config: MOTION_SPRINGS.settle,
  });

  const currentNumber = interpolate(countProgress, [0, 1], [0, value], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const formattedRaw =
    decimals > 0
      ? currentNumber.toFixed(decimals)
      : Math.round(currentNumber).toString();
  const formattedValue = usePersianDigits
    ? toPersianDigits(formattedRaw)
    : formattedRaw;

  const wrapperStyle: React.CSSProperties =
    placement === "top"
      ? {
          position: "absolute",
          top: REELS_SAFE_ZONE.popupTop,
          right: REELS_SAFE_ZONE.left,
          left: REELS_SAFE_ZONE.right,
          maxWidth: REELS_SAFE_ZONE.contentWidth,
          zIndex: 20,
          ...style,
        }
      : { ...style };

  return (
    <div style={wrapperStyle}>
      <DepthCardV4
        enterFrame={enterFrame}
        exitFrame={exitFrame}
        tone={tone}
        elevation="medium"
        padding={26}
        borderRadius={24}
        direction="rtl"
        style={{ fontFamily }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
            <div
              style={{
                fontSize: 24,
                fontWeight: 600,
                color: P.inkMuted,
                lineHeight: 1.35,
              }}
            >
              {title}
            </div>
            {subtitle ? (
              <div
                style={{
                  fontSize: 19,
                  fontWeight: 400,
                  color: P.inkSoft,
                  lineHeight: 1.4,
                }}
              >
                {subtitle}
              </div>
            ) : null}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 6,
              fontVariantNumeric: "tabular-nums",
              color: accentColor,
              whiteSpace: "nowrap",
            }}
          >
            {prefix ? (
              <span style={{ fontSize: 30, fontWeight: 700 }}>{prefix}</span>
            ) : null}
            <span style={{ fontSize: 56, fontWeight: 800, lineHeight: 1 }}>
              {formattedValue}
            </span>
            {unit ? (
              <span style={{ fontSize: 24, fontWeight: 700, color: P.inkMuted }}>
                {unit}
              </span>
            ) : null}
          </div>
        </div>

        {bars && bars.length > 0 ? (
          <div
            style={{
              marginTop: 22,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            {bars.map((bar, index) => {
              const barSpring = spring({
                frame: Math.max(
                  0,
                  localFrame - 5 - index * MOTION_TIMING.staggerFrames,
                ),
                fps,
                config: MOTION_SPRINGS.barReveal,
              });
              const maxVal = bar.max && bar.max > 0 ? bar.max : 100;
              const pct = Math.max(0, Math.min(100, (bar.value / maxVal) * 100));
              const animatedPct = interpolate(barSpring, [0, 1], [0, pct], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const rawBarLabel = bar.displayValue ?? `${Math.round(bar.value)}`;
              const barDisplay = usePersianDigits
                ? toPersianDigits(rawBarLabel)
                : rawBarLabel;

              return (
                <div
                  key={`${bar.label}-${index}`}
                  style={{ display: "flex", flexDirection: "column", gap: 6 }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontSize: 20,
                      fontWeight: 600,
                      color: P.ink,
                    }}
                  >
                    <span>{bar.label}</span>
                    <span
                      style={{
                        color: bar.color ?? accentColor,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {barDisplay}
                    </span>
                  </div>
                  <div
                    style={{
                      width: "100%",
                      height: 12,
                      borderRadius: 999,
                      backgroundColor: "rgba(30, 36, 48, 0.08)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${animatedPct.toFixed(2)}%`,
                        height: "100%",
                        borderRadius: 999,
                        backgroundColor: bar.color ?? accentColor,
                        transformOrigin: "right center",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ) : null}
      </DepthCardV4>
    </div>
  );
};

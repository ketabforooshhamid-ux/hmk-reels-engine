import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { HMK_EASING, HMK_SPRING } from "./motion/easings";

export interface DynamicEnumItem {
  id: string;
  numberFa: string;
  title: string;
  detail: string;
  startFrame: number;
  endFrame: number;
  accentColor?: string;
}

export interface HmkDynamicEnumerationProps {
  /** 2 to 7 items to display in a responsive safe-zone grid */
  items: DynamicEnumItem[];
  /** Optional header badge shown above the grid */
  headerTitle?: string;
  /** Overall visibility window [gridStartFrame, gridEndFrame] */
  gridStartFrame: number;
  gridEndFrame: number;
  /** Top Y of the grid container (default: 220px, safely below IG top bar) */
  topPx?: number;
  /** Default accent color (warm HMK gold) */
  accentColor?: string;
}

interface SlotCoord {
  x: number;
  y: number;
  width: number;
  height: number;
}

function computeGridSlots(count: number, topPx: number): SlotCoord[] {
  const clamped = Math.max(2, Math.min(7, count));
  const stageWidth = 1080;
  const sideMargin = 72;
  const usableW = stageWidth - sideMargin * 2; // 936px
  const gap = 20;

  if (clamped <= 3) {
    const cardW = Math.floor((usableW - gap * (clamped - 1)) / clamped);
    const cardH = 148;
    const totalW = cardW * clamped + gap * (clamped - 1);
    const startX = (stageWidth - totalW) / 2;
    return Array.from({ length: clamped }, (_, i) => ({
      x: startX + i * (cardW + gap) + cardW / 2,
      y: topPx + cardH / 2,
      width: cardW,
      height: cardH,
    }));
  }

  // 4..7 items -> 2 columns (last odd item centered)
  const cols = 2;
  const cardW = Math.floor((usableW - gap) / cols);
  const cardH = clamped >= 6 ? 118 : 134;
  return Array.from({ length: clamped }, (_, i) => {
    const row = Math.floor(i / cols);
    const isLastOdd = clamped % 2 === 1 && i === clamped - 1;
    const col = i % cols;
    // RTL order: col 0 on right, col 1 on left
    const x = isLastOdd
      ? stageWidth / 2
      : col === 0
      ? stageWidth - sideMargin - cardW / 2
      : sideMargin + cardW / 2;
    return {
      x,
      y: topPx + row * (cardH + gap) + cardH / 2,
      width: cardW,
      height: cardH,
    };
  });
}

/**
 * HMK 3.0 Dynamic Enumeration System (2..7 items):
 * - Displays all items cleanly in a safe-zone grid.
 * - When an item is spoken ([startFrame, endFrame]), it detaches from its grid slot,
 *   moves to the center of attention, enlarges with detail reveal, dims others,
 *   and docks back into its grid position while staying visible.
 */
export const HmkDynamicEnumeration: React.FC<HmkDynamicEnumerationProps> = ({
  items,
  headerTitle,
  gridStartFrame,
  gridEndFrame,
  topPx = 230,
  accentColor = "#FBBF24",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < gridStartFrame || frame > gridEndFrame) return null;

  const visibleItems = items.slice(0, 7);
  const slots = computeGridSlots(visibleItems.length, headerTitle ? topPx + 66 : topPx);

  const containerEnter = interpolate(
    frame,
    [gridStartFrame, gridStartFrame + 10],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: HMK_EASING.snappyIn }
  );
  const containerExit = interpolate(
    frame,
    [gridEndFrame - 10, gridEndFrame],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const containerOpacity = Math.min(containerEnter, containerExit);

  const activeIdx = visibleItems.findIndex(
    (it) => frame >= it.startFrame && frame <= it.endFrame
  );
  const hasActive = activeIdx !== -1;

  const centerX = 540;
  const centerY = 640;

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        inset: 0,
        opacity: containerOpacity,
        pointerEvents: "none",
        fontFamily: "VazirmatnLocal, system-ui, sans-serif",
        zIndex: 35,
      }}
    >
      {headerTitle && (
        <div
          style={{
            position: "absolute",
            top: topPx,
            left: 72,
            right: 72,
            display: "flex",
            justifyContent: "center",
            opacity: hasActive ? 0.35 : 1,
          }}
        >
          <div
            style={{
              padding: "8px 22px",
              borderRadius: 999,
              background: "rgba(9, 13, 22, 0.86)",
              border: `1.5px solid ${accentColor}`,
              color: "#F8FAFC",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            {headerTitle}
          </div>
        </div>
      )}

      {visibleItems.map((item, idx) => {
        const slot = slots[idx];
        const color = item.accentColor ?? accentColor;
        const isActive = idx === activeIdx;
        const isReviewed = frame > item.endFrame;

        // Smooth pop-out -> hold -> dock-back progress (0 = in grid, 1 = centered & zoomed)
        const popIn =
          frame >= item.startFrame
            ? spring({
                frame: frame - item.startFrame,
                fps,
                config: HMK_SPRING.cardPop,
              })
            : 0;
        const dockBack =
          frame > item.endFrame
            ? spring({
                frame: frame - item.endFrame,
                fps,
                config: HMK_SPRING.cardDock,
              })
            : 0;

        const focusAmount = Math.max(0, Math.min(1, popIn - dockBack));

        const x = interpolate(focusAmount, [0, 1], [slot.x, centerX]);
        const y = interpolate(focusAmount, [0, 1], [slot.y, centerY]);
        const scale = interpolate(focusAmount, [0, 1], [1.0, 1.38]);

        const cardOpacity = isActive
          ? 1
          : hasActive
          ? 0.26
          : isReviewed
          ? 0.9
          : 0.72;

        const detailOpacity = interpolate(focusAmount, [0.45, 0.95], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={item.id}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: slot.width,
              minHeight: slot.height,
              transform: `translate(-50%, -50%) scale(${scale})`,
              opacity: cardOpacity,
              zIndex: isActive ? 50 : 10 + idx,
              padding: "16px 20px",
              borderRadius: 20,
              background: isActive
                ? "rgba(9, 13, 24, 0.96)"
                : "rgba(9, 13, 24, 0.82)",
              border: `${isActive ? 2.5 : 1.5}px solid ${
                isActive || isReviewed ? color : "rgba(148, 163, 184, 0.35)"
              }`,
              boxShadow: isActive
                ? `0 22px 54px rgba(0, 0, 0, 0.8), 0 0 36px ${color}33`
                : "0 10px 26px rgba(0, 0, 0, 0.55)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 8,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  minWidth: 34,
                  height: 34,
                  borderRadius: 999,
                  background: isActive || isReviewed ? color : "rgba(148, 163, 184, 0.2)",
                  color: isActive || isReviewed ? "#05070B" : "#E2E8F0",
                  fontSize: 20,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {isReviewed ? "✓" : item.numberFa}
              </span>
              <span
                style={{
                  color: "#F8FAFC",
                  fontSize: 23,
                  fontWeight: 700,
                  lineHeight: 1.3,
                }}
              >
                {item.title}
              </span>
            </div>

            {focusAmount > 0.25 && (
              <div
                style={{
                  opacity: detailOpacity,
                  color: "#CBD5E1",
                  fontSize: 19,
                  lineHeight: 1.45,
                  borderTop: `1px solid ${color}44`,
                  paddingTop: 8,
                }}
              >
                {item.detail}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

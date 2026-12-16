import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HMK_BRAND_PALETTE } from "./brandTokens";
import { HMK_CHARACTER_DNA } from "./characterDNA";
import { HMK_V2_FONT, HMK_V2_FONT_CSS } from "../HmkKineticTypeV2";

export interface HmkUnifiedCoverProps {
  titleFa: string;
  trackLabelFa: string;
  subtitleFa?: string;
}

/**
 * SINGLE SOURCE OF TRUTH (SSOT): Unified Instagram Grid Cover (Frame 0..2).
 * Renders cleanly inside the 1080x1080 center profile-grid safe zone
 * (y: 420..1500) so all Solo & Story posts share one iconic visual grid
 * while clearly displaying each post's topic title.
 */
export const HmkUnifiedCover: React.FC<HmkUnifiedCoverProps> = ({
  titleFa,
  trackLabelFa,
  subtitleFa,
}) => {
  const frame = useCurrentFrame();
  // Visible on frames 0..2 (thumb_offset=0 default Instagram cover frame)
  if (frame > 2) return null;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 42%, ${HMK_BRAND_PALETTE.warmWhite} 0%, ${HMK_BRAND_PALETTE.goldenCream} 54%, ${HMK_BRAND_PALETTE.warmHoney} 100%)`,
        zIndex: 90,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: HMK_V2_FONT,
      }}
    >
      <style>{HMK_V2_FONT_CSS}</style>
      {/* Subtle Architectural Compass Ring in center grid */}
      <svg
        width={1080}
        height={1080}
        viewBox="-540 -540 1080 1080"
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <circle
          cx={0}
          cy={0}
          r={430}
          fill="none"
          stroke="rgba(35, 26, 22, 0.14)"
          strokeWidth={2}
        />
        <circle
          cx={0}
          cy={0}
          r={380}
          fill="none"
          stroke="rgba(200, 109, 81, 0.25)"
          strokeWidth={1.5}
          strokeDasharray="8 10"
        />
      </svg>

      {/* Center 1:1 Profile Grid Safe Card (880x880) */}
      <div
        style={{
          width: 860,
          minHeight: 680,
          borderRadius: 40,
          background: "rgba(255, 253, 246, 0.94)",
          border: `4px solid ${HMK_BRAND_PALETTE.espressoInk}`,
          boxShadow: "12px 14px 0 rgba(35, 26, 22, 0.16)",
          padding: "56px 52px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          direction: "rtl",
          textAlign: "center",
          gap: 28,
        }}
      >
        {/* Top Golden Heart Emblem + Track Pill */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          <svg width={88} height={88} viewBox="-44 -44 88 88">
            <circle
              cx={0}
              cy={0}
              r={34}
              fill={HMK_CHARACTER_DNA.colors.heartCore}
              stroke={HMK_CHARACTER_DNA.colors.inkStroke}
              strokeWidth={3.5}
            />
            <polygon
              points="0,-18 6,-5 18,0 6,5 0,18 -6,5 -18,0 -6,-5"
              fill={HMK_BRAND_PALETTE.warmWhite}
            />
          </svg>
          <div
            style={{
              padding: "10px 28px",
              borderRadius: 999,
              background: HMK_BRAND_PALETTE.espressoInk,
              color: HMK_BRAND_PALETTE.clarityGold,
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            {trackLabelFa}
          </div>
        </div>

        {/* Main Topic Title */}
        <div
          style={{
            fontSize: 66,
            fontWeight: 900,
            color: HMK_BRAND_PALETTE.espressoInk,
            lineHeight: 1.35,
          }}
        >
          {titleFa}
        </div>

        {/* Optional Subtitle + Brand Lockup */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          {subtitleFa ? (
            <div
              style={{
                fontSize: 30,
                fontWeight: 600,
                color: HMK_BRAND_PALETTE.terracotta,
              }}
            >
              {subtitleFa}
            </div>
          ) : null}
          <div
            style={{
              fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: "0.16em",
              color: HMK_BRAND_PALETTE.espressoSoft,
              direction: "ltr",
            }}
          >
            {HMK_CHARACTER_DNA.identity.brandHandle}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

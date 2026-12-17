/**
 * ============================================================================
 * @deprecated ARCHIVED & LOCKED (2026-12-16) — DO NOT MODIFY OR USE FOR NEW REELS
 * ============================================================================
 * Replaced by the canonical two-track standard:
 *   1. Solo Clay V4 (Default):  src/templates/SoloClayV4Template.tsx
 *   2. V4 Studio (Opt-in):      src/templates/V4StudioTemplate.tsx
 *
 * Kept strictly for backward compatibility with legacy compositions.
 * ============================================================================
 */

import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { HmkBrandSignatureHook } from "../HmkBrandSignatureHook";
import { HMK_BRAND_PALETTE, HMK_SAFE_ZONES } from "../shared/brandTokens";
import { HMK_CHARACTER_DNA } from "../shared/characterDNA";
import { HMK_VOICE_CAST } from "../shared/voiceCast";
import { HmkUnifiedCover } from "../shared/HmkUnifiedCover";
import { StoryEpisodeSpec } from "./types";

const FPS = HMK_SAFE_ZONES.fps;

export const StoryV4Template: React.FC<{ spec: StoryEpisodeSpec }> = ({ spec }) => {
  const frame = useCurrentFrame();
  const activeLine =
    spec.lines.find((ln) => frame >= ln.startFrame && frame <= ln.endFrame) ??
    spec.lines[spec.lines.length - 1];

  const speakerId = activeLine?.speaker ?? "narrator";
  const castInfo = HMK_VOICE_CAST[speakerId] ?? HMK_VOICE_CAST.partner;
  const isNarrator = speakerId === "narrator";
  const voiceEnergy = spec.audioEnvelope ? (spec.audioEnvelope[frame] ?? 0.2) : 0.2;
  const heartRadius = 58 + voiceEnergy * 24;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 28%, ${HMK_BRAND_PALETTE.warmWhite} 0%, ${HMK_BRAND_PALETTE.goldenCream} 52%, ${HMK_BRAND_PALETTE.warmHoney} 100%)`,
        fontFamily: "Vazirmatn, sans-serif",
        overflow: "hidden",
      }}
    >
      <HmkUnifiedCover titleFa={spec.titleFa} trackLabelFa={`داستان واقعی • قسمت ${spec.partNumber} از ${spec.totalParts}`} subtitleFa={spec.sceneSettingFa} />
      {spec.audioFile ? <Audio src={staticFile(spec.audioFile)} /> : null}

      <HmkBrandSignatureHook
        brandText={HMK_CHARACTER_DNA.identity.brandHandle}
        theme="v34_editorial"
      />

      {/* Story Header Badge */}
      <div
        style={{
          position: "absolute",
          top: HMK_SAFE_ZONES.topMinPx,
          left: 72,
          right: HMK_SAFE_ZONES.rightMarginPx,
          direction: "rtl",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignSelf: "flex-start",
            padding: "8px 18px",
            borderRadius: 999,
            background: HMK_BRAND_PALETTE.espressoInk,
            color: HMK_BRAND_PALETTE.clarityGold,
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          داستانِ واقعی • قسمت {spec.partNumber} از {spec.totalParts}
        </div>
        <div
          style={{
            fontSize: 40,
            fontWeight: 800,
            color: HMK_BRAND_PALETTE.espressoInk,
            lineHeight: 1.35,
          }}
        >
          {spec.titleFa}
        </div>
        <div
          style={{
            fontSize: 26,
            fontWeight: 600,
            color: HMK_BRAND_PALETTE.sageSlate,
          }}
        >
          {spec.sceneSettingFa}
        </div>
      </div>

      {/* Center Stage: Narrator Heart-Light vs Character Avatar */}
      <div
        style={{
          position: "absolute",
          top: 520,
          left: 90,
          right: 90,
          height: 500,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width={320} height={320} viewBox="-160 -160 320 320">
          <circle
            cx={0}
            cy={0}
            r={heartRadius + 46}
            fill={isNarrator ? HMK_CHARACTER_DNA.colors.heartHalo : castInfo.accentColor}
            opacity={0.22 + voiceEnergy * 0.25}
          />
          <circle
            cx={0}
            cy={0}
            r={heartRadius}
            fill={isNarrator ? HMK_CHARACTER_DNA.colors.heartCore : castInfo.accentColor}
            stroke={HMK_CHARACTER_DNA.colors.inkStroke}
            strokeWidth={HMK_CHARACTER_DNA.proportions.strokeWidthPx}
          />
          {isNarrator ? (
            <polygon
              points="0,-28 10,-8 28,0 10,8 0,28 -10,8 -28,0 -10,-8"
              fill={HMK_BRAND_PALETTE.warmWhite}
            />
          ) : (
            <text
              x={0}
              y={14}
              textAnchor="middle"
              fill={HMK_BRAND_PALETTE.warmWhite}
              fontSize={38}
              fontWeight={800}
            >
              {castInfo.displayFa.slice(0, 1)}
            </text>
          )}
        </svg>

        <div
          style={{
            marginTop: 12,
            padding: "8px 24px",
            borderRadius: 16,
            background: isNarrator ? HMK_BRAND_PALETTE.clarityGold : castInfo.accentColor,
            color: isNarrator ? HMK_BRAND_PALETTE.espressoInk : HMK_BRAND_PALETTE.warmWhite,
            fontSize: 30,
            fontWeight: 800,
            border: `2px solid ${HMK_BRAND_PALETTE.espressoInk}`,
          }}
        >
          {castInfo.displayFa} {isNarrator ? "• صدای راوی" : ""}
        </div>
      </div>

      {/* Active Dialogue Bubble */}
      <div
        style={{
          position: "absolute",
          bottom: 340,
          left: 72,
          right: HMK_SAFE_ZONES.rightMarginPx,
          direction: "rtl",
          background: "rgba(255, 253, 246, 0.95)",
          border: `3px solid ${HMK_BRAND_PALETTE.espressoInk}`,
          borderRadius: 28,
          padding: "28px 32px",
          boxShadow: "8px 10px 0 rgba(35, 26, 22, 0.16)",
        }}
      >
        <div
          style={{
            fontSize: 42,
            fontWeight: 800,
            color: HMK_BRAND_PALETTE.espressoInk,
            lineHeight: 1.5,
          }}
        >
          {activeLine?.text ?? ""}
        </div>
      </div>

      {/* Bridge back to Solo */}
      <div
        style={{
          position: "absolute",
          bottom: 220,
          left: 72,
          right: HMK_SAFE_ZONES.rightMarginPx,
          direction: "rtl",
          textAlign: "center",
          fontSize: 26,
          fontWeight: 700,
          color: HMK_BRAND_PALETTE.terracotta,
        }}
      >
        {spec.bridgeBackFa}
      </div>
    </AbsoluteFill>
  );
};

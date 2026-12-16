import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ActorV2Keyframe } from "../HmkActorRigV2";
import { HmkBrandSignatureHook } from "../HmkBrandSignatureHook";
import { HmkStageV34 } from "../v34/HmkStageV34";
import { HmkStylizedActorV34 } from "../v34/HmkStylizedActorV34";
import { HMK_BRAND_PALETTE, HMK_SAFE_ZONES } from "../shared/brandTokens";
import { HMK_CHARACTER_DNA } from "../shared/characterDNA";
import { HmkUnifiedCover } from "../shared/HmkUnifiedCover";
import { HmkFonts } from "../shared/HmkFonts";
import { SoloEpisodeSpec } from "./types";

const FPS = HMK_SAFE_ZONES.fps;

export const SoloV34Template: React.FC<{ spec: SoloEpisodeSpec }> = ({ spec }) => {
  const frame = useCurrentFrame();
  const totalFrames = Math.max(90, Math.round(spec.durationSec * FPS));
  const sec = frame / FPS;

  const keyframes: ActorV2Keyframe[] = spec.cues.map((c, idx) => ({
    frame: Math.round(c.startSec * FPS),
    emotion: c.emotion ?? (idx === 0 ? "anxious" : idx === spec.cues.length - 1 ? "clarity" : "explaining"),
    handPose: idx % 2 === 0 ? "open" : "reach",
    heartGlow: idx === spec.cues.length - 1 ? 0.96 : 0.78,
  }));

  const activeCue =
    spec.cues.find((c) => sec >= c.startSec && sec <= c.endSec) ??
    spec.cues[spec.cues.length - 1];

  const signStep = Math.min(
    spec.signs.length - 1,
    Math.floor(interpolate(frame, [totalFrames * 0.18, totalFrames * 0.75], [0, spec.signs.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }))
  );
  const showRescuer = frame >= totalFrames * 0.76;

  return (
    <HmkStageV34 actorKeyframes={keyframes}>
      <HmkUnifiedCover titleFa={spec.titleFa} trackLabelFa="تحلیل سولو • قطب‌نمای روان" subtitleFa={spec.hookHeadline} />
      {spec.audioFile ? <Audio src={staticFile(spec.audioFile)} /> : null}
      <HmkBrandSignatureHook
        brandText={HMK_CHARACTER_DNA.identity.brandHandle}
        theme="v34_editorial"
      />

      {/* Band 1: Top Editorial Headline */}
      <div
        style={{
          position: "absolute",
          top: HMK_SAFE_ZONES.topMinPx,
          left: 72,
          right: HMK_SAFE_ZONES.rightMarginPx,
          direction: "rtl",
          fontFamily: "Vazirmatn, sans-serif",
          color: HMK_BRAND_PALETTE.espressoInk,
          fontSize: 42,
          fontWeight: 800,
          lineHeight: 1.35,
        }}
      >
        {spec.hookHeadline}
      </div>

      {/* Band 2: Center Adamak with Golden Heart & Compass */}
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 340,
          width: 800,
          height: 980,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <HmkStylizedActorV34
          keyframes={keyframes}
          audioEnvelope={spec.audioEnvelope}
          scale={HMK_CHARACTER_DNA.proportions.soloScaleDefault}
        />
      </div>

      {/* Band 3: Sign Card or 1-Question Therapeutic Rescuer */}
      <div
        style={{
          position: "absolute",
          bottom: 430,
          left: 72,
          right: HMK_SAFE_ZONES.rightMarginPx,
          direction: "rtl",
          fontFamily: "Vazirmatn, sans-serif",
          background: "rgba(255, 253, 246, 0.92)",
          border: `2px solid ${HMK_BRAND_PALETTE.espressoInk}`,
          borderRadius: 24,
          padding: "22px 26px",
          boxShadow: "6px 8px 0 rgba(35, 26, 22, 0.14)",
        }}
      >
        {showRescuer ? (
          <div>
            <div style={{ fontSize: 24, fontWeight: 700, color: HMK_BRAND_PALETTE.terracotta, marginBottom: 6 }}>
              سوالِ درمانیِ امروز • کلمهٔ «{spec.ctaKeyword}»
            </div>
            <div style={{ fontSize: 32, fontWeight: 800, color: HMK_BRAND_PALETTE.espressoInk, lineHeight: 1.4 }}>
              {spec.rescuerQuestion}
            </div>
          </div>
        ) : (
          <div>
            <div style={{ fontSize: 24, fontWeight: 700, color: HMK_BRAND_PALETTE.terracotta, marginBottom: 6 }}>
              نشانهٔ {spec.signs[signStep]?.num ?? "۱"}: {spec.signs[signStep]?.title}
            </div>
            <div style={{ fontSize: 30, fontWeight: 600, color: HMK_BRAND_PALETTE.espressoSoft, lineHeight: 1.45 }}>
              {spec.signs[signStep]?.detail}
            </div>
          </div>
        )}
      </div>

      {/* Band 4: Zero-Lag Captions */}
      <div
        style={{
          position: "absolute",
          bottom: 240,
          left: 72,
          right: HMK_SAFE_ZONES.rightMarginPx,
          direction: "rtl",
          textAlign: "center",
          fontFamily: "Vazirmatn, sans-serif",
          fontSize: 44,
          fontWeight: 800,
          color: HMK_BRAND_PALETTE.espressoInk,
          textShadow: "0 2px 10px rgba(255, 246, 220, 0.9)",
          lineHeight: 1.4,
        }}
      >
        {activeCue?.text ?? ""}
      </div>
    </HmkStageV34>
  );
};

import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ActorV2Keyframe, HmkActorRigV2 } from "../HmkActorRigV2";
import { HmkBrandSignatureHook } from "../HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "../HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS } from "../HmkKineticTypeV2";
import { HmkStageV34 } from "../v34/HmkStageV34";
import { HMK_BRAND_PALETTE, HMK_SAFE_ZONES } from "../shared/brandTokens";
import { HMK_CHARACTER_DNA } from "../shared/characterDNA";
import { HmkTherapeuticRescuer } from "../HmkTherapeuticRescuer";
import { SoloEpisodeSpec } from "./types";

const FPS = HMK_SAFE_ZONES.fps;

/**
 * Track A — Adamak V3+V4:
 * Preserve the original V3 silhouette rig, acting, heart, compass and single narrator.
 * Apply only the V4 Studio stage, warm palette, editorial typography and card treatment.
 * Do not substitute the V4 illustrated human actor or introduce character dialogue here.
 */
export const SoloV34Template: React.FC<{ spec: SoloEpisodeSpec }> = ({ spec }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const totalFrames = Math.max(90, Math.round(spec.durationSec * FPS));
  const sec = frame / FPS;

  const keyframes: ActorV2Keyframe[] = spec.cues.map((cue, index) => ({
    frame: Math.max(0, Math.round(cue.startSec * FPS)),
    emotion: cue.emotion ?? (index === 0 ? "anxious" : index === spec.cues.length - 1 ? "clarity" : "explaining"),
    handPose: cue.emotion === "anxious" ? "reach" : "open",
    heartGlow: cue.emotion === "clarity" ? 0.96 : cue.emotion === "anxious" ? 0.9 : 0.78,
  }));

  const captionCues: CaptionCue[] = spec.cues.map((cue) => ({
    startSec: cue.startSec,
    endSec: cue.endSec,
    text: cue.text,
    emphasis: cue.emotion === "anxious" || cue.emotion === "clarity",
  }));

  const progress = interpolate(frame, [totalFrames * 0.24, totalFrames * 0.72], [0, spec.signs.length], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const activeSign = Math.min(spec.signs.length - 1, Math.floor(progress));
  const rescuerStart = Math.round(totalFrames * 0.76);
  const rescuerEnd = Math.min(durationInFrames - 1, totalFrames - 1);
  const showRescuer = frame >= rescuerStart;
  const active = spec.signs[activeSign];

  return (
    <AbsoluteFill>
      <style>{HMK_V2_FONT_CSS}</style>
      <HmkStageV34 actorKeyframes={keyframes}>
        {spec.audioFile ? <Audio src={staticFile(spec.audioFile)} /> : null}

        {/* V3 Adamak silhouette rig is deliberately retained; only its surrounding studio changes. */}
        <div
          style={{
            position: "absolute",
            left: 140,
            top: 360,
            width: 800,
            height: 1020,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <HmkActorRigV2
            keyframes={keyframes}
            audioEnvelope={spec.audioEnvelope}
            scale={0.78}
            showOrbitals
          />
        </div>

        <HmkBrandSignatureHook
          brandText={HMK_CHARACTER_DNA.identity.brandHandle}
          theme="v34_editorial"
          heartCenterY={827}
          hookFrames={42}
          outroFrames={36}
        />

        {/* Headline sits below the fixed brand signature safe-zone. */}
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 300,
            left: 72,
            right: 72,
            textAlign: "center",
            fontFamily: HMK_V2_FONT,
            fontSize: 42,
            fontWeight: 800,
            lineHeight: 1.4,
            color: HMK_BRAND_PALETTE.espressoInk,
            textShadow: "0 2px 0 rgba(255,253,246,.8)",
          }}
        >
          {spec.hookHeadline}
        </div>

        {/* Dynamic enumeration: the named example becomes the dominant center card. */}
        {!showRescuer && active && (
          <div
            dir="rtl"
            style={{
              position: "absolute",
              top: 1120,
              left: 74,
              right: 74,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
              fontFamily: HMK_V2_FONT,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                padding: "9px 22px",
                borderRadius: 999,
                background: HMK_BRAND_PALETTE.espressoInk,
                color: HMK_BRAND_PALETTE.warmHoney,
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              نشانه {active.num} از {spec.signs.length}
            </div>
            <div
              style={{
                width: "100%",
                padding: "20px 26px",
                borderRadius: 24,
                background: "rgba(255,253,246,.96)",
                border: `2px solid ${HMK_BRAND_PALETTE.espressoInk}`,
                boxShadow: "7px 8px 0 rgba(35,26,22,.18)",
                transform: `scale(${1 + 0.035 * Math.sin(frame * 0.11)})`,
                textAlign: "center",
              }}
            >
              <div style={{ color: HMK_BRAND_PALETTE.terracotta, fontSize: 27, fontWeight: 800 }}>
                {active.title}
              </div>
              <div style={{ color: HMK_BRAND_PALETTE.espressoSoft, fontSize: 25, fontWeight: 600, lineHeight: 1.4, marginTop: 6 }}>
                {active.detail}
              </div>
            </div>
            <div style={{ display: "flex", gap: 12, width: "100%", justifyContent: "center" }}>
              {spec.signs.map((sign, index) => (
                <div
                  key={sign.num}
                  style={{
                    flex: 1,
                    padding: "7px 8px",
                    borderRadius: 14,
                    background: index === activeSign ? HMK_BRAND_PALETTE.warmHoney : "rgba(255,253,246,.76)",
                    border: `1px solid ${index === activeSign ? HMK_BRAND_PALETTE.terracotta : HMK_BRAND_PALETTE.paperEdge}`,
                    color: HMK_BRAND_PALETTE.espressoInk,
                    fontSize: 18,
                    fontWeight: 700,
                    textAlign: "center",
                    opacity: index === activeSign ? 1 : 0.62,
                    transform: index === activeSign ? "scale(1.06)" : "scale(.94)",
                  }}
                >
                  {sign.num}. {sign.title}
                </div>
              ))}
            </div>
          </div>
        )}

        {showRescuer && (
          <HmkTherapeuticRescuer
            question={spec.rescuerQuestion}
            startFrame={rescuerStart}
            endFrame={rescuerEnd}
            badgeLabel="سوالِ نجات"
            top={1110}
            theme="v34_editorial"
          />
        )}

        <HmkCaptionTrack
          cues={captionCues}
          audioEnvelope={spec.audioEnvelope}
          fontFamily={HMK_V2_FONT}
          bottomOffsetPx={300}
          theme="v34_editorial"
        />
      </HmkStageV34>
    </AbsoluteFill>
  );
};

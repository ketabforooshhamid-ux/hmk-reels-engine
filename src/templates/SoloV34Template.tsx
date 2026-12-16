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

  const signWindows = spec.signs.map((_, signIndex) => {
    const linkedCues = spec.cues.filter((cue) => cue.signIndex === signIndex);
    return {
      startFrame: Math.max(0, Math.round(Math.min(...linkedCues.map((cue) => cue.startSec)) * FPS)),
      endFrame: Math.min(totalFrames - 1, Math.round(Math.max(...linkedCues.map((cue) => cue.endSec)) * FPS)),
    };
  });
  const rescuerStart = Math.round(totalFrames * 0.76);
  const rescuerEnd = Math.min(durationInFrames - 1, totalFrames - 1);
  const showRescuer = frame >= rescuerStart;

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

        {/* Dynamic enumeration: each sign follows its own spoken cue window, expands to center, then returns to its grid slot. */}
        {!showRescuer && (
          <div dir="rtl" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            {spec.signs.map((sign, index) => {
              const window = signWindows[index];
              const centerAmount = interpolate(
                frame,
                [window.startFrame, window.startFrame + 10, window.endFrame - 10, window.endFrame],
                [0, 1, 1, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              );
              const gridLeft = 60 + index * 320;
              const left = gridLeft + (74 - gridLeft) * centerAmount;
              const top = 1640 + (1140 - 1640) * centerAmount;
              const width = 300 + (932 - 300) * centerAmount;
              const height = 150 + (240 - 150) * centerAmount;
              const active = centerAmount > 0.15;
              return (
                <div
                  key={sign.num}
                  style={{
                    position: "absolute",
                    left,
                    top,
                    width,
                    height,
                    boxSizing: "border-box",
                    padding: centerAmount > 0.5 ? "20px 26px" : "10px 12px",
                    borderRadius: 24,
                    background: "rgba(255,253,246,.97)",
                    border: (active ? 3 : 2) + "px solid " + HMK_BRAND_PALETTE.espressoInk,
                    boxShadow: active ? "8px 10px 0 rgba(35,26,22,.2)" : "3px 4px 0 rgba(35,26,22,.12)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    opacity: 0.78 + centerAmount * 0.22,
                    zIndex: active ? 12 : 2,
                    transform: "scale(" + (1 + 0.025 * centerAmount * Math.sin(frame * 0.11)) + ")",
                    fontFamily: HMK_V2_FONT,
                  }}
                >
                  <div
                    style={{
                      padding: centerAmount > 0.5 ? "8px 20px" : "4px 9px",
                      borderRadius: 999,
                      background: HMK_BRAND_PALETTE.espressoInk,
                      color: HMK_BRAND_PALETTE.warmHoney,
                      fontSize: 16 + 6 * centerAmount,
                      fontWeight: 800,
                      marginBottom: 6,
                    }}
                  >
                    نشانه {sign.num}
                  </div>
                  <div
                    style={{
                      color: HMK_BRAND_PALETTE.terracotta,
                      fontSize: 19 + 11 * centerAmount,
                      fontWeight: 900,
                      lineHeight: 1.25,
                    }}
                  >
                    {sign.title}
                  </div>
                  <div
                    style={{
                      color: HMK_BRAND_PALETTE.espressoSoft,
                      fontSize: 16 + 8 * centerAmount,
                      fontWeight: 650,
                      lineHeight: 1.35,
                      marginTop: 5,
                    }}
                  >
                    {sign.detail}
                  </div>
                </div>
              );
            })}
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

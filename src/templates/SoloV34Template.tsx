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
import { ActorV2Keyframe } from "../HmkActorRigV2";
import { HmkBrandSignatureHook } from "../HmkBrandSignatureHook";
import { CaptionCue, HmkCaptionTrack } from "../HmkCaptionTrack";
import { HMK_V2_FONT_CSS } from "../HmkKineticTypeV2";
import { HmkTherapeuticRescuer } from "../HmkTherapeuticRescuer";
import { HmkStageV34 } from "../v34/HmkStageV34";
import { HmkStylizedActorV34 } from "../v34/HmkStylizedActorV34";
import { V34BeatCardSpec, V34EditorialPropsStage } from "../v34/PropsV34";
import { V34_PALETTE } from "../v34/styleV34";
import { HMK_SAFE_ZONES } from "../shared/brandTokens";
import { HMK_CHARACTER_DNA } from "../shared/characterDNA";
import { HmkFonts } from "../shared/HmkFonts";
import { HmkUnifiedCover } from "../shared/HmkUnifiedCover";
import { SoloEpisodeSpec } from "./types";

const FPS = HMK_SAFE_ZONES.fps;
const LEAD_FRAMES = 5;

export const SoloV34Template: React.FC<{ spec: SoloEpisodeSpec }> = ({ spec }) => {
  const frame = useCurrentFrame();
  const totalFrames = Math.max(90, Math.round(spec.durationSec * FPS));
  const envelope = spec.audioEnvelope ?? [];

  const keyframes: ActorV2Keyframe[] = spec.cues.map((c, idx) => ({
    frame: Math.round(c.startSec * FPS),
    emotion:
      c.emotion ??
      (idx === 0 ? "anxious" : idx === spec.cues.length - 1 ? "clarity" : "explaining"),
    handPose: idx % 2 === 0 ? "open" : "reach",
    heartGlow: idx === spec.cues.length - 1 ? 0.96 : 0.78,
  }));

  const captionCues: CaptionCue[] = spec.cues.map((c) => ({
    startSec: c.startSec,
    endSec: c.endSec,
    text: c.text,
  }));

  const nCues = Math.max(1, captionCues.length);
  const signs = spec.signs.slice(0, 3);
  const beatCards: V34BeatCardSpec[] = signs.map((s, idx) => {
    const startCue = Math.min(nCues - 1, Math.floor(((idx + 0.6) / (signs.length + 1.2)) * nCues));
    const endCue = Math.min(nCues - 1, Math.max(startCue, Math.floor(((idx + 1.45) / (signs.length + 1.2)) * nCues)));
    return {
      startCue,
      endCue,
      badge: `نشانه ${s.num} · ${s.title}`,
      title: s.title,
      exampleText: s.detail,
      accent: idx % 2 === 0 ? V34_PALETTE.terracotta : V34_PALETTE.sageSlate,
      leftPropLabel: "الگوی قدیمی",
      rightPropLabel: "آگاهی تازه",
    };
  });

  const rescuerStart = Math.round(totalFrames * 0.74);
  const rescuerEnd = Math.max(rescuerStart + 30, totalFrames - 12);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: V34_PALETTE.goldenCream,
        fontFamily: "'Vazirmatn', 'VazirmatnLocal', sans-serif",
      }}
    >
      <HmkFonts />
      <style>{HMK_V2_FONT_CSS}</style>
      {spec.audioFile ? <Audio src={staticFile(spec.audioFile)} /> : null}

      <HmkStageV34 actorKeyframes={keyframes}>
        <div
          style={{
            position: "absolute",
            left: 140,
            top: 233,
            width: 800,
            height: 1020,
            pointerEvents: "none",
          }}
        >
          <HmkStylizedActorV34
            keyframes={keyframes}
            audioEnvelope={envelope}
            scale={HMK_CHARACTER_DNA.proportions.soloScaleDefault}
          />
        </div>
      </HmkStageV34>

      <HmkBrandSignatureHook
        brandText={HMK_CHARACTER_DNA.identity.brandHandle}
        accentChars={5}
        hookFrames={42}
        outroFrames={36}
        theme="v34_editorial"
      />

      <V34EditorialPropsStage
        cards={beatCards}
        cues={captionCues}
        fps={FPS}
        leadFrames={LEAD_FRAMES}
      />

      <HmkTherapeuticRescuer
        question={spec.rescuerQuestion}
        startFrame={rescuerStart}
        endFrame={rescuerEnd}
        badgeLabel={`سوال نجات • «${spec.ctaKeyword}»`}
        top={195}
        theme="v34_editorial"
      />

      <HmkCaptionTrack
        cues={captionCues}
        audioEnvelope={envelope}
        theme="v34_editorial"
      />

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 5,
          width: `${(frame / totalFrames) * 100}%`,
          background: V34_PALETTE.terracotta,
        }}
      />

      <HmkUnifiedCover
        titleFa={spec.titleFa}
        trackLabelFa="تحلیل سولو • قطب‌نمای روان"
        subtitleFa={spec.hookHeadline}
      />
    </AbsoluteFill>
  );
};

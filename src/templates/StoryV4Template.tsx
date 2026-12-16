import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { ActorV2Keyframe } from "../HmkActorRigV2";
import { HmkBrandSignatureHook } from "../HmkBrandSignatureHook";
import { HMK_V2_FONT, HMK_V2_FONT_CSS } from "../HmkKineticTypeV2";
import { HMK_BRAND_PALETTE, HMK_SAFE_ZONES } from "../shared/brandTokens";
import { HMK_CHARACTER_DNA } from "../shared/characterDNA";
import { HMK_VOICE_CAST } from "../shared/voiceCast";
import { HmkStageV34 } from "../v34/HmkStageV34";
import { HmkStylizedActorV34 } from "../v34/HmkStylizedActorV34";
import { StoryEpisodeSpec } from "./types";

const FPS = HMK_SAFE_ZONES.fps;

export const StoryV4Template: React.FC<{ spec: StoryEpisodeSpec }> = ({ spec }) => {
  const frame = useCurrentFrame();
  const activeLine =
    spec.lines.find((line) => frame >= line.startFrame && frame <= line.endFrame) ??
    spec.lines[spec.lines.length - 1];

  const characterIds = [...new Set(spec.lines.map((line) => line.speaker).filter((speaker) => speaker !== "narrator"))];
  if (characterIds.length !== 2) {
    throw new Error("BarterMotion V4 requires exactly two acting characters plus the voiceover narrator.");
  }

  const [leftId, rightId] = characterIds;
  const leftCast = HMK_VOICE_CAST[leftId] ?? HMK_VOICE_CAST.partner;
  const rightCast = HMK_VOICE_CAST[rightId] ?? HMK_VOICE_CAST.partner;
  const speakerId = activeLine?.speaker ?? "narrator";
  const speakerCast = HMK_VOICE_CAST[speakerId] ?? HMK_VOICE_CAST.narrator;
  const isNarrator = speakerId === "narrator";
  const audioEnvelope = spec.audioEnvelope ?? [];

  const keyframesFor = (characterId: string, side: "left" | "right"): ActorV2Keyframe[] => {
    const frames = spec.lines.map((line) => {
      const speaking = line.speaker === characterId;
      const lineEmotion = line.emotion ?? "explaining";
      const listenerEmotion = "neutral";
      return {
        frame: line.startFrame,
        emotion: speaking ? lineEmotion : listenerEmotion,
        handPose: speaking ? (line.emotion === "anxious" ? "reach" : "open") : "closed",
        heartGlow: speaking ? 0.94 : 0.56,
        facingDeg: side === "left" ? 8 : -8,
        gazeX: side === "left" ? 14 : -14,
      } as ActorV2Keyframe;
    });
    if (!frames.length || frames[0].frame > 0) {
      frames.unshift({
        frame: 0,
        emotion: "neutral",
        handPose: "closed",
        heartGlow: 0.56,
        facingDeg: side === "left" ? 8 : -8,
        gazeX: side === "left" ? 14 : -14,
      });
    }
    return frames;
  };

  const envelopeFor = (characterId: string) =>
    audioEnvelope.map((energy, index) => {
      const line = spec.lines.find((entry) => index >= entry.startFrame && index <= entry.endFrame);
      return line?.speaker === characterId ? energy : energy * 0.12;
    });

  const leftFrames = keyframesFor(leftId, "left");
  const rightFrames = keyframesFor(rightId, "right");
  const stageFrames: ActorV2Keyframe[] = spec.lines.map((line) => ({
    frame: line.startFrame,
    emotion: line.speaker === "narrator" ? "explaining" : (line.emotion ?? "explaining"),
    handPose: line.speaker === "narrator" ? "open" : line.emotion === "anxious" ? "reach" : "open",
    heartGlow: 0.8,
  }));

  const leftSpeaking = speakerId === leftId;
  const rightSpeaking = speakerId === rightId;

  return (
    <HmkStageV34 actorKeyframes={stageFrames}>
      <AbsoluteFill style={{ overflow: "hidden", fontFamily: HMK_V2_FONT }}>
        <style>{HMK_V2_FONT_CSS}</style>
        {spec.audioFile ? <Audio src={staticFile(spec.audioFile)} /> : null}

        <HmkBrandSignatureHook
          brandText={HMK_CHARACTER_DNA.identity.brandHandle}
          theme="v34_editorial"
          heartCenterY={740}
        />

        <div
          style={{
            position: "absolute",
            top: 292,
            left: 72,
            right: 72,
            direction: "rtl",
            textAlign: "center",
            fontFamily: HMK_V2_FONT,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              padding: "8px 18px",
              borderRadius: 999,
              background: HMK_BRAND_PALETTE.espressoInk,
              color: HMK_BRAND_PALETTE.clarityGold,
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            روایتِ تکمیلی • نشانه {spec.signIndex + 1} • قسمت {spec.partNumber} از {spec.totalParts}
          </div>
          <div
            style={{
              marginTop: 12,
              fontSize: 40,
              fontWeight: 900,
              lineHeight: 1.3,
              color: HMK_BRAND_PALETTE.espressoInk,
            }}
          >
            {spec.titleFa}
          </div>
          <div
            style={{
              marginTop: 6,
              fontSize: 24,
              fontWeight: 650,
              color: HMK_BRAND_PALETTE.sageSlate,
            }}
          >
            {spec.sceneSettingFa}
          </div>
        </div>

        {/* Two actual acting characters. The narrator remains voiceover only. */}
        <div
          style={{
            position: "absolute",
            left: -150,
            top: 280,
            width: 800,
            height: 1020,
            opacity: leftSpeaking || isNarrator ? 1 : 0.82,
            transform: leftSpeaking ? "scale(1.035)" : "scale(.98)",
            transformOrigin: "center top",
            pointerEvents: "none",
          }}
        >
          <HmkStylizedActorV34
            keyframes={leftFrames}
            audioEnvelope={envelopeFor(leftId)}
            scale={0.55}
            coatAccentOverride={leftCast.accentColor}
          />
          <div
            style={{
              position: "absolute",
              top: 990,
              left: 315,
              minWidth: 170,
              padding: "7px 16px",
              borderRadius: 999,
              background: leftCast.accentColor,
              color: HMK_BRAND_PALETTE.warmWhite,
              border: "2px solid " + HMK_BRAND_PALETTE.espressoInk,
              textAlign: "center",
              fontSize: 22,
              fontWeight: 800,
              fontFamily: HMK_V2_FONT,
            }}
          >
            {leftCast.displayFa}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 430,
            top: 280,
            width: 800,
            height: 1020,
            opacity: rightSpeaking || isNarrator ? 1 : 0.82,
            transform: "scaleX(-1) " + (rightSpeaking ? "scale(1.035)" : "scale(.98)"),
            transformOrigin: "center top",
            pointerEvents: "none",
          }}
        >
          <HmkStylizedActorV34
            keyframes={rightFrames}
            audioEnvelope={envelopeFor(rightId)}
            scale={0.55}
            coatAccentOverride={rightCast.accentColor}
          />
          <div
            style={{
              position: "absolute",
              top: 930,
              left: 265,
              minWidth: 170,
              padding: "7px 16px",
              borderRadius: 999,
              background: rightCast.accentColor,
              color: HMK_BRAND_PALETTE.warmWhite,
              border: "2px solid " + HMK_BRAND_PALETTE.espressoInk,
              textAlign: "center",
              fontSize: 22,
              fontWeight: 800,
              fontFamily: HMK_V2_FONT,
              transform: "scaleX(-1)",
            }}
          >
            {rightCast.displayFa}
          </div>
        </div>

        {/* The active voice is identified cleanly; no internal role labels are exposed. */}
        <div
          style={{
            position: "absolute",
            bottom: 330,
            left: 72,
            right: 72,
            direction: "rtl",
            background: "rgba(255, 253, 246, 0.97)",
            border: "3px solid " + HMK_BRAND_PALETTE.espressoInk,
            borderRadius: 26,
            padding: "22px 28px",
            boxShadow: "7px 9px 0 rgba(35, 26, 22, 0.16)",
            fontFamily: HMK_V2_FONT,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              padding: "5px 14px",
              marginBottom: 8,
              borderRadius: 999,
              background: isNarrator ? HMK_BRAND_PALETTE.clarityGold : speakerCast.accentColor,
              color: isNarrator ? HMK_BRAND_PALETTE.espressoInk : HMK_BRAND_PALETTE.warmWhite,
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            {speakerCast.displayFa}
          </div>
          <div
            style={{
              fontSize: 37,
              fontWeight: 850,
              color: HMK_BRAND_PALETTE.espressoInk,
              lineHeight: 1.42,
              textAlign: "right",
            }}
          >
            {activeLine?.text ?? ""}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 175,
            left: 72,
            right: 72,
            direction: "rtl",
            textAlign: "center",
            fontSize: 24,
            fontWeight: 800,
            color: HMK_BRAND_PALETTE.terracotta,
            fontFamily: HMK_V2_FONT,
          }}
        >
          {spec.bridgeBackFa}
        </div>
      </AbsoluteFill>
    </HmkStageV34>
  );
};

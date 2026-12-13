import { CaptionCue } from "../HmkCaptionTrack";
import { StoryboardPlan, StoryboardScene } from "../storyboard/schema";
import {
  HmkEmotion,
  SfxKind,
  SilenceDrop,
  SoundNarrativeEvent,
  SoundNarrativePlan,
} from "./types";

function emotionToBpm(emotion: HmkEmotion): number {
  switch (emotion) {
    case "anxious":
      return 88;
    case "sad":
      return 56;
    case "explaining":
      return 68;
    case "clarity":
      return 60;
    case "neutral":
      return 64;
  }
}

function sceneToSfxKind(scene: StoryboardScene, idx: number): SfxKind {
  if (idx === 0) return "clarity_chime";
  if (scene.characterState.emotion === "clarity") return "clarity_chime";
  if (scene.characterState.emotion === "anxious") return "lock_click";
  if (scene.characterState.emotion === "explaining") return "ui_tick";
  return "whoosh";
}

/**
 * Compiles a StoryboardPlan + CaptionCue[] into a scripts/sfx_engine.py-compatible
 * SoundNarrativePlan with dynamic heartbeat BPM, pre-revelation silence drops, and ducking.
 */
export function compileSoundNarrativePlan(
  plan: StoryboardPlan,
  cues: CaptionCue[]
): SoundNarrativePlan {
  const safeCueCount = Math.max(1, cues.length);

  const heartbeatBpmByScene = plan.scenes.map((scene) => ({
    sceneId: scene.sceneId,
    bpm: emotionToBpm(scene.characterState.emotion),
  }));

  const avgBpm = Math.round(
    heartbeatBpmByScene.reduce((sum, s) => sum + s.bpm, 0) /
      Math.max(1, heartbeatBpmByScene.length)
  );

  // Place a dramatic silence drop right before the clarity/resolution scene (if present)
  const silenceDrops: SilenceDrop[] = [];
  const clarityScene = plan.scenes.find(
    (s) => s.characterState.emotion === "clarity" && s.index > 0
  );
  if (clarityScene && clarityScene.startSec > 1.0) {
    silenceDrops.push({
      startSec: Number(Math.max(0.5, clarityScene.startSec - 0.55).toFixed(2)),
      endSec: Number(Math.max(0.9, clarityScene.startSec - 0.08).toFixed(2)),
      purpose: "Pre-clarity breath pause before therapeutic reframe",
    });
  }

  const seenCueIndices = new Set<number>();
  const events: SoundNarrativeEvent[] = [];

  for (let i = 0; i < plan.scenes.length; i++) {
    const scene = plan.scenes[i];
    const rawCueZeroBased = scene.subtitles.captionCueIndices[0] ?? i;
    const cueIndex = Math.min(safeCueCount, Math.max(1, rawCueZeroBased + 1));

    if (!seenCueIndices.has(cueIndex)) {
      seenCueIndices.add(cueIndex);
      events.push({
        cueIndex,
        type: sceneToSfxKind(scene, i),
        anchor: "start",
        offsetSec: -0.05,
        gain: scene.characterState.emotion === "clarity" ? 0.52 : 0.42,
        narrativeReason: `Scene "${scene.titleEn}" (${scene.characterState.emotion}) entry accent`,
      });
    }
  }

  // Ensure final CTA/loop cue has a subtle whoosh if not already covered
  if (safeCueCount > 1 && !seenCueIndices.has(safeCueCount)) {
    events.push({
      cueIndex: safeCueCount,
      type: "whoosh",
      anchor: "end",
      offsetSec: -0.1,
      gain: 0.35,
      narrativeReason: "Seamless loop transition bridge",
    });
  }

  return {
    fps: plan.fps,
    bpm: avgBpm,
    targetLufs: -14.0,
    duckingDb: -5.0,
    heartbeatBpmByScene,
    silenceDrops,
    events,
  };
}

/**
 * Validates that every sound event's cueIndex is within 1..cues.length
 * and silenceDrops fall within totalDurationSec.
 */
export function validateSoundNarrativePlan(
  soundPlan: SoundNarrativePlan,
  cues: CaptionCue[],
  totalDurationSec: number
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const ev of soundPlan.events) {
    if (ev.cueIndex < 1 || ev.cueIndex > cues.length) {
      errors.push(
        `SFX event cueIndex=${ev.cueIndex} out of bounds (1..${cues.length})`
      );
    }
  }

  for (const drop of soundPlan.silenceDrops) {
    if (drop.endSec <= drop.startSec) {
      errors.push(
        `Silence drop invalid range: ${drop.startSec}s..${drop.endSec}s`
      );
    }
    if (drop.endSec > totalDurationSec) {
      errors.push(
        `Silence drop ${drop.endSec}s exceeds totalDurationSec (${totalDurationSec}s)`
      );
    }
  }

  return { valid: errors.length === 0, errors };
}

import { CaptionCue } from "../HmkCaptionTrack";
import { evaluateActingState, validateActingTimeline } from "../acting";
import { ActingTimelineClip } from "../acting/types";
import {
  CinematographyBundle,
  validateSoundNarrativePlan,
} from "../cinematography";
import { KnowledgeConcept, validateKnowledgeConcept } from "../knowledge";
import { StoryboardPlan, validateStoryboard } from "../storyboard";
import {
  HmkQualityAuditResult,
  HmkQualityAuditResultSchema,
  QaAxisResult,
  VoiceIdentityStatus,
} from "./types";

export interface HmkQualityAuditInput {
  episodeRef: string;
  knowledge: KnowledgeConcept;
  storyboard: StoryboardPlan;
  actingClips: ActingTimelineClip[];
  cinematography: CinematographyBundle;
  cues: CaptionCue[];
  technicalSignals?: {
    tscStrictPassed: boolean;
    regressionPassed: boolean;
    renderInspected: boolean;
    audioLufs?: number;
    voiceIdentityStatus?: VoiceIdentityStatus;
  };
}

const OVER_CERTAINTY_PATTERNS = [
  /100%/i,
  /همیشه بدون استثنا/,
  /قطعاً درمان/,
  /guaranteed cure/i,
  /always without exception/i,
];

function containsOverCertainty(text: string): boolean {
  return OVER_CERTAINTY_PATTERNS.some((re) => re.test(text));
}

function clampScore(s: number): number {
  return Math.max(0, Math.min(100, Math.round(s)));
}

export function runComprehensiveQualityAudit(
  input: HmkQualityAuditInput
): HmkQualityAuditResult {
  const {
    episodeRef,
    knowledge,
    storyboard,
    actingClips,
    cinematography,
    cues,
    technicalSignals = {
      tscStrictPassed: true,
      regressionPassed: true,
      renderInspected: true,
      audioLufs: cinematography.soundPlan.targetLufs,
    },
  } = input;

  // A. Scientific Accuracy
  const kRes = validateKnowledgeConcept(knowledge);
  const sciCritical: string[] = [...kRes.errors];
  const sciNonCrit: string[] = [...kRes.warnings];
  const sciEvidence: string[] = [
    `Sources: ${knowledge.sources.length}, Claims: ${knowledge.scientificClaims.length}, Metaphors: ${knowledge.visualMetaphors.length}`,
  ];
  const sciRemediations: string[] = [];

  for (const claim of knowledge.scientificClaims) {
    if (containsOverCertainty(claim.statement)) {
      sciCritical.push(`Claim "${claim.id}" contains over-certainty phrasing.`);
      sciRemediations.push(`Soften absolute phrasing in claim "${claim.id}" to evidence-calibrated language.`);
    }
  }
  for (const meta of knowledge.visualMetaphors) {
    if (!meta.isMetaphorNotLiteralFact) {
      sciCritical.push(`Metaphor "${meta.id}" is not flagged as non-literal metaphor.`);
    }
    if (meta.metaphorLimitation.trim().length < 15) {
      sciCritical.push(`Metaphor "${meta.id}" lacks explicit scientific limitation note.`);
      sciRemediations.push(`Document concrete limitations for metaphor "${meta.id}".`);
    }
  }
  for (const cue of cues) {
    if (containsOverCertainty(cue.text)) {
      sciCritical.push(`Subtitle cue "${cue.text}" makes an over-certain claim.`);
    }
  }
  const sciScore = clampScore(100 - sciCritical.length * 30 - sciNonCrit.length * 6);

  // B. Educational Clarity
  const sbRes = validateStoryboard(storyboard, knowledge);
  const eduCritical: string[] = [...sbRes.errors];
  const eduNonCrit: string[] = [...sbRes.warnings];
  const eduEvidence: string[] = [
    `Scenes: ${sbRes.metrics.sceneCount}, Avg duration: ${sbRes.metrics.avgSceneDurationSec}s, Max kinetic words: ${sbRes.metrics.maxKineticWords}`,
  ];
  const eduRemediations: string[] = [];

  const coveredNodes = new Set(storyboard.scenes.flatMap((s) => s.knowledgeNodeIds));
  const nodeCoverage =
    knowledge.causalModel.nodes.length > 0
      ? coveredNodes.size / knowledge.causalModel.nodes.length
      : 1;
  eduEvidence.push(`Causal node coverage: ${Math.round(nodeCoverage * 100)}%`);
  if (nodeCoverage < 0.6) {
    eduCritical.push(`Low causal chain coverage (${Math.round(nodeCoverage * 100)}% < 60%).`);
    eduRemediations.push("Ensure storyboard scenes cover at least 60% of causal model nodes.");
  }

  const lastScene = storyboard.scenes[storyboard.scenes.length - 1];
  if (lastScene && lastScene.characterState.emotion !== "clarity") {
    eduNonCrit.push("Final scene does not resolve into 'clarity' learning closure.");
    eduRemediations.push("Align closing scene with 'clarity' state and therapeutic takeaway.");
  }
  const eduScore = clampScore(100 - eduCritical.length * 25 - eduNonCrit.length * 7);

  // C. Visual Communication
  const visCritical: string[] = [];
  const visNonCrit: string[] = [];
  const visEvidence: string[] = [
    `Aspect ratio: ${storyboard.aspectRatio}, Scenes with muteTestAction: ${storyboard.scenes.filter((s) => s.muteTestAction.length >= 12).length}/${storyboard.scenes.length}`,
  ];
  const visRemediations: string[] = [];

  if (storyboard.aspectRatio !== "9:16") {
    visCritical.push(`Invalid aspectRatio "${storyboard.aspectRatio}"; HMK requires 9:16.`);
  }
  for (const scene of storyboard.scenes) {
    if (scene.muteTestAction.trim().length < 12) {
      visCritical.push(`Scene "${scene.sceneId}" lacks concrete muteTestAction.`);
    }
  }
  const visScore = clampScore(100 - visCritical.length * 25 - visNonCrit.length * 8);

  // D. Acting & Cinematography
  const actRes = validateActingTimeline(actingClips);
  const actCritical: string[] = [...actRes.errors];
  const actNonCrit: string[] = [];
  const actRemediations: string[] = [];

  let maxDx = 0;
  let maxDSpine = 0;
  if (actingClips.length > 0) {
    let prev = evaluateActingState(0, actingClips);
    for (let f = 1; f <= storyboard.totalFrames; f++) {
      const curr = evaluateActingState(f, actingClips);
      maxDx = Math.max(maxDx, Math.abs(curr.stageXOffset - prev.stageXOffset));
      maxDSpine = Math.max(maxDSpine, Math.abs(curr.spineBendOffset - prev.spineBendOffset));
      prev = curr;
    }
    if (maxDx >= 15 || maxDSpine >= 6) {
      actCritical.push(`Abrupt acting transition detected (maxDx=${maxDx.toFixed(1)}, maxDSpine=${maxDSpine.toFixed(1)}).`);
    }
  }

  for (const prof of cinematography.framingProfiles) {
    const zoomDelta = Math.abs(prof.zoomTo - prof.zoomFrom);
    if (zoomDelta > 0.05) {
      actCritical.push(`Scene "${prof.sceneId}" zoom delta ${zoomDelta.toFixed(3)} violates V3.1 gentle-drift (<=0.05).`);
    }
  }

  for (const beat of cinematography.editorialBeats) {
    if (beat.preCueLeadFrames < 4 || beat.preCueLeadFrames > 6) {
      actNonCrit.push(`Scene "${beat.sceneId}" preCueLeadFrames=${beat.preCueLeadFrames} outside 4..6f.`);
    }
  }

  const actEvidence: string[] = [
    `Acting clips: ${actingClips.length}, Max frame delta: dx=${maxDx.toFixed(2)}px, dSpine=${maxDSpine.toFixed(2)}deg, Framing profiles: ${cinematography.framingProfiles.length}`,
  ];
  const actScore = clampScore(100 - actCritical.length * 25 - actNonCrit.length * 6);

  // E. Audio & Captions
  const sndRes = validateSoundNarrativePlan(
    cinematography.soundPlan,
    cues,
    storyboard.totalDurationSec
  );
  const audCritical: string[] = [...sndRes.errors];
  const audNonCrit: string[] = [];
  const audRemediations: string[] = [];

  if (cues.length === 0) {
    audCritical.push("Zero caption cues provided; Persian captions are mandatory.");
  } else {
    let prevEnd = -1;
    for (let i = 0; i < cues.length; i++) {
      const c = cues[i];
      if (c.endSec <= c.startSec) {
        audCritical.push(`Cue #${i + 1} invalid timing (${c.startSec} >= ${c.endSec}).`);
      }
      if (c.startSec < prevEnd - 0.05) {
        audCritical.push(`Cue #${i + 1} overlaps previous cue (${c.startSec} < ${prevEnd}).`);
      }
      if (c.text.length > 72) {
        audNonCrit.push(`Cue #${i + 1} length ${c.text.length} > 72 chars.`);
      }
      prevEnd = c.endSec;
    }
  }

  const lufs = technicalSignals.audioLufs ?? cinematography.soundPlan.targetLufs;
  if (lufs < -16.5 || lufs > -12.5) {
    audNonCrit.push(`Audio LUFS (${lufs}) outside Instagram target -16.5..-12.5 LUFS.`);
  }

  const voiceIdentityStatus: VoiceIdentityStatus =
    technicalSignals.voiceIdentityStatus ?? "TEMPORARY_VOICE";

  if (voiceIdentityStatus === "BLOCKED") {
    audCritical.push(
      "Voice identity is BLOCKED: no verified owner voice model or approved recording is present."
    );
    audRemediations.push(
      "Provide verified owner voice samples and retrain/restore HMK_v3 RVC model; do not use fallback TTS for release."
    );
  } else if (voiceIdentityStatus === "TEMPORARY_VOICE") {
    audNonCrit.push(
      "TEMPORARY_VOICE used (NOT_FOR_PUBLIC_RELEASE): non-owner TTS cannot receive full brand voice score."
    );
    audRemediations.push(
      "Replace temporary TTS with verified OWNER_VOICE model before final approval."
    );
  }

  const audEvidence: string[] = [
    `Voice: ${voiceIdentityStatus}, Cues: ${cues.length}, SFX events: ${cinematography.soundPlan.events.length}, Silence drops: ${cinematography.soundPlan.silenceDrops.length}, Target LUFS: ${lufs}`,
  ];
  let audScore = clampScore(100 - audCritical.length * 25 - audNonCrit.length * 6);
  if (voiceIdentityStatus === "TEMPORARY_VOICE") {
    audScore = Math.min(audScore, 50);
  }

  // F. Technical QA
  const techCritical: string[] = [];
  const techNonCrit: string[] = [];
  const techRemediations: string[] = [];

  if (!technicalSignals.tscStrictPassed) {
    techCritical.push("TypeScript strict build failed.");
  }
  if (!technicalSignals.regressionPassed) {
    techCritical.push("Regression QA failed on existing episodes.");
  }
  if (!technicalSignals.renderInspected) {
    techCritical.push("Visual frame inspection not completed.");
  }
  if (storyboard.fps !== 30) {
    techNonCrit.push(`Storyboard FPS=${storyboard.fps} differs from 30fps standard.`);
  }

  const techEvidence: string[] = [
    `tscStrict=${technicalSignals.tscStrictPassed}, regression=${technicalSignals.regressionPassed}, renderInspected=${technicalSignals.renderInspected}, fps=${storyboard.fps}`,
  ];
  const techScore = clampScore(100 - techCritical.length * 35 - techNonCrit.length * 8);

  const axes: QaAxisResult[] = [
    {
      axis: "scientific_accuracy",
      title: "Scientific Accuracy",
      score: sciScore,
      passed: sciCritical.length === 0 && sciScore >= 85,
      evidence: sciEvidence,
      criticalIssues: sciCritical,
      nonCriticalIssues: sciNonCrit,
      remediations: sciRemediations,
    },
    {
      axis: "educational_clarity",
      title: "Educational Clarity",
      score: eduScore,
      passed: eduCritical.length === 0 && eduScore >= 85,
      evidence: eduEvidence,
      criticalIssues: eduCritical,
      nonCriticalIssues: eduNonCrit,
      remediations: eduRemediations,
    },
    {
      axis: "visual_communication",
      title: "Visual Communication",
      score: visScore,
      passed: visCritical.length === 0 && visScore >= 85,
      evidence: visEvidence,
      criticalIssues: visCritical,
      nonCriticalIssues: visNonCrit,
      remediations: visRemediations,
    },
    {
      axis: "acting_cinematography",
      title: "Acting & Cinematography",
      score: actScore,
      passed: actCritical.length === 0 && actScore >= 85,
      evidence: actEvidence,
      criticalIssues: actCritical,
      nonCriticalIssues: actNonCrit,
      remediations: actRemediations,
    },
    {
      axis: "audio_captions",
      title: "Audio & Captions",
      score: audScore,
      passed: audCritical.length === 0 && audScore >= 85,
      evidence: audEvidence,
      criticalIssues: audCritical,
      nonCriticalIssues: audNonCrit,
      remediations: audRemediations,
    },
    {
      axis: "technical_qa",
      title: "Technical QA",
      score: techScore,
      passed: techCritical.length === 0 && techScore >= 85,
      evidence: techEvidence,
      criticalIssues: techCritical,
      nonCriticalIssues: techNonCrit,
      remediations: techRemediations,
    },
  ];

  const criticalCount = axes.reduce((s, a) => s + a.criticalIssues.length, 0);
  const nonCriticalCount = axes.reduce((s, a) => s + a.nonCriticalIssues.length, 0);
  const overallScore = Math.round(
    axes.reduce((s, a) => s + a.score, 0) / axes.length
  );

  return HmkQualityAuditResultSchema.parse({
    episodeRef,
    overallScore,
    criticalCount,
    nonCriticalCount,
    voiceIdentityStatus,
    gateStatus: criticalCount === 0 && axes.every((axis) => axis.passed && axis.score >= 85) ? "PASS" : "BLOCKED",
    axes,
  });
}

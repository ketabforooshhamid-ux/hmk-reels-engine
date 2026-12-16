/**
 * Phase 1 Audio-First Lip-Sync Helper for HMK V4
 * Reads normalized 30fps RMS amplitude values from audio_envelope.json.
 */
export function getAudioEnergyAtFrame(
  envelope: readonly number[] | undefined,
  frame: number,
  isSpeaking: boolean
): number {
  if (!isSpeaking) return 0;
  if (envelope && envelope.length > 0) {
    const idx = Math.max(0, Math.min(envelope.length - 1, Math.round(frame)));
    return envelope[idx] ?? 0;
  }
  return 0.45 + 0.35 * Math.sin(frame * 0.65);
}

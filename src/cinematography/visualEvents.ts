import { CaptionCue } from "../HmkCaptionTrack";
import { DynamicEnumItem } from "../HmkDynamicEnumeration";

export type VisualEventKind =
  | "number_reveal"
  | "grid_spawn"
  | "camera_focus"
  | "active_item_highlight"
  | "unified_synthesis";

export interface VisualSyncEvent {
  id: string;
  kind: VisualEventKind;
  /** Exact frame when speech cue starts */
  speechFrame: number;
  /** V3.1 pre-cue lead (4-6 frames before speech) */
  triggerFrame: number;
  endFrame: number;
  targetId?: string;
  intensity: number;
}

/**
 * Track B2 — VisualEventSynchronization Engine
 * Compiles speech cues + dynamic enumeration items into multi-event
 * frame-accurate visual triggers with 4-6f pre-cue lead.
 */
export function compileVisualEvents(
  cues: CaptionCue[],
  enumItems: DynamicEnumItem[] = [],
  fps = 30
): VisualSyncEvent[] {
  const events: VisualSyncEvent[] = [];
  const leadFrames = 5;

  if (enumItems.length > 0) {
    const firstStart = Math.max(0, enumItems[0].startFrame - 20);
    const lastEnd = enumItems[enumItems.length - 1].endFrame;

    events.push({
      id: "evt-number-reveal",
      kind: "number_reveal",
      speechFrame: firstStart,
      triggerFrame: Math.max(0, firstStart - leadFrames),
      endFrame: firstStart + 18,
      intensity: 0.9,
    });

    events.push({
      id: "evt-grid-spawn",
      kind: "grid_spawn",
      speechFrame: firstStart + 4,
      triggerFrame: Math.max(0, firstStart - 2),
      endFrame: lastEnd,
      intensity: 0.85,
    });

    for (const item of enumItems) {
      events.push({
        id: `evt-item-${item.id}`,
        kind: "active_item_highlight",
        speechFrame: item.startFrame,
        triggerFrame: Math.max(0, item.startFrame - leadFrames),
        endFrame: item.endFrame,
        targetId: item.id,
        intensity: 1.0,
      });
    }
  }

  for (let i = 0; i < cues.length; i++) {
    const cue = cues[i];
    const speechFrame = Math.round(cue.startSec * fps);
    const endFrame = Math.max(speechFrame + 15, Math.round(cue.endSec * fps));

    if (cue.emphasis) {
      events.push({
        id: `evt-focus-${i}`,
        kind: "camera_focus",
        speechFrame,
        triggerFrame: Math.max(0, speechFrame - leadFrames),
        endFrame,
        intensity: 0.95,
      });
    }
  }

  if (cues.length > 0) {
    const lastCue = cues[cues.length - 1];
    const synthStart = Math.round(lastCue.startSec * fps);
    const synthEnd = Math.round(lastCue.endSec * fps);
    events.push({
      id: "evt-unified-synthesis",
      kind: "unified_synthesis",
      speechFrame: synthStart,
      triggerFrame: Math.max(0, synthStart - leadFrames),
      endFrame: Math.max(synthStart + 20, synthEnd),
      intensity: 1.0,
    });
  }

  return events.sort((a, b) => a.triggerFrame - b.triggerFrame);
}

/** Returns all active visual sync events at a given frame. */
export function getActiveVisualEvents(
  events: VisualSyncEvent[],
  frame: number
): VisualSyncEvent[] {
  return events.filter((e) => frame >= e.triggerFrame && frame <= e.endFrame);
}

/**
 * League motion kit: pure, dependency-free math helpers (no Remotion import) so each
 * competing branch can build a DIFFERENT motion signature from the same primitives.
 * Every function is deterministic in `frame` (Remotion-safe: no Math.random, no Date).
 * Usage: const { x, y, r } = handheld(frame, 3, 7);  style={{ transform: `translate(${x}px,${y}px) rotate(${r}deg)` }}
 */
export const clamp01 = (v: number): number => Math.min(1, Math.max(0, v));
export const easeOutCubic = (t: number): number => 1 - Math.pow(1 - clamp01(t), 3);
export const easeInOutCubic = (t: number): number => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

/** Deterministic noise in [-1, 1]. */
export const noise = (seed: number): number => {
  const v = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return (v - Math.floor(v)) * 2 - 1;
};

/** Smooth value-noise in [-1, 1] (continuous in t). */
export const smoothNoise = (t: number, seed = 1): number => {
  const i = Math.floor(t);
  const f = t - i;
  const s = f * f * (3 - 2 * f);
  return noise(i + seed * 101) * (1 - s) + noise(i + 1 + seed * 101) * s;
};

/** Stop-motion timing: hold each value for `every` frames (clay "on twos"). */
export const stepped = (frame: number, every = 2): number => Math.floor(frame / every) * every;

/** Handheld camera: gentle, continuous micro-shake. amp in px. */
export const handheld = (frame: number, amp = 3, seed = 1) => ({
  x: smoothNoise(frame * 0.08, seed) * amp,
  y: smoothNoise(frame * 0.07, seed + 9) * amp,
  r: smoothNoise(frame * 0.05, seed + 17) * amp * 0.12,
});

/** Snap zoom: scale 1 -> peak in `attack` frames after each hit, then eases back over `release`. */
export const snapZoom = (frame: number, hitFrames: number[], peak = 1.12, attack = 3, release = 10): number => {
  let s = 1;
  for (const h of hitFrames) {
    const d = frame - h;
    if (d < 0 || d > attack + release) continue;
    const k = d <= attack ? easeOutCubic(d / attack) : 1 - easeInOutCubic((d - attack) / release);
    s = Math.max(s, 1 + (peak - 1) * k);
  }
  return s;
};

/** Long hold, then a fast snap to the next value: returns 0..N progress over the beats. */
export const holdThenSnap = (frame: number, beatStarts: number[], snapFrames = 4): number => {
  let done = 0;
  for (const b of beatStarts) {
    if (frame >= b + snapFrames) done += 1;
    else if (frame >= b) return done + easeOutCubic((frame - b) / snapFrames);
  }
  return done;
};

/** Whip pan: horizontal offset (px) and motion-blur amount (px) between startFrame and startFrame+dur. */
export const whipPan = (frame: number, startFrame: number, dur = 8, distance = 1080) => {
  const t = clamp01((frame - startFrame) / dur);
  const pos = easeInOutCubic(t) * distance;
  const vel = Math.abs(easeInOutCubic(Math.min(1, t + 0.05)) - easeInOutCubic(Math.max(0, t - 0.05))) * distance * 4;
  return { offsetX: pos, blurPx: t > 0 && t < 1 ? Math.min(40, vel * 0.06) : 0 };
};

/** Shadow wipe: CSS inset() percentage that closes (0 -> 100) over dur frames. */
export const shadowWipe = (frame: number, startFrame: number, dur = 12): number =>
  easeInOutCubic((frame - startFrame) / dur) * 100;

/** Rack focus: blur (px) for the near layer and the far layer; focus moves from "near" to "far". */
export const rackFocus = (frame: number, startFrame: number, dur = 18, maxBlur = 14) => {
  const t = easeInOutCubic((frame - startFrame) / dur);
  return { nearBlur: maxBlur * t, farBlur: maxBlur * (1 - t) };
};

/** Bricks assembling into a keyword: per-brick drop-in with a little bounce. */
export const brickDrop = (frame: number, index: number, startFrame: number, perBrick = 2, fall = 10) => {
  const t = clamp01((frame - (startFrame + index * perBrick)) / fall);
  const bounce = t < 1 ? 0 : Math.max(0, 1 - (frame - (startFrame + index * perBrick + fall)) / 6) * Math.sin((frame - startFrame - index * perBrick - fall) * 1.6) * 3;
  return { opacity: t > 0 ? 1 : 0, y: (1 - easeOutCubic(t)) * -220 + bounce, rotate: (1 - t) * (noise(index + 3) * 12) };
};

/** Live strike-through of a false belief: 0..1 line progress. */
export const strikeProgress = (frame: number, startFrame: number, dur = 10): number => easeOutCubic((frame - startFrame) / dur);

/** Silence beat: audio gain (0..1) that ducks to 0 for `gap` frames before a cut. */
export const silenceBeat = (frame: number, cutFrame: number, gap = 9): number =>
  frame >= cutFrame - gap && frame < cutFrame ? 0 : 1;

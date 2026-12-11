import { Easing, interpolate, spring, useCurrentFrame } from "remotion";
import type { Pt } from "../demo/Kid";

// Episode 5 motion kit: everything moves. Keyframes with easing, springs, walk/jump/squash,
// a living camera (keyframed push/pan + gentle handheld drift + impact shake).

export const FPS = 30;
export const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const EASE = Easing.bezier(0.45, 0, 0.55, 1); // smooth in-out
export const OUT = Easing.bezier(0.16, 1, 0.3, 1); // fast start, soft landing
export const BACK = Easing.bezier(0.34, 1.56, 0.64, 1); // overshoot

/** Keyframes: [[frame, value], ...] with smooth in-out easing between each pair. */
export const kf = (f: number, keys: [number, number][], e: (t: number) => number = EASE) => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f1, v1] = keys[i];
    const [f0, v0] = keys[i - 1];
    if (f <= f1) return f1 === f0 ? v1 : interpolate(f, [f0, f1], [v0, v1], { ...C, easing: e });
  }
  return keys[keys.length - 1][1];
};

/** Keyframed point. */
export const kp = (f: number, keys: [number, Pt][], e: (t: number) => number = EASE): Pt => [
  kf(f, keys.map(([t, p]) => [t, p[0]]), e),
  kf(f, keys.map(([t, p]) => [t, p[1]]), e),
];

/** Pick a discrete value by frame: [[frame, value], ...] — the last key at or before f wins. */
export const at = <T,>(f: number, keys: [number, T][]): T => {
  let v = keys[0][1];
  for (const [t, k] of keys) if (f >= t) v = k;
  return v;
};

/** Spring 0 → 1 starting at `start`. */
export const sp = (f: number, start: number, damping = 12, stiffness = 120) =>
  f < start ? 0 : spring({ frame: f - start, fps: FPS, config: { damping, stiffness, mass: 0.8 } });

/** Decaying shake offset (camera hits, impacts). */
export const shake = (f: number, start: number, amp = 14, decay = 9) =>
  f < start ? 0 : Math.sin((f - start) * 2.1) * amp * Math.exp(-(f - start) / decay);

/** Hop height for a jump/hop that lasts `dur` frames. */
export const hop = (f: number, start: number, dur: number, h: number) => {
  if (f < start || f > start + dur) return 0;
  const t = (f - start) / dur;
  return -4 * h * t * (1 - t);
};

/** Squash & stretch scale [sx, sy] for a landing at `land` (squash, then spring back). */
export const squash = (f: number, land: number, amt = 0.18): [number, number] => {
  if (f < land - 4) return [1, 1];
  if (f < land) {
    const t = (f - (land - 4)) / 4; // stretch going down
    return [1 - amt * 0.4 * t, 1 + amt * 0.5 * t];
  }
  const k = Math.exp(-(f - land) / 5) * Math.cos((f - land) * 0.6);
  return [1 + amt * k, 1 - amt * k];
};

/** Anticipation: a small dip before an action at `act` (returns y offset). */
export const antic = (f: number, act: number, depth = 18) =>
  f < act - 8 || f > act + 6 ? 0 : f < act ? depth * Math.sin(((f - (act - 8)) / 8) * (Math.PI / 2)) : depth * (1 - (f - act) / 6);

/**
 * Transform wrapper for any puppet: position, rotation and squash around the feet,
 * with automatic idle sway so nothing is ever frozen.
 */
export const Act: React.FC<{
  x: number;
  y: number;
  rot?: number;
  sx?: number;
  sy?: number;
  sway?: number;
  seed?: number;
  children: React.ReactNode;
}> = ({ x, y, rot = 0, sx = 1, sy = 1, sway = 1, seed = 0, children }) => {
  const f = useCurrentFrame() + seed * 17;
  const r = rot + Math.sin(f / 23) * 0.8 * sway;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${sx} ${sy})`}>{children}</g>;
};

/**
 * Living camera for an SVG stage. keys: [[frame, zoom, cx, cy], ...]. Adds a slow handheld drift
 * and an optional shake. Use inside a 1920×1080 <svg>.
 */
export const Cam: React.FC<{
  keys: [number, number, number, number][];
  shakeAt?: number[];
  shakeAmp?: number;
  drift?: number;
  children: React.ReactNode;
}> = ({ keys, shakeAt = [], shakeAmp = 16, drift = 1, children }) => {
  const f = useCurrentFrame();
  const s = kf(f, keys.map((k) => [k[0], k[1]]));
  const cx = kf(f, keys.map((k) => [k[0], k[2]]));
  const cy = kf(f, keys.map((k) => [k[0], k[3]]));
  const dx = (Math.sin(f / 41) * 6 + Math.sin(f / 17) * 2) * drift;
  const dy = (Math.cos(f / 37) * 5 + Math.cos(f / 13) * 1.5) * drift;
  const sh = shakeAt.reduce((a, t) => a + shake(f, t, shakeAmp), 0);
  const shy = shakeAt.reduce((a, t) => a + shake(f, t + 3, shakeAmp * 0.7), 0);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
      <g transform={`translate(${960 + sh} ${540 + shy}) scale(${s}) translate(${-cx - dx} ${-cy - dy})`}>{children}</g>
    </svg>
  );
};

/** Walk between two x positions: returns x and whether the walk cycle is on. */
export const walk = (f: number, start: number, dur: number, x0: number, x1: number) => ({
  x: interpolate(f, [start, start + dur], [x0, x1], { ...C, easing: EASE }),
  moving: f >= start && f < start + dur,
});

/** Linear blend of two points. */
export const mix = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

import { AbsoluteFill, Easing, interpolate } from "remotion";

// Clip length: first 15.6 s of voiceover.mp3 (ends right after "...middle of the road.").
export const CLIP_FRAMES = 468;

// Beat start frames (30 fps), taken from voiceover.words.json.
export const BEAT = {
  alarm: 0, // "Your alarm goes off at seven."  (ringing starts ~8)
  snooze: 63, // "You hit snooze."  ("snooze" lands at 75)
  nobody: 105, // "Nobody calls. Nobody texts."  ("calls" 118, "texts" 157)
  zero: 180, // "Your phone shows zero notifications..."  ("zero" 211, "first time" 265)
  coffee: 333, // "You make coffee."
  outside: 372, // "Outside, a bus sits in the middle of the road."  ("bus" 405)
} as const;

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

export const ease = (
  f: number,
  input: [number, number],
  output: [number, number],
  easing: (t: number) => number = Easing.bezier(0.16, 1, 0.3, 1),
) => interpolate(f, input, output, { ...clamp, easing });

/** 0 -> 1 with a little overshoot, starting at `start`. */
export const pop = (f: number, start: number, dur = 10) =>
  interpolate(f, [start, start + dur], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });

/** Monochrome film grain. `seed` can change per frame for animated grain. */
export const Grain: React.FC<{
  id: string;
  opacity: number;
  seed?: number;
  blend?: React.CSSProperties["mixBlendMode"];
}> = ({ id, opacity, seed = 1, blend = "multiply" }) => (
  <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: blend, opacity }}>
    <svg width="1920" height="1080">
      <filter id={id}>
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={seed} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="1920" height="1080" filter={`url(#${id})`} />
    </svg>
  </AbsoluteFill>
);

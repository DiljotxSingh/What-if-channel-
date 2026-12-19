import { useCurrentFrame, useVideoConfig } from "remotion";

/** Base frame rate all animation code is written in. */
export const BASE_FPS = 30;

/**
 * The current time in 30 fps "frames" (fractional at higher frame rates).
 * At 30 fps this is exactly useCurrentFrame(); at 60 fps it moves in half steps,
 * so every animation keeps its speed but gets twice as many in-between frames.
 */
export const useT = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (f * BASE_FPS) / fps;
};

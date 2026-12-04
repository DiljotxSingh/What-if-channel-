import { useCurrentFrame } from "remotion";
import { CUE, type CueName } from "./cues";

/** Episode 3 version of useScene: local frame + cue frames relative to the scene's start cue. */
export const useScene3 = (start: CueName) => {
  const f = useCurrentFrame();
  const c = (k: CueName) => CUE[k] - CUE[start];
  return { f, c };
};

import { Audio } from "@remotion/media";
import { Sequence, interpolate, staticFile } from "remotion";
import { VIDEO_FRAMES } from "./cues";
import { WORDS } from "./words";

// Ep 4 music score: seven original tracks (vidIQ AI music, royalty-free), one per act, crossfaded.
// The music ducks under the narrator and swells in the pauses.

const FPS = 30;
const XF = 22; // half a crossfade, frames

// [file, start (s), track length (s), gain]. The tracks came back a few seconds shorter than asked,
// so each one starts ~1.5 s before the previous ends (crossfade) instead of exactly on its cue.
const SECTIONS: [string, number, number, number][] = [
  ["ep04-1-mystery.mp3", 0, 34.0, 1.1], // cold open, midnight, Biscuit
  ["ep04-2-playful.mp3", 31.5, 136.3, 0.9], // title, rules, hours 1–12
  ["ep04-3-stranger.mp3", 166.5, 34.0, 1.9], // Maya's secret, the silent man (quiet track, boosted)
  ["ep04-4-grandpa.mp3", 198.5, 66.5, 1.0], // Grandpa, the call, Stanford
  ["ep04-5-chase.mp3", 263.5, 51.5, 0.9], // mall, chase, confrontation
  ["ep04-6-party.mp3", 313.5, 29.5, 1.0], // surprise party
  ["ep04-7-twist.mp3", 341.0, 120.5, 1.15], // twist, 11:58, the choice, outro
];

// 1 while the narrator is speaking (with a little padding), 0 in pauses; smoothed.
const SPEAKING = (() => {
  const raw = new Float32Array(VIDEO_FRAMES);
  for (const [, s, e] of WORDS) {
    for (let f = Math.max(0, Math.floor((s - 0.25) * FPS)); f < Math.min(VIDEO_FRAMES, Math.ceil((e + 0.45) * FPS)); f++) raw[f] = 1;
  }
  const out = new Float32Array(VIDEO_FRAMES);
  const R = 8;
  for (let f = 0; f < VIDEO_FRAMES; f++) {
    let sum = 0;
    let n = 0;
    for (let k = f - R; k <= f + R; k++) if (k >= 0 && k < VIDEO_FRAMES) (sum += raw[k]), n++;
    out[f] = sum / n;
  }
  return out;
})();

const UNDER_VOICE = 0.13;
const IN_PAUSE = 0.3;

export const Score: React.FC = () => (
  <>
    {SECTIONS.map(([file, startSec, lenSec, gain], i) => {
      const from = Math.round(startSec * FPS);
      const dur = Math.min(Math.floor(lenSec * FPS), VIDEO_FRAMES - from);
      return (
        <Sequence key={file} from={from} durationInFrames={dur} name={`Music ${i + 1}`}>
          <Audio
            name={`Music ${file}`}
            src={staticFile(`music/${file}`)}
            volume={(f) => {
              const g = Math.min(from + f, VIDEO_FRAMES - 1);
              const duck = UNDER_VOICE + (IN_PAUSE - UNDER_VOICE) * (1 - SPEAKING[g]);
              const env = interpolate(f, [0, i === 0 ? 10 : XF * 2, dur - XF * 2, dur], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return Math.min(1, duck * gain * env);
            }}
          />
        </Sequence>
      );
    })}
  </>
);

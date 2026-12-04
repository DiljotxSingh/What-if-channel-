import { Audio } from "@remotion/media";
import { Sequence, interpolate, staticFile } from "remotion";
import { VIDEO_FRAMES } from "./cues";
import { WORDS } from "./words";

// Ep 3 music score: four original tracks (vidIQ AI music, royalty-free), one per act, crossfaded.
// The music ducks under the narrator and swells in the pauses.

const FPS = 30;
const XF = 22; // half a crossfade, frames

// [file, start (s), track length (s), gain]. The tracks came back a few seconds shorter than asked,
// so each one starts ~1.5 s before the previous ends (crossfade) instead of exactly on its cue.
const SECTIONS: [string, number, number, number][] = [
  ["ep03-1-wonder.mp3", 0, 106.6, 1], // hook, birthday, rules, Biscuit, Maya, bar, old Biscuit
  ["ep03-2-goodbye.mp3", 105.1, 30.0, 1.6], // "He's an old man", the price, the last night, age 40
  ["ep03-3-mystery.mp3", 133.6, 91.95, 1], // doctor, moving, perks, the years, cakes by mail
  ["ep03-4-thriller.mp3", 224.4, 119.35, 1], // care home, photos, Elena, the news, the choice, outro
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

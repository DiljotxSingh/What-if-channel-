import { YELLOW } from "../full/kit";
import { RED, ShortVideo, shortFrames, type ShortConfig } from "../shorts/ShortKit";
import { VIDEO_FRAMES } from "./cues";
import { RewindScenes } from "./WhatIfRewind";
import { WORDS } from "./words";

// Ep 5 Short (~52 s): premise → the bus (46 tries) → "Try forty-seven." → read the moment, kick, the bus roars past →
// "Forty-seven. That's a new record." → a ring you didn't cause → A or B → end card.
// No new voice: the end-card line is cut from the episode's own voiceover ("Vote in the comments…").
const BLUE = "#9fe8ff";
const C: ShortConfig = {
  Scenes: RewindScenes,
  voice: "ep05/voiceover.mp3",
  words: WORDS,
  sceneFrames: VIDEO_FRAMES,
  music: "ep05/short-music.mp3",
  musicLevel: 0.12,
  segs: [
    { kind: "clip", a: 0.0, b: 3.3, focus: [900, 560] }, // You can rewind time by exactly ten seconds.
    { kind: "clip", a: 5.05, b: 12.95, focus: [1000, 620] }, // And the bus isn't stopping… forty-six times in a row.
    { kind: "clip", a: 21.6, b: 22.9, focus: [960, 520] }, // Try forty-seven.
    { kind: "clip", a: 299.2, b: 313.0, focus: [1100, 600] }, // You read the moment… the bus roars past… Silence.
    { kind: "clip", a: 318.5, b: 323.95, focus: [960, 520] }, // "Forty-seven. That's a new record." She heard them. Every single rewind.
    { kind: "clip", a: 377.6, b: 384.9, focus: [900, 600] }, // A ring. But you didn't rewind. "That wasn't you." Somebody else just did.
    { kind: "clip", a: 386.5, b: 396.1, focus: [960, 560], zoom: 0.72 }, // A … B …
    {
      kind: "cta", audio: "ep05/short-cta.mp3", sec: 3.4, thumb: "ep05/thumb.png",
      title: "What If You Could Rewind Time by 10 Seconds?",
      words: [["Vote", 0.13, 0.31], ["in", 0.33, 0.41], ["the", 0.43, 0.49], ["comments.", 0.53, 0.95], ["The", 1.25, 1.33], ["winning", 1.37, 1.63], ["choice", 1.67, 1.97], ["becomes", 2.07, 2.45], ["Part", 2.53, 2.75], ["2.", 2.79, 2.95]],
    },
  ],
  counters: [
    [0, [{ label: "REWINDS", value: { from: 0, to: 1 } }]],
    [5.05, [{ label: "REWINDS", value: { from: 265, to: 311 }, color: "#d43b3b" }]],
    [21.6, [{ label: "TRY", value: "#47", color: "#d43b3b" }]],
    [318.5, [{ label: "RINGS SHE HEARD", value: "312" }]],
    [377.6, [{ label: "REWINDS YOU DID", value: "0", color: "#d43b3b" }]],
    [386.5, [{ label: "REWINDS LEFT", value: "688" }]],
  ],
  heads: [
    [0, "WHAT IF YOU COULD REWIND 10 SECONDS?", YELLOW],
    [5.05, "THE BUS ISN'T STOPPING", RED],
    [10.55, "46 TRIES. SHE STILL STEPS OUT.", "#fff"],
    [21.6, "TRY #47", YELLOW],
    [299.2, "DON'T RUN. READ THE MOMENT.", YELLOW],
    [309.7, "…", "#fff"],
    [318.5, "SHE HEARD EVERY REWIND", BLUE],
    [377.6, "A RING… BUT YOU DIDN'T REWIND", RED],
    [383.47, "SOMEONE ELSE DID.", RED],
    [386.5, "A: SPEND 688 REWINDS TO SAVE HIM", YELLOW],
    [391.84, "B: FIND WHO REWOUND", BLUE],
  ],
};

export const SHORT5_FRAMES = shortFrames(C);
export const ShortRewind: React.FC = () => <ShortVideo c={C} />;

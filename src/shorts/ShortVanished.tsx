import { YELLOW } from "../full/kit";
import { VIDEO_FRAMES } from "../full/cues";
import { VanishedScenes } from "../full/WhatIfVanished";
import { RED, ShortVideo, shortFrames, type ShortConfig } from "./ShortKit";
import { WORDS } from "./words-ep01";

// Ep 1 trailer Short: cold open on the light signal → "14 DAYS EARLIER" → vanished, free stuff, Biscuit,
// the space station → cliffhanger → "watch the full video on YouTube".
const C: ShortConfig = {
  Scenes: VanishedScenes,
  voice: "voiceover.mp3",
  words: WORDS,
  sceneFrames: VIDEO_FRAMES,
  music: "music/ep01-short-signal.mp3",
  segs: [
    { kind: "clip", a: 396.6, b: 407.8, zoom: 1.6, focus: [960, 560] }, // a single light turned on… Someone else is down.
    { kind: "card", text: "14 DAYS\nEARLIER", sec: 1.0, boxes: [{ label: "PEOPLE ON EARTH", value: "8,000,000,000" }, { label: "DAY", value: "1" }] },
    { kind: "clip", a: 34.25, b: 43.5 }, // 8 billion people… vanished. Except one. You.
    { kind: "clip", a: 73.0, b: 74.4 }, // Everything is free!
    { kind: "clip", a: 94.15, b: 99.0 }, // laps of an empty highway, screaming…
    { kind: "clip", a: 233.35, b: 238.0 }, // Behind it is a dog…
    { kind: "clip", a: 243.75, b: 245.6 }, // His name tag says Biscuit.
    { kind: "clip", a: 276.95, b: 282.8 }, // A bright white dot…
    { kind: "clip", a: 288.85, b: 292.0 }, // The International Space Station!
    { kind: "clip", a: 302.35, b: 306.2 }, // Everyone on Earth vanished. But they weren't on Earth.
    { kind: "clip", a: 383.55, b: 387.7 }, // Nobody is waiting for them. Except you.
    {
      kind: "cta", audio: "trailer/cta-ep01.mp3", sec: 5.9, thumb: "trailer/thumb-ep01.png",
      title: "What If You Were the Last Person on Earth… Or Were You?",
      words: [["So...", 0.24, 1.2], ["who", 1.28, 1.44], ["is", 1.56, 1.68], ["flashing", 1.76, 2.16], ["that", 2.24, 2.32], ["light?", 2.48, 3.04], ["Watch", 3.4, 3.56], ["the", 3.6, 3.76], ["full", 3.84, 3.92], ["video", 4.0, 4.32], ["on", 4.4, 4.48], ["YouTube.", 4.76, 5.09]],
    },
  ],
  counters: [
    [396.6, [{ label: "PEOPLE ON EARTH", value: "1", color: "#d43b3b" }, { label: "DAY", value: "14" }]],
    [406.7, [{ label: "PEOPLE ON EARTH", value: "2?", color: "#d43b3b" }, { label: "DAY", value: "14" }]],
    [34.25, [{ label: "PEOPLE ON EARTH", value: "8,000,000,000" }, { label: "DAY", value: "1" }]],
    [37.3, [{ label: "PEOPLE ON EARTH", value: { from: 8_000_000_000, to: 1, secs: 4 }, color: "#d43b3b" }, { label: "DAY", value: "1" }]],
    [233.35, [{ label: "PEOPLE ON EARTH", value: "1", color: "#d43b3b" }, { label: "DAY", value: "4" }]],
    [276.95, [{ label: "PEOPLE ON EARTH", value: "1", color: "#d43b3b" }, { label: "DAY", value: "14" }]],
    [302.35, [{ label: "PEOPLE ON EARTH", value: "1", color: "#d43b3b" }, { label: "IN SPACE", value: "ALIVE" }]],
    [408.35, [{ label: "PEOPLE ON EARTH", value: "2?", color: "#d43b3b" }, { label: "IN SPACE", value: "ALIVE" }]],
  ],
  heads: [
    [396.6, "A LIGHT JUST TURNED ON.", "#fff"],
    [401.5, "ON… OFF… ON.", YELLOW],
    [406.7, "SOMEONE ELSE IS DOWN.", RED],
    [34.25, "8 BILLION PEOPLE…", "#fff"],
    [37.3, "…VANISHED OVERNIGHT", YELLOW],
    [41.8, "EXCEPT YOU.", RED],
    [73.0, "DAY 1: EVERYTHING IS FREE", YELLOW],
    [94.15, "AN EMPTY HIGHWAY. ALL YOURS.", "#fff"],
    [233.35, "DAY 4: BISCUIT", YELLOW],
    [276.95, "WHAT IS THAT?", "#fff"],
    [288.85, "THE SPACE STATION!", YELLOW],
    [302.35, "THEY WEREN'T ON EARTH.", RED],
    [383.55, "NOBODY IS WAITING FOR THEM.", RED],
    [386.5, "EXCEPT YOU.", YELLOW],
  ],
};

export const SHORT1_FRAMES = shortFrames(C);
export const ShortVanished: React.FC = () => <ShortVideo c={C} />;

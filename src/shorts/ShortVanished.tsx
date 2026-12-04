import { YELLOW } from "../full/kit";
import { VIDEO_FRAMES } from "../full/cues";
import { VanishedScenes } from "../full/WhatIfVanished";
import { RED, ShortVideo, shortFrames, type ShortConfig } from "./ShortKit";
import { WORDS } from "./words-ep01";

// Ep 1 Short: cold open on the light signal → "14 DAYS EARLIER" → vanished, Biscuit, the space station → A/B.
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
    { kind: "clip", a: 233.35, b: 238.0 }, // Behind it is a dog…
    { kind: "clip", a: 243.75, b: 245.6 }, // His name tag says Biscuit.
    { kind: "clip", a: 276.95, b: 282.8 }, // A bright white dot…
    { kind: "clip", a: 288.85, b: 292.0 }, // The International Space Station!
    { kind: "clip", a: 302.35, b: 306.2 }, // Everyone on Earth vanished. But they weren't on Earth.
    { kind: "clip", a: 355.05, b: 364.2 }, // They've been calling for two weeks…
    { kind: "clip", a: 383.55, b: 387.7 }, // Nobody is waiting for them. Except you.
    { kind: "clip", a: 408.35, b: 423.2 }, // choose: A / B / You can't do both.
    { kind: "clip", a: 426.85, b: 429.6 }, // What would you do? Vote A or B in the comments.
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
    [233.35, "DAY 4: BISCUIT", YELLOW],
    [276.95, "WHAT IS THAT?", "#fff"],
    [288.85, "THE SPACE STATION!", YELLOW],
    [302.35, "THEY WEREN'T ON EARTH.", RED],
    [355.05, "CALLING FOR 2 WEEKS", "#fff"],
    [383.55, "NOBODY IS WAITING FOR THEM.", RED],
    [386.5, "EXCEPT YOU.", YELLOW],
    [408.35, "CHOOSE.", YELLOW],
    [410.7, "A: SAVE THE ASTRONAUTS", YELLOW],
    [416.5, "B: FIND THE LIGHT", YELLOW],
    [422.1, "YOU CAN'T DO BOTH.", RED],
    [426.85, "COMMENT A OR B 👇", YELLOW],
  ],
};

export const SHORT1_FRAMES = shortFrames(C);
export const ShortVanished: React.FC = () => <ShortVideo c={C} />;

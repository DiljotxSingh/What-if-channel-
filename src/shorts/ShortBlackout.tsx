import { YELLOW } from "../full/kit";
import { VIDEO_FRAMES } from "../ep02/cues";
import { BlackoutScenes } from "../ep02/WhatIfBlackout";
import { RED, ShortVideo, shortFrames, type ShortConfig } from "./ShortKit";
import { WORDS } from "./words-ep02";

// Ep 2 trailer Short: cold open on the dead phone buzzing → "9 DAYS EARLIER" → offline, shelves, the Morse warning
// → cliffhanger → "watch the full video on YouTube".
const C: ShortConfig = {
  Scenes: BlackoutScenes,
  voice: "ep02/voiceover.mp3",
  words: WORDS,
  sceneFrames: VIDEO_FRAMES,
  music: "music/ep02-short-glitch.mp3",
  musicDelay: 1.6, // the track is 83.5 s; it hits right after "Your phone buzzes!"
  segs: [
    { kind: "clip", a: 488.2, b: 491.45 }, // Your phone buzzes! You freeze! Biscuit freezes!
    { kind: "clip", a: 494.3, b: 504.35 }, // One bar. One notification… Did you hear it?
    { kind: "card", text: "9 DAYS\nEARLIER", sec: 1.0, boxes: [{ label: "PEOPLE OFFLINE", value: "0" }, { label: "DAY", value: "1" }] },
    { kind: "clip", a: 0.1, b: 3.2 }, // Your video freezes right at the best part.
    { kind: "clip", a: 23.85, b: 31.2 }, // About six billion people…
    { kind: "clip", a: 230.5, b: 233.75 }, // By lunch, the shelves look like someone pressed DELETE.
    { kind: "clip", a: 407.5, b: 416.2 }, // Day 9. 2 in the morning. Gerald crackles… Morse.
    { kind: "clip", a: 429.7, b: 442.5 }, // It was not an accident… Do not turn it back on.
    { kind: "clip", a: 513.75, b: 519.0 }, // Somebody, somewhere, knows exactly who you are…
    {
      kind: "cta", audio: "trailer/cta-ep02.mp3", sec: 5.0, thumb: "trailer/thumb-ep02.png",
      title: "What If the Internet Went Dark Around the World… On Purpose?",
      words: [["And", 0.2, 0.36], ["who", 0.52, 0.68], ["sent", 0.84, 1.08], ["that", 1.2, 1.32], ["message?", 1.4, 2.16], ["Watch", 2.44, 2.68], ["the", 2.76, 2.84], ["full", 2.92, 3.08], ["video", 3.16, 3.4], ["on", 3.48, 3.64], ["YouTube.", 3.92, 4.25]],
    },
  ],
  counters: [
    [488.2, [{ label: "PHONES ONLINE", value: "1", color: "#d43b3b" }, { label: "DAY", value: "9" }]],
    [0.1, [{ label: "PEOPLE OFFLINE", value: "0" }, { label: "DAY", value: "1" }]],
    [23.85, [{ label: "PEOPLE OFFLINE", value: { from: 0, to: 6_000_000_000, secs: 3 }, color: "#d43b3b" }, { label: "DAY", value: "1" }]],
    [230.5, [{ label: "PEOPLE OFFLINE", value: "6,000,000,000", color: "#d43b3b" }, { label: "DAY", value: "2" }]],
    [407.5, [{ label: "PEOPLE OFFLINE", value: "6,000,000,000", color: "#d43b3b" }, { label: "DAY", value: "9" }]],
    [513.75, [{ label: "PHONES ONLINE", value: "1", color: "#d43b3b" }, { label: "DAY", value: "9" }]],
  ],
  heads: [
    [488.2, "A DEAD PHONE JUST BUZZED.", YELLOW],
    [494.3, "NO INTERNET. 1 BAR.", "#fff"],
    [503.3, "\"DID YOU HEAR IT?\"", RED],
    [0.1, "THE INTERNET STOPS.", "#fff"],
    [23.85, "6 BILLION PEOPLE…", "#fff"],
    [26.8, "…ALL OFFLINE.", YELLOW],
    [230.5, "DAY 2: THE SHELVES", "#fff"],
    [407.5, "DAY 9, 2 AM", "#fff"],
    [415.5, "MORSE CODE.", YELLOW],
    [429.7, "IT WAS NOT AN ACCIDENT.", RED],
    [440.4, "DO NOT TURN IT BACK ON.", RED],
    [513.75, "THEY KNOW WHO YOU ARE.", RED],
  ],
};

export const SHORT2_FRAMES = shortFrames(C);
export const ShortBlackout: React.FC = () => <ShortVideo c={C} />;

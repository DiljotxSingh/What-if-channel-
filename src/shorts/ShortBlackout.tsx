import { YELLOW } from "../full/kit";
import { VIDEO_FRAMES } from "../ep02/cues";
import { BlackoutScenes } from "../ep02/WhatIfBlackout";
import { RED, ShortVideo, shortFrames, type ShortConfig } from "./ShortKit";
import { WORDS } from "./words-ep02";

// Ep 2 Short: cold open on the dead phone buzzing → "9 DAYS EARLIER" → offline, shelves, the Morse warning → A/B.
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
    { kind: "clip", a: 230.5, b: 238.15 }, // shelves… DELETE. Bread? Gone…
    { kind: "clip", a: 407.5, b: 416.2 }, // Day 9. 2 in the morning. Gerald crackles… Morse.
    { kind: "clip", a: 427.8, b: 442.5 }, // It was not an accident… Do not turn it back on.
    { kind: "clip", a: 509.9, b: 519.0 }, // Every other phone is still dead. Just yours…
    { kind: "clip", a: 519.2, b: 536.5 }, // choose: A / B / You can't do both.
    { kind: "clip", a: 544.4, b: 547.2 }, // What would you do? Vote A or B in the comments.
  ],
  counters: [
    [488.2, [{ label: "PHONES ONLINE", value: "1", color: "#d43b3b" }, { label: "DAY", value: "9" }]],
    [0.1, [{ label: "PEOPLE OFFLINE", value: "0" }, { label: "DAY", value: "1" }]],
    [23.85, [{ label: "PEOPLE OFFLINE", value: { from: 0, to: 6_000_000_000, secs: 3 }, color: "#d43b3b" }, { label: "DAY", value: "1" }]],
    [230.5, [{ label: "PEOPLE OFFLINE", value: "6,000,000,000", color: "#d43b3b" }, { label: "DAY", value: "2" }]],
    [407.5, [{ label: "PEOPLE OFFLINE", value: "6,000,000,000", color: "#d43b3b" }, { label: "DAY", value: "9" }]],
    [509.9, [{ label: "PHONES ONLINE", value: "1", color: "#d43b3b" }, { label: "DAY", value: "9" }]],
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
    [509.9, "ONLY YOUR PHONE WORKS.", YELLOW],
    [513.7, "THEY KNOW WHO YOU ARE.", RED],
    [519.2, "CHOOSE.", YELLOW],
    [521.3, "A: KEEP IT OFF", YELLOW],
    [529.1, "B: ANSWER THE PHONE", YELLOW],
    [535.3, "YOU CAN'T DO BOTH.", RED],
    [544.4, "COMMENT A OR B 👇", YELLOW],
  ],
};

export const SHORT2_FRAMES = shortFrames(C);
export const ShortBlackout: React.FC = () => <ShortVideo c={C} />;

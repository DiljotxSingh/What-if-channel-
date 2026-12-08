import { YELLOW } from "../full/kit";
import { RED, ShortVideo, shortFrames, type ShortConfig } from "../shorts/ShortKit";
import { VIDEO_FRAMES } from "./cues";
import { HearScenesClean } from "./WhatIfHearThoughts";
import { WORDS } from "./words";

// Ep 4 Short (~50 s): hook line → the 11:58 handshake → "24 HOURS EARLIER" → Biscuit, Grandpa →
// the twist (41 years, forever at midnight, one handshake, "I won't let it get away") → A or B → vote.
const PURPLE = "#b79cff";
const C: ShortConfig = {
  Scenes: HearScenesClean,
  voice: "ep04/voiceover.mp3",
  words: WORDS,
  sceneFrames: VIDEO_FRAMES,
  music: "music/ep04-short-trailer.mp3",
  musicLevel: 0.19,
  segs: [
    { kind: "clip", a: 0.0, b: 3.8, focus: [935, 600] }, // For twenty-four hours, you can hear every thought around you.
    { kind: "clip", a: 10.25, b: 15.6, focus: [960, 520] }, // "Nice to meet you"… "Please. Give it back."
    { kind: "card", text: "24 HOURS\nEARLIER", sec: 0.8, boxes: [{ label: "HOUR 0 · AM", value: "12:00" }, { label: "THOUGHTS HEARD", value: { from: 35880, to: 0 } }] },
    { kind: "clip", a: 22.45, b: 25.8, focus: [960, 480] }, // Biscuit: "Food. Food. Is that food? I love you. Food."
    { kind: "clip", a: 210.2, b: 215.35, focus: [1000, 600] }, // Grandpa: "There's my favorite."
    { kind: "clip", a: 351.3, b: 354.55, focus: [1000, 420] }, // "I had it for forty-one years. Last night, it jumped to you."
    { kind: "clip", a: 371.3, b: 378.3, focus: [1000, 420] }, // "At midnight, it stays… Forever. Unless you give it back. One handshake."
    { kind: "clip", a: 403.35, b: 409.3, focus: [960, 420] }, // "…one last thought… I won't let it get away."
    { kind: "clip", a: 411.9, b: 421.4, focus: [960, 560], zoom: 0.72 }, // A. Keep it… B. Give it back…
    { kind: "clip", a: 424.6, b: 427.6, focus: [960, 560] }, // What would you do? Vote A or B in the comments.
    {
      kind: "cta", audio: "trailer/cta-ep04.mp3", sec: 4.9, thumb: "trailer/thumb-ep04.png",
      title: "What If You Could Hear Everyone's Thoughts for 24 Hours?",
      words: [["Who", 0.24, 0.48], ["is", 0.56, 0.72], ["he", 0.8, 1.04], ["really?", 1.2, 1.96], ["Watch", 2.3, 2.48], ["the", 2.56, 2.72], ["full", 2.8, 2.96], ["video", 3.04, 3.36], ["on", 3.44, 3.6], ["YouTube.", 3.68, 4.4]],
    },
  ],
  counters: [
    [0, [{ label: "HOUR 23 · PM", value: "11:58", color: "#d43b3b" }, { label: "THOUGHTS HEARD", value: "35,880" }]],
    [22.45, [{ label: "HOUR 0 · AM", value: "12:00" }, { label: "THOUGHTS HEARD", value: { from: 0, to: 4 } }]],
    [210.2, [{ label: "HOUR 16 · PM", value: "4:00" }, { label: "THOUGHTS HEARD", value: { from: 5700, to: 5988 } }]],
    [351.3, [{ label: "HOUR 23 · PM", value: "11:00", color: "#d43b3b" }, { label: "THOUGHTS HEARD", value: { from: 35100, to: 35177 } }]],
    [403.35, [{ label: "HOUR 23 · PM", value: "11:58", color: "#d43b3b" }, { label: "THOUGHTS HEARD", value: "35,880" }]],
  ],
  heads: [
    [0, "WHAT IF YOU COULD READ MINDS?", YELLOW],
        [10.25, "11:58 PM. HE SAYS…", "#fff"],
    [12.6, "…HE THINKS:", RED],
    [22.45, "HOUR 0: THE DOG", YELLOW],
    [210.2, "GRANDPA HASN'T SPOKEN IN 2 YEARS", "#fff"],
    [213.9, "…NOW YOU HEAR HIM.", YELLOW],
    [351.3, "THE STRANGER FINALLY THINKS…", PURPLE],
    [371.3, "AT MIDNIGHT IT'S FOREVER.", RED],
    [375.6, "UNLESS: ONE HANDSHAKE.", YELLOW],
    [403.35, "THEN HE SLIPS…", "#fff"],
    [406.4, "\"I WON'T LET IT GET AWAY.\"", RED],
    [411.9, "A: KEEP IT", YELLOW],
    [416.9, "B: GIVE IT BACK", "#7fc4ec"],
    [424.6, "A OR B? 👇 PART 2 IS YOURS", YELLOW],
  ],
};

export const SHORT4_FRAMES = shortFrames(C);
export const ShortThoughts: React.FC = () => <ShortVideo c={C} />;

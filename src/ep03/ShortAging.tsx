import { YELLOW } from "../full/kit";
import { RED, ShortVideo, shortFrames, type ShortConfig } from "../shorts/ShortKit";
import { VIDEO_FRAMES } from "./cues";
import { AgingScenes } from "./WhatIfAging";
import { WORDS } from "./words";

// Ep 3 trailer Short: cold open on the breaking news → "60 YEARS EARLIER" → Biscuit, the fake ID, the blood test →
// "TODAY" → the two photos, "they find all of us" → "watch the full video on YouTube".
const C: ShortConfig = {
  Scenes: AgingScenes,
  voice: "ep03/voiceover.mp3",
  words: WORDS,
  sceneFrames: VIDEO_FRAMES,
  music: "music/ep03-short-suspense.mp3",
  segs: [
    { kind: "clip", a: 292.5, b: 304.98 }, // Breaking news… It's your doctor.
    { kind: "card", text: "60 YEARS\nEARLIER", sec: 1.0, boxes: [{ label: "REAL AGE", value: { from: 85, to: 25 }, color: "#d43b3b" }, { label: "LOOKS", value: "25" }] },
    { kind: "clip", a: 0.0, b: 8.8 }, // You stop aging at 25… except one.
    { kind: "clip", a: 54.5, b: 60.35 }, // you adopt a puppy… You name him Biscuit.
    { kind: "clip", a: 90.25, b: 96.8 }, // Age 35. A bartender refuses your driver's license… Your face is the fake part.
    { kind: "clip", a: 133.3, b: 139.5 }, // Then your doctor calls… unusual.
    { kind: "clip", a: 161.2, b: 168.2 }, // She keeps a sample… a very long time.
    { kind: "card", text: "TODAY", sec: 0.8, boxes: [{ label: "REAL AGE", value: { from: 40, to: 85 }, color: "#d43b3b" }, { label: "LOOKS", value: "25" }] },
    { kind: "clip", a: 239.3, b: 242.6 }, // Inside, a black and white photo, 1921.
    { kind: "clip", a: 246.55, b: 254.35 }, // Then a second photo, 1975… Not one day older.
    { kind: "clip", a: 305.85, b: 312.95 }, // Elena goes pale… they find all of us.
    {
      kind: "cta", audio: "trailer/cta-ep03.mp3", sec: 4.8, thumb: "trailer/thumb-ep03.png",
      title: "What If You Stopped Aging at 25… Forever?",
      words: [["What", 0.34, 0.42], ["happens", 0.5, 0.74], ["when", 0.82, 0.9], ["they", 1.02, 1.14], ["find", 1.3, 1.46], ["you?", 1.54, 1.9], ["Watch", 2.18, 2.42], ["the", 2.5, 2.58], ["full", 2.66, 2.82], ["video", 2.9, 3.14], ["on", 3.22, 3.38], ["YouTube.", 3.66, 4.18]],
    },
  ],
  counters: [
    [292.5, [{ label: "REAL AGE", value: "85", color: "#d43b3b" }, { label: "LOOKS", value: "25" }]],
    [0, [{ label: "REAL AGE", value: "25" }, { label: "LOOKS", value: "25" }]],
    [90.25, [{ label: "REAL AGE", value: "35", color: "#d43b3b" }, { label: "LOOKS", value: "25" }]],
    [133.3, [{ label: "REAL AGE", value: "40", color: "#d43b3b" }, { label: "LOOKS", value: "25" }]],
    [239.3, [{ label: "REAL AGE", value: "85", color: "#d43b3b" }, { label: "LOOKS", value: "25" }]],
  ],
  heads: [
    [292.5, "THE CURE FOR AGING…", "#fff"],
    [297.5, "…MADE FROM YOUR BLOOD", YELLOW],
    [304.3, "IT'S YOUR DOCTOR.", RED],
    [0, "YOU STOP AGING AT 25.", YELLOW],
    [4.3, "EVERYONE ELSE DOESN'T.", "#fff"],
    [54.5, "MEET BISCUIT", YELLOW],
    [90.25, "AGE 35: \"FAKE ID\"", "#fff"],
    [133.3, "AGE 40: THE BLOOD TEST", "#fff"],
    [161.2, "SHE KEEPS A SAMPLE.", RED],
    [239.3, "A PHOTO FROM 1921…", "#fff"],
    [246.55, "…AND ONE FROM 1975", "#fff"],
    [249.6, "SAME FACE.", YELLOW],
    [305.85, "SHE'S AGELESS TOO.", "#fff"],
    [310.3, "THEY FIND ALL OF US.", RED],
  ],
};

export const SHORT_FRAMES = shortFrames(C);
export const ShortAging: React.FC = () => <ShortVideo c={C} />;

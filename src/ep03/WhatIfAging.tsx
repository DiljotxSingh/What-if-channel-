import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, Track, staticFile } from "remotion";
import * as A from "./actA";
import * as B from "./actB";
import { CUE, VIDEO_FRAMES, type CueName } from "./cues";
import { Score } from "./Score";

// Episode 3: "What If You Stopped Aging at 25… Forever?" — scenes placed on their cue frames.
const SCENES: [string, CueName, React.FC][] = [
  ["01 Hook + title", "hook", A.F01Hook],
  ["02 Birthday", "birthday", A.F02Birthday],
  ["03 Rules", "howWorks", A.F03Rules],
  ["04 73 / 122 / ∞", "avg73", A.F04Numbers],
  ["05 Biscuit", "puppy", A.F05Puppy],
  ["06 Maya, age 30", "age30", A.F06Maya],
  ["07 Bar, age 35", "age35", A.F07Bar],
  ["08 Old Biscuit, age 37", "age37", A.F08OldDog],
  ["09 The price", "price", A.F09Price],
  ["10 The last night", "fourteen", A.F10LastNight],
  ["11 Grey hair, age 40", "age40", A.F11Age40],
  ["12 The doctor", "doctor", B.F12Doctor],
  ["13 Moving, age 50", "age50", B.F13Move],
  ["14 Perks", "perks", B.F14Perks],
  ["15 The years", "age60", B.F15Years],
  ["16 Cakes by mail", "mayaNever", B.F16Cakes],
  ["17 Care home, age 85", "age85", B.F17CareHome],
  ["18 The photos", "photo1", B.F18Photos],
  ["19 Elena", "shop", B.F19Elena],
  ["20 The news", "tvOn", B.F20News],
  ["21 Choice", "choose", B.F21Choice],
  ["22 Outro", "whatWould", B.F22Outro],
];

/** All 22 scenes (pictures + their sound effects, no voiceover). Reused by the vertical Short. */
export const AgingScenes: React.FC = () => (
  <Track name="Scenes">
    {SCENES.map(([name, start, Comp], i) => {
      const from = i === 0 ? 0 : CUE[start];
      const next = i + 1 < SCENES.length ? CUE[SCENES[i + 1][1]] : VIDEO_FRAMES;
      return (
        <Sequence key={name} name={name} from={from} durationInFrames={next - from}>
          <Comp />
        </Sequence>
      );
    })}
  </Track>
);

export const WhatIfAging: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <AgingScenes />
    <Audio name="Voiceover" src={staticFile("ep03/voiceover.mp3")} />
    <Audio name="Room tone" src={staticFile("sfx/room-tone.wav")} loop volume={0.3} />
    <Score />
  </AbsoluteFill>
);

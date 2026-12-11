import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, Track, staticFile } from "remotion";
import * as A from "./actA";
import * as B from "./actB";
import * as Cc from "./actC";
import { CUE, VIDEO_FRAMES, type CueName } from "./cues";

// Episode 5: "What If You Could Rewind Time by 10 Seconds?" — scenes on their cue frames.
// Each scene runs OVERLAP frames past the next one's start, so the next scene fades in over it.
const OVERLAP = 10;
export const SCENES: [string, CueName, React.FC][] = [
  ["00 Open: rewind + smash", "hook", A.F00Open],
  ["01 Hook: the bus", "busHook", A.F01Hook],
  ["02 3 days earlier", "earlier", A.F02Earlier],
  ["03 Breakfast", "breakfast", A.F03Breakfast],
  ["04 One try vs infinite", "normal", A.F04Normal],
  ["05 Title", "title", A.F05Title],
  ["06 Rules", "howWorks", A.F06Rules],
  ["07 Limit", "limit", A.F07Limit],
  ["08 Ringing", "oneSmall", A.F08Ringing],
  ["09 Ten seconds", "tenNot", A.F09TenSeconds],
  ["10 Quiz", "firstPeriod", B.F10Quiz],
  ["11 Lunch: Ava", "lunch", B.F11Lunch],
  ["12 Rock paper scissors", "afterSchool", B.F12RPS],
  ["13 Lottery night", "night", B.F13Lottery],
  ["14 Bus stop: Nora", "dayTwo", B.F14BusStop],
  ["15 Penalties", "final", B.F15Penalties],
  ["16 Climax: the bus", "dayThree", Cc.F16Climax],
  ["17 Try 47", "try47", Cc.F17Try47],
  ["18 Reveal: Nora hears", "silence", Cc.F18Reveal],
  ["19 Sketchbook: 1000", "opensBook", Cc.F19Book],
  ["20 Frozen brother", "points2", Cc.F20Frozen],
  ["21 Choice A/B", "whatDo", Cc.F21Choice],
  ["22 Outro", "like", Cc.F22Outro],
];

export const RewindScenes: React.FC = () => (
  <Track name="Scenes">
    {SCENES.map(([name, start, Comp], i) => {
      const from = i === 0 ? 0 : CUE[start];
      const next = i + 1 < SCENES.length ? CUE[SCENES[i + 1][1]] : VIDEO_FRAMES;
      // the black/smash opening must cut hard into the hook (no overlap)
      const extra = i === 0 || i + 1 === SCENES.length ? 0 : OVERLAP;
      return (
        <Sequence key={name} name={name} from={from} durationInFrames={next - from + extra}>
          <Comp />
        </Sequence>
      );
    })}
  </Track>
);

export const WhatIfRewind: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <RewindScenes />
    <Audio name="Voiceover" src={staticFile("ep05/voiceover.mp3")} />
    {/* score: synthesised by scripts/make_music5.py, already ducked under the voice; -6 dB keeps it >=20 dB below the voice (bible 7b) */}
    <Audio name="Music" src={staticFile("ep05/music.wav")} volume={0.5} />
  </AbsoluteFill>
);

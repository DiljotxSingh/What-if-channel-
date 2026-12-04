import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, Track, staticFile } from "remotion";
import * as A from "./actA";
import * as B from "./actB";
import { CUE, VIDEO_FRAMES, type CueName } from "./cues";

// Episode 2: "What If the Internet Went Dark Around the World?" — scenes placed on their cue frames.
const SCENES: [string, CueName, React.FC][] = [
  ["01 Frozen video", "vidFreeze", A.E01Freeze],
  ["02 Neighbor", "lookOut", A.E02Window],
  ["03 Six billion", "sixBillion", A.E03World],
  ["04 Rules", "howWorks", A.E04Rules],
  ["05 Hour 1", "hour1", A.E05Hour1],
  ["06 Hour 2", "hour2", A.E06Hour2],
  ["07 Outages", "outages", A.E07Outages],
  ["08 Coffee and cash", "hour3", A.E08Coffee],
  ["09 GPS", "hour5", A.E09GPS],
  ["10 Airport", "hour8", A.E10Airport],
  ["11 Car radio", "thatNight", A.E11CarRadio],
  ["12 Smart lock", "smartLock", A.E12SmartLock],
  ["13 Supermarket", "day2", B.E13Market],
  ["14 Undersea cables", "day3", B.E14Cables],
  ["15 The quiet", "quiet", B.E15Quiet],
  ["16 Rosa", "knock4b", B.E16Rosa],
  ["17 Ham radio", "operator", B.E17HamRadio],
  ["18 Morse lessons", "everyNight", B.E18Lessons],
  ["19 The line at 4B", "day6", B.E19Line],
  ["20 The message", "day9", B.E20Message],
  ["21 Static", "reply", B.E21Static],
  ["22 The buzz", "walkHome", B.E22Buzz],
  ["23 Choice", "choose", B.E23Choice],
  ["24 Outro", "whatWould", B.E24Outro],
];

/** All scenes (pictures + their sound effects, no voiceover). Reused by the vertical Short. */
export const BlackoutScenes: React.FC = () => (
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

export const WhatIfBlackout: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <BlackoutScenes />
    <Audio name="Voiceover" src={staticFile("ep02/voiceover.mp3")} />
    <Audio name="Room tone" src={staticFile("sfx/room-tone.wav")} loop volume={0.3} />
  </AbsoluteFill>
);

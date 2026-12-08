import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, Track, interpolate, staticFile, useCurrentFrame } from "remotion";
import * as A from "./actA";
import * as B from "./actB";
import { CUE, VIDEO_FRAMES, type CueName } from "./cues";
import { Hud } from "./kit4";
import { Score } from "./Score";

// Episode 4: "What If You Could Hear Everyone's Thoughts for 24 Hours?" — scenes placed on their cue frames.
const SCENES: [string, CueName, React.FC][] = [
  ["01 Cold open 11:58", "hook", A.F01Hook],
  ["02 Midnight, Biscuit", "earlier", A.F02Wake],
  ["03 Title + rules", "title", A.F03Rules],
  ["04 Hour 1 Walk/Bath", "hour1", A.F04Hour1],
  ["05 Hour 3 Mom", "hour3", A.F05Hour3],
  ["06 Hour 7 Bus", "hour7", A.F06Hour7],
  ["07 Hour 8 Barista", "hour8", A.F07Hour8],
  ["08 Hour 9 Test", "hour9", A.F08Hour9],
  ["09 Hour 10 Crush", "hour10", A.F09Hour10],
  ["10 Hour 12 Maya", "hour12", A.F10Hour12],
  ["11 Hour 14 Silent man", "hour14", B.F11Hour14],
  ["12 Hour 16 Grandpa", "hour16", B.F12Grandpa],
  ["13 Stanford", "stanford", B.F13Stanford],
  ["14 Hour 18 Mall", "hour18", B.F14Mall],
  ["15 Hour 20 Chase", "hour20", B.F15Chase],
  ["16 Hour 22 Party", "hour22", B.F16Party],
  ["17 Hour 23 Twist", "hour23", B.F17Twist],
  ["18 11:58 Handshake", "final58", B.F18Final],
  ["19 Choose", "choose", B.F19Choose],
  ["20 Outro", "whatWould", B.F20Outro],
];

// [cue, hour, clock text]
const HOURS: [CueName, number, string][] = [
  ["hook", 23, "11:58 PM"],
  ["earlier", 0, "12:00 AM"],
  ["hour1", 1, "1:00 AM"],
  ["hour3", 3, "3:00 AM"],
  ["hour7", 7, "7:00 AM"],
  ["hour8", 8, "8:00 AM"],
  ["hour9", 9, "9:00 AM"],
  ["hour10", 10, "10:00 AM"],
  ["hour12", 12, "12:00 PM"],
  ["hour14", 14, "2:00 PM"],
  ["hour16", 16, "4:00 PM"],
  ["hour18", 18, "6:00 PM"],
  ["hour20", 20, "8:00 PM"],
  ["hour22", 22, "10:00 PM"],
  ["hour23", 23, "11:00 PM"],
  ["final58", 23, "11:58 PM"],
];
// running total of thoughts heard (rolls up between these points)
const HEARD: [CueName, number][] = [
  ["earlier", 0],
  ["food", 4],
  ["hour1", 9],
  ["hour3", 31],
  ["hour7", 64],
  ["thirdStop", 2140],
  ["hour8", 2216],
  ["hour12", 3950],
  ["hour14", 4402],
  ["stanford", 6870],
  ["hour18", 7215],
  ["onlyQuiet", 31480],
  ["hour22", 33960],
  ["walkIn", 34355],
  ["hour23", 35012],
  ["final58", 35880],
];

const HudLayer: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= CUE.title && f < CUE.hour1) return null;
  if (f >= CUE.stanford && f < CUE.hour18) return null;
  if (f >= CUE.choose) return null;
  let h = HOURS[0];
  for (const x of HOURS) if (f >= CUE[x[0]]) h = x;
  const heard =
    f < CUE.earlier
      ? 35880
      : Math.round(interpolate(f, HEARD.map(([k]) => CUE[k]), HEARD.map(([, v]) => v), { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const cueAt = CUE[h[0]];
  const pulse = Math.max(0, 1 - (f - cueAt) / 12);
  return <Hud hour={h[1]} time={h[2]} heard={heard} red={h[1] >= 23} pulse={pulse} />;
};

/** All 20 scenes (pictures + their sound effects, no voiceover). Reused by the vertical Short. */
export const HearScenes: React.FC<{ hud?: boolean }> = ({ hud = true }) => (
  <>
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
    {hud && <HudLayer />}
  </>
);

export const WhatIfHearThoughts: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <HearScenes />
    <Audio name="Voiceover" src={staticFile("ep04/voiceover.mp3")} />
    <Audio name="Room tone" src={staticFile("sfx/room-tone.wav")} loop volume={0.3} />
    <Score />
  </AbsoluteFill>
);

/** Scenes without the HOUR overlay (the Short has its own counter). */
export const HearScenesClean: React.FC = () => <HearScenes hud={false} />;

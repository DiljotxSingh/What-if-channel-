import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, Track, staticFile } from "remotion";
import { SceneBeans, SceneBowl, SceneDoor, SceneHallway, SceneShare, SceneTag } from "../demo/BiscuitDemo";
import * as A1 from "./act1";
import * as A2 from "./act2";
import * as A3 from "./act3";
import { CUE, VIDEO_FRAMES, type CueName } from "./cues";

/**
 * Plays a demo scene (authored against the old voiceover) so that two of its key frames land on
 * the matching moments of the new voiceover: a linear time-remap (offset + playback rate).
 */
const Remap: React.FC<{
  dur: number;
  anchors: [[number, number], [number, number]]; // [parentFrame, childFrame] pairs
  sfx: [number, string, number][]; // [childFrame, file, volume]
  children: React.ReactNode;
}> = ({ dur, anchors, sfx, children }) => {
  const [[p1, c1], [p2, c2]] = anchors;
  const rate = Math.min(1.35, Math.max(0.75, (c2 - c1) / Math.max(1, p2 - p1)));
  const at0 = Math.max(0, Math.round(c1 - p1 * rate));
  return (
    <AbsoluteFill>
      <Sequence name="Remapped scene" trimBefore={at0} playbackRate={rate} durationInFrames={Math.ceil(dur * rate)}>
        {children}
      </Sequence>
      {sfx.map(([cf, file, vol], i) => {
        const pf = Math.round((cf - at0) / rate);
        return pf >= 0 && pf < dur ? <Audio key={i} name={`SFX ${file}`} src={staticFile(`sfx/${file}.wav`)} from={pf} volume={vol} /> : null;
      })}
    </AbsoluteFill>
  );
};

const rel = (k: CueName, start: CueName) => CUE[k] - CUE[start];

const Hallway: React.FC<{ dur: number }> = ({ dur }) => (
  <Remap dur={dur} anchors={[[rel("scratching", "day4"), 43], [dur, 108]]} sfx={[[4, "footstep", 0.7], [11, "footstep", 0.7], [18, "footstep", 0.7], [25, "footstep", 0.7], [32, "footstep", 0.6], [6, "text-pop", 0.6], [43, "door-scratch", 0.7], [50, "boing", 0.35]]}>
    <SceneHallway />
  </Remap>
);
const Door: React.FC<{ dur: number }> = ({ dur }) => (
  <Remap dur={dur} anchors={[[rel("dog", "behind"), 31], [rel("wontStand", "behind"), 124]]} sfx={[[0, "door-creak", 0.7], [31, "text-pop", 0.6], [62, "dog-whine", 0.45], [112, "boing", 0.6], [124, "text-pop", 0.5]]}>
    <SceneDoor />
  </Remap>
);
const BowlLeash: React.FC<{ dur: number }> = ({ dur }) => (
  <Remap dur={dur} anchors={[[rel("emptyBowl", "bowl"), 25], [rel("walk", "bowl"), 154]]} sfx={[[7, "bowl-clink", 0.6], [25, "text-pop", 0.6], [52, "jingle", 0.5], [128, "dog-whine", 0.45]]}>
    <SceneBowl />
  </Remap>
);
const Tag: React.FC<{ dur: number }> = ({ dur }) => (
  <Remap dur={dur} anchors={[[rel("biscuitWord", "nameTag"), 37], [dur, 66]]} sfx={[[1, "jingle", 0.6], [37, "text-pop", 0.6], [38, "sparkle", 0.5]]}>
    <SceneTag />
  </Remap>
);
const Beans: React.FC<{ dur: number }> = ({ dur }) => (
  <Remap dur={dur} anchors={[[rel("worldEnded", "dontCare"), 41], [rel("beansWord", "dontCare"), 118]]} sfx={[[8, "text-pop", 0.5], [74, "sparkle", 0.5], [81, "tail-thump", 0.6], [88, "tail-thump", 0.6], [95, "tail-thump", 0.6], [102, "tail-thump", 0.6], [118, "text-pop", 0.6]]}>
    <SceneBeans />
  </Remap>
);
const Share: React.FC<{ dur: number }> = ({ dur }) => (
  <Remap
    dur={dur}
    anchors={[[0, 3], [rel("always", "share"), 72]]}
    sfx={[[4, "text-pop", 0.5], [10, "sparkle", 0.45], [14, "bowl-clink", 0.35], [18, "chomp", 0.45], [26, "chomp", 0.45], [34, "chomp", 0.45], [42, "chomp", 0.45], [50, "chomp", 0.45], [58, "chomp", 0.45], [66, "chomp", 0.45], [72, "text-pop", 0.6], [73, "sparkle", 0.45], [80, "chomp", 0.45], [88, "chomp", 0.45]]}
  >
    <SceneShare />
  </Remap>
);

type SceneDef = [name: string, start: CueName, Comp: React.FC<{ dur: number }>];
const wrap = (C: React.FC): React.FC<{ dur: number }> => () => <C />;

const SCENES: SceneDef[] = [
  ["01 Bedroom", "alarm", wrap(A1.S01Bedroom)],
  ["02 Phone", "calls", wrap(A1.S02Phone)],
  ["03 Coffee", "coffee", wrap(A1.S03Coffee)],
  ["04 Bus", "bus", wrap(A1.S04Bus)],
  ["05 Cart", "cart", wrap(A1.S05Cart)],
  ["06 Knock", "knock", wrap(A1.S06Knock)],
  ["07 Apartment", "tv", wrap(A1.S07Apartment)],
  ["08 Earth", "billion", wrap(A1.S08Earth)],
  ["09 Title", "title", wrap(A1.S09Title)],
  ["10 Rules", "howWorks", wrap(A1.S10Rules)],
  ["11 Clock", "catch", wrap(A1.S11Clock)],
  ["12 Day one", "day1", wrap(A1.S12DayOne)],
  ["13 Free", "free", wrap(A1.S13Free)],
  ["14 Store", "store", wrap(A2.S14Store)],
  ["15 Drive", "drive", wrap(A2.S15Drive)],
  ["16 Highway", "tenMin", wrap(A2.S16Highway)],
  ["17 Pizza call", "pizza", wrap(A2.S17PizzaCall)],
  ["18 Pizza place", "pizzaPlace", wrap(A2.S18PizzaPlace)],
  ["19 Hotel", "hotel", wrap(A2.S19Hotel)],
  ["20 Day two", "firstClock", wrap(A2.S20Day2)],
  ["21 Power plants", "plants", wrap(A2.S21Plants)],
  ["22 Nuclear", "nuclear", wrap(A2.S22Nuclear)],
  ["23 Flashlight", "phone40", wrap(A2.S23Flashlight)],
  ["24 Fridge", "clock2", wrap(A2.S24Fridge)],
  ["25 Market", "learnFast", wrap(A2.S25Market)],
  ["26 Fuel", "clock3", wrap(A2.S26Fuel)],
  ["27 Zoo", "day3", wrap(A2.S27Zoo)],
  ["28 Giraffe", "giraffe", wrap(A2.S28Giraffe)],
  ["29 Silence", "nobodyWarns", wrap(A2.S29Silence)],
  ["30 Talking", "talking", wrap(A2.S30Talking)],
  ["31 Hallway", "day4", Hallway],
  ["32 Door", "behind", Door],
  ["33 Bowl and leash", "bowl", BowlLeash],
  ["34 Name tag", "nameTag", Tag],
  ["35 Beans", "dontCare", Beans],
  ["36 Share", "share", Share],
  ["37 Best friends", "follows", wrap(A3.S37Follows)],
  ["38 Night sky", "twoWeeks", wrap(A3.S38NightSky)],
  ["39 The dot", "dot", wrap(A3.S39Dot)],
  ["40 Space station", "knowWhat", wrap(A3.S40Station)],
  ["41 Twist", "heartStops", wrap(A3.S41Twist)],
  ["42 Radio shop", "noSleep", wrap(A3.S42RadioShop)],
  ["43 Radio facts", "real", wrap(A3.S43RadioFacts)],
  ["44 Static", "findHandheld", wrap(A3.S44Static)],
  ["45 A voice", "voice", wrap(A3.S45Voice)],
  ["46 Astronauts", "calling", wrap(A3.S46Astronauts)],
  ["47 Landing", "twoThings", wrap(A3.S47Landing)],
  ["48 The light", "second", wrap(A3.S48Light)],
  ["49 Choice", "choose", wrap(A3.S49Choice)],
  ["50 Outro", "whatWould", wrap(A3.S50Outro)],
];

/** All scenes (pictures + their sound effects, no voiceover). Reused by the vertical Short. */
export const VanishedScenes: React.FC = () => (
  <Track name="Scenes">
    {SCENES.map(([name, start, Comp], i) => {
      const from = i === 0 ? 0 : CUE[start];
      const next = i + 1 < SCENES.length ? CUE[SCENES[i + 1][1]] : VIDEO_FRAMES;
      const dur = next - from;
      return (
        <Sequence key={name} name={name} from={from} durationInFrames={dur}>
          <Comp dur={dur} />
        </Sequence>
      );
    })}
  </Track>
);

export const WhatIfVanished: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <VanishedScenes />
    <Audio name="Voiceover" src={staticFile("voiceover.mp3")} />
    <Audio name="Room tone" src={staticFile("sfx/room-tone.wav")} loop volume={0.35} />
  </AbsoluteFill>
);

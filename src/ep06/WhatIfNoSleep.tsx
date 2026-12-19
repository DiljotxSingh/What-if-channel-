import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, Track, staticFile, useVideoConfig } from "remotion";
import * as A from "./actA";
import * as B from "./actB";
import * as Cc from "./actC";
import { CUE, VIDEO_FRAMES, type CueName } from "./cues";
import { AwakeHud } from "./kit6";

// Episode 6: "What If You Didn't Sleep for 30 Days?" — rendered at 60 fps.
// Cues and all animation are in 30 fps units; Sequences convert to real frames with k = fps / 30.
const OVERLAP = 10;
export const FPS6 = 60;
export const EP6_FRAMES = Math.round(((VIDEO_FRAMES + 30) * FPS6) / 30);

export const SCENES6: [string, CueName, React.FC][] = [
  ["00 Cold open: still awake", "hook", A.S00Hook],
  ["01 19 days earlier", "earlier", A.S01Earlier],
  ["02 The bet", "bet", A.S02Bet],
  ["03 The record", "dontKnow", A.S03Record],
  ["04 Title", "title", A.S04Title],
  ["05 Warning", "warning", A.S05Warning],
  ["06 Day 1", "dayOne", A.S06DayOne],
  ["07 Hour 18", "hour18", A.S07Hour18],
  ["08 Slow as drunk", "after18", A.S08Drunk],
  ["09 Sunrise", "hour24", A.S09Sunrise],
  ["10 Pancake", "dayTwo", B.S10Pancake],
  ["11 Day 3 headache", "dayThree", B.S11Day3],
  ["12 Hallucinations", "wiggle", B.S12Hallucinate],
  ["13 Randy Gardner + toaster", "after3", B.S13Gardner],
  ["14 Microsleep", "dayFive", B.S14Microsleep],
  ["15 Leo's nights", "daySeven", B.S15LeoNights],
  ["16 Day 9", "dayNine", B.S16Day9],
  ["17 Brain wash", "worse", B.S17BrainWash],
  ["18 Shower spoon", "dayEleven", B.S18Shower],
  ["19 Twist: Leo was never here", "dayTwelve", Cc.S19Twist],
  ["20 Biscuit takes his place", "stare", Cc.S20Biscuit],
  ["21 Day 15 + rats", "dayFifteen", Cc.S21Rats],
  ["22 Day 19 + blur", "dayNineteen", Cc.S22Blur],
  ["23 Day 30", "dayThirty", Cc.S23Day30],
  ["24 Mom's camera", "momLaptop", Cc.S24Camera],
  ["25 Sleep + Biscuit", "lieDown", Cc.S25Sleep],
  ["26 Outro", "howMany", Cc.S26Outro],
];

export const NoSleepScenes: React.FC<{ scenes?: typeof SCENES6; end?: number }> = ({ scenes = SCENES6, end = VIDEO_FRAMES + 30 }) => {
  const k = useVideoConfig().fps / 30;
  return (
    <Track name="Scenes">
      {scenes.map(([name, start, Comp], i) => {
        const from = i === 0 ? 0 : CUE[start];
        const next = i + 1 < scenes.length ? CUE[scenes[i + 1][1]] : end;
        const extra = i + 1 === scenes.length ? 0 : OVERLAP;
        return (
          <Sequence key={name} name={name} from={Math.round(from * k)} durationInFrames={Math.round((next - from + extra) * k)}>
            <Comp />
          </Sequence>
        );
      })}
    </Track>
  );
};

/** Hours awake through the story (30 fps frames → hours). */
export const HUD_KEYS: [number, number][] = [
  [0, 456],
  [CUE.earlier - 2, 456],
  [CUE.earlier, 0],
  [CUE.dayOne, 0],
  [CUE.dayOne + 20, 16],
  [CUE.hour18 - 10, 16],
  [CUE.hour18 + 10, 18],
  [CUE.hour24 - 10, 18],
  [CUE.hour24 + 10, 24],
  [CUE.dayTwo - 10, 24],
  [CUE.dayTwo + 14, 34],
  [CUE.dayThree - 10, 34],
  [CUE.dayThree + 14, 60],
  [CUE.dayFour - 10, 60],
  [CUE.dayFour + 14, 80],
  [CUE.dayFive - 10, 80],
  [CUE.dayFive + 14, 104],
  [CUE.daySeven - 10, 104],
  [CUE.daySeven + 14, 150],
  [CUE.dayNine - 10, 150],
  [CUE.dayNine + 14, 200],
  [CUE.dayEleven - 10, 200],
  [CUE.dayEleven + 14, 264],
  [CUE.dayTwelve - 10, 264],
  [CUE.dayTwelve + 14, 267],
  [CUE.dayFifteen - 10, 267],
  [CUE.dayFifteen + 14, 340],
  [CUE.dayNineteen - 10, 340],
  [CUE.dayNineteen + 14, 456],
  [CUE.blur, 456],
  [CUE.literally, 690],
  [CUE.dayThirty - 4, 690],
  [CUE.dayThirty + 20, 720],
];

const HudTrack: React.FC = () => {
  const k = useVideoConfig().fps / 30;
  const spans: [number, number][] = [
    [0, CUE.earlier],
    [CUE.bet, CUE.title],
    [CUE.dayOne, CUE.lieDown + 20],
  ];
  return (
    <Track name="HUD">
      {spans.map(([a, b]) => (
        <Sequence key={a} name={`HUD ${a}`} from={Math.round(a * k)} durationInFrames={Math.round((b - a) * k)}>
          <ShiftedHud offset={a} end={b - a} />
        </Sequence>
      ))}
    </Track>
  );
};

const ShiftedHud: React.FC<{ offset: number; end: number }> = ({ offset, end }) => {
  const keys = HUD_KEYS.map(([t, h]) => [t - offset, h] as [number, number]);
  const danger = (t: number) => (t < CUE.earlier ? 0.9 : t > CUE.dayNine ? Math.min(1, (t - CUE.dayNine) / (CUE.dayNineteen - CUE.dayNine)) : 0);
  return <AwakeHud keys={keys} danger={danger(offset + end / 2)} hide={end - 10} />;
};

export const WhatIfNoSleep: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <NoSleepScenes />
    <HudTrack />
    <Audio name="Voiceover" src={staticFile("ep06/voiceover.mp3")} />
    {/* score: scripts/make_music6.py, ducked and calibrated ~22 dB under the voice (bible 7b) */}
    <Audio name="Music" src={staticFile("ep06/music.wav")} />
  </AbsoluteFill>
);


import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, Track, interpolate, staticFile, useVideoConfig } from "remotion";
import { INK } from "../demo/Kid";
import { useT } from "../full/time";
import * as A from "./actA";
import * as B from "./actB";
import * as Cc from "./actC";
import { CUE, VIDEO_FRAMES, type CueName } from "./cues";

// Episode 8: "You just did time travel... or did you?" (the creator's own story) — rendered at 60 fps.
// Cues and all animation are in 30 fps units; Sequences convert to real frames with k = fps / 30.
const OVERLAP = 8;
export const FPS8 = 60;
const TAIL = 45;
export const EP8_FRAMES = Math.round(((VIDEO_FRAMES + TAIL) * FPS8) / 30);

export const SCENES8: [string, CueName, React.FC][] = [
  ["01 Hook: POV wake up", "hook", A.S01Hook],
  ["02 Calendar to June 2019", "june", A.S02June],
  ["03 Memory: corporate job", "corporate", A.S03Corporate],
  ["04 POV rub eyes", "closeEyes", A.S04Rub],
  ["05 Summer vs Christmas", "summer", A.S05Split],
  ["06 WAIT", "wait", A.S06Wait],
  ["07 Dream or time travel", "dream", A.S07Dream],
  ["08 Brain: 7 years", "remember", A.S08Brain],
  ["09 Old phone", "phone", A.S09Phone],
  ["10 Six months / Wuhan", "pandemic", A.S10Pandemic],
  ["11 How did I end up here", "bigger", A.S11Bigger],
  ["12 POV pinch", "pinch", A.S12Pinch],
  ["13 Washroom", "washroom", A.S13Wash],
  ["14 Mirror: chip right", "lookUp", A.S14Mirror],
  ["15 Memory: age 9", "nine", A.S15Nine],
  ["16 Chip on the LEFT", "chipLeft", A.S16ChipLeft],
  ["17 Where am I", "whereAmI", A.S17Where],
  ["18 Kitchen", "kitchen", B.S18Kitchen],
  ["19 Biscuit's ears", "biscuit", B.S19Ears],
  ["20 Not my world", "notMyWorld", B.S20NotMyWorld],
  ["21 Breakfast: left hand", "breakfast", B.S21Breakfast],
  ["22 Sweetie / pancake", "sweetie", B.S22Sweetie],
  ["23 What is happening", "happening", B.S23Happening],
  ["24 Leo texts", "buzz", B.S24Leo],
  ["25 Sky goes dark", "sky", B.S25Sky],
  ["26 Storm + first strike", "storm", B.S26Storm],
  ["28 Same spot, again", "strike2", B.S28Strikes],
  ["29 Clouds clear", "clear", B.S29Clear],
  ["30 Run: body vs brain", "run", B.S30Run],
  ["31 The whole block", "block", B.S31Block],
  ["32 The rock", "rock", B.S32Rock],
  ["33 POV pick up: boom / nothing", "pick", B.S33Pick],
  ["35 News + police", "vans", B.S35Police],
  ["36 Wear shoes", "home", B.S36Shoes],
  ["37 2019 holiday", "holiday", B.S37Holiday],
  ["38 Night", "night", B.S38Night],
  ["39 POV spaceship", "ship", Cc.S39Ship],
  ["40 Someone's vision", "vision", Cc.S40Vision],
  ["41 Look down / fly away", "lookDown", Cc.S41LookDown],
  ["42 Alien hands + rock", "holding", Cc.S42Hands],
  ["43 Kidnapped?", "kidnap", Cc.S43Kidnap],
  ["44 Land: 2026 car", "land", Cc.S44Land],
  ["45 Window: grown-up you", "walkRoad", Cc.S45Window],
  ["46 Eyes snap open", "press", Cc.S46Snap],
  ["47 Run, can't wake", "wasntDream", Cc.S47Run],
  ["48 Wake up in 2026", "wake", Cc.S48Wake],
  ["49 Mirror + Biscuit OK", "mirrorOk", Cc.S49Ok],
  ["50 Or was it?", "allDream", Cc.S50OrWasIt],
  ["51 POV pillow: the rock", "pillow", Cc.S51Pillow],
  ["52 Outro", "outro", Cc.S52Outro],
];

export const TimeTravelScenes: React.FC<{ scenes?: typeof SCENES8; end?: number }> = ({ scenes = SCENES8, end = VIDEO_FRAMES + TAIL }) => {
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

/** Small year badge, top left: 2019 → ???? (in the ship) → 2026. */
const YearBadge: React.FC = () => {
  const f = useT();
  const glitch = (a: number, b: number) => f > a && f < b;
  let txt = "2019";
  let col = "#7fd0f0";
  if (f >= CUE.ship && f < CUE.present) {
    txt = Math.floor(f / 4) % 2 ? "20??" : "????";
    col = "#a66bff";
  }
  if (f >= CUE.present) {
    txt = "2026";
    col = "#ffd23f";
  }
  if (f >= CUE.wasntDream && f < CUE.wake) {
    txt = Math.floor(f / 5) % 2 ? "2019" : "2026";
    col = "#ff4f4f";
  }
  const show = (f > CUE.june + 50 && f < CUE.outro) ? 1 : 0;
  const o = interpolate(f, [CUE.june + 50, CUE.june + 62], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) * show;
  const j = glitch(CUE.ship - 4, CUE.ship + 10) || glitch(CUE.present - 4, CUE.present + 10) ? Math.sin(f * 3) * 6 : 0;
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", opacity: o }}>
      <g transform={`translate(${40 + j} 40)`}>
        <rect x={0} y={0} width={250} height={86} rx={20} fill="rgba(10,8,20,0.72)" stroke={INK} strokeWidth={5} />
        <circle cx={40} cy={43} r={14} fill={col} />
        <text x={70} y={62} fontFamily="JetBrains Mono" fontWeight={800} fontSize={50} fill={col}>
          {txt}
        </text>
      </g>
    </svg>
  );
};

export const WhatIfTimeTravel: React.FC = () => {
  const k = useVideoConfig().fps / 30;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <TimeTravelScenes />
      <Sequence name="Year badge" from={0}>
        <YearBadge />
      </Sequence>
      <Audio name="Voiceover" src={staticFile("ep08/voice.mp3")} />
      {/* score + beds: scripts/make_music8.py, ducked ≥20 dB under the voice (bible 7b) */}
      <Audio name="Music" src={staticFile("ep08/music.wav")} />
      <Sequence from={Math.round(VIDEO_FRAMES * k)} durationInFrames={Math.round(TAIL * k)} name="tail" />
    </AbsoluteFill>
  );
};

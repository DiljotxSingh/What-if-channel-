import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, Track, staticFile, useVideoConfig } from "remotion";
import { useT } from "../full/time";
import { GOLD, Hud, PrintDefs } from "../style2/fastkit";
import * as A from "./actA";
import * as B from "./actB";
import * as Cc from "./actC";
import { CUE, VIDEO_FRAMES, type CueName } from "./cues";

// Episode 9: "What If You Woke Up in 1985 With Only Your Phone's Memory?" — Style 3, 60 fps.
const OVERLAP = 6;
export const FPS9 = 60;
const TAIL = 50;
export const EP9_FRAMES = Math.round(((VIDEO_FRAMES + TAIL) * FPS9) / 30);

export const SCENES9: [string, CueName, React.FC][] = [
  ["01 Hook: diner, coffee pot", "hook", A.S01Hook],
  ["02 Flashlight", "flash", A.S02Flash],
  ["03 Selfie camera", "camera", A.S03Camera],
  ["04 Song from the future", "play", A.S04Play],
  ["05 Cray-2 vs phone", "cray", A.S05Cray],
  ["06 Title", "title", A.S06Title],
  ["07 Bus bench wake", "earlier", A.S07Bench],
  ["08 Memory: in bed 2026", "bed", A.S08Bed],
  ["09 1985 street", "daylight", A.S09Street],
  ["10 Calls: no service", "pounding", A.S10Calls],
  ["11 Maps: blue dot", "maps", A.S11Maps],
  ["12 Boombox man", "radio", A.S12Boombox],
  ["13 Newspaper date", "paper", A.S13Paper],
  ["14 A prank?", "prank", A.S14Prank],
  ["15 Run 11 blocks", "run", A.S15Run],
  ["16 Empty lot", "house", A.S16Lot],
  ["17 Curb / nobody knows", "curb", A.S17Curb],
  ["18 Store: $20", "soda", A.S18Store],
  ["19 Inventory", "got", A.S19Inventory],
  ["20 Battery / USB", "battery", A.S20Battery],
  ["21 Rules", "rules", A.S21Rules],
  ["22 Off. Think.", "off2", A.S22Off],
  ...B.SCENES_B,
  ...Cc.SCENES_C,
];

const at = (k: CueName) => CUE[k];

/** HUD rows over the whole episode. */
const EpHud: React.FC = () => {
  const f = useT();
  if (f >= at("title") - 2 && f < at("earlier")) return null;
  if (f >= at("bed") && f < at("daylight")) return null;
  if (f >= at("test1") && f < at("bet")) return null;
  if (f >= at("test2") && f < at("openMap")) return null;
  if (f >= at("test3") && f < at("radioShow")) return null;
  if (f >= at("question")) return null;
  const batt: [CueName, number][] = [
    ["hook", 21],
    ["earlier", 23],
    ["read", 22],
    ["openMap", 19],
    ["eleven", 11],
    ["lastTime", 4],
    ["twoPct", 2],
    ["black", 0],
    ["screenOn", 1],
  ];
  let pct = 21;
  for (const [k, v] of batt) if (f >= at(k)) pct = v;
  if (f >= at("twoPct") + 30 && f < at("black")) pct = 1;
  const cash = f < at("twenty") ? 0 : f < at("classic") + 20 ? 20 : 40;
  const day = f < at("earlier") ? 1 : f < at("tv") ? 1 : f < at("classic") ? 2 : f < at("found") ? 80 : f < at("morning") ? 133 : 140;
  const rows: { label: string; value: string; color?: string }[] = [
    { label: "YEAR", value: "1985", color: GOLD },
    { label: "BATTERY", value: `${pct}%`, color: pct <= 5 ? "#ff5a4a" : pct <= 12 ? "#ff9a4a" : pct <= 20 ? GOLD : "#6ddc7a" },
  ];
  if (f >= at("got")) rows.push({ label: "CASH (REAL)", value: `$${cash}`, color: "#9fe0a0" });
  if (f >= at("offer") && f < at("deadPhone") + 60) rows.push({ label: "OFFER", value: "$1,000,000", color: "#ff9a4a" });
  if (f >= at("tv")) rows.push({ label: "DAY IN 1985", value: `${day}`, color: "#9fd3ff" });
  const bumps = [at("earlier"), at("got"), at("read"), at("openMap"), at("twenty"), at("classic") + 20, at("tv"), at("classic"), at("found"), at("eleven"), at("offer"), at("lastTime"), at("twoPct"), at("black"), at("screenOn")];
  return (
    <AbsoluteFill style={{ transform: "scale(0.72)", transformOrigin: "0 0" }}>
      <Hud rows={rows} bumpAt={bumps} />
    </AbsoluteFill>
  );
};

export const Scenes1985: React.FC<{ scenes?: typeof SCENES9; end?: number }> = ({ scenes = SCENES9, end = VIDEO_FRAMES + TAIL }) => {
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

export const WhatIf1985: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  const f = useT();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <PrintDefs />
      <Scenes1985 />
      <EpHud />
      <B.Transitions />
      <AbsoluteFill style={{ background: "#000", opacity: Math.min(1, Math.max(0, (f - VIDEO_FRAMES - 10) / 30)) }} />
      {withAudio && (
        <>
          <Audio name="Voiceover" src={staticFile("ep09/voice-clean.wav")} />
          <Audio name="Music" src={staticFile("ep09/music.wav")} />
          <Cc.SoundFx />
        </>
      )}
    </AbsoluteFill>
  );
};

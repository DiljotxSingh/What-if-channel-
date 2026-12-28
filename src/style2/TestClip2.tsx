import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, interpolate, staticFile } from "remotion";
import { Kid, INK } from "../demo/Kid";
import { useT } from "../full/time";
import { Sfx } from "../full/scene-kit";
import { Globe } from "../full/props";
import { Cam, C, EASE, OUT, kf, shake } from "../ep05/motion";
import { Bedroom } from "../ep06/kit6";
import { FlipCal, OldPhone, Pillow, PovArm, rnd } from "../ep08/kit8";
import { BRICK, Drop, GOLD, Hud, Label, PageTurn, PaperTear, PrintDefs, PrintFinish, SplitWipe, TEAL, Toon, Whip, drop, r01 } from "./fastkit";

// Style-3 test (Ep 8, 0:33–1:06 of the voice): toon-shaded characters (halftone cel shadow + rim light),
// muted printed palette, same fast edit. Local times in 30 fps units; voice starts at Ep 8 frame 997.
export const CLIP2_START = 997;
export const CLIP2_FRAMES30 = 990;

const SVG: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
    {children}
  </svg>
);
/** Muted, slightly warm printed palette for everything under the labels. */
const Muted: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ filter: "saturate(0.78) contrast(1.07) sepia(0.12) brightness(1.02)" }}>{children}</AbsoluteFill>
);
const Blanket = () => <path d="M 980 680 H 1840 Q 1860 680 1860 700 V 760 H 980 Z" fill="#4f7fbf" stroke={INK} strokeWidth={6} />;
const Room: React.FC = () => <Bedroom night={0} sun={0.9} lamp={false} />;

const SitKid: React.FC<{ expr?: "neutral" | "curious" | "surprised" | "sad" | "happy"; look?: [number, number]; lh?: [number, number]; rh?: [number, number]; up?: number }> = ({ expr = "neutral", look = [0, 0], lh = [-170, -330], rh = [170, -330], up = 1 }) => (
  <Toon>
    <g transform={`translate(1220 ${700 - up * 0})`}>
      <Kid x={0} y={0} s={0.8} age="kid" outfit="sunshine" pose="sit" expr={expr} look={look} leftHand={lh} rightHand={rh} />
    </g>
  </Toon>
);

// 1 · 0–62: "…these seven years. Huh."
const ShotHuh: React.FC = () => {
  const f = useT();
  return (
    <Muted>
      <Cam keys={[[0, 1.7, 1230, 360], [62, 1.85, 1230, 350]]}>
        <Room />
        <SitKid expr={f > 40 ? "curious" : "neutral"} look={f > 40 ? [0.7, -0.5] : [0, 0.3]} rh={f > 40 ? [120, -470] : [170, -330]} />
        <Blanket />
      </Cam>
      <PrintFinish era="2019" dots={0.26} />
      <SVG>
        <Label text="HUH." x={620} y={720} at={44} size={110} rot={-5} />
      </SVG>
    </Muted>
  );
};

// 2 · 62–215: track along the bed to the pillow: your OLD phone drops in; cracked case you threw away
const ShotPhone: React.FC = () => {
  const f = useT();
  const camX = kf(f, [[62, 1500], [80, 960]], EASE);
  const z = kf(f, [[62, 1.0], [140, 1.0], [160, 1.55]], EASE);
  const cy = kf(f, [[140, 560], [160, 420]], EASE);
  const d = drop(f, 74, 900);
  return (
    <Muted>
      <AbsoluteFill style={{ background: "#4f7fbf" }} />
      <Cam keys={[[62, z, camX, cy]]}>
        <rect x={-600} y={-300} width={3200} height={1700} fill="#4f7fbf" />
        {Array.from({ length: 12 }).map((_, i) => (
          <path key={i} d={`M -600 ${-200 + i * 150} Q 960 ${-140 + i * 150} 2600 ${-200 + i * 150}`} stroke="rgba(255,255,255,0.12)" strokeWidth={28} fill="none" />
        ))}
        <Toon>
          <Pillow x={960} y={760} s={1.25} />
        </Toon>
        {f >= 74 && (
          <g transform={`translate(0 ${d.y}) translate(960 560) scale(${d.sx} ${d.sy}) translate(-960 -560)`}>
            <Toon>
              <OldPhone x={960} y={560} s={0.95} rot={-8} screen="#203a7a">
                <text x={0} y={-140} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={96} fill="#fff">
                  8:14
                </text>
              </OldPhone>
            </Toon>
          </g>
        )}
        {f > 150 && <circle cx={1130} cy={330} r={70 + Math.sin(f / 4) * 6} fill="none" stroke={BRICK} strokeWidth={9} />}
      </Cam>
      <PrintFinish era="2019" dots={0.26} />
      <SVG>
        <Label text="YOUR OLD PHONE" x={1440} y={250} at={116} out={196} size={58} band={GOLD} rot={3} />
        <Label text={"CRACKED CASE"} x={560} y={830} at={151} size={60} mode="drop" sub="THROWN AWAY · YEARS AGO" />
      </SVG>
    </Muted>
  );
};

// 3 · 215–300: zoom through the screen: the date
const ShotDate: React.FC = () => {
  const f = useT();
  const z = kf(f, [[215, 1], [300, 1.08]], EASE);
  return (
    <Muted>
      <AbsoluteFill style={{ background: "linear-gradient(160deg, #3a5aa8 0%, #203a7a 60%, #121e44 100%)" }} />
      <SVG>
        <g transform={`translate(960 540) scale(${z}) translate(-960 -540)`}>
          <text x={960} y={380} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={230} fill="#fff" opacity={0.95}>
            8:14
          </text>
          <text x={960} y={470} textAnchor="middle" fontFamily="Inter Display" fontWeight={800} fontSize={54} fill="#cfe0ff" letterSpacing={8}>
            SATURDAY
          </text>
        </g>
        <Label text="JUNE 2019" x={960} y={690} at={246} size={120} band={BRICK} />
        <path d="M 1590 60 L 1520 170 L 1560 230 L 1480 330 M 1520 170 L 1440 150" stroke="#e8f4f0" strokeWidth={6} fill="none" opacity={0.6} />
      </SVG>
      <PrintFinish era="none" dots={0.24} vig={0.55} />
    </Muted>
  );
};

// 4 · 300–372: split: 2026 | 2019 — seven years
const Cal: React.FC<{ year: string; month: string; day: string; era: "2019" | "2026"; bg: string }> = ({ year, month, day, era, bg }) => (
  <Muted>
    <AbsoluteFill style={{ background: bg }} />
    <SVG>
      <Toon>
        <FlipCal x={era === "2026" ? 480 : 1440} y={500} s={1.1} month={month} year={year} day={day} red={era === "2026"} />
      </Toon>
    </SVG>
    <PrintFinish era={era} dots={0.24} />
  </Muted>
);
const ShotSeven: React.FC = () => {
  const f = useT();
  return (
    <AbsoluteFill>
      <SplitWipe p={r01(f, 300, 314)} left={<Cal year="2026" month="DEC" day="23" era="2026" bg="#2a3a5a" />} right={<Cal year="2019" month="JUNE" day="1" era="2019" bg="#f0a54a" />} />
      <SVG>
        <Label text="7 YEARS BACK" x={960} y={930} at={310} size={74} band={GOLD} />
        <g opacity={r01(f, 316, 322)}>
          <path d={`M 1150 520 H ${interpolate(r01(f, 316, 330), [0, 1], [1150, 800])}`} stroke={BRICK} strokeWidth={22} strokeLinecap="round" />
          <path d="M 820 470 L 760 520 L 820 570" stroke={BRICK} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={r01(f, 328, 332)} />
        </g>
      </SVG>
    </AbsoluteFill>
  );
};

// 5 · 372–490: month cards JUN → DEC drop in a row; PANDEMIC; COVID-19
const ShotMonths: React.FC = () => {
  const f = useT();
  const months = ["JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const red = f > 426;
  return (
    <Muted>
      <AbsoluteFill style={{ background: red ? "radial-gradient(circle at 50% 45%, #7a2a2a 0%, #2a0e0e 100%)" : "radial-gradient(circle at 50% 45%, #f3dfb0 0%, #c98a4a 100%)" }} />
      <SVG>
        {months.map((m, i) => {
          const at = 380 + i * 6;
          if (f < at) return null;
          const d = drop(f, at, 700);
          return (
            <g key={m} transform={`translate(${300 + i * 220} ${470 + d.y}) scale(${d.sx} ${d.sy}) rotate(${(rnd(i) - 0.5) * 8})`}>
              <Toon>
                <rect x={-90} y={-110} width={180} height={220} rx={12} fill={i === 6 ? "#ffe0d8" : "#fffaf0"} stroke={INK} strokeWidth={7} />
                <rect x={-90} y={-110} width={180} height={60} rx={12} fill={i === 6 ? BRICK : TEAL} stroke={INK} strokeWidth={7} />
              </Toon>
              <text x={0} y={-66} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={40} fill="#fff">
                2019
              </text>
              <text x={0} y={50} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={64} fill={INK}>
                {m}
              </text>
            </g>
          );
        })}
        <Label text="6 MONTHS" x={960} y={180} at={398} out={424} size={72} band={GOLD} />
        <Label text="A PANDEMIC" x={960} y={180} at={427} out={450} size={92} fill={BRICK} ink={INK} rot={-3} />
        <Label text="COVID-19" x={960} y={790} at={453} size={110} band={BRICK} rot={2} />
      </SVG>
      <PrintFinish era="none" dots={0.28} vig={0.6} />
    </Muted>
  );
};

// 6 · 490–600: can I stop it? nobody knows yet — kid pacing
const ShotStop: React.FC = () => {
  const f = useT();
  const x = kf(f, [[492, 600], [540, 1300], [552, 1300], [598, 760]], EASE);
  const walking = (f > 492 && f < 540) || (f > 552 && f < 598);
  return (
    <Muted>
      <Cam keys={[[490, 1.15, 960, 520], [600, 1.2, 960, 520]]}>
        <Room />
        <Toon>
          <Kid x={x} y={960} s={0.85} age="kid" outfit="sunshine" pose={walking ? "walk" : "stand"} flip={f > 546} expr="curious" look={[f > 546 ? -1 : 1, -0.2]} rightHand={[110, -480]} />
        </Toon>
      </Cam>
      <PrintFinish era="2019" dots={0.26} />
      <SVG>
        <Drop x={1000} y={220} at={492}>
          <Label text="CAN I STOP IT?" x={0} y={0} at={492} out={546} size={66} mode="slide" band={GOLD} rot={-3} />
        </Drop>
        <Drop x={1400} y={300} at={552}>
          <Label text={"NOBODY KNOWS\nYET"} x={0} y={0} at={552} size={60} mode="slide" rot={4} fill="#efe6ff" />
        </Drop>
      </SVG>
    </Muted>
  );
};

// 7 · 600–660: globe, pin on Wuhan
const ShotWuhan: React.FC = () => {
  const f = useT();
  const pin = drop(f, 618, 500);
  return (
    <Muted>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #26365e 0%, #0c1226 100%)" }} />
      <SVG>
        {Array.from({ length: 60 }).map((_, i) => (
          <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 5) * 1080} r={1.5 + rnd(i + 2) * 2} fill="#fff" opacity={0.6} />
        ))}
        <Toon>
          <Globe x={960} y={560} r={330} spin={f / 120} />
        </Toon>
        {f >= 618 && (
          <g transform={`translate(1130 ${430 + pin.y}) scale(${pin.sx} ${pin.sy})`}>
            <path d="M 0 0 C -40 -60 -50 -110 0 -130 C 50 -110 40 -60 0 0 Z" fill={BRICK} stroke={INK} strokeWidth={6} />
            <circle cx={0} cy={-88} r={18} fill="#fff" stroke={INK} strokeWidth={4} />
          </g>
        )}
        <Label text="WUHAN, CHINA" x={1340} y={820} at={620} size={66} band={BRICK} sub="DECEMBER 2019" />
      </SVG>
      <PrintFinish era="none" dots={0.24} vig={0.5} />
    </Muted>
  );
};

// 8 · 660–890: "what am I doing? bigger problem. how did I end up here? WAIT. a dream? then I can wake up"
const ShotBigger: React.FC = () => {
  const f = useT();
  const sh = shake(f, 780, 18);
  return (
    <Muted>
      <Cam keys={[[660, 1.6, 1230, 380], [735, 1.7, 1230, 370], [736, 1.2, 1100, 500], [779, 1.25, 1100, 500], [780, 1.75, 1230, 360], [890, 1.85, 1230, 350]]}>
        <g transform={`translate(${sh} ${sh * 0.6})`}>
          <Room />
          <SitKid
            expr={f < 700 ? "sad" : f < 780 ? "curious" : f < 840 ? "surprised" : "curious"}
            look={f < 700 ? [0, 0.6] : f < 780 ? [-0.8, -0.4] : [0.6, -0.4]}
            lh={f < 700 ? [-60, -540] : [-170, -330]}
            rh={f < 700 ? [60, -540] : f > 840 ? [120, -470] : [170, -330]}
          />
          <Blanket />
        </g>
      </Cam>
      <PrintFinish era="2019" dots={0.26} />
      <SVG>
        <Label text="WHAT AM I DOING?" x={600} y={200} at={660} out={700} size={60} />
        <Label text={"A BIGGER\nPROBLEM"} x={600} y={760} at={706} out={734} size={80} band={BRICK} rot={-3} />
        <Label text="HOW DID I GET HERE?" x={960} y={180} at={738} out={776} size={70} band={GOLD} />
        <Label text="WAIT." x={560} y={330} at={781} out={806} size={130} fill={BRICK} rot={-6} />
        <Label text="A DREAM?" x={560} y={330} at={809} out={856} size={90} fill="#efe6ff" rot={-3} />
        <Label text={"THEN I CAN\nWAKE UP"} x={600} y={760} at={859} size={70} band={TEAL} rot={2} />
      </SVG>
    </Muted>
  );
};

// 9 · 890–990: POV pinch. OUCH. …nothing.
const ShotPinch: React.FC = () => {
  const f = useT();
  const reach = kf(f, [[896, 0], [943, 1]], EASE);
  const sq = f > 949 && f < 967 ? 1 : 0;
  const sh = shake(f, 953, 26);
  return (
    <Muted>
      <AbsoluteFill style={{ transform: `translate(${sh}px, ${sh * 0.6}px)` }}>
        <Cam keys={[[890, 1.2, 960, 600], [990, 1.25, 960, 620]]} drift={1.3}>
          <Room />
        </Cam>
        <SVG>
          <Toon>
            <PovArm kind="kid" side={-1} hand={[1180, 640]} rot={-20} />
            <PovArm kind="kid" side={1} hand={[interpolate(reach, [0, 1], [1500, 980]), interpolate(reach, [0, 1], [1100, 760])]} grip={0.4 + sq * 0.6} />
          </Toon>
        </SVG>
      </AbsoluteFill>
      <PrintFinish era="2019" dots={0.26} />
      <SVG>
        <Label text="PINCH. HARD." x={1200} y={200} at={900} out={948} size={64} />
        <Label text="OUCH!" x={960} y={300} at={953} out={972} size={170} fill={BRICK} rot={-5} />
        <Label text="...NOTHING." x={960} y={300} at={974} size={100} />
      </SVG>
      {f >= 953 && f < 957 && <AbsoluteFill style={{ background: "rgba(255,240,220,0.5)" }} />}
    </Muted>
  );
};

const Hud2: React.FC = () => {
  const f = useT();
  const rows: { label: string; value: string; color?: string }[] = [
    { label: "YEAR", value: "2019", color: GOLD },
    { label: "BRAIN", value: "2026", color: "#9fd3ff" },
  ];
  if (f >= 398) rows.push({ label: "PANDEMIC IN", value: f >= 453 ? "6 MONTHS" : `${Math.max(6, 12 - Math.floor((f - 398) / 4))} MONTHS`, color: "#ff7a6a" });
  if (f >= 890) rows.push({ label: "DREAM?", value: f >= 974 ? "NO." : "TESTING…", color: f >= 974 ? "#ff7a6a" : "#fff" });
  return <Hud rows={rows} bumpAt={[0, 246, 398, 427, 453, 890, 974]} />;
};

export const Style3Test: React.FC = () => {
  const f = useT();
  let shot: React.ReactNode;
  if (f < 62) shot = <ShotHuh />;
  else if (f < 70) shot = <Whip p={r01(f, 62, 70)} from={<ShotHuh />} to={<ShotPhone />} dir={-1} />;
  else if (f < 215) shot = <ShotPhone />;
  else if (f < 300) shot = <ShotDate />;
  else if (f < 372) shot = <ShotSeven />;
  else if (f < 384) shot = <PaperTear p={r01(f, 372, 384)} from={<ShotSeven />} to={<ShotMonths />} seed={5} />;
  else if (f < 490) shot = <ShotMonths />;
  else if (f < 600) shot = <ShotStop />;
  else if (f < 614) shot = <PageTurn p={r01(f, 600, 614)} from={<ShotStop />} to={<ShotWuhan />} />;
  else if (f < 656) shot = <ShotWuhan />;
  else if (f < 664) shot = <Whip p={r01(f, 656, 664)} from={<ShotWuhan />} to={<ShotBigger />} />;
  else if (f < 890) shot = <ShotBigger />;
  else shot = <ShotPinch />;
  // zoom-through into the phone screen (215–223): white flash ring
  const zoomFlash = f >= 213 && f < 221 ? 1 - Math.abs(f - 217) / 4 : 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <PrintDefs />
      {shot}
      {zoomFlash > 0 && <AbsoluteFill style={{ background: `rgba(220,235,255,${zoomFlash * 0.8})` }} />}
      <Hud2 />
      <AbsoluteFill style={{ background: "#000", opacity: r01(f, CLIP2_FRAMES30 - 12, CLIP2_FRAMES30) }} />
      <Sequence from={-CLIP2_START * 2} name="Voice + music">
        <Audio name="Voiceover" src={staticFile("ep08/voice.mp3")} />
        <Audio name="Music" src={staticFile("ep08/music.wav")} />
      </Sequence>
      <Sfx name="stamp" at={44} vol={0.35} />
      <Sfx name="whoosh" at={62} vol={0.4} />
      <Sfx name="thud" at={83} vol={0.45} />
      <Sfx name="stamp" at={116} vol={0.3} />
      <Sfx name="thud" at={160} vol={0.35} />
      <Sfx name="whoosh" at={210} vol={0.4} />
      <Sfx name="stamp" at={246} vol={0.4} />
      <Sfx name="whoosh" at={300} vol={0.35} />
      <Sfx name="stamp" at={310} vol={0.3} />
      <Sfx name="style2/paper-tear" at={372} vol={0.45} />
      {Array.from({ length: 7 }).map((_, i) => (
        <Sfx key={i} name="thud" at={380 + i * 6 + 9} vol={0.25} />
      ))}
      <Sfx name="sub-drop" at={427} vol={0.45} />
      <Sfx name="stamp" at={453} vol={0.4} />
      {[0, 14, 28, 42, 60, 74, 88].map((t) => (
        <Sfx key={t} name="footstep" at={494 + t} vol={0.25} />
      ))}
      <Sfx name="thud" at={501} vol={0.3} />
      <Sfx name="thud" at={561} vol={0.3} />
      <Sfx name="page-flip" at={600} vol={0.45} />
      <Sfx name="thud" at={627} vol={0.35} />
      <Sfx name="whoosh" at={656} vol={0.4} />
      <Sfx name="stamp" at={706} vol={0.35} />
      <Sfx name="whoosh" at={736} vol={0.3} />
      <Sfx name="smash-hit" at={780} vol={0.35} />
      <Sfx name="ep08/pinch" at={950} vol={0.5} />
      <Sfx name="thud" at={953} vol={0.45} />
      <Sfx name="ep08/crickets" at={974} vol={0.25} />
    </AbsoluteFill>
  );
};

export { OUT, C, Toon };

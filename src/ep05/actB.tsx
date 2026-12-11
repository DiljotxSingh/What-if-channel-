import { AbsoluteFill, interpolate } from "remotion";
import { Kid, INK, type KidExpression, type Pt } from "../demo/Kid";
import { Dog } from "../demo/Dog";
import { Person } from "../characters/Person";
import { Table } from "../ep04/props4";
import { Room, Sfx } from "../full/scene-kit";
import { Act, C, Cam, OUT, at, hop, kf, sp } from "./motion";
import {
  Ball,
  BusStop,
  Chair,
  Classroom,
  Counter,
  FreqBars,
  Goal,
  LottoTV,
  O,
  Panel,
  Pencil,
  Pitch,
  RED,
  RewindFX,
  RPSHand,
  Rings,
  Say,
  SceneIn,
  SchoolDesk,
  Sketchbook,
  Street,
  Student,
  Txt,
  YEL,
  tmap,
  useScene5,
} from "./kit5";

// ─────────────────────────────────────────────────────────────────────────────
// F10 — First period: "Capital of Australia?" "Sydney." laugh → rewind, laughter sucked back → "Canberra."
// ─────────────────────────────────────────────────────────────────────────────
export const F10Quiz: React.FC = () => {
  const { f, c } = useScene5("firstPeriod");
  const RW: [number, number] = [c("eyesShut") + 8, c("capital2") - 8];
  // laugh story time: 0 = quiet, 1 = full laugh. Runs backwards during the rewind.
  const laugh = f < RW[0] ? kf(f, [[c("classLaughs") - 4, 0], [c("classLaughs") + 10, 1]]) : f < RW[1] ? kf(f, [[RW[0], 1], [c("suckedBack") + 30, 0]]) : 0;
  const kidExpr: KidExpression =
    f < c("sydney") ? "neutral" : f < c("classLaughs") ? "happy" : f < c("eyesShut") ? "sad" : f < RW[1] ? "squeeze" : f < c("correct") ? "neutral" : f < c("tenAgo") ? "happy" : "happy";
  const okaforPoint = f >= c("points") - 4 && f < c("sydney") + 20 ? 1 : f >= c("capital2") - 6 && f < c("canberra") ? 1 : 0;
  const okExpr: KidExpression = f >= c("blinks") && f < c("correct") + 20 ? "surprised" : laugh > 0.5 ? "happy" : "neutral";
  const leoTurn = f >= c("leoStares") ? kf(f, [[c("leoStares"), 0], [c("leoStares") + 10, -0.8]]) : 0;
  const cam: [number, number, number, number][] = [
    [0, 1.0, 960, 540],
    [c("points"), 1.08, 860, 540],
    [c("sydney") - 6, 1.3, 1250, 560],
    [c("classLaughs") + 4, 1.02, 960, 600],
    [c("eyesShut") - 4, 1.0, 960, 600],
    [c("eyesShut") + 6, 1.7, 1250, 470],
    [RW[1], 1.1, 960, 560],
    [c("canberra") + 4, 1.35, 1250, 560],
    [c("blinks"), 1.4, 520, 430],
    [c("correct") + 20, 1.4, 520, 430],
    [c("leoStares") + 6, 1.35, 1450, 560],
    [c("tenAgo") + 6, 1.55, 1280, 500],
  ];
  const HA = [
    [380, 520],
    [720, 470],
    [1060, 540],
    [1660, 440],
    [260, 380],
    [900, 360],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn>
        <Cam keys={cam} shakeAt={[c("classLaughs")]} shakeAmp={8}>
          <Classroom board="CAPITALS 🌏" />
          {/* Mr. Okafor at the board */}
          <Act x={520} y={900} sway={0.7} seed={2}>
            <Person
              who="okafor"
              x={0}
              y={0}
              s={0.85}
              expr={okExpr}
              turn={0.4}
              look={[1, 0.2]}
              talk={(f >= c("capital1") - 2 && f < c("sydney") - 8) || (f >= c("capital2") - 4 && f < c("canberra") - 6) || (f >= c("correct") && f < c("correct") + 16)}
              rightHand={okaforPoint ? [300, -470] : [150, -260]}
              leftHand={[-150, -260]}
            />
          </Act>
          {/* the kid and Leo at their desks */}
          <Act x={1250} y={1000} sway={0.6}>
            <Kid
              x={0}
              y={0}
              s={0.78}
              pose="sit"
              expr={kidExpr}
              look={f >= c("leoStares") && f < c("tenAgo") ? [1, 0] : [-1, -0.2]}
              turn={-0.3}
              talk={(f >= c("sydney") && f < c("sydney") + 26) || (f >= c("canberra") && f < c("canberra") + 22)}
              blush={f >= c("classLaughs") && f < c("eyesShut") ? 0.7 : 0}
            />
          </Act>
          <Act x={1620} y={1000} sway={0.6} seed={5}>
            <Person
              who="leo"
              x={0}
              y={0}
              s={0.78}
              pose="sit"
              flip={leoTurn < -0.2}
              turn={Math.abs(leoTurn)}
              expr={laugh > 0.4 ? "happy" : f >= c("leoStares") ? "surprised" : "neutral"}
              talk={f >= c("sinceWhen") && f < c("tenAgo") - 6}
              look={[-1, 0]}
            />
          </Act>
          <SchoolDesk x={1250} y={820} w={330} />
          <SchoolDesk x={1620} y={820} w={330} />
          {/* rows of classmates (backs) */}
          {[
            [200, 1180, "#3a2a1a", "#e5533d"],
            [470, 1200, "#d9a441", "#4f9abf"],
            [740, 1170, "#1f1a2e", "#7fbf6a"],
            [1010, 1210, "#5a3a22", "#e07aa0"],
            [1900, 1190, "#2a1a12", "#f2b33d"],
          ].map(([x, y, h, s], i) => (
            <Student key={i} x={x as number} y={y as number} hair={h as string} shirt={s as string} laugh={laugh} s={1.05} />
          ))}
          {/* HA HA — pops out of mouths, then is sucked back in during the rewind */}
          {laugh > 0.02 &&
            HA.map(([x, y], i) => {
              const k = Math.min(1, laugh * 1.2 - i * 0.03);
              return (
                <g key={i} opacity={Math.max(0, k)} transform={`translate(${x} ${y + (1 - k) * 160}) scale(${0.3 + 0.7 * Math.max(0, k)}) rotate(${Math.sin(f / 3 + i) * 8})`}>
                  <text textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={84} fill={YEL} stroke={INK} strokeWidth={12} paintOrder="stroke">
                    HA
                  </text>
                </g>
              );
            })}
          <Say text="Capital of Australia?" x={820} y={210} at={c("capital1") - 4} out={c("sydney") - 6} tail={[600, 380]} />
          <Say text="Sydney." x={1260} y={300} at={c("sydney")} out={c("classLaughs") + 20} tail={[1250, 430]} />
          <Say text="Capital of Australia?" x={820} y={210} at={c("capital2") - 4} out={c("canberra") - 6} tail={[600, 380]} />
          <Say text="Canberra." x={1260} y={300} at={c("canberra")} out={c("blinks") + 10} tail={[1250, 430]} />
          <Say text="Correct." x={560} y={170} at={c("correct")} out={c("leoStares") - 4} tail={[540, 300]} />
          {f >= c("correct") && f < c("leoStares") && <path d="M 900 300 l 30 40 l 70 -90" fill="none" stroke="#3fbf5f" strokeWidth={22 * sp(f, c("correct"))} strokeLinecap="round" strokeLinejoin="round" />}
          <Say text="Since when do you know things?" x={1500} y={290} at={c("sinceWhen") - 2} out={c("tenAgo") + 4} size={44} tail={[1600, 450]} />
          <Txt text="SINCE 10 SECONDS AGO" x={1280} y={330} at={c("tenAgo") + 6} size={72} color={YEL} />
        </Cam>
      </SceneIn>
      <RewindFX spans={[RW]} />
      <Counter keys={[[0, 2], [RW[1], 2], [RW[1] + 4, 3]]} />
      <Sfx name="class-laugh" at={c("classLaughs") - 2} vol={0.55} dur={RW[0] - c("classLaughs") + 4} />
      <Sfx name="rewind-tape" at={RW[0] - 2} vol={0.55} />
      <Sfx name="laugh-reverse" at={RW[0] + 4} vol={0.5} />
      <Sfx name="ring-soft" at={RW[1]} vol={0.2} />
      <Sfx name="ding" at={c("correct")} vol={0.45} />
      <Sfx name="whip" at={c("leoStares")} vol={0.3} />
      <Sfx name="shimmer" at={c("tenAgo") + 6} vol={0.3} />
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// F11 — Lunch: Ava. "Hi." (crack) → rewind; "Hey..." trip → rewind; nine tries; try ten is perfect.
// story time t: 0 = kid at own table, 60 = at Ava's table.
// ─────────────────────────────────────────────────────────────────────────────
const KX0 = 300;
const KX1 = 1180;
export const F11Lunch: React.FC = () => {
  const { f, c } = useScene5("lunch");
  const R1: [number, number] = [c("rw1") - 4, c("rw1") + 22];
  const R2: [number, number] = [c("rw2") - 4, c("rw2") + 20];
  const FAST0 = c("nineTries");
  const FAST1 = c("perfect") - 6;
  // try 2 starts after R1 and walks fast; try 10 lands at `perfect`
  const t = tmap(f, [
    [0, 0],
    [c("walkOver") - 6, 0],
    [c("hi") - 4, 60],
    [R1[0], 60],
    [R1[1], 0],
    [R1[1] + 2, 0],
    [c("trip") - 2, 48],
    [R2[0], 48],
    [R2[1], 0],
    [FAST1, 0],
    [c("perfect") - 2, 60],
  ]);
  // fast montage of tries 3..9: kid shuttles back and forth
  const fastK = f >= FAST0 && f < FAST1 ? Math.abs(Math.sin(((f - FAST0) / (FAST1 - FAST0)) * Math.PI * 3.5)) : -1;
  const tt = fastK >= 0 ? fastK * 60 : t;
  const kx = interpolate(tt, [0, 60], [KX0, KX1], C);
  const walking = (f >= c("walkOver") - 6 && f < c("hi") - 4) || (f >= R1[1] && f < c("trip") - 2) || fastK >= 0 || (f >= FAST1 && f < c("perfect") - 2);
  const tripping = f >= c("trip") - 2 && f < R2[0] + 4;
  const tripRot = tripping ? kf(f, [[c("trip") - 2, 0], [c("trip") + 10, 70]], OUT) : 0;
  const rewinding = (f >= R1[0] && f < R1[1]) || (f >= R2[0] && f < R2[1]) || fastK >= 0;
  const kidExpr: KidExpression = rewinding ? "squeeze" : f < c("walkOver") ? "soft" : f < c("cracks") ? "happy" : f < R1[0] ? "surprised" : tripping ? "surprised" : f >= c("perfect") ? "happy" : "soft";
  const avaExpr: KidExpression = f < c("cracks") ? "neutral" : f < R1[0] ? "curious" : tripping ? "surprised" : f >= c("smiles") ? "happy" : "neutral";
  const avaIn = kf(f, [[0, 1900], [c("avaSits") + 10, 1450]], OUT);
  const tryNo = f < R1[1] ? 1 : f < R2[1] ? 2 : fastK >= 0 ? 3 + Math.floor(((f - FAST0) / (FAST1 - FAST0)) * 7) : 10;
  const cam: [number, number, number, number][] = [
    [0, 1.0, 960, 560],
    [c("avaSits") + 10, 1.25, 1300, 560],
    [c("september") + 30, 1.25, 1300, 520],
    [c("walkOver") - 6, 1.05, 800, 560],
    [c("hi") - 4, 1.3, 1300, 540],
    [R1[1], 1.05, 900, 560],
    [c("trip"), 1.3, 1100, 640],
    [R2[1], 1.0, 960, 560],
    [FAST1, 1.0, 960, 560],
    [c("perfect") + 6, 1.35, 1320, 520],
    [c("notSmooth") - 6, 1.35, 1320, 520],
    [c("notSmooth") + 10, 1.15, 1100, 520],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn>
        <Cam keys={cam} shakeAt={tripping ? [c("trip") + 10] : []}>
          <Room wall="#f0e0b8" floor="#c9b8a0" floorY={820} wainscot="#e3cfa0" w={2800} x0={-440} />
          <rect x={60} y={140} width={520} height={120} rx={16} fill="#e5533d" {...O} />
          <text x={320} y={222} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={70} fill="#fff">
            CAFETERIA
          </text>
          {/* Ava at her table */}
          <Act x={avaIn} y={1000} sway={0.5} seed={3}>
            <Person who="crush" x={0} y={0} s={0.8} pose={f < c("avaSits") ? "walk" : "sit"} expr={avaExpr} look={[-1, 0]} turn={-0.4} talk={f >= c("smooth") && f < c("notSmooth") - 6} />
          </Act>
          <Table x={1520} y={760} w={520} />
          <Table x={240} y={760} w={420} />
          {/* tray on the kid's table */}
          <rect x={150} y={736} width={170} height={26} rx={6} fill="#8fc8b8" {...O} strokeWidth={4} />
          {/* the chair he trips on */}
          <Chair x={960} y={1010} rot={tripping ? kf(f, [[c("trip"), 0], [c("trip") + 8, -30]]) : 0} s={0.9} />
          <Act x={kx + (tripping ? kf(f, [[c("trip") - 2, 0], [c("trip") + 10, 120]]) : 0)} y={1010 + (tripping ? kf(f, [[c("trip"), 0], [c("trip") + 10, -60]]) : 0)} rot={tripRot} sway={0.6}>
            <Kid
              x={0}
              y={0}
              s={0.8}
              pose={walking ? "walk" : "stand"}
              expr={kidExpr}
              look={[1, -0.1]}
              turn={0.5}
              talk={(f >= c("hi") && f < c("hi") + 14) || (f >= c("hey") && f < c("hey") + 16) || (f >= c("perfect") && f < c("perfect") + 20)}
              blush={f >= c("cracks") && f < R1[0] ? 0.8 : f >= c("smooth") ? 0.6 : 0}
              rightHand={f >= c("hi") && f < c("hi") + 30 ? [160, -460] : f >= c("perfect") && f < c("smiles") ? [170, -470] : undefined}
            />
          </Act>
          {/* "since September" calendar */}
          {f >= c("september") - 4 && f < c("walkOver") - 4 && (
            <g transform={`translate(560 360) scale(${sp(f, c("september") - 4)}) rotate(-6)`}>
              <rect x={-150} y={-130} width={300} height={260} rx={18} fill="#fff8ea" {...O} />
              <rect x={-150} y={-130} width={300} height={70} rx={18} fill={RED} {...O} />
              <text y={-80} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={44} fill="#fff">
                {at(f, [[c("september"), "SEP"], [c("september") + 14, "OCT"], [c("september") + 24, "NOV"], [c("september") + 34, "DEC"], [c("september") + 44, "JAN"], [c("september") + 54, "FEB"]])}
              </text>
              <text y={70} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={110} fill={INK}>
                👋?
              </text>
            </g>
          )}
          <Say text="Hi." x={KX1 + 80} y={330} at={c("hi")} out={c("cracks") + 30} tail={[KX1 + 40, 460]} />
          <Txt text="*CRACK*" x={KX1 + 60} y={200} at={c("cracks")} out={R1[0]} size={80} color={RED} wob />
          <Say text="Hey..." x={1050} y={320} at={c("hey")} out={c("trip") + 4} tail={[1000, 460]} />
          <Txt text="TRY #10" x={1320} y={150} at={c("perfect") - 4} out={c("smooth")} size={80} color={YEL} />
          <Say text="You're really smooth today." x={1480} y={300} at={c("smooth")} out={c("notSmooth") + 10} size={44} tail={[1470, 450]} />
          <Txt text="NOT SMOOTH." x={1100} y={210} at={c("notSmooth")} out={c("practised") - 2} size={84} color="#fff" />
          <Txt text="JUST PRACTISED ×9" x={1100} y={210} at={c("practised")} size={84} color={YEL} />
        </Cam>
      </SceneIn>
      {/* try number while rewinding */}
      {f >= R1[0] && f < c("perfect") - 4 && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 70, textAlign: "center", fontFamily: "Inter Display", fontWeight: 900, fontSize: 90, color: YEL, WebkitTextStroke: `4px ${INK}`, paintOrder: "stroke fill" }}>TRY #{tryNo}</div>
      )}
      <RewindFX spans={[R1, R2, [FAST0, FAST1]]} />
      <Counter keys={[[0, 3], [R1[1], 3], [R1[1] + 3, 4], [R2[1], 4], [R2[1] + 3, 5], [FAST0, 5], [FAST1, 12]]} />
      <Sfx name="voice-crack" at={c("cracks") - 2} vol={0.45} />
      <Sfx name="rewind-short" at={R1[0] - 2} vol={0.55} />
      <Sfx name="chair-scrape" at={c("trip") - 4} vol={0.5} />
      <Sfx name="thud" at={c("trip") + 10} vol={0.55} />
      <Sfx name="rewind-short" at={R2[0] - 2} vol={0.55} />
      <Sfx name="rewind-tape" at={FAST0} vol={0.45} />
      <Sfx name="ring-soft" at={FAST1} vol={0.18} />
      <Sfx name="sparkle" at={c("smiles")} vol={0.35} />
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// F12 — Rock, paper, scissors: 50 in a row. 1 in 59,049. Backpack. "You're cheating!" A little.
// ─────────────────────────────────────────────────────────────────────────────
const Yard: React.FC = () => (
  <g>
    <rect x={-400} y={-400} width={2720} height={1100} fill="#9fd6f0" />
    <circle cx={1650} cy={170} r={90} fill="#ffe27a" />
    <rect x={-400} y={360} width={2720} height={340} fill="#d9a080" {...O} />
    {Array.from({ length: 14 }).map((_, i) => (
      <path key={i} d={`M ${-400 + i * 200} 360 V 700 M ${-400 + i * 200} 460 H ${-200 + i * 200} M ${-400 + i * 200} 580 H ${-200 + i * 200}`} stroke="rgba(0,0,0,0.12)" strokeWidth={4} />
    ))}
    <text x={960} y={460} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={70} fill="#fff8ea" opacity={0.85}>
      SCHOOL
    </text>
    <rect x={-400} y={700} width={2720} height={700} fill="#7fbf6a" {...O} />
  </g>
);
const RPS = ["rock", "paper", "scissors"] as const;
export const F12RPS: React.FC = () => {
  const { f, c } = useScene5("afterSchool");
  const G0 = c("rps") - 10; // first game
  const PUMP = 18; // pump length of one game
  // games: slow first one, then faster and faster until fifty
  const gameAt = (g: number) => G0 + (g === 0 ? 0 : PUMP + 6 + ((c("fifty") - G0 - PUMP - 6) * Math.pow(g / 49, 0.7)));
  let g = 0;
  for (let i = 0; i < 50; i++) if (f >= gameAt(i)) g = i;
  const gs = gameAt(g);
  const local = f - gs;
  const dur = g === 0 ? PUMP + 6 : Math.max(6, gameAt(g + 1) - gs);
  const pump = local < dur * 0.6 ? Math.abs(Math.sin((local / (dur * 0.6)) * Math.PI * 1.5)) : 0;
  const shown = local >= dur * 0.6 || f >= c("fifty");
  const leoK = RPS[(g * 7 + 1) % 3];
  const kidK = leoK === "rock" ? "paper" : leoK === "paper" ? "scissors" : "rock";
  const wins = f < G0 + PUMP ? 0 : Math.min(50, g + 1);
  const fiftyOn = f >= c("fifty") - 2;
  const bag = { x: kf(f, [[c("backpack"), 1480], [c("backpack") + 16, 1300]]), y: kf(f, [[c("backpack"), 820], [c("backpack") + 8, 760], [c("backpack") + 16, 960]]), r: kf(f, [[c("backpack"), 0], [c("backpack") + 16, -200]]) };
  const statsOn = f >= c("chance") - 4 && f < c("backpack") - 4;
  const cam: [number, number, number, number][] = [
    [0, 1.0, 960, 560],
    [G0, 1.35, 960, 600],
    [c("fifty") - 10, 1.2, 960, 580],
    [c("fifty") + 20, 1.05, 960, 540],
    [c("backpack") - 6, 1.05, 960, 560],
    [c("cheating"), 1.35, 1300, 520],
    [c("aLittle") + 4, 1.4, 640, 520],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn>
        <Cam keys={cam} shakeAt={[c("backpack") + 16]} shakeAmp={10}>
          <Yard />
          <Act x={560} y={1060} sway={0.7}>
            <Kid x={0} y={0} s={0.85} expr={f >= c("aLittle") ? "happy" : g > 5 ? "happy" : "curious"} look={[1, 0]} turn={0.5} rightHand={[220, -330 - pump * 50]} talk={false} />
          </Act>
          <Act x={1380} y={1060} sway={0.7} seed={4}>
            <Person
              who="leo"
              x={0}
              y={0}
              s={0.85}
              flip
              expr={f >= c("backpack") ? "surprised" : g > 20 ? "sad" : "neutral"}
              look={[1, 0]}
              turn={0.5}
              talk={f >= c("cheating") && f < c("aLittle") - 6}
              rightHand={f >= c("backpack") && f < c("backpack") + 14 ? [260, -560] : [220, -330 - pump * 50]}
            />
          </Act>
          {/* the hands */}
          {f < c("chance") - 4 && (
            <g>
              <RPSHand x={820} y={720 - pump * 40} kind={shown ? kidK : "rock"} s={0.75} />
              <RPSHand x={1120} y={720 - pump * 40} kind={shown ? leoK : "rock"} s={0.75} flip skin="#e6b28f" />
            </g>
          )}
          {f >= c("backpack") - 2 && (
            <g transform={`translate(${bag.x} ${bag.y}) rotate(${bag.r})`}>
              <rect x={-70} y={-80} width={140} height={160} rx={30} fill="#4f9abf" {...O} />
              <rect x={-46} y={10} width={92} height={50} rx={12} fill="#3f86aa" {...O} strokeWidth={4} />
            </g>
          )}
          {statsOn && (
            <Panel x={960} y={420} w={1180} h={520} p={sp(f, c("chance") - 4, 13)} color="#fff8ea">
              <text y={-170} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={56} fill={INK}>
                WIN 10 IN A ROW?
              </text>
              {Array.from({ length: 10 }).map((_, i) => (
                <g key={i} transform={`translate(${-450 + i * 100} -50) scale(${sp(f, c("chance") + 2 + i * 3, 14) * 0.38})`}>
                  <RPSHand x={0} y={0} kind={RPS[i % 3]} />
                </g>
              ))}
              <text y={140} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={120} fill={RED} opacity={sp(f, c("odds") - 4)}>
                1 IN 59,049
              </text>
            </Panel>
          )}
          <Say text="You're cheating!" x={1420} y={300} at={c("cheating")} out={c("aLittle") + 10} tail={[1400, 440]} />
          <Txt text="...a little." x={620} y={260} at={c("aLittle") + 2} size={84} color={YEL} italic />
        </Cam>
      </SceneIn>
      {/* scoreboard */}
      {f >= G0 + PUMP && f < c("chance") - 4 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", fontFamily: "Inter Display", fontWeight: 900, fontSize: fiftyOn ? 130 : 96, color: fiftyOn ? YEL : "#fff", WebkitTextStroke: `5px ${INK}`, paintOrder: "stroke fill", transform: `scale(${1 + 0.15 * Math.exp(-(f - gs) / 4)})` }}>
          {fiftyOn ? "50 WINS IN A ROW" : `WINS: ${wins}`}
        </div>
      )}
      <RewindFX spans={[[gameAt(2), c("fifty") - 4]]} label="◀◀ ◀◀ ◀◀" />
      <Counter keys={[[0, 12], [gameAt(2), 12], [c("fifty") - 4, 62]]} />
      {Array.from({ length: 10 }).map((_, i) => (
        <Sfx key={i} name="hand-whoosh" at={gameAt(i * 5) + 8} vol={0.3} />
      ))}
      <Sfx name="ding" at={G0 + PUMP} vol={0.4} />
      <Sfx name="rewind-tape" at={gameAt(2)} vol={0.4} />
      <Sfx name="ding" at={c("fifty")} vol={0.5} />
      <Sfx name="whoosh" at={c("chance") - 4} vol={0.35} />
      <Sfx name="stamp" at={c("odds")} vol={0.45} />
      <Sfx name="thud" at={c("backpack") + 16} vol={0.6} />
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// F13 — Lottery night: 7, 19, 23 → rewind, write them down → ticket sales closed.
// Biscuit barks; dogs hear >2× higher; the ringing is louder.
// ─────────────────────────────────────────────────────────────────────────────
const Sofa: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-380} y={-330} width={760} height={220} rx={50} fill="#6a4f8f" {...O} />
    <rect x={-420} y={-160} width={840} height={150} rx={40} fill="#7a5ca8" {...O} />
    <rect x={-460} y={-260} width={100} height={260} rx={40} fill="#6a4f8f" {...O} />
    <rect x={360} y={-260} width={100} height={260} rx={40} fill="#6a4f8f" {...O} />
  </g>
);
export const F13Lottery: React.FC = () => {
  const { f, c } = useScene5("night");
  const RW: [number, number] = [c("rewindPen") - 2, c("rewindPen") + 26];
  // ball story: shown balls in the first pass; after the rewind they come again as he writes
  const shown =
    f < RW[0]
      ? interpolate(f, [c("seven") - 4, c("seven") + 6, c("seven") + 22, c("seven") + 32, c("seven") + 46, c("seven") + 56], [0, 1, 1, 2, 2, 3], C)
      : f < RW[1]
        ? interpolate(f, [RW[0], RW[1]], [3, 0], C)
        : interpolate(f, [RW[1] + 10, RW[1] + 20, RW[1] + 30, RW[1] + 40, RW[1] + 50, RW[1] + 60], [0, 1, 1, 2, 2, 3], C);
  const writing = f >= RW[1] + 6 && f < c("remember");
  const written = f < RW[1] ? 0 : Math.min(3, Math.floor((f - RW[1] - 10) / 20) + 1);
  const stamp = sp(f, c("closed") + 4, 10) * (f < c("superpower") - 8 ? 1 : 0);
  const barking = f >= c("barkAgain") && f < c("dogsHear") + 10;
  const freqOn = f >= c("dogsHear") - 4 && f < c("wonder") - 4;
  const ringK = f < c("rewindPen") ? 0 : f < c("louder") ? 0.5 : kf(f, [[c("louder"), 0.5], [c("louder") + 20, 1.8]]);
  const kidExpr: KidExpression = f >= RW[0] && f < RW[1] ? "squeeze" : f < c("remember") ? (writing ? "happy" : "surprised") : f < c("barkAgain") ? "sad" : f < c("louder") ? "curious" : "squeeze";
  const cam: [number, number, number, number][] = [
    [0, 1.0, 960, 540],
    [c("seven") - 6, 1.25, 700, 470],
    [RW[1], 1.1, 900, 520],
    [c("remember") - 4, 1.1, 900, 520],
    [c("remember") + 10, 1.4, 1150, 520],
    [c("closed") + 4, 1.05, 960, 520],
    [c("barkAgain") - 6, 1.05, 960, 540],
    [c("barkAgain") + 10, 1.3, 1300, 640],
    [c("dogsHear") - 8, 1.0, 960, 540],
    [c("wonder") - 6, 1.0, 960, 540],
    [c("wonder") + 8, 1.25, 1250, 560],
    [c("louder"), 1.3, 1180, 500],
    [c("louder") + 40, 1.9, 1240, 420],
  ];
  // the kid sits on the sofa at x=1150
  const KX = 1150;
  const KY = 1000;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn>
        <Cam keys={cam} shakeAt={[c("closed") + 4]} shakeAmp={10}>
          <Room wall="#2c3558" floor="#4a3a30" floorY={820} w={2800} x0={-440} />
          <rect x={1560} y={120} width={320} height={260} rx={10} fill="#0f1830" {...O} strokeWidth={8} />
          <circle cx={1780} cy={190} r={34} fill="#f4f1ea" />
          {/* TV glow */}
          <ellipse cx={640} cy={600} rx={560} ry={420} fill="#6a5aff" opacity={0.12 + 0.04 * Math.sin(f / 3)} />
          <LottoTV x={640} y={760} s={0.95} shown={shown} />
          <rect x={540} y={790} width={200} height={40} fill="#5a3a22" {...O} />
          <Sofa x={1200} y={1060} />
          <Act x={KX} y={KY} sway={0.6}>
            <Kid
              x={0}
              y={0}
              s={0.78}
              pose="sit"
              expr={kidExpr}
              look={f < c("barkAgain") ? [-1, -0.2] : [1, 0.3]}
              turn={f < c("barkAgain") ? -0.4 : 0.3}
              rightHand={writing ? [140 + Math.sin(f * 1.4) * 14, -300 + Math.cos(f * 1.9) * 8] : undefined}
              holding={
                f >= RW[1] ? (
                  <g transform="translate(150 -250)">
                    <rect x={-90} y={-60} width={180} height={130} rx={8} fill="#fff8ea" {...O} strokeWidth={4} transform="rotate(-8)" />
                    <text x={0} y={20} textAnchor="middle" fontFamily="Inter Display" fontWeight={800} fontSize={38} fill={INK} transform="rotate(-8)">
                      {["", "7", "7 19", "7 19 23"][written]}
                    </text>
                  </g>
                ) : undefined
              }
            />
          </Act>
          <Act x={1560} y={1060} sway={0.5} seed={7}>
            <g transform={`translate(0 ${hop(f, c("barkAgain"), 12, 30) + hop(f, c("barkAgain") + 14, 12, 24)})`}>
              <Dog x={0} y={0} s={0.6} flip expr={barking ? "excited" : f >= c("wonder") ? "meh" : "neutral"} look={[-1, -0.5]} headTilt={f >= c("wonder") ? -12 : 0} wag={barking ? 0 : 1} />
            </g>
          </Act>
          <Rings x={KX + 0.78 * 128} y={KY + 0.78 * (-400 + 15)} k={ringK} />
          {/* stamp */}
          {stamp > 0 && (
            <g transform={`translate(960 430) rotate(-10) scale(${2 - stamp})`} opacity={Math.min(1, stamp * 2)}>
              <rect x={-480} y={-130} width={960} height={260} rx={24} fill="rgba(255,79,79,0.12)" stroke={RED} strokeWidth={18} />
              <text y={-10} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={100} fill={RED}>
                TICKETS CLOSED
              </text>
              <text y={90} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={64} fill={RED}>
                2 HOURS AGO
              </text>
            </g>
          )}
          {f >= c("superpower") - 4 && f < c("barkAgain") - 4 && (
            <g>
              <Panel x={600} y={320} w={620} h={260} p={sp(f, c("superpower") - 4)} color="#dff7e4">
                <text y={-20} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={72} fill={INK}>10 SEC</text>
                <text y={70} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={56} fill="#2f9f5f">SUPERPOWER ✓</text>
              </Panel>
              <Panel x={1320} y={320} w={620} h={260} p={sp(f, c("twoHours") - 4)} color="#ffe4e0">
                <text y={-20} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={72} fill={INK}>2 HOURS</text>
                <text y={70} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={56} fill={RED}>NOT ✗</text>
              </Panel>
            </g>
          )}
          {barking && <Txt text="WOOF!" x={1640} y={640} at={c("barkAgain")} out={c("dogsHear")} size={70} color="#fff" wob />}
          {freqOn && (
            <Panel x={960} y={380} w={1300} h={420} p={sp(f, c("dogsHear") - 4)} color="#fff8ea">
              <FreqBars x={-380} y={-20} p={interpolate(f, [c("dogsHear"), c("dogsHear") + 50], [0, 1], C)} />
            </Panel>
          )}
          <Txt text="?" x={1620} y={720} at={c("wonder") + 6} out={c("louder")} size={110} color={YEL} wob />
        </Cam>
      </SceneIn>
      {/* vignette as the ringing grows */}
      <AbsoluteFill style={{ pointerEvents: "none", background: `radial-gradient(circle at 60% 40%, transparent 35%, rgba(0,0,0,${0.15 + 0.35 * Math.max(0, ringK - 0.5)}) 90%)` }} />
      <RewindFX spans={[RW]} />
      <Counter keys={[[0, 62], [RW[1], 62], [RW[1] + 3, 63]]} />
      <Sfx name="ball-pop" at={c("seven") + 2} vol={0.4} />
      <Sfx name="ball-pop" at={c("seven") + 28} vol={0.4} />
      <Sfx name="ball-pop" at={c("seven") + 52} vol={0.4} />
      <Sfx name="rewind-short" at={RW[0] - 2} vol={0.55} />
      <Sfx name="pen-scratch" at={RW[1] + 8} vol={0.35} />
      <Sfx name="stamp" at={c("closed") + 4} vol={0.6} />
      <Sfx name="bark" at={c("barkAgain")} vol={0.5} />
      <Sfx name="bark" at={c("barkAgain") + 14} vol={0.45} />
      <Sfx name="ring-mid" at={c("louder")} vol={0.28} />
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// F14 — Day two, the bus stop: Nora. Yellow headphones, not plugged in. Draws everyone but you.
// Drops her pencil. "Nora." "I'm saving you for later."
// ─────────────────────────────────────────────────────────────────────────────
export const F14BusStop: React.FC = () => {
  const { f, c } = useScene5("dayTwo");
  const NX = 1060;
  const NY = 700;
  const S = 0.62;
  const drop = c("dropsPencil");
  const pick = c("picksUp");
  // pencil: in her hand → falls → on the ground → picked up
  const pFall = interpolate(f, [drop, drop + 14], [0, 1], { ...C, easing: (u) => u * u });
  const bend = kf(f, [[pick - 14, 0], [pick, 1], [pick + 24, 1], [pick + 40, 0]]);
  const inHand = f < drop || f > pick + 6;
  const pencil: Pt = inHand ? [NX + S * 70, NY + S * -300] : [NX + S * 70 + pFall * 40, NY + S * -300 + pFall * (S * 300 - 4)];
  const notePlug = f >= c("notPlugged") - 4 && f < c("drawsEveryone") + 10;
  const bookOn = f >= c("drawsEveryone") - 4 && f < c("dropsPencil") - 6;
  const noraTalk = (f >= c("nora") && f < c("nora") + 18) || (f >= c("saving") && f < c("saving") + 46);
  const kidTalk = (f >= c("askName") && f < c("nora") - 6) || (f >= c("whyNever") && f < c("saving") - 6);
  const cam: [number, number, number, number][] = [
    [0, 0.95, 960, 500],
    [c("girlHere"), 1.15, 960, 480],
    [c("yellowHp") - 4, 2.1, NX, NY - S * 560],
    [c("sketchbook") + 4, 1.9, NX + 20, NY - S * 400],
    [c("strange") - 4, 1.6, NX, NY - S * 480],
    [c("notPlugged") + 6, 2.4, NX + 40, NY - S * 480],
    [c("drawsEveryone") - 4, 1.0, 960, 520],
    [c("neverYou") + 20, 1.0, 960, 520],
    [drop - 4, 1.55, NX + 40, NY - 120],
    [pick + 30, 1.55, NX + 40, NY - 120],
    [c("askName") - 4, 1.35, 1200, NY - 280],
    [c("saving") - 4, 1.45, 1150, NY - 300],
    [c("saving") + 60, 1.6, NX + 40, NY - 300],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn from="fade" d={14}>
        <Cam keys={cam}>
          <Street />
          <BusStop x={760} y={NY - 10} s={0.8} />
          <Act x={470} y={NY} sway={0.5} seed={1}>
            <Person who="oldMan" x={0} y={0} s={S} expr="neutral" leftHand={[-90, -320]} rightHand={[90, -320]} holding={<rect x={-130} y={-420} width={260} height={180} rx={6} fill="#f4f1ea" {...O} strokeWidth={4} />} />
          </Act>
          <Act x={760} y={NY} sway={0.5} seed={2}>
            <Person who="catLady" x={0} y={0} s={S} expr="soft" leftHand={[-60, -280]} rightHand={[60, -280]} holding={<g transform="translate(0 -300)"><ellipse rx={90} ry={60} fill="#f2a04d" {...O} strokeWidth={4} /><circle cx={-70} cy={-40} r={40} fill="#f2a04d" {...O} strokeWidth={4} /><path d="M -100 -70 l 6 -34 l 18 26 M -60 -76 l 10 -30 l 12 30" fill="#f2a04d" stroke={INK} strokeWidth={4} /></g>} />
          </Act>
          <Act x={NX} y={NY + bend * 30} rot={bend * 10} sway={0.4} seed={3}>
            <Person
              who="nora"
              x={0}
              y={0}
              s={S}
              expr={f >= c("saving") ? "happy" : f >= c("nora") ? "soft" : "neutral"}
              look={kidTalk || noraTalk || f >= c("askName") ? [1, 0] : [0, 0.8]}
              turn={f >= c("askName") ? 0.5 : 0}
              talk={noraTalk}
              leftHand={[-60, -300]}
              rightHand={bend > 0.3 ? [140, -60] : [70, -300 + (f < drop ? Math.sin(f * 1.2) * 6 : 0)]}
              holding={<Sketchbook x={0} y={-330} s={0.45} rot={-8} open={1} />}
            />
          </Act>
          {/* the unplugged cable end */}
          {notePlug && (
            <g>
              <circle cx={NX - 20} cy={NY - S * 250} r={60 * sp(f, c("notPlugged") - 4)} fill="none" stroke={RED} strokeWidth={8} />
            </g>
          )}
          <g transform={`translate(${pencil[0]} ${pencil[1]}) rotate(${inHand ? -60 : pFall * 200})`}>
            <Pencil x={0} y={0} s={0.55} />
          </g>
          <Act x={1380} y={NY} sway={0.6}>
            <Kid x={0} y={0} s={S * 1.02} expr={f >= c("saving") + 20 ? "soft" : f >= c("askName") ? "happy" : "curious"} look={[-1, 0]} turn={-0.5} talk={kidTalk} blush={f >= c("saving") ? 0.6 : 0} />
          </Act>
          <Txt text="YELLOW HEADPHONES" x={NX} y={NY - S * 780} at={c("yellowHp")} out={c("sketchbook") - 2} size={44} color={YEL} />
          <Txt text="NOT PLUGGED IN" x={NX} y={NY - S * 700} at={c("notPlugged")} out={c("drawsEveryone") - 6} size={44} color={RED} />
          <Txt text="NEVER YOU." x={1380} y={180} at={c("neverYou")} out={drop - 8} size={90} color={YEL} />
          <Say text="Nora." x={NX - 40} y={NY - 520} at={c("nora")} out={c("whyNever") - 2} size={44} tail={[NX, NY - 420]} />
          <Say text="Why don't you ever draw me?" x={1330} y={NY - 560} at={c("whyNever")} out={c("saving") - 4} size={36} tail={[1380, NY - 440]} />
          <Say text="I'm saving you for later." x={NX - 40} y={NY - 560} at={c("saving") + 2} size={38} tail={[NX, NY - 440]} />
        </Cam>
      </SceneIn>
      {/* her sketchbook, big: the old man, the cat lady... never you */}
      {bookOn && (
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <g transform={`translate(960 580) scale(${1.4 * sp(f, c("drawsEveryone") - 4, 13)})`}>
            <Sketchbook
              x={0}
              y={0}
              open={1}
              flip={interpolate(f, [c("catLady") - 8, c("catLady") + 4], [0, 1], C)}
              right={
                f >= c("catLady") - 2 ? (
                  <g opacity={sp(f, c("catLady"))} stroke="#5a5a6a" strokeWidth={4} fill="none">
                    <circle cx={0} cy={-60} r={50} />
                    <path d="M -60 80 Q 0 -10 60 80" />
                    <ellipse cx={30} cy={40} rx={40} ry={26} />
                    <path d="M 0 30 l 6 -18 l 10 14 M 30 20 l 8 -16 l 6 18" />
                  </g>
                ) : (
                  <g opacity={0.25} stroke="#5a5a6a" strokeWidth={4} fill="none">
                    <path d="M -80 -100 L 80 100" />
                  </g>
                )
              }
            >
              <g opacity={sp(f, c("oldMan"))} stroke="#5a5a6a" strokeWidth={4} fill="none">
                <circle cx={0} cy={-80} r={50} />
                <path d="M -70 100 Q 0 -20 70 100" />
                <rect x={-80} y={-20} width={160} height={90} />
              </g>
            </Sketchbook>
          </g>
        </svg>
      )}
      <Sfx name="city-wind" at={0} vol={0.12} dur={c("saving") + 60} />
      <Sfx name="whip" at={c("yellowHp") - 4} vol={0.3} />
      <Sfx name="eerie" at={c("notPlugged")} vol={0.25} />
      <Sfx name="page-flip" at={c("drawsEveryone")} vol={0.4} />
      <Sfx name="pen-scratch" at={c("oldMan")} vol={0.3} />
      <Sfx name="page-flip" at={c("catLady") - 6} vol={0.4} />
      <Sfx name="pencil-drop" at={drop + 12} vol={0.5} />
      <Sfx name="shimmer" at={c("saving") + 10} vol={0.25} />
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// F15 — The final: penalties, you're in goal. Under half a second. Keepers guess; you don't.
// Left → rewind → dive left. Right → rewind → dive right. Five saves. Shoulders. Grey. "You don't even look happy." 265.
// ─────────────────────────────────────────────────────────────────────────────
type Shot = { kick: number; dir: -1 | 1; rw?: [number, number]; dive?: number };
export const F15Penalties: React.FC = () => {
  const { f, c } = useScene5("final");
  const GX = 960;
  const GY = 980;
  const shots: Shot[] = [
    { kick: c("goesLeft") - 2, dir: -1, rw: [c("rwLeft") - 4, c("rwLeft") + 16] },
    { kick: c("diveLeft") - 6, dir: -1, dive: c("diveLeft") },
    { kick: c("goesRight") - 2, dir: 1, rw: [c("rwRight") - 4, c("rwRight") + 16] },
    { kick: c("diveRight") - 6, dir: 1, dive: c("diveRight") },
  ];
  const active = [...shots].reverse().find((s) => f >= s.kick - 14);
  // ball: from the spot (foreground) to the corner. During a rewind it flies back.
  let bp = 0; // 0 = on the spot, 1 = in the corner
  if (active) {
    if (active.rw && f >= active.rw[0]) bp = interpolate(f, [active.rw[0], active.rw[1]], [1, 0], C);
    else bp = interpolate(f, [active.kick, active.kick + 10], [0, 1], { ...C, easing: OUT });
  }
  const saved = active?.dive !== undefined && f >= active.dive;
  const dir = active?.dir ?? -1;
  const corner: Pt = [GX + dir * 520, GY - 330];
  const caught: Pt = [GX + dir * 380, GY - 330];
  const target = saved ? caught : corner;
  const ball: Pt = [interpolate(bp, [0, 1], [GX, target[0]]), interpolate(bp, [0, 1], [GY + 140, target[1]]) - Math.sin(bp * Math.PI) * 60];
  const ballS = interpolate(bp, [0, 1], [1.6, 0.8]);
  const showPitch = f < c("shoulders") - 6;
  const diveK = active?.dive !== undefined ? kf(f, [[active.dive - 6, 0], [active.dive + 6, 1], [active.dive + 34, 1], [active.dive + 44, 0]], OUT) : 0;
  const kidX = GX + dir * diveK * 330;
  const kidRot = dir * diveK * 70;
  const kidY = GY - diveK * 120 + hop(f, (active?.dive ?? -99) - 6, 14, 60);
  const bulge = active?.rw && f >= active.kick + 10 && f < active.rw[0] ? kf(f, [[active.kick + 10, 0], [active.kick + 14, 1], [active.rw[0], 0.6]]) : 0;
  const chant = kf(f, [[c("saved1"), 0], [c("saved1") + 6, 0.6], [c("saved1") + 30, 0], [c("saved2"), 0], [c("saved2") + 6, 0.6], [c("fiveSaves"), 1], [c("dontFeel") + 20, 1], [c("dontFeel") + 60, 0.4]]);
  const grey = kf(f, [[c("dontFeel") - 6, 0], [c("dontFeel") + 30, 0.85]]);
  const ringK = f < c("ringBack") ? 0 : kf(f, [[c("ringBack"), 0], [c("ringBack") + 14, 2], [c("whistle") + 40, 2.2]]);
  const kidExpr: KidExpression = (active?.rw && f >= active.rw[0] && f < active.rw[1]) ? "squeeze" : f < c("dontGuess") ? "surprised" : f < c("fiveSaves") ? "happy" : f < c("dontFeel") ? "happy" : f < c("ringBack") ? "neutral" : "squeeze";
  const camPitch: [number, number, number, number][] = [
    [0, 0.92, 960, 560],
    [c("penalties"), 1.0, 960, 560],
    [c("inGoal") + 4, 1.6, GX, GY - 320],
    [c("halfSecond") - 4, 1.0, 960, 560],
    [c("goesLeft") - 10, 1.05, 960, 640],
    [c("saved1") + 10, 1.1, GX - 200, 620],
    [c("goesRight") - 6, 1.05, 960, 640],
    [c("saved2") + 10, 1.1, GX + 200, 620],
    [c("fiveSaves") + 4, 0.95, 960, 540],
  ];
  const shoulderK = sp(f, c("shoulders") - 6, 12);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn>
        <AbsoluteFill style={{ filter: grey > 0.01 ? `grayscale(${grey}) brightness(${1 - grey * 0.15})` : undefined }}>
          {showPitch ? (
            <Cam keys={camPitch} shakeAt={[c("saved1"), c("saved2")]} shakeAmp={10}>
              <Pitch chant={chant} />
              <Goal x={GX} y={GY} bulge={bulge} bulgeX={dir * 520} />
              <Act x={kidX} y={kidY} rot={kidRot} sway={0.8}>
                <Kid x={0} y={0} s={0.72} expr={kidExpr} look={[0, 0.6]} rightHand={diveK > 0.3 ? [dir * 300, -600] : [200, -420]} leftHand={diveK > 0.3 ? [dir * 240, -660] : [-200, -420]} />
              </Act>
              {/* the kicker (back view) */}
              <g transform={`translate(${GX - 260 + (active ? kf(f, [[active.kick - 14, -60], [active.kick, 40], [active.kick + 14, 20]]) : 0)} 1300)`}>
                <Student x={0} y={0} hair="#2a1a12" shirt="#4f6fbf" s={1.6} />
              </g>
              {active ? <Ball x={ball[0]} y={ball[1]} s={ballS} rot={bp * 720} /> : <Ball x={GX} y={GY + 140} s={1.6} />}
              {bp > 0.15 && bp < 0.95 && !(active?.rw && f >= active.rw[0]) && <path d={`M ${GX} ${GY + 140} L ${ball[0]} ${ball[1]}`} stroke="#fff" strokeWidth={14} opacity={0.35} strokeLinecap="round" />}
            </Cam>
          ) : (
            <Cam keys={[[c("shoulders") - 6, 1.0, 960, 520], [c("leoFrowns"), 1.25, 960, 420], [c("notHappy") + 20, 1.3, 960, 400], [c("ringBack") + 10, 1.6, 960, 300], [c("twoSixFive"), 1.2, 960, 420]]} shakeAt={[c("ringBack")]} shakeAmp={12}>
              <Pitch chant={chant} />
              <Act x={960} y={1060 - 560 * shoulderK} sway={0.5}>
                <Kid x={0} y={0} s={0.72} pose="sit" expr={kidExpr} look={[0, 0.2]} rightHand={f < c("dontFeel") ? [200, -620] : [150, -300]} leftHand={f < c("dontFeel") ? [-200, -620] : [-150, -300]} />
              </Act>
              <Act x={960} y={1060} sway={0.6}>
                <Person who="leo" x={0} y={0} s={0.85} expr={f >= c("leoFrowns") ? "sad" : "happy"} look={[0, -1]} talk={f >= c("notHappy") && f < c("ringBack") - 8} leftHand={[-120, -560]} rightHand={[120, -560]} />
              </Act>
              <Rings x={960 + 0.72 * 128} y={1060 - 560 + 0.72 * (-400 + 15)} k={ringK} />
              <Say text="You don't even look happy." x={1340} y={560} at={c("notHappy")} out={c("ringBack")} size={42} tail={[1060, 760]} />
            </Cam>
          )}
        </AbsoluteFill>
        {/* captions & graphics in screen space */}
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <Txt text="SCHOOL FINAL" x={960} y={150} at={4} out={c("penalties") - 4} size={100} color="#fff" />
          <Txt text="PENALTIES" x={960} y={150} at={c("penalties")} out={c("inGoal") + 20} size={110} color={YEL} />
          {f >= c("halfSecond") - 4 && f < c("tooFast") + 50 && (
            <Panel x={960} y={300} w={900} h={260} p={sp(f, c("halfSecond") - 4)} color="#fff8ea">
              <text y={10} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={110} fill={INK}>
                {"< 0.5 s"}
              </text>
              <text y={90} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={48} fill={RED} opacity={sp(f, c("tooFast"))}>
                TOO FAST TO REACT
              </text>
            </Panel>
          )}
          <Txt text="KEEPERS GUESS ?" x={960} y={170} at={c("guess")} out={c("dontGuess") - 4} size={90} color="#fff" />
          <Txt text="YOU DON'T." x={960} y={170} at={c("dontGuess")} out={c("goesLeft") - 8} size={110} color={YEL} />
          <Txt text="SAVED!" x={560} y={200} at={c("saved1")} out={c("goesRight") - 6} size={120} color={YEL} wob />
          <Txt text="SAVED!" x={1360} y={200} at={c("saved2")} out={c("fiveSaves") - 4} size={120} color={YEL} wob />
          {f >= c("fiveSaves") - 2 && f < c("shoulders") - 6 && (
            <g>
              {Array.from({ length: 5 }).map((_, i) => (
                <g key={i} transform={`translate(${560 + i * 200} 200) scale(${sp(f, c("fiveSaves") + i * 6, 11)})`}>
                  <circle r={70} fill="#3fbf5f" {...O} />
                  <path d="M -30 0 l 20 24 l 40 -50" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
                </g>
              ))}
            </g>
          )}
          <Txt text="NOTHING FEELS REAL" x={960} y={160} at={c("undo") + 10} out={c("leoFrowns") - 4} size={90} color="#fff" />
          <Txt text="265 REWINDS" x={960} y={150} at={c("twoSixFive")} size={120} color={RED} />
          <Txt text="IN 2 DAYS" x={960} y={270} at={c("twoSixFive") + 10} size={80} color="#fff" />
        </svg>
      </SceneIn>
      <RewindFX spans={shots.filter((s) => s.rw).map((s) => s.rw!)} />
      <Counter keys={[[0, 63], [c("rwLeft") + 12, 63], [c("rwLeft") + 15, 64], [c("rwRight") + 12, 64], [c("rwRight") + 15, 65], [c("whistle"), 65], [c("twoSixFive") + 10, 265]]} red={f >= c("ringBack") ? 1 : 0} />
      <Sfx name="whistle" at={c("penalties") - 6} vol={0.35} />
      <Sfx name="heartbeat" at={c("inGoal")} vol={0.4} />
      <Sfx name="tick" at={c("halfSecond")} vol={0.4} />
      {shots.map((s, i) => (
        <Sfx key={i} name="kick" at={s.kick} vol={0.6} />
      ))}
      <Sfx name="net-swish" at={c("goesLeft") + 8} vol={0.5} />
      <Sfx name="rewind-short" at={c("rwLeft") - 6} vol={0.55} />
      <Sfx name="thud" at={c("diveLeft") + 6} vol={0.5} />
      <Sfx name="crowd-cheer" at={c("saved1")} vol={0.35} dur={70} />
      <Sfx name="net-swish" at={c("goesRight") + 8} vol={0.5} />
      <Sfx name="rewind-short" at={c("rwRight") - 6} vol={0.55} />
      <Sfx name="thud" at={c("diveRight") + 6} vol={0.5} />
      <Sfx name="crowd-cheer" at={c("saved2")} vol={0.4} dur={c("dontFeel") - c("saved2")} />
      <Sfx name="ring-loud" at={c("ringBack")} vol={0.32} />
      <Sfx name="whistle" at={c("whistle")} vol={0.25} rate={1.4} />
      <Sfx name="sub-drop" at={c("twoSixFive")} vol={0.6} />
    </AbsoluteFill>
  );
};

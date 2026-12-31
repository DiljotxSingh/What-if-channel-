import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { Kid } from "../demo/Kid";
import { Dog } from "../demo/Dog";
import { Person } from "../characters/Person";
import { useT } from "../full/time";
import { C } from "../ep05/motion";
import { PrintDefs, Toon } from "../style2/fastkit";
import { TOTAL10, WORDS10 } from "./words";
import {
  W,
  H,
  font,
  mono,
  hand,
  RED,
  GREEN,
  BRASS,
  SAGE,
  O,
  r01,
  pop,
  rnd,
  PAPER,
  GOLD,
  BRICK,
  INK,
  BACK,
  OUT,
  Shot,
  Sign,
  NameTag,
  VoiceBox,
  Hall,
  Kitchen,
  BasementDoor,
  BoltCU,
  WallPhone,
  Machine,
  Cat,
  Bowl,
  Snow,
  HaleHouse,
  Truck,
  BootPrint,
  RulesNote,
  BirthdayCard,
  MyHand,
  Candle,
  PoliceWash,
} from "./props10";

// Episode 10: "What If You House-Sat for a Neighbour Who Left 3 Rules?" — Style 3, 1920×1080, 60 fps.
// Script: episodes/ep10-three-rules/script.md. Voice stems public/ep10/*.wav (scripts/assemble_ep10.py), mixed outside
// Remotion (scripts/make_audio_ep10.py + scripts/mix_ep10.sh). Picture only.
export const FPS10 = 60;
const HOLD = 1.6;
export const EP10_FRAMES = Math.round((TOTAL10 + HOLD) * FPS10);

const clip = (name: string): [number, number] => {
  const w = WORDS10.find(([x]) => x === `[${name}]`)!;
  return [w[1], w[2]];
};
const HALE1 = clip("HALE1");
const HALE2 = clip("HALE2");
const PHONE = clip("PHONE");
const BASM = clip("BASEMENT");
const GARY1 = clip("GARY1");
const GARY2 = clip("GARY2");
const RUTH = clip("RUTHIE");
const HALE3 = clip("HALE3");
const GARY3 = clip("GARY3");
const inC = (T: number, [a, b]: [number, number]) => T > a && T < b;
const shake = (T: number, at: number, k = 14) => (T > at && T < at + 0.3 ? Math.sin((T - at) * 80) * k * (1 - (T - at) / 0.3) : 0);
const slam = (T: number, at: number) => interpolate(T, [at, at + 0.16], [2.2, 1], { ...C, easing: OUT });
// knock times (shared with scripts/make_audio_ep10.py)
export const KNOCK1 = [117.45, 117.95, 118.45];
export const KNOCK2 = [172.38, 172.62, 172.86];

// ═════════════ COLD OPEN ═════════════
const C1Bolt: React.FC<{ T: number }> = ({ T }) => (
  <Shot vig={0.7}>
    <BoltCU T={T} slide={0.02 + 0.04 * r01(T, 5.2, 7.5)} hand={r01(T, 5.1, 5.9, OUT)} shake={T > 6 ? 0.4 : 0} />
    <Sign T={T} at={0.25} x={400} y={180} text="3:00 AM" size={84} fill="#fff3c0" />
    <Sign T={T} at={2.85} x={1450} y={800} text={"NEVER OPEN THE\nBASEMENT DOOR."} size={52} rot={3} fill={PAPER} ink={BRICK} />
  </Shot>
);

const C2Voice: React.FC<{ T: number }> = ({ T }) => (
  <Shot vig={0.75}>
    <Hall dark={0.25} />
    <BasementDoor T={T} x={960} glow={0.9} />
    <rect x={734} y={940} width={452} height={30} fill="#ffcf7a" opacity={0.15 + 0.1 * Math.sin(T * 5)} />
    {T > 9.8 && (
      <text x={960} y={880} textAnchor="middle" fontFamily={hand} fontWeight={700} fontSize={110} fill="#ffe7a8" opacity={r01(T, 9.8, 10.6) * (0.7 + 0.3 * Math.sin(T * 8))} transform={`translate(0 ${-r01(T, 9.8, 11.6) * 40})`}>
        "kiddo..."
      </text>
    )}
  </Shot>
);

const C3Ring: React.FC<{ T: number }> = ({ T }) => (
  <Shot vig={0.7}>
    <Hall dark={0.35} />
    <WallPhone T={T} x={1500} y={420} s={0.8} ring screen="HALE, M." />
    <Toon>
      <Kid x={640} y={1000} s={0.95} expr="surprised" look={[1, -0.3]} turn={0.4} rightHand={[160, -420]} />
    </Toon>
  </Shot>
);

const C4Wag: React.FC<{ T: number }> = ({ T }) => (
  <Shot vig={0.7}>
    <Hall dark={0.3} />
    <BasementDoor T={T} x={1250} glow={0.9} />
    <Toon>
      <Dog x={880} y={960} s={1.05} expr="happy" wag={4} look={[1, 0]} headDown={0.2} />
    </Toon>
    <Sign T={T} at={14.3} x={520} y={260} text="WAGGING." size={80} fill="#fff3c0" />
  </Shot>
);

const C5Earlier: React.FC<{ T: number }> = ({ T }) => {
  const on = T > 16.75;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {on && (
        <svg width={W} height={H} style={{ position: "absolute" }}>
          <g transform={`translate(960 540) scale(${slam(T, 16.75)})`}>
            <rect x={-560} y={-110} width={1120} height={220} rx={14} fill="#0d0f17" stroke={GOLD} strokeWidth={8} />
            <text y={40} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} letterSpacing={6} fill={GOLD}>
              SEVEN DAYS EARLIER
            </text>
          </g>
        </svg>
      )}
    </AbsoluteFill>
  );
};

// ═════════════ SETUP ═════════════
const Street: React.FC<{ T: number; day?: boolean }> = ({ T, day = true }) => (
  <g>
    <rect width={W} height={H} fill={day ? "#9fb8d6" : "#18203a"} />
    <rect y={820} width={W} height={260} fill="#e8eef6" />
    <HaleHouse x={1350} s={0.85} lit={day ? 0 : 1} />
    <Snow T={T} n={day ? 25 : 50} />
  </g>
);

const S6Hale: React.FC<{ T: number }> = ({ T }) => (
  <Shot warm vig={0.45}>
    <Street T={T} />
    <Toon>
      <Person who="hale" x={760} y={1000} s={0.95} expr="happy" look={[-0.5, 0]} rightHand={T > 21.2 && T < 25 ? [-180, -520] : undefined} />
      <Kid x={300} y={1010} s={0.85} expr={T > 23.9 ? "happy" : "neutral"} look={[0.8, -0.2]} />
    </Toon>
    {T > 21.2 && T < 25.3 && (
      <g transform={`translate(560 470) rotate(-10) scale(${pop(T, 21.2)})`}>
        <rect x={-120} y={-50} width={240} height={100} rx={8} fill="#5a2e1a" {...O} strokeWidth={6} />
        <rect x={-120} y={-50} width={110} height={100} rx={8} fill={GOLD} {...O} strokeWidth={6} />
        <text x={60} y={14} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={30} fill="#fff">
          FULL
        </text>
      </g>
    )}
    <NameTag T={T} at={18.7} x={80} y={90} name="MRS. HALE" role="NEXT DOOR · 78" color={SAGE} />
    <Sign T={T} at={23.9} x={1100} y={250} text={'"KIDDO."'} size={80} fill="#fff3c0" rot={3} />
  </Shot>
);

const S7Scarf: React.FC<{ T: number }> = ({ T }) => {
  const eaten = T > 27.5;
  const second = T > 28.3;
  return (
    <Shot warm vig={0.45}>
      <rect width={W} height={H} fill="#c9a77a" />
      <rect y={820} width={W} height={260} fill="#8a6a4c" />
      <Toon>
        <Dog x={960} y={940} s={1.15} expr={eaten && !second ? "happy" : "neutral"} wag={eaten ? 3 : 1} look={[0, 0]} />
      </Toon>
      {(!eaten || second) && (
        <g transform={`translate(${960 + (second ? (1 - pop(T, 28.3)) * 600 : 0)} 610)`}>
          <path d="M -120 0 Q 0 50 120 0 L 110 40 Q 0 90 -110 40 Z" fill={second ? "#3f6b4f" : RED} {...O} strokeWidth={6} />
          <rect x={60} y={20} width={50} height={150} rx={10} fill={second ? "#3f6b4f" : RED} {...O} strokeWidth={6} transform="rotate(-10 60 20)" />
          {Array.from({ length: 6 }).map((_, i) => (
            <path key={i} d={`M ${-100 + i * 40} 10 v 30`} stroke="#fff" strokeWidth={5} opacity={0.6} />
          ))}
        </g>
      )}
      {eaten && !second && <text x={1150} y={620} fontFamily={font} fontWeight={900} fontSize={60} fill={INK}>*gulp*</text>}
      <Sign T={T} at={25.5} x={420} y={220} text="SCARF #1" size={70} />
      <Sign T={T} at={28.3} x={1500} y={220} text="SCARF #2" size={70} fill="#d6ecd9" rot={3} />
    </Shot>
  );
};

const S8Doorstep: React.FC<{ T: number }> = ({ T }) => {
  const knock = [30.6, 30.85, 31.1];
  const talk = inC(T, HALE1);
  return (
    <Shot warm vig={0.45}>
      <rect width={W} height={H} fill="#4a3a30" />
      <rect x={1180} y={150} width={500} height={810} fill="#c9d6e6" {...O} />
      <rect x={1180} y={150} width={500} height={810} fill="#e8eef6" />
      <Snow T={T} n={20} />
      <rect x={1160} y={130} width={540} height={830} fill="none" {...O} strokeWidth={14} />
      <rect y={960} width={W} height={120} fill="#3a2a1e" />
      <Toon>
        <Person who="hale" x={1430} y={1000} s={0.95} expr="happy" flip look={[-1, 0]} talk={talk} rightHand={T > 31.6 ? [-200, -500] : undefined} />
        <Kid x={640} y={1010} s={0.92} expr={T > 39.6 ? "surprised" : "neutral"} look={[1, -0.2]} turn={0.3} />
      </Toon>
      {knock.map((k, i) => (T > k && T < k + 0.5 ? <text key={i} x={1240 + i * 60} y={300 - i * 30} fontFamily={font} fontWeight={900} fontSize={60} fill={INK} opacity={1 - (T - k) * 2}>KNOCK</text> : null))}
      {T > 31.6 && (
        <g transform={`translate(1060 520) rotate(-6) scale(${pop(T, 31.6)})`}>
          <rect x={-110} y={-70} width={220} height={140} rx={8} fill="#f4ead5" {...O} strokeWidth={6} />
          <path d="M -110 -70 L 0 10 L 110 -70" stroke={INK} strokeWidth={5} fill="none" />
          <text y={52} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={44} fill={GREEN}>
            $500
          </text>
        </g>
      )}
      <VoiceBox T={T} a={HALE1[0]} b={HALE1[1]} x={1300} y={300} w={700} text="Five hundred dollars, kiddo. Seven nights at my sister's. Just feed Salt." label="MRS. HALE" tail="down" />
    </Shot>
  );
};

const S9Math: React.FC<{ T: number }> = ({ T }) => {
  const rows: [number, string, string][] = [
    [39.6, "$500", "5 HUNDRED"],
    [40.1, "÷ 1 CAT", "FEEDING"],
    [41.3, "≈ $71", "PER NIGHT"],
  ];
  return (
    <Shot warm vig={0.45}>
      <rect width={W} height={H} fill="#2b3a32" />
      <g transform="translate(960 560)">
        <rect x={-520} y={-380} width={1040} height={760} rx={30} fill="#1d2622" {...O} strokeWidth={10} />
        {rows.map(([at, a, b], i) =>
          T > at ? (
            <g key={i} transform={`translate(0 ${-210 + i * 200}) scale(${pop(T, at)})`}>
              <text x={-60} y={30} textAnchor="end" fontFamily={mono} fontWeight={800} fontSize={110} fill={i === 2 ? GOLD : "#cfe6d6"}>
                {a}
              </text>
              <text x={20} y={20} fontFamily={font} fontWeight={900} fontSize={46} fill="#8fb8a0">
                {b}
              </text>
            </g>
          ) : null
        )}
      </g>
      <Sign T={T} at={43.2} x={1530} y={240} text={"YOU'D DO IT\nFOR FREE."} size={54} rot={4} />
      <Sign T={T} at={44.6} x={1530} y={860} text="(YOU DON'T SAY THAT)" size={40} fill="#fff3c0" rot={-3} />
    </Shot>
  );
};

const S10Keys: React.FC<{ T: number }> = ({ T }) => {
  const k = r01(T, 46.2, 47.0, BACK);
  const n = r01(T, 47.4, 48.2, BACK);
  return (
    <Shot warm vig={0.55}>
      <rect width={W} height={H} fill="#2b2433" />
      <g transform={`translate(${2200 - 1100 * k} 420)`}>
        <rect x={0} y={-80} width={700} height={160} rx={60} fill="#3f6b4f" {...O} />
        <circle cx={0} cy={0} r={90} fill="#efc6a8" {...O} />
        <g transform="translate(-60 60) rotate(20)">
          <circle r={44} fill="none" stroke={BRASS} strokeWidth={12} />
          <path d="M 30 30 L 150 150 M 110 110 L 130 90 M 135 135 L 155 115" stroke={BRASS} strokeWidth={18} strokeLinecap="round" />
          <path d="M -30 30 L -110 170 M -90 135 L -115 120" stroke="#c8c8c8" strokeWidth={16} strokeLinecap="round" />
        </g>
      </g>
      {T > 47.4 && (
        <g transform={`translate(${2200 - 1300 * n} 800) rotate(${-14 + n * 10})`}>
          <rect x={-220} y={-140} width={440} height={280} fill={PAPER} {...O} />
          <path d="M -220 0 H 220" stroke={INK} strokeWidth={3} opacity={0.5} />
          <text y={-40} textAnchor="middle" fontFamily={hand} fontWeight={700} fontSize={52} fill={INK}>
            For the sitter
          </text>
        </g>
      )}
      <Sign T={T} at={47.4} x={420} y={200} text="...AND A NOTE." size={80} fill="#fff3c0" />
      <VoiceBox T={T} a={HALE2[0]} b={HALE2[1]} x={500} y={700} w={560} text="Read it tonight. Not before." label="MRS. HALE" tail="right" />
    </Shot>
  );
};

const S11Title: React.FC<{ T: number }> = ({ T }) => {
  const a = r01(T, 52.1, 52.6, OUT);
  return (
    <Shot vig={0.6}>
      <rect width={W} height={H} fill="#141a2e" />
      <HaleHouse x={1460} s={0.75} lit={1} />
      <rect y={960} width={W} height={120} fill="#c9d2e0" />
      <Snow T={T} />
      <g transform={`translate(${-700 + 1300 * a} 0)`}>
        <rect x={-560} y={240} width={1120} height={480} rx={18} fill="#0d0f17" stroke={GOLD} strokeWidth={8} opacity={0.94} />
        <text y={340} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={54} letterSpacing={4} fill={GOLD}>
          WHAT IF YOU HOUSE-SAT
        </text>
        <text y={420} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={54} letterSpacing={4} fill={GOLD}>
          FOR A NEIGHBOUR WHO LEFT
        </text>
        <text y={590} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={170} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">
          3 RULES?
        </text>
        {T > 56.4 && (
          <text y={680} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={36} fill="#ff9a8f" opacity={r01(T, 56.4, 57)}>
            BREAK ONE... AND SOMEONE LOSES EVERYTHING
          </text>
        )}
      </g>
    </Shot>
  );
};

const S12Note: React.FC<{ T: number }> = ({ T }) => (
  <Shot warm vig={0.55}>
    <rect width={W} height={H} fill="#2b2433" />
    <RulesNote T={T} x={960} y={540} s={1.12} times={[63.2, 66.5, 70.7, 73.9]} />
    {[63.2, 66.5, 70.7].map((at, i) =>
      T > at ? (
        <g key={i} transform={`translate(${330} ${330 + i * 215}) scale(${slam(T, at)})`}>
          <circle r={58} fill={i === 1 ? RED : GOLD} {...O} strokeWidth={6} />
          <text y={24} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={66} fill={INK}>
            {i + 1}
          </text>
        </g>
      ) : null
    )}
  </Shot>
);

const S13Simple: React.FC<{ T: number }> = ({ T }) => {
  const items: [number, string, string, string][] = [
    [75.8, "3", "RULES", GOLD],
    [76.6, "7", "NIGHTS", "#9fd3ff"],
    [77.6, "$500", "PAY", GREEN],
  ];
  return (
    <Shot vig={0.5}>
      <rect width={W} height={H} fill="#141a2e" />
      {items.map(([at, n, l, c], i) =>
        T > at ? (
          <g key={i} transform={`translate(${420 + i * 540} 540) scale(${pop(T, at)})`}>
            <rect x={-220} y={-200} width={440} height={400} rx={24} fill="#0d0f17" stroke={c} strokeWidth={8} />
            <text y={40} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={n.length > 2 ? 130 : 190} fill={c}>
              {n}
            </text>
            <text y={150} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={48} fill="#fff">
              {l}
            </text>
          </g>
        ) : null
      )}
      <Sign T={T} at={75.1} x={960} y={130} text="SIMPLE." size={80} fill="#fff3c0" />
    </Shot>
  );
};

const S14OldHouse: React.FC<{ T: number }> = ({ T }) => (
  <Shot vig={0.65}>
    <rect width={W} height={H} fill="#18203a" />
    <circle cx={300} cy={200} r={80} fill="#f4ecd0" opacity={0.85} />
    <rect y={960} width={W} height={120} fill="#c9d2e0" />
    <g transform={`translate(${shake(T, 83.0, 4)} 0)`}>
      <HaleHouse x={960} s={1.0} lit={1} />
    </g>
    <Snow T={T} />
    <Sign T={T} at={80.2} x={360} y={560} text={"110\nYEARS OLD"} size={70} fill="#fff3c0" />
    {T > 83.0 && <text x={1500} y={400} fontFamily={font} fontWeight={900} fontSize={70} fill="#fff" opacity={r01(T, 83, 83.4)} transform={`rotate(-8 1500 400)`}>creeak...</text>}
  </Shot>
);

const S15Boards: React.FC<{ T: number }> = ({ T }) => {
  const pops = [88.0, 88.6, 89.1, 89.5];
  const cool = r01(T, 86.2, 88.0);
  return (
    <Shot vig={0.55}>
      <rect width={W} height={H} fill="#1d1a24" />
      {/* thermostat */}
      <g transform="translate(360 330)">
        <circle r={150} fill="#e8e2d2" {...O} strokeWidth={8} />
        <circle r={110} fill="none" stroke={INK} strokeWidth={4} />
        <path d={`M 0 0 L ${Math.cos(-2.4 + 1.6 * (1 - cool)) * 95} ${Math.sin(-2.4 + 1.6 * (1 - cool)) * 95}`} stroke={RED} strokeWidth={10} strokeLinecap="round" />
        <text y={70} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={40} fill={INK}>
          {T > 85.6 ? "OFF" : "HEAT"}
        </text>
      </g>
      {/* floor cross-section */}
      <g transform="translate(0 720)">
        {Array.from({ length: 8 }).map((_, i) => {
          const p = pops.findIndex((t) => i === (pops.indexOf(t) * 2 + 1) % 8 && T > t && T < t + 0.25);
          const bump = p >= 0 ? -10 : 0;
          return (
            <rect key={i} x={i * 240 + 6} y={bump - cool * 6} width={228 - cool * 10} height={70} fill="#8a5a3a" {...O} strokeWidth={6} />
          );
        })}
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={i} x={i * 240 - 18} y={70} width={36} height={220} fill="#5a3a26" {...O} strokeWidth={5} />
        ))}
      </g>
      {pops.map((t, i) =>
        T > t && T < t + 0.7 ? (
          <text key={i} x={((i * 2 + 1) % 8) * 240 + 120} y={660} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={70} fill={GOLD} transform={`translate(0 ${-(T - t) * 80})`} opacity={1 - (T - t) / 0.7}>
            POP!
          </text>
        ) : null
      )}
      <Sign T={T} at={86.2} x={1320} y={230} text={"WOOD COOLS\n→ SHRINKS"} size={62} rot={3} />
      <Sign T={T} at={90.7} x={960} y={500} text={"YOU CAN'T TRUST\nYOUR OWN EARS."} size={70} fill="#fff3c0" />
    </Shot>
  );
};

const S16Porch: React.FC<{ T: number }> = ({ T }) => {
  const walk = r01(T, 94.7, 97.4);
  return (
    <Shot vig={0.65}>
      <rect width={W} height={H} fill="#141a2e" />
      <HaleHouse x={1250} s={1.0} lit={1} />
      <rect y={960} width={W} height={120} fill="#c9d2e0" />
      <Snow T={T} n={40} />
      <Toon>
        <Kid x={200 + walk * 820} y={1000} s={0.85} pose={walk > 0 && walk < 1 ? "walk" : "stand"} expr={T > 97.6 ? "curious" : "neutral"} look={T > 97.6 ? [-1, 0.3] : [1, 0]} turn={T > 97.6 ? -0.4 : 0} flip={T > 97.6} />
        <Dog x={140 + Math.min(walk, 0.62) * 820} y={985} s={0.85} expr="meh" wag={0} headDown={T > 97.6 ? 0.3 : 0} look={[1, -0.2]} />
      </Toon>
      <NameTag T={T} at={95.0} x={80} y={90} name="BISCUIT" role="REFUSES" color="#3aa39a" />
      {T > 102.9 && (
        <g transform={`translate(420 380) scale(${pop(T, 102.9)})`}>
          <circle r={190} fill="#0d0f17" stroke={GOLD} strokeWidth={8} />
          <Candle x={0} y={110} s={1} />
          <text y={-120} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={30} fill={GOLD}>
            EXHIBIT A
          </text>
        </g>
      )}
      <Sign T={T} at={100.5} x={1250} y={330} text={"HAS NEVER\nREFUSED ANYTHING"} size={50} rot={3} />
    </Shot>
  );
};

const S17Cat: React.FC<{ T: number }> = ({ T }) => {
  const zoom = T > 107.5 && T < 109.3;
  const stare = T > 109.4;
  return (
    <Shot warm vig={0.5}>
      {!zoom ? (
        <g>
          <Kitchen />
          {stare && <BasementDoor T={T} x={1650} glow={0.6} />}
          <Bowl x={700} y={960} full={1 - r01(T, 109.4, 112)} />
          <Toon>
            <Cat x={stare ? 900 : 860} y={960} s={0.9} eat={!stare && T > 106.6 ? 1 : 0} look={stare ? 1 : 0} flip={stare} />
            {!stare && <Kid x={360} y={1000} s={0.85} expr="neutral" look={[1, 0.4]} rightHand={[170, -330]} />}
          </Toon>
          {stare && (
            <g>
              <path d="M 1000 760 L 1500 700" stroke={GOLD} strokeWidth={5} strokeDasharray="20 14" opacity={0.7} />
              <text x={1180} y={680} fontFamily={mono} fontWeight={800} fontSize={40} fill={GOLD}>
                {`STARING: ${Math.min(60, Math.floor((T - 109.4) * 18))} MIN`}
              </text>
            </g>
          )}
        </g>
      ) : (
        <g>
          <rect width={W} height={H} fill="#5a4a3c" />
          <g transform={`translate(960 540) scale(${2.4 + r01(T, 107.5, 109.3) * 0.2})`}>
            <circle r={120} fill="#f1efe9" {...O} />
            <path d="M -110 -20 Q 0 50 110 -20" stroke={RED} strokeWidth={26} fill="none" />
            <circle cx={0} cy={50} r={46} fill={BRASS} stroke={INK} strokeWidth={5} />
            <text y={62} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={30} fill={INK}>
              SALT
            </text>
          </g>
        </g>
      )}
      <NameTag T={T} at={108.6} x={80} y={90} name="SALT" role="THE CAT" color="#e8e2d2" />
      <Sign T={T} at={112.7} x={500} y={250} text={"CATS DON'T STARE\nAT NOTHING."} size={56} />
      <Sign T={T} at={114.5} x={540} y={430} text="PROBABLY." size={46} fill="#fff3c0" rot={4} />
    </Shot>
  );
};

const S18Knocks: React.FC<{ T: number }> = ({ T }) => {
  const pipes = T > 122.3;
  return (
    <Shot vig={0.75}>
      {!pipes ? (
        <g>
          <Hall dark={0.45} />
          <BasementDoor T={T} x={960} knocks={KNOCK1} glow={0.7} />
          {KNOCK1.map((k, i) =>
            T > k && T < k + 0.7 ? (
              <text key={i} x={1280 + i * 70} y={420 + i * 90} fontFamily={font} fontWeight={900} fontSize={70} fill="#fff" opacity={1 - (T - k) / 0.7}>
                KNOCK
              </text>
            ) : null
          )}
          <Sign T={T} at={115.4} x={330} y={170} text="11:00 PM" size={70} fill="#fff3c0" />
        </g>
      ) : (
        <g>
          <rect width={W} height={H} fill="#22262e" />
          {/* pipe cross-section */}
          <path d="M 0 500 H 700 Q 760 500 760 560 V 900 Q 760 960 820 960 H 1920" stroke="#8a8a92" strokeWidth={70} fill="none" />
          <path d="M 0 500 H 700 Q 760 500 760 560 V 900 Q 760 960 820 960 H 1920" stroke={INK} strokeWidth={80} fill="none" opacity={0.3} />
          {Array.from({ length: 6 }).map((_, i) => {
            const x = ((T - 122.3) * 300 + i * 340) % 2000;
            return <circle key={i} cx={x} cy={500} r={14} fill="#9fd3ff" opacity={0.7} />;
          })}
          <Sign T={T} at={122.4} x={1300} y={300} text={"\"IT'S THE PIPES.\""} size={64} />
          {T > 124.3 && (
            <g transform={`translate(1300 620) scale(${slam(T, 124.3)}) rotate(-4)`}>
              <rect x={-470} y={-80} width={940} height={160} rx={14} fill={RED} {...O} strokeWidth={8} />
              <text y={26} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={66} fill="#fff">
                PIPES DON'T KNOCK IN 3s
              </text>
            </g>
          )}
        </g>
      )}
    </Shot>
  );
};

const S19Phone: React.FC<{ T: number }> = ({ T }) => {
  const ring = T > 127.2 && T < 134.7;
  const scr = T > 128.6 ? "HALE, M." : undefined;
  return (
    <Shot warm vig={0.6}>
      <Kitchen />
      <WallPhone T={T} x={1200} y={400} s={0.9} ring={ring} screen={scr} />
      <Machine T={T} x={600} y={560} rec={T > 133.5} s={1.1} />
      <Toon>
        <Kid x={330} y={1000} s={0.88} expr={T > 131.2 ? "squeeze" : "surprised"} look={[1, -0.4]} turn={0.3} leftHand={T > 132.2 ? [-160, -360] : undefined} />
      </Toon>
      <Sign T={T} at={126.3} x={330} y={140} text="NIGHT 2" size={70} fill="#fff3c0" />
      {T > 131.2 && T < 135.3 && (
        <g transform={`translate(1650 200) scale(${pop(T, 131.2)})`}>
          <circle r={80} fill={GOLD} {...O} />
          <text y={30} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={84} fill={INK}>
            3
          </text>
        </g>
      )}
      <VoiceBox T={T} a={PHONE[0]} b={PHONE[1]} x={1200} y={960} w={760} text="Did you feed Pepper? Good. Whatever you hear tonight... don't open that door." label="ANSWERING MACHINE · HALE, M." tail="none" />
    </Shot>
  );
};

const S20Pepper: React.FC<{ T: number }> = ({ T }) => (
  <Shot vig={0.55}>
    <rect width={W} height={H} fill="#1d1a24" />
    <g transform={`translate(560 540) scale(${pop(T, 142.0)})`}>
      <rect x={-330} y={-150} width={660} height={300} rx={20} fill={PAPER} {...O} strokeWidth={8} />
      <text y={40} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={120} fill={INK}>
        PEPPER?
      </text>
      {T > 143.0 && <path d="M -300 -120 L 300 120 M 300 -120 L -300 120" stroke={RED} strokeWidth={22} strokeLinecap="round" opacity={r01(T, 143, 143.2)} />}
    </g>
    <g transform={`translate(1400 560) scale(${pop(T, 143.0) * 1.4})`}>
      <circle r={120} fill="#f1efe9" {...O} />
      <path d="M -110 -20 Q 0 50 110 -20" stroke={RED} strokeWidth={26} fill="none" />
      <circle cx={0} cy={50} r={46} fill={BRASS} stroke={INK} strokeWidth={5} />
      <text y={62} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={30} fill={INK}>
        SALT
      </text>
    </g>
  </Shot>
);

const S21Search: React.FC<{ T: number }> = ({ T }) => {
  const rooms = ["LIVING ROOM", "BEDROOM", "BATHROOM", "ATTIC", "CLOSET"];
  const counts: [number, string][] = [
    [147.7, "1 BOWL"],
    [148.6, "1 CAT"],
    [149.5, "1 VERY JUDGMENTAL CAT"],
  ];
  return (
    <Shot warm vig={0.5}>
      <rect width={W} height={H} fill="#3a3346" />
      {T < 147.6 &&
        rooms.map((r, i) => {
          const at = 146.2 + i * 0.28;
          return T > at ? (
            <g key={i} transform={`translate(${260 + i * 350} ${540 + (i % 2) * 60}) rotate(${(i % 2 ? 3 : -3)}) scale(${pop(T, at)})`}>
              <rect x={-150} y={-120} width={300} height={240} fill={PAPER} {...O} strokeWidth={6} />
              <text y={-70} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={26} fill={INK}>
                {r}
              </text>
              <text y={40} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={70} fill={RED}>
                ✗
              </text>
            </g>
          ) : null;
        })}
      {T >= 147.6 && (
        <g>
          <Bowl x={420} y={900} full={0.2} />
          <Toon>
            <Cat x={1250} y={940} s={1.25} look={-0.6} judge={r01(T, 149.5, 150)} />
          </Toon>
          {counts.map(([at, l], i) => <Sign key={i} T={T} at={at} x={i === 2 ? 1250 : 420 + i * 400} y={i === 2 ? 220 : 380} text={l} size={i === 2 ? 60 : 56} fill={i === 2 ? "#fff3c0" : PAPER} />)}
        </g>
      )}
      <Sign T={T} at={144.7} out={147.6} x={960} y={160} text="2 CATS?" size={70} />
    </Shot>
  );
};

const S22Hands: React.FC<{ T: number }> = ({ T }) => {
  const cmp = T > 162.9;
  const s = cmp ? 0.75 : 1;
  return (
    <Shot warm vig={0.5}>
      <rect width={W} height={H} fill={cmp ? "#2b2433" : "#5a4a3c"} />
      <g transform={`translate(${cmp ? -420 * r01(T, 162.9, 163.6, OUT) : 0} 0)`}>
        <BirthdayCard T={T} x={960} y={540} s={s * 1.15} rot={3} open={r01(T, 153.0, 153.6)} />
      </g>
      {cmp && (
        <g transform={`translate(${2400 - 1000 * r01(T, 162.9, 163.6, OUT)} 0)`}>
          <RulesNote T={T} x={0} y={540} s={0.85} full rot={-3} />
        </g>
      )}
      {T > 159.8 && !cmp && <Sign T={T} at={159.8} x={960} y={950} text="NEAT · ROUND · CAREFUL" size={48} fill="#d6e4ff" />}
      {T > 164.4 && (
        <g>
          <Sign T={T} at={164.4} x={1300} y={140} text="SHARP · SLANTED" size={46} rot={3} />
          <Sign T={T} at={164.4} x={540} y={140} text="ROUND" size={46} fill="#d6e4ff" />
        </g>
      )}
      {T > 167.8 && (
        <g transform={`translate(960 900) scale(${slam(T, 167.8)}) rotate(-4)`}>
          <rect x={-420} y={-80} width={840} height={160} rx={14} fill={RED} {...O} strokeWidth={8} />
          <text y={28} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={90} fill="#fff">
            DIFFERENT HANDS.
          </text>
        </g>
      )}
      <Sign T={T} at={151.6} x={280} y={140} text="NIGHT 3" size={60} fill="#fff3c0" />
    </Shot>
  );
};

// ═════════════ NIGHT 3 VOICE ═════════════
const S23Basement: React.FC<{ T: number }> = ({ T }) => (
  <Shot vig={0.78}>
    <Hall dark={0.5} />
    <BasementDoor T={T} x={1100} knocks={KNOCK2} glow={0.9} />
    {KNOCK2.map((k, i) =>
      T > k && T < k + 0.7 ? (
        <text key={i} x={1400 + i * 60} y={420 + i * 80} fontFamily={font} fontWeight={900} fontSize={62} fill="#fff" opacity={1 - (T - k) / 0.7}>
          KNOCK
        </text>
      ) : null
    )}
    <Toon>
      <Kid x={420} y={1000} s={0.9} expr={T > 184.1 ? "sad" : "surprised"} look={[1, 0.1]} turn={0.4} />
    </Toon>
    <VoiceBox T={T} a={BASM[0]} b={BASM[1]} x={1100} y={300} w={720} text="Kiddo? Is that you? I fell... the door locked. Please." label="BEHIND THE DOOR" tail="down" muffled />
    <Sign T={T} at={170.5} x={330} y={140} text="NIGHT 3 · 11 PM" size={56} fill="#fff3c0" />
    <Sign T={T} at={184.1} x={560} y={330} text={"NOBODY ELSE\nCALLS YOU KIDDO."} size={52} rot={3} />
  </Shot>
);

const S24Ring: React.FC<{ T: number }> = ({ T }) => {
  const phone = T > 188.1;
  const mins = Math.min(4, (T - 192.1) * 1.2);
  return (
    <Shot vig={0.72}>
      {!phone ? (
        <BoltCU T={T} slide={0.03} hand={r01(T, 186.2, 187.4, OUT)} shake={0.5} />
      ) : (
        <g>
          <Kitchen />
          <WallPhone T={T} x={960} y={420} s={1.0} ring screen="HALE, M." />
          {T > 192.1 && (
            <g transform="translate(1560 260)">
              <rect x={-220} y={-90} width={440} height={180} rx={16} fill="#0d0f17" stroke={RED} strokeWidth={6} />
              <text y={-30} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={28} fill="#ff9a8f">
                RINGING FOR
              </text>
              <text y={50} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={74} fill="#fff">
                {`${Math.floor(mins)}:${String(Math.floor((mins % 1) * 60)).padStart(2, "0")}`}
              </text>
            </g>
          )}
          <Sign T={T} at={194.5} x={520} y={860} text={"AT HER SISTER'S?\nFOR 4 MINUTES?"} size={52} fill="#fff3c0" />
        </g>
      )}
    </Shot>
  );
};

const S25Biscuit: React.FC<{ T: number }> = ({ T }) => {
  const walk = r01(T, 199.5, 205.0);
  const fact = T > 208.6 && T < 216.0;
  return (
    <Shot warm vig={0.6}>
      <Hall dark={0.2} />
      <BasementDoor T={T} x={1500} glow={0.6} />
      <Toon>
        <Dog x={200 + walk * 1000} y={960} s={0.95} expr={T > 206.8 ? "happy" : "neutral"} wag={T > 206.8 ? 4 : 0.5} headDown={T > 205.6 ? 0.8 : 0} look={[1, 0.3]} />
      </Toon>
      {T > 205.6 && (
        <g opacity={0.8}>
          {Array.from({ length: 5 }).map((_, i) => (
            <path key={i} d={`M 1270 ${930 - i * 6} q 30 ${-14 + i * 4} 0 ${-30}`} stroke="#ffe7a8" strokeWidth={4} fill="none" opacity={0.5 + 0.5 * Math.sin(T * 6 + i)} />
          ))}
        </g>
      )}
      {fact && (
        <g transform={`translate(560 330) scale(${pop(T, 208.6)})`}>
          <rect x={-440} y={-170} width={880} height={340} rx={22} fill="#0d0f17" stroke={GOLD} strokeWidth={8} />
          <text y={-80} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={34} fill={GOLD}>
            A DOG'S NOSE VS YOURS
          </text>
          <text y={40} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={96} fill="#fff">
            10,000×
          </text>
          <text y={130} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={60} fill={GOLD}>
            TO 100,000× BETTER
          </text>
        </g>
      )}
      {T > 216.0 && (
        <g transform={`translate(1050 520) scale(${pop(T, 216.0)})`}>
          <path d="M 0 60 C -140 -40 -90 -140 0 -70 C 90 -140 140 -40 0 60 Z" fill={RED} {...O} strokeWidth={7} />
        </g>
      )}
      <Sign T={T} at={198.4} x={300} y={140} text="NIGHT 4" size={60} fill="#fff3c0" />
      <Sign T={T} at={216.0} x={540} y={300} text={"ONLY FOR PEOPLE\nHE LOVES."} size={56} />
    </Shot>
  );
};

const S26NoSleep: React.FC<{ T: number }> = ({ T }) => {
  const school = T > 227.4 && T < 231.2;
  const mom = T > 231.2;
  return (
    <Shot warm={!school} vig={0.6}>
      {!school && !mom && (
        <g>
          <rect width={W} height={H} fill="#1e2236" />
          <rect x={500} y={700} width={1000} height={200} rx={20} fill="#6a5a8a" {...O} />
          <rect x={460} y={600} width={120} height={300} rx={20} fill="#5a4a3a" {...O} />
          <Toon>
            <Kid x={960} y={1000} s={0.9} expr="sad" tired={0.8} look={[0.6, -0.5]} pose="sit" />
          </Toon>
          {[223.3, 225.6].map((at, i) => <Sign key={i} T={T} at={at} x={500 + i * 900} y={250} text={i ? "KNOCK?" : "STEP?"} size={60} rot={i ? 4 : -4} />)}
          <text x={1600} y={160} fontFamily={mono} fontWeight={800} fontSize={60} fill="#ff9a8f">
            {`3:${String(10 + Math.floor((T - 221.9) * 4)).padStart(2, "0")} AM`}
          </text>
        </g>
      )}
      {school && (
        <g>
          <rect width={W} height={H} fill="#3a5a48" />
          <rect x={200} y={120} width={1520} height={420} fill="#22342a" {...O} strokeWidth={12} />
          <text x={960} y={360} textAnchor="middle" fontFamily={hand} fontSize={110} fill="#e8eef0">
            7x + 3 = 24
          </text>
          <rect x={560} y={800} width={800} height={60} fill="#8a6a4c" {...O} />
          <Toon>
            <Kid x={960} y={1000} s={0.85} expr="soft" eyesShut tired={1} look={[0, 0.6]} headTilt={18} />
          </Toon>
          <g transform={`translate(1450 640) scale(${pop(T, 228.4)})`}>
            <circle cx={-170} cy={90} r={20} fill="#fff" opacity={0.8} />
            <circle cx={-120} cy={40} r={30} fill="#fff" opacity={0.8} />
            <ellipse rx={200} ry={120} fill="#fff" {...O} strokeWidth={5} />
            <rect x={-130} y={-30} width={260} height={60} rx={20} fill={BRASS} stroke={INK} strokeWidth={5} />
          </g>
        </g>
      )}
      {mom && (
        <g>
          <Kitchen fridgeCard={false} night={false} />
          <Toon>
            <Person who="mom" x={1300} y={1000} s={0.95} expr="curious" flip look={[-1, 0]} talk={T > 231.2 && T < 232.9} />
            <Kid x={620} y={1010} s={0.88} expr={T > 234.1 ? "sad" : "happy"} tired={0.7} look={[1, -0.1]} talk={T > 233.0 && T < 233.6} />
          </Toon>
          <Sign T={T} at={233.0} x={620} y={260} text={'"YES."'} size={70} />
          <Sign T={T} at={234.1} x={620} y={420} text="(NOT OKAY)" size={44} fill="#fff3c0" rot={4} />
        </g>
      )}
    </Shot>
  );
};

const S27Dilemma: React.FC<{ T: number }> = ({ T }) => {
  const a = pop(T, 235.0);
  const b = pop(T, 239.8);
  return (
    <Shot vig={0.6}>
      <rect width={W} height={H} fill="#0b0d16" />
      <g transform={`translate(500 540) scale(${a})`}>
        <rect x={-400} y={-300} width={800} height={600} rx={30} fill="#2a1416" stroke={RED} strokeWidth={8} />
        <text y={-180} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={40} fill="#ff9a8f">
          OPEN IT · AND YOU'RE WRONG
        </text>
        <BasementDoor T={T} x={0} glow={0.4} open={0.6} />
      </g>
      <g transform={`translate(1420 540) scale(${b})`}>
        <rect x={-400} y={-300} width={800} height={600} rx={30} fill="#141a2a" stroke="#9fd3ff" strokeWidth={8} />
        <text y={-180} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={40} fill="#9fd3ff">
          DON'T · AND YOU'RE RIGHT
        </text>
        <text y={80} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={200} fill="#fff" opacity={0.85}>
          ...
        </text>
      </g>
      <Sign T={T} at={242.3} x={960} y={950} text="YOU DON'T FINISH THE THOUGHT." size={46} fill="#fff3c0" />
    </Shot>
  );
};

// ═════════════ TWIST ═════════════
const S28Gary: React.FC<{ T: number }> = ({ T }) => {
  const arrive = r01(T, 245.0, 247.4, OUT);
  const out = T > 247.7;
  return (
    <Shot vig={0.6}>
      <rect width={W} height={H} fill="#18203a" />
      <rect y={900} width={W} height={180} fill="#c9d2e0" />
      <HaleHouse x={1500} s={0.75} lit={1} />
      <Truck x={2400 - 1700 * arrive} y={990} s={0.95} lights={T < 249 ? 1 : 0.3} />
      <Snow T={T} />
      <Toon>
        {out && <Person who="gary" x={900 + r01(T, 247.7, 249.5) * 160} y={1000} s={0.98} expr="happy" look={[-1, 0]} flip talk={inC(T, GARY1)} rightHand={inC(T, GARY1) ? [-160, -540] : undefined} pose={T < 249.5 ? "walk" : "stand"} />}
        <Kid x={300} y={1010} s={0.85} expr="curious" look={[1, 0]} />
      </Toon>
      <NameTag T={T} at={GARY1[0] + 1.6} x={80} y={90} name="GARY" role="SAYS HE'S THE NEPHEW" color="#ff9a8f" />
      <Sign T={T} at={248.4} out={GARY1[0]} x={1200} y={170} text="MUDDY BOOTS." size={56} rot={3} />
      <VoiceBox T={T} a={GARY1[0]} b={GARY1[1]} x={1060} y={430} w={700} text="Hey! You must be the cat kid. I'm Gary. Margaret's nephew. Just dropping off some... paperwork." label="GARY" tail="down" />
      <Sign T={T} at={243.9} x={300} y={260} text="NIGHT 5" size={60} fill="#fff3c0" />
    </Shot>
  );
};

const S29Sale: React.FC<{ T: number }> = ({ T }) => (
  <Shot vig={0.6}>
    <rect width={W} height={H} fill="#18203a" />
    <rect y={960} width={W} height={120} fill="#c9d2e0" />
    <HaleHouse x={960} s={1.0} lit={1} sale={pop(T, 261.0)} />
    <Snow T={T} />
    <Toon>
      <Person who="gary" x={1480} y={1010} s={0.92} expr={inC(T, GARY2) ? "sad" : "happy"} look={[-1, 0]} flip talk={inC(T, GARY2)} />
    </Toon>
    <VoiceBox T={T} a={GARY2[0]} b={GARY2[1]} x={1360} y={360} w={620} text="She's moving into a home. Didn't she tell you? Memory's going. Sad, really." label="GARY" tail="down" />
    {T > 261.5 && (
      <g transform={`translate(420 300) scale(${slam(T, 261.5)}) rotate(-5)`}>
        <rect x={-260} y={-80} width={520} height={160} rx={10} fill="#fff" {...O} strokeWidth={8} />
        <text y={34} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={96} fill={RED}>
          FOR SALE
        </text>
      </g>
    )}
  </Shot>
);

const S30Boot: React.FC<{ T: number }> = ({ T }) => {
  const match = T > 277.3;
  return (
    <Shot vig={0.7}>
      {!match ? (
        <g>
          <Hall dark={0.35} />
          <BasementDoor T={T} x={1000} glow={0.7} />
          <rect x={600} y={940} width={800} height={140} fill="#3a2a1e" />
          {T > 274.3 && <BootPrint x={1000} y={1010} s={0.6} rot={80} op={r01(T, 274.3, 274.8)} />}
          {T > 274.3 && <circle cx={1000} cy={1010} r={150} fill="none" stroke={GOLD} strokeWidth={8} strokeDasharray="22 14" opacity={r01(T, 274.3, 274.8)} />}
          <Sign T={T} at={275.7} x={420} y={260} text="BIG." size={70} />
          <Sign T={T} at={276.4} x={420} y={420} text="A MAN'S." size={70} fill="#fff3c0" />
        </g>
      ) : (
        <g>
          <rect width={W} height={H} fill="#1d1a24" />
          <g transform={`translate(520 540) scale(${pop(T, 277.3)})`}>
            <rect x={-320} y={-260} width={640} height={520} rx={20} fill="#3a2a1e" stroke={GOLD} strokeWidth={6} />
            <BootPrint x={0} y={0} s={1.4} rot={10} />
            <text y={230} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={32} fill={GOLD}>
              THE STAIRS
            </text>
          </g>
          <g transform={`translate(1400 540) scale(${pop(T, 277.9)})`}>
            <rect x={-320} y={-260} width={640} height={520} rx={20} fill="#18203a" stroke={GOLD} strokeWidth={6} />
            <Truck x={60} y={120} s={0.75} />
            <text y={230} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={32} fill={GOLD}>
              GARY'S TRUCK
            </text>
          </g>
          {T > 278.6 && (
            <g transform={`translate(960 540) scale(${slam(T, 278.6)})`}>
              <circle r={90} fill={RED} {...O} strokeWidth={8} />
              <text y={30} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={84} fill="#fff">
                =
              </text>
            </g>
          )}
        </g>
      )}
    </Shot>
  );
};

const S31Board: React.FC<{ T: number }> = ({ T }) => {
  const clues: [number, number, number, string][] = [
    [281.3, 380, 330, "THE NOTE:\nSOMEONE ELSE'S\nHANDWRITING"],
    [283.2, 1540, 330, "THE CALLS:\nWRONG CAT\nNAME"],
    [285.1, 380, 780, "VOICE-CHANGER\nAPP: ~$4"],
    [287.6, 1540, 780, "KEEP THE DOOR\nSHUT... SO THE\nHOUSE SELLS"],
  ];
  return (
    <Shot warm vig={0.55}>
      <rect width={W} height={H} fill="#7a5a3a" />
      {Array.from({ length: 80 }).map((_, i) => (
        <circle key={i} cx={rnd(i) * W} cy={rnd(i + 30) * H} r={3} fill="#5a3e24" />
      ))}
      {clues.map(([at, x, y], i) => (T > at + 0.3 ? <path key={i} d={`M ${x} ${y} L 960 560`} stroke={RED} strokeWidth={6} opacity={r01(T, at + 0.3, at + 0.6)} /> : null))}
      <g transform={`translate(960 560) scale(${pop(T, 279.6)})`}>
        <rect x={-200} y={-140} width={400} height={280} fill="#f4ead5" {...O} strokeWidth={6} />
        <text y={-40} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={58} fill={INK}>
          GARY
        </text>
        <text y={40} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={30} fill={BRICK}>
          "NEPHEW"
        </text>
        <circle cx={0} cy={-150} r={16} fill={RED} stroke={INK} strokeWidth={4} />
      </g>
      {clues.map(([at, x, y, t], i) =>
        T > at ? (
          <g key={i} transform={`translate(${x} ${y}) rotate(${i % 2 ? 3 : -3}) scale(${pop(T, at)})`}>
            <rect x={-260} y={-130} width={520} height={260} fill={PAPER} {...O} strokeWidth={6} />
            <circle cx={0} cy={-130} r={16} fill={RED} stroke={INK} strokeWidth={4} />
            {t.split("\n").map((l, j) => (
              <text key={j} y={-40 + j * 62} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={46} fill={INK}>
                {l}
              </text>
            ))}
          </g>
        ) : null
      )}
    </Shot>
  );
};

const S32Below: React.FC<{ T: number }> = ({ T }) => {
  const forYou = T > 299.4;
  return (
    <Shot vig={0.6}>
      {!forYou ? (
        <g>
          <rect width={W} height={H} fill="#141a2e" />
          {/* house cross-section */}
          <rect x={360} y={120} width={1200} height={460} fill="#4a3a30" {...O} strokeWidth={9} />
          <rect x={360} y={580} width={1200} height={30} fill="#7a5a3a" {...O} strokeWidth={6} />
          <rect x={360} y={610} width={1200} height={400} fill="#1e1a16" {...O} strokeWidth={9} />
          <Toon>
            <Kid x={700} y={580} s={0.55} expr="sad" look={[0, 0.8]} />
            <Dog x={900} y={580} s={0.5} expr="sad" wag={0} />
            {T > 293.9 && <Person who="hale" x={1200} y={1000} s={0.5} pose="sit" expr="sad" look={[0, -0.8]} />}
          </Toon>
          {T > 293.9 && (
            <g opacity={r01(T, 293.9, 294.5)}>
              <path d="M 1000 600 V 980" stroke={GOLD} strokeWidth={6} />
              <path d="M 985 600 H 1015 M 985 980 H 1015" stroke={GOLD} strokeWidth={6} />
              <text x={1030} y={800} fontFamily={mono} fontWeight={800} fontSize={48} fill={GOLD}>
                10 FT
              </text>
              <text x={1640} y={800} fontFamily={mono} fontWeight={800} fontSize={36} fill="#fff" textAnchor="middle">
                5 NIGHTS
              </text>
            </g>
          )}
          <Sign T={T} at={291.3} x={960} y={70} text="SHE NEVER LEFT." size={56} fill="#fff3c0" />
        </g>
      ) : (
        <g>
          <rect width={W} height={H} fill="#2b2433" />
          <RulesNote T={T} x={960} y={560} s={1.0} full rot={-2} />
          <g transform={`translate(960 560) scale(${slam(T, 299.6)}) rotate(-6)`}>
            <rect x={-500} y={-90} width={1000} height={180} rx={14} fill={RED} {...O} strokeWidth={8} />
            <text y={32} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={84} fill="#fff">
              WRITTEN FOR YOU.
            </text>
          </g>
        </g>
      )}
    </Shot>
  );
};

// ═════════════ PAYOFF ═════════════
const S33Ruthie: React.FC<{ T: number }> = ({ T }) => {
  const split = T > RUTH[0] - 0.3;
  return (
    <Shot warm vig={0.55}>
      <Kitchen />
      {!split && <BirthdayCard T={T} x={1100} y={560} s={0.9} rot={3} />}
      {!split && T > 302.0 && <circle cx={1010} cy={750} r={120} fill="none" stroke={GOLD} strokeWidth={8} strokeDasharray="20 12" />}
      <Toon>
        <Kid x={split ? 480 : 380} y={1000} s={0.88} expr="curious" look={[1, -0.3]} leftHand={[-140, -560]} />
      </Toon>
      {split && (
        <g transform={`translate(${2400 - 1000 * r01(T, RUTH[0] - 0.3, RUTH[0] + 0.2, OUT)} 0)`}>
          <rect x={-40} y={0} width={1000} height={H} fill="#d6c8e8" {...O} strokeWidth={10} />
          <rect x={-40} y={780} width={1000} height={300} fill="#8a6a9a" />
          <Toon>
            <Person who="ruthie" x={420} y={1000} s={0.95} expr={T > RUTH[0] + 3.6 ? "sad" : "curious"} look={[-1, 0]} flip talk={inC(T, RUTH)} leftHand={[140, -560]} />
          </Toon>
          <NameTag T={T} at={RUTH[0] + 0.3} x={40} y={240} name="RUTHIE" role="THE SISTER" color="#c9a7e8" />
        </g>
      )}
      <VoiceBox T={T} a={RUTH[0]} b={RUTH[1]} x={1300} y={540} w={660} text="Margaret? She was supposed to be here Saturday. She never showed. Gary said she changed her mind." label="RUTHIE · ON THE PHONE" tail="none" />
    </Shot>
  );
};

const S34Call: React.FC<{ T: number }> = ({ T }) => (
  <Shot warm vig={0.55}>
    <Kitchen />
    <WallPhone T={T} x={1200} y={420} s={0.9} lift={r01(T, 313.4, 314.0)} screen={T > 315.8 ? "9-1-1" : undefined} />
    <Toon>
      <Kid x={700} y={1000} s={0.9} expr="squeeze" look={[1, -0.4]} rightHand={[300, -560]} />
    </Toon>
    {T > 314.2 && (
      <g transform={`translate(420 250) scale(${slam(T, 314.2)}) rotate(-5)`}>
        <rect x={-300} y={-70} width={600} height={140} rx={12} fill={RED} {...O} strokeWidth={8} />
        <text y={24} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={60} fill="#fff">
          RULE 3: BROKEN
        </text>
      </g>
    )}
    {T > 315.8 && (
      <g transform={`translate(1600 860) scale(${pop(T, 315.8)})`}>
        <rect x={-200} y={-80} width={400} height={160} rx={16} fill="#0d0f17" stroke={GOLD} strokeWidth={6} />
        <text y={28} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={80} fill={GOLD}>
          911
        </text>
      </g>
    )}
  </Shot>
);

const S35Open: React.FC<{ T: number }> = ({ T }) => {
  const cu = T > 320.4;
  return (
    <Shot vig={0.72}>
      {!cu ? (
        <g>
          <Hall dark={0.35} />
          <BasementDoor T={T} x={1200} glow={0.8} />
          <Toon>
            <Kid x={500 + r01(T, 317.5, 319.4) * 380} y={1000} s={0.9} pose={T < 319.4 ? "walk" : "stand"} expr="squeeze" look={[1, 0]} />
          </Toon>
          {T > 318.6 && (
            <g transform={`translate(560 230) scale(${slam(T, 318.6)}) rotate(-5)`}>
              <rect x={-300} y={-70} width={600} height={140} rx={12} fill={RED} {...O} strokeWidth={8} />
              <text y={24} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={60} fill="#fff">
                RULE 2: BROKEN
              </text>
            </g>
          )}
        </g>
      ) : (
        <g>
          <BoltCU T={T} slide={T < 322.9 ? 0.05 * r01(T, 320.6, 322.8) : 0.05 + 0.95 * r01(T, 322.9, 323.3, OUT)} hand={1} shake={T < 322.9 ? 1 : 0} />
          {T > 322.9 && T < 323.6 && <rect width={W} height={H} fill="#fff" opacity={0.35 * (1 - (T - 322.9) / 0.7)} />}
          <Sign T={T} at={321.0} x={420} y={180} text="STIFF." size={60} />
          <Sign T={T} at={322.0} x={420} y={330} text="COLD." size={60} fill="#d6e4ff" />
        </g>
      )}
    </Shot>
  );
};

const S36Found: React.FC<{ T: number }> = ({ T }) => {
  const down = r01(T, 324.6, 329.6);
  return (
    <Shot warm vig={0.7}>
      <rect width={W} height={H} fill="#1e1812" />
      <g transform={`translate(0 ${-down * 140})`}>
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={i} x={120 + i * 90} y={200 + i * 90} width={500} height={30} fill="#5a4030" {...O} strokeWidth={5} />
        ))}
        <rect y={1010} width={W} height={300} fill="#3a3028" />
        <ellipse cx={1300} cy={900} rx={500} ry={300} fill="#ffcf7a" opacity={0.12} />
        <Toon>
          <Person who="hale" x={1320} y={1050} s={0.95} pose="sit" expr={T > HALE3[0] ? "happy" : "soft"} look={[-1, -0.4]} talk={inC(T, HALE3)} />
        </Toon>
        <path d="M 1080 900 Q 1320 760 1560 900 L 1580 1060 H 1060 Z" fill="#3b6aa0" {...O} strokeWidth={6} opacity={0.95} />
        {Array.from({ length: 5 }).map((_, i) => (
          <path key={i} d={`M ${1100 + i * 100} 900 V 1050`} stroke="#2a4a78" strokeWidth={8} />
        ))}
        <g transform="translate(1700 1020)">
          <rect x={-30} y={-120} width={60} height={120} rx={10} fill="#9fd3ff" {...O} strokeWidth={5} opacity={0.9} />
          <rect x={60} y={-80} width={140} height={80} fill="#e0b060" {...O} strokeWidth={5} />
          <text x={130} y={-30} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={20} fill={INK}>
            CRACKERS
          </text>
        </g>
      </g>
      <VoiceBox T={T} a={HALE3[0]} b={HALE3[1]} x={1320} y={380} w={640} text="Oh, kiddo. I knew you'd read the handwriting." label="MRS. HALE" tail="down" />
    </Shot>
  );
};

const S37Reunion: React.FC<{ T: number }> = ({ T }) => (
  <Shot warm vig={0.55}>
    <rect width={W} height={H} fill="#2a2018" />
    <rect y={960} width={W} height={120} fill="#3a3028" />
    <ellipse cx={960} cy={700} rx={700} ry={400} fill="#ffcf7a" opacity={0.12} />
    <Toon>
      <Person who="hale" x={900} y={1000} s={0.95} pose="sit" expr="happy" look={[1, -0.2]} />
      <Dog x={1250 - r01(T, 335.4, 336.6, OUT) * 120} y={980} s={0.95} expr="excited" wag={5} flip look={[-1, -0.3]} />
      {T > 340.1 && <Cat x={1060 - (1 - r01(T, 340.1, 342.0, OUT)) * 1200} y={T > 342 ? 860 : 960} s={0.55} />}
      <Kid x={360} y={1010} s={0.85} expr="happy" look={[1, 0]} />
    </Toon>
    {T > 336.9 && T < 339.5 && (
      <text x={1060} y={420} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={70} fill="#fff" opacity={0.9} transform={`rotate(-6 1060 420)`}>
        *SLURP*
      </text>
    )}
    <Sign T={T} at={344.7} x={1500} y={220} text="CATS." size={80} fill="#fff3c0" rot={4} />
  </Shot>
);

// ═════════════ FINAL HOOK ═════════════
const S38Sirens: React.FC<{ T: number }> = ({ T }) => {
  const truck = T > 348.7;
  return (
    <Shot vig={0.6}>
      <rect width={W} height={H} fill="#141a2e" />
      <rect y={900} width={W} height={180} fill="#c9d2e0" />
      {!truck ? <HaleHouse x={960} s={0.95} lit={1} sale={1} police={1} T={T} /> : <Truck x={960} y={990} s={1.3} lights={0} />}
      {truck && T > 351.6 && (
        <g transform={`translate(760 520) scale(${slam(T, 351.6)}) rotate(-4)`}>
          <rect x={-200} y={-70} width={400} height={140} rx={12} fill={RED} {...O} strokeWidth={8} />
          <text y={24} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={70} fill="#fff">
            EMPTY.
          </text>
        </g>
      )}
      <Snow T={T} />
      <PoliceWash T={T} />
    </Shot>
  );
};

const S39Final: React.FC<{ T: number }> = ({ T }) => {
  const ring = T > 354.5 && T < GARY3[0];
  return (
    <Shot warm vig={0.7}>
      <Kitchen />
      <WallPhone T={T} x={1350} y={420} s={0.9} ring={ring} screen={T > 356.1 ? "HALE, M." : undefined} />
      <Machine T={T} x={1350} y={860} rec={T > GARY3[0] - 0.2} s={0.9} />
      <Toon>
        <Kid x={360} y={1000} s={0.85} expr={T > GARY3[0] ? "sad" : "surprised"} look={[1, -0.3]} />
        <Person who="hale" x={740} y={1000} s={0.9} expr={T > 357.7 ? "surprised" : "soft"} look={[1, -0.4]} />
      </Toon>
      <PoliceWash T={T} k={0.5} />
      <Sign T={T} at={357.7} x={560} y={200} text={"MRS. HALE IS\nRIGHT HERE."} size={50} fill="#fff3c0" />
      <VoiceBox T={T} a={GARY3[0]} b={GARY3[1]} x={1300} y={300} w={720} text="You broke the rules, kid. Now I've got a few of my own." label="HALE, M. · NOT HALE" tail="none" color="#ffd6d0" />
    </Shot>
  );
};

const Choice: React.FC<{ T: number }> = ({ T }) => {
  const a = pop(T, 367.0);
  const b = pop(T, 370.9);
  const pulse = 1 + 0.025 * Math.sin(T * 6);
  const Card = ({ x, s, color, letter, l1, l2, sub }: { x: number; s: number; color: string; letter: string; l1: string; l2: string; sub: string }) => (
    <g transform={`translate(${x} 500) scale(${s * pulse})`}>
      <rect x={-420} y={-300} width={840} height={600} rx={40} fill={INK} transform="translate(14 16)" />
      <rect x={-420} y={-300} width={840} height={600} rx={40} fill={color} {...O} strokeWidth={10} />
      <circle cx={-300} cy={-180} r={80} fill="#fff" {...O} />
      <text x={-300} y={-148} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={100} fill={color}>
        {letter}
      </text>
      <text x={40} y={-80} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={72} fill="#fff" stroke={INK} strokeWidth={12} paintOrder="stroke">
        {l1}
      </text>
      <text x={0} y={50} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={84} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">
        {l2}
      </text>
      <text x={0} y={200} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={36} fill="#fff">
        {sub}
      </text>
    </g>
  );
  return (
    <Shot vig={0.5}>
      <rect width={W} height={H} fill="#0b0d16" />
      <Sign T={T} at={365.4} x={960} y={80} text="YOUR CHOICE" size={56} fill="#fff3c0" />
      <Card x={490} s={a} color={RED} letter="A" l1="PICK UP &" l2="KEEP HIM TALKING" sub="SO POLICE CAN TRACE IT" />
      <Card x={1430} s={b} color={GREEN} letter="B" l1="UNPLUG IT &" l2="LOCK EVERY DOOR" sub="STAY WITH MRS. HALE" />
      {T > 376.0 && (
        <g transform={`translate(960 500) scale(${slam(T, 376.0)}) rotate(-4)`}>
          <rect x={-170} y={-70} width={340} height={140} rx={16} fill={GOLD} {...O} strokeWidth={9} />
          <text y={40} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={100} fill={INK}>
            VOTE
          </text>
        </g>
      )}
      {T > 377.5 && (
        <g transform={`translate(0 ${(1 - r01(T, 377.5, 377.9, OUT)) * 300})`}>
          <rect y={880} width={W} height={200} fill={GOLD} />
          <text x={960} y={960} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={56} fill={INK}>
            THE THREE RULES · PART 2
          </text>
          <text x={960} y={1035} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={40} fill={BRICK}>
            COMMENT A OR B · MOST VOTES DECIDE
          </text>
        </g>
      )}
    </Shot>
  );
};

const SCENES: [number, React.FC<{ T: number }>][] = [
  [0, C1Bolt],
  [8.1, C2Voice],
  [11.6, C3Ring],
  [13.9, C4Wag],
  [16.3, C5Earlier],
  [18.4, S6Hale],
  [25.3, S7Scarf],
  [29.5, S8Doorstep],
  [39.5, S9Math],
  [45.7, S10Keys],
  [52.0, S11Title],
  [60.7, S12Note],
  [75.0, S13Simple],
  [78.8, S14OldHouse],
  [84.6, S15Boards],
  [94.6, S16Porch],
  [104.5, S17Cat],
  [115.3, S18Knocks],
  [126.2, S19Phone],
  [141.9, S20Pepper],
  [144.6, S21Search],
  [151.5, S22Hands],
  [170.4, S23Basement],
  [186.1, S24Ring],
  [198.3, S25Biscuit],
  [221.8, S26NoSleep],
  [234.8, S27Dilemma],
  [243.8, S28Gary],
  [259.4, S29Sale],
  [268.6, S30Boot],
  [279.5, S31Board],
  [291.2, S32Below],
  [300.7, S33Ruthie],
  [312.3, S34Call],
  [317.4, S35Open],
  [324.5, S36Found],
  [335.3, S37Reunion],
  [345.7, S38Sirens],
  [352.5, S39Final],
  [365.3, Choice],
];

// ── HUD ─────────────────────────────────────────────────────────────────────
const NIGHTS: [number, string, string][] = [
  [18.4, "DAY 0", "4:30 PM"],
  [60.7, "NIGHT 1", "7:45 PM"],
  [104.5, "NIGHT 1", "8:00 PM"],
  [115.3, "NIGHT 1", "11:00 PM"],
  [126.2, "NIGHT 2", "9:12 PM"],
  [151.5, "NIGHT 3", "7:30 PM"],
  [170.4, "NIGHT 3", "11:00 PM"],
  [192.1, "NIGHT 3", "11:04 PM"],
  [198.3, "NIGHT 4", "8:00 PM"],
  [221.8, "NIGHT 4", "3:10 AM"],
  [227.4, "DAY 5", "10:20 AM"],
  [243.8, "NIGHT 5", "11:40 PM"],
  [279.5, "NIGHT 5", "1:15 AM"],
  [300.7, "NIGHT 5", "2:51 AM"],
  [312.3, "NIGHT 5", "2:56 AM"],
  [317.4, "NIGHT 5", "3:00 AM"],
  [345.7, "NIGHT 5", "3:09 AM"],
];
const Hud: React.FC<{ T: number }> = ({ T }) => {
  if (T < 18.4 || (T >= 52.0 && T < 60.7) || T >= 365.3) return null;
  const [t0, night, clock] = [...NIGHTS].reverse().find(([t]) => T >= t)!;
  const broken = T > 314.2 ? (T > 318.6 ? 2 : 1) : 0;
  const bump = Math.exp(-(T - t0) * 5);
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <g transform={`translate(1560 28) scale(${0.78 * (1 + 0.08 * bump)})`}>
        <rect x={6} y={8} width={420} height={128} rx={12} fill="#000" opacity={0.65} />
        <rect width={420} height={128} rx={12} fill="#14110f" stroke={GOLD} strokeWidth={5} />
        <text x={20} y={46} fontFamily={font} fontWeight={900} fontSize={34} letterSpacing={2} fill={GOLD}>
          {night}
          <tspan fill="#7fc49a"> · $500</tspan>
        </text>
        <text x={20} y={108} fontFamily={mono} fontWeight={800} fontSize={52} fill="#fff">
          {clock}
        </text>
      </g>
      <g transform="translate(1560 150) scale(0.78)">
        <rect x={6} y={8} width={420} height={70} rx={10} fill="#000" opacity={0.65} />
        <rect width={420} height={70} rx={10} fill="#14110f" stroke={broken ? RED : "#3b4256"} strokeWidth={4} />
        <text x={20} y={47} fontFamily={mono} fontWeight={800} fontSize={30} fill={broken ? "#ff9a8f" : "#cfe6ff"}>
          RULES BROKEN: {broken}/3
        </text>
      </g>
    </svg>
  );
};

// captions (narrator words only): hidden on the title, the note and the A/B cards
const HIDE: [number, number][] = [
  [52.0, 60.7],
  [63.0, 75.0],
  [365.3, 999],
];
const GROUPS: number[][] = (() => {
  const groups: number[][] = [];
  let g: number[] = [];
  WORDS10.forEach(([w], i) => {
    if (w.startsWith("[")) {
      if (g.length) groups.push(g);
      g = [];
      return;
    }
    g.push(i);
    if (g.length >= 4 || /[.?!,:…"]$/.test(w)) {
      groups.push(g);
      g = [];
    }
  });
  if (g.length) groups.push(g);
  return groups;
})();
const Captions: React.FC<{ T: number }> = ({ T }) => {
  if (HIDE.some(([a, b]) => T >= a && T < b)) return null;
  const gi = GROUPS.findIndex((gr, i) => T >= WORDS10[gr[0]][1] - 0.05 && (i + 1 >= GROUPS.length || T < WORDS10[GROUPS[i + 1][0]][1] - 0.05));
  if (gi < 0) return null;
  const gr = GROUPS[gi];
  if (T > WORDS10[gr[gr.length - 1]][2] + 0.5) return null;
  const p = interpolate((T - WORDS10[gr[0]][1]) * 30, [0, 5], [0.9, 1], { ...C, easing: BACK });
  return (
    <div style={{ position: "absolute", left: 160, right: 160, top: 968, textAlign: "center", transform: `scale(${p})` }}>
      {gr.map((i) => {
        const [w, s0] = WORDS10[i];
        const next = WORDS10[i + 1]?.[1] ?? 999;
        const on = T >= s0 - 0.03;
        const cur = on && T < next - 0.03;
        return (
          <span
            key={i}
            style={{
              fontFamily: font,
              fontWeight: 900,
              fontSize: 58,
              lineHeight: 1.1,
              color: cur ? GOLD : on ? "#fff" : "rgba(255,255,255,0.4)",
              WebkitTextStroke: `11px ${INK}`,
              paintOrder: "stroke fill",
              marginRight: 16,
              textTransform: "uppercase",
              display: "inline-block",
            }}
          >
            {w.replace(/["“”]/g, "")}
          </span>
        );
      })}
    </div>
  );
};

export const ThreeRules10: React.FC = () => {
  const T = useT() / 30;
  let si = 0;
  SCENES.forEach(([t], i) => {
    if (T >= t) si = i;
  });
  const [t0, Scene] = SCENES[si];
  const flash = Math.max(0, 1 - (T - t0) / 0.12) * (si > 0 ? 1 : 0);
  const fadeEnd = r01(T, TOTAL10 + 0.4, TOTAL10 + HOLD);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <PrintDefs />
      <Scene T={T} />
      {flash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: flash * 0.35 }} />}
      <Hud T={T} />
      <Captions T={T} />
      {fadeEnd > 0 && <AbsoluteFill style={{ background: "#000", opacity: fadeEnd }} />}
    </AbsoluteFill>
  );
};
// keep imports used
void H;
void hand;
void MyHand;
void rnd;

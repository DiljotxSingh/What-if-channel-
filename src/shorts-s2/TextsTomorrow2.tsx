import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { Kid, INK } from "../demo/Kid";
import { useT } from "../full/time";
import { BACK, C, OUT } from "../ep05/motion";
import { PrintDefs, Toon, GOLD, BRICK } from "../style2/fastkit";
import { Shot, Sign, NameTag, r01, pop, slam, rnd } from "../shorts-s1/LastGuard1";
import { ChatPhone, SmallPhone, wrap } from "./TextsTomorrow1";
import { TOTAL2B, WORDS2B } from "./words2";

// Shorts Series 2 "Texts From Tomorrow" — Part 2 of 7 (Option A won: GET ON THE BUS).
// Script: episodes/shorts-s2-texts/part2-script.md. Voice: public/s2/p2-*.wav (narrator, Me·Tomorrow, Me·The Day After, Sam),
// mixed outside Remotion (scripts/make_audio_s2p2.py + scripts/mix_s2p2.sh). Picture only. 1080×1920, 60 fps, Style 3.
export const FPS_S2P2 = 60;
const HOLD = 1.6;
export const S2P2_FRAMES = Math.round((TOTAL2B + HOLD) * FPS_S2P2);

const W = 1080;
const H = 1920;
const font = "Inter Display, Inter, sans-serif";
const mono = "JetBrains Mono, monospace";
const RED = "#e0483a";
const GREEN = "#3fc36f";
const BLUE = "#3d8bff";
const BUSY = "#f2c94c";
const O = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const };

const TM1: [number, number] = [13.25, 16.64];
const DA1: [number, number] = [20.44, 26.18];
const SAM1: [number, number] = [36.58, 38.68];
const TM2: [number, number] = [59.15, 60.87];
const DA2: [number, number] = [63.65, 65.34];
const SAM2: [number, number] = [69.19, 74.03];
const typed = (T: number, [a, b]: [number, number], text: string) => text.slice(0, Math.floor(text.length * r01(T, a, b - 0.2, (t) => t)));

const TM1T = "I told you not to get on. Why didn't you listen?";
const DA1T = "Good. Now listen. 7th stop. Maple Street. Do NOT let Sam get off.";
const TM2T = "You don't know what you just did.";
const DA2T = "Don't let Sam see this phone.";

// Sam: same Kid rig, sunshine outfit (as in Part 1's photo, the friend on the right)
export const Sam: React.FC<{ x: number; y: number; s?: number; expr?: any; look?: [number, number]; talk?: boolean; pose?: "stand" | "sit"; flip?: boolean }> = ({ x, y, s = 1, expr = "happy", look = [-0.6, 0], talk, pose = "stand", flip = true }) => (
  <Kid x={x} y={y} s={s} expr={expr} look={look} talk={talk} pose={pose} outfit="sunshine" flip={flip} blinkSeed={3} />
);

// ── bus interior ────────────────────────────────────────────────────────────
export const BusInside: React.FC<{ T: number; speed: number; stopSign?: string; signX?: number; flash?: number }> = ({ T, speed, stopSign, signX = -999, flash = 0 }) => (
  <g>
    <rect width={W} height={H} fill="#cfd6de" />
    {/* window band with the street passing */}
    <rect x={0} y={330} width={W} height={560} fill="#9cc4e8" />
    {Array.from({ length: 8 }).map((_, i) => {
      const x = ((i * 260 - T * speed * 300) % 2080 + 2080) % 2080 - 300;
      return (
        <g key={i}>
          <rect x={x} y={460 + (i % 3) * 30} width={200} height={430} fill={["#c98b6b", "#8aa3b8", "#b5a07a"][i % 3]} stroke={INK} strokeWidth={4} />
          <rect x={x + 30} y={520 + (i % 3) * 30} width={50} height={60} fill="#e8f2ff" stroke={INK} strokeWidth={3} />
          <rect x={x + 120} y={520 + (i % 3) * 30} width={50} height={60} fill="#e8f2ff" stroke={INK} strokeWidth={3} />
        </g>
      );
    })}
    {stopSign && (
      <g transform={`translate(${signX} 640)`}>
        <rect x={-6} y={0} width={12} height={250} fill="#555" />
        <rect x={-150} y={-60} width={300} height={90} rx={10} fill="#1f7a4a" stroke={INK} strokeWidth={6} />
        <text y={2} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={46} fill="#fff">
          {stopSign}
        </text>
      </g>
    )}
    {flash > 0 && <rect x={0} y={330} width={W} height={560} fill="#fff6d0" opacity={flash} />}
    {/* window frames */}
    {[0, 360, 720, 1080].map((x) => (
      <rect key={x} x={x - 18} y={310} width={36} height={600} fill={BUSY} stroke={INK} strokeWidth={5} />
    ))}
    <rect x={0} y={300} width={W} height={34} fill={BUSY} stroke={INK} strokeWidth={5} />
    <rect x={0} y={890} width={W} height={40} fill={BUSY} stroke={INK} strokeWidth={5} />
    {/* rail */}
    <rect x={0} y={230} width={W} height={18} rx={9} fill="#9aa2ad" stroke={INK} strokeWidth={4} />
    {/* floor */}
    <rect y={1560} width={W} height={360} fill="#4a5058" />
  </g>
);

export const Seat: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-260} y={-420} width={520} height={360} rx={40} fill="#2f5d8a" {...O} />
    <rect x={-280} y={-80} width={560} height={110} rx={30} fill="#3a6c9c" {...O} />
  </g>
);

const StopCounter: React.FC<{ T: number; n: number; at: number }> = ({ T, n, at }) => (
  <g transform="translate(540 1000)">
    <rect x={-320} y={-70} width={640} height={140} rx={16} fill="#0d0f17" stroke={n >= 7 ? RED : GOLD} strokeWidth={7} />
    {Array.from({ length: 7 }).map((_, i) => (
      <circle key={i} cx={-250 + i * 83} cy={0} r={28 * (i === n - 1 ? 1 + 0.25 * Math.exp(-(T - at) * 6) : 1)} fill={i < n ? (i === 6 ? RED : GOLD) : "#2a2f3c"} stroke={INK} strokeWidth={4} />
    ))}
  </g>
);

// ── scenes ──────────────────────────────────────────────────────────────────
const S0Poll: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} bg="#0b0d16" vig={0.5}>
    <rect width={W} height={H} fill="#0b0d16" />
    <g transform={`translate(540 520) scale(${pop(T, 0.1)})`}>
      <text textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={96} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">
        MOST OF YOU SAID
      </text>
    </g>
    {/* poll card with the winning option */}
    <g transform={`translate(540 960) scale(${pop(T, 0.5)})`}>
      <rect x={-460} y={-260} width={920} height={520} rx={36} fill="#f3f1ec" {...O} strokeWidth={9} />
      <text x={-410} y={-185} fontFamily={mono} fontWeight={800} fontSize={34} fill="#6b665c">
        POLL · DAY 1
      </text>
      {[
        ["A · GET ON THE BUS", RED, 0.64, true],
        ["B · STAY HOME", GREEN, 0.36, false],
      ].map(([label, col, pct, win], i) => {
        const k = r01(T, 0.9, 2.0, OUT) * (pct as number);
        return (
          <g key={i} transform={`translate(-410 ${-110 + i * 190})`}>
            <rect width={820} height={130} rx={20} fill="#fff" stroke={INK} strokeWidth={5} />
            <rect width={820 * k} height={130} rx={20} fill={col as string} opacity={win ? 1 : 0.45} />
            <text x={30} y={84} fontFamily={font} fontWeight={900} fontSize={58} fill={INK}>
              {label as string}
            </text>
            {win && T > 2.0 && (
              <g transform={`translate(740 65) scale(${slam(T, 2.0)})`}>
                <circle r={46} fill={GOLD} {...O} strokeWidth={5} />
                <path d="M -20 0 L -5 16 L 22 -16" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
              </g>
            )}
          </g>
        );
      })}
    </g>
    <Sign T={T} at={2.84} x={540} y={1440} text={"DAY 2"} size={130} fill="#fff3c0" rot={-3} />
  </Shot>
);

const S1Bus: React.FC<{ T: number }> = ({ T }) => {
  const inside = T > 7.6;
  if (!inside) {
    const arrive = r01(T, 4.5, 5.9, OUT);
    const door = r01(T, 6.0, 6.5);
    return (
      <Shot T={T} bg="#b9d3ea" vig={0.4} cold={false}>
        <rect width={W} height={H} fill="#cfe2f2" />
        <rect y={1300} width={W} height={620} fill="#8b9099" />
        <rect y={1260} width={W} height={60} fill="#b8b8b0" {...O} strokeWidth={5} />
        <g transform={`translate(${1500 - arrive * 1100} 0)`}>
          <rect x={-560} y={640} width={1200} height={620} rx={50} fill={BUSY} {...O} strokeWidth={9} />
          <rect x={-520} y={700} width={1120} height={60} fill="#1b1b1b" />
          <text x={40} y={745} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={44} fill="#ffb000">
            12 · MAPLE / DOWNTOWN
          </text>
          {[-480, -240, 0].map((x) => (
            <rect key={x} x={x} y={800} width={200} height={190} rx={14} fill="#9cc4e8" {...O} strokeWidth={5} />
          ))}
          {/* doors */}
          <rect x={260} y={800} width={100 - door * 80} height={440} fill="#9cc4e8" {...O} strokeWidth={5} />
          <rect x={360 + door * 80} y={800} width={100 - door * 80} height={440} fill="#9cc4e8" {...O} strokeWidth={5} />
          <circle cx={-380} cy={1260} r={80} fill="#222" {...O} />
          <circle cx={460} cy={1260} r={80} fill="#222" {...O} />
        </g>
        <Toon>
          <Kid x={200} y={1700} s={0.9} expr="neutral" look={[1, 0]} tired={0.5} />
        </Toon>
        <Sign T={T} at={4.54} x={540} y={420} text={"6:40 AM"} size={100} fill="#fff3c0" />
      </Shot>
    );
  }
  return (
    <Shot T={T} vig={0.45} cold={false}>
      <BusInside T={T} speed={0} />
      <Seat x={540} y={1560} />
      <Toon>
        <Sam x={720} y={1600} s={0.95} pose="sit" expr="happy" look={[-0.8, 0]} talk={T > 9.6 && T < 10.3} />
      </Toon>
      <NameTag T={T} at={8.0} x={60} y={1000} name="SAM" role="BEST FRIEND" color="#ff9f43" />
    </Shot>
  );
};

const PhoneTM: React.FC<{ T: number; t: [number, number]; text: string; at: number; earlier?: boolean }> = ({ T, t, text, at, earlier }) => (
  <Shot T={T} bg="#0c0f1e" vig={0.5}>
    <ChatPhone
      T={T}
      who="Me"
      time="6:41"
      date="TOMORROW"
      buzzAt={at}
      msgs={[
        ...(earlier ? [{ at: 0, text: TM1T, stamp: "Tomorrow · 6:41 AM" }] : []),
        { at, text: typed(T, t, text), color: "#ffe1d8", stamp: earlier ? "Tomorrow · 7:09 AM" : "Tomorrow · 6:41 AM" },
      ]}
    />
    <NameTag T={T} at={at + 0.2} x={60} y={205} name="ME" role="TOMORROW" color="#8fd3ff" />
  </Shot>
);

const PhoneDA: React.FC<{ T: number; t: [number, number]; text: string; at: number; earlier?: boolean }> = ({ T, t, text, at, earlier }) => (
  <Shot T={T} bg="#0c0f1e" vig={0.6}>
    <ChatPhone
      T={T}
      who="Me"
      time="6:42"
      date="THE DAY AFTER"
      battery={1}
      accent={RED}
      shake={T > t[0] ? 5 : 0}
      buzzAt={at}
      msgs={[
        ...(earlier ? [{ at: 0, text: DA1T, color: "#2a1418", ink: "#ffd8d0", stamp: "The day after · 6:42 AM" }] : []),
        { at, text: typed(T, t, text), color: "#2a1418", ink: "#ffd8d0", stamp: earlier ? "The day after · 7:09 AM" : "The day after · 6:42 AM" },
      ]}
    />
    <NameTag T={T} at={at + 0.2} x={60} y={205} name="ME" role="THE DAY AFTER" color={RED} />
  </Shot>
);

const STOPS: [number, number][] = [
  [26.88, 1],
  [27.98, 2],
  [29.4, 3],
  [30.9, 4],
  [32.26, 5],
  [33.42, 6],
  [34.34, 7],
];
const S4Stops: React.FC<{ T: number }> = ({ T }) => {
  const [at, n] = [...STOPS].reverse().find(([t]) => T >= t) ?? [0, 0];
  const maple = T > 35.2;
  return (
    <Shot T={T} vig={0.45} cold={false}>
      <BusInside T={T} speed={maple ? 0.1 : 1.6} stopSign={maple ? "MAPLE ST" : undefined} signX={540 + (1 - r01(T, 35.2, 35.9, OUT)) * 700} />
      <Seat x={540} y={1560} />
      <Toon>
        <Kid x={350} y={1600} s={0.95} pose="sit" expr={n >= 6 ? "surprised" : "neutral"} look={n >= 5 ? [0.2, -0.6] : [0.6, 0.6]} />
        <Sam x={730} y={1600} s={0.95} pose="sit" expr="happy" look={[-0.8, 0]} talk={T > 28.8 && T < 30.5} />
      </Toon>
      <SmallPhone x={440} y={1420} s={0.5} glow={0.7} T={T} />
      {n > 0 && <g transform="translate(0 -170)"><StopCounter T={T} n={n} at={at} /></g>}
      {T > 28.8 && T < 31.8 && (
        <g transform={`translate(820 1240) scale(${pop(T, 28.8)})`}>
          <rect x={-170} y={-60} width={340} height={110} rx={50} fill="#fff" {...O} strokeWidth={5} />
          <text y={18} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={54} fill="#bbb">
            blah blah…
          </text>
        </g>
      )}
      <Sign T={T} at={34.34} x={540} y={620} text={"STOP 7."} size={110} fill="#ffe1d8" rot={-3} />
    </Shot>
  );
};

const S5Calc: React.FC<{ T: number }> = ({ T }) => {
  const up = T > 36.5 && T < 43.6;
  const grab = T > 39.4;
  return (
    <Shot T={T} vig={0.45} cold={false}>
      <BusInside T={T} speed={0} stopSign="MAPLE ST" signX={540} />
      <Seat x={540} y={1560} />
      <Toon>
        <Kid x={350} y={1600} s={0.95} pose="sit" expr={grab ? "squeeze" : "surprised"} look={[0.7, -0.5]} rightHand={grab ? [260, -360] : undefined} />
        <Sam x={up ? 790 : 730} y={up ? 1640 : 1600} s={0.95} pose={up ? "stand" : "sit"} expr={T > 41.9 ? "surprised" : "happy"} look={T > 41.9 ? [-0.9, 0.2] : [0.6, 0]} talk={T > SAM1[0] && T < SAM1[1]} />
      </Toon>
      {T > SAM1[0] - 0.1 && T < 39.3 && (
        <g transform={`translate(560 600) scale(${pop(T, SAM1[0] - 0.1)})`}>
          <rect x={-430} y={-110} width={860} height={200} rx={30} fill="#fff" {...O} />
          <text x={-400} y={-55} fontFamily={mono} fontWeight={800} fontSize={30} fill="#ff9f43">
            SAM
          </text>
          {wrap(typed(T, SAM1, "Left my calculator at Nana's. Two minutes."), 28).map((ln, j) => (
            <text key={j} x={-400} y={10 + j * 58} fontFamily={font} fontWeight={800} fontSize={50} fill={INK}>
              {ln}
            </text>
          ))}
        </g>
      )}
      <Sign T={T} at={40.99} x={540} y={620} text={'"STAY."'} size={140} fill="#ffe1d8" rot={-4} />
    </Shot>
  );
};

const S6Truck: React.FC<{ T: number }> = ({ T }) => {
  const away = r01(T, 46.2, 48.0);
  const lights = T > 47.7 && T < 50.8 ? r01(T, 47.7, 50.6) : 0;
  const pass = r01(T, 50.8, 51.5);
  const red = T > 51.0 && T < 52.4 ? 0.5 + 0.5 * Math.sin(T * 30) : 0;
  return (
    <Shot T={T} vig={0.55} cold={false}>
      <BusInside T={T} speed={away * 1.2} stopSign="MAPLE ST" signX={540 - away * 700} flash={lights * 0.35} />
      {/* truck shadow sweeping across the window */}
      {pass > 0 && pass < 1 && <rect x={-600 + pass * 2300} y={330} width={600} height={560} fill={INK} opacity={0.75} />}
      {red > 0 && <rect x={0} y={330} width={W} height={560} fill={RED} opacity={0.35 * red} />}
      <Seat x={540} y={1560} />
      <Toon>
        <Kid x={350} y={1600} s={0.95} pose="sit" expr="surprised" look={[0.3, -0.8]} />
        <Sam x={730} y={1600} s={0.95} pose="sit" expr="neutral" look={[0.9, 0.5]} />
      </Toon>
      <SmallPhone x={800} y={1460} s={0.45} glow={0.6} T={T} />
      {T > 51.0 && T < 53.9 && (
        <g transform={`translate(540 620) scale(${slam(T, 51.0)}) rotate(-3)`}>
          <rect x={-330} y={-80} width={660} height={160} rx={16} fill={RED} {...O} strokeWidth={9} />
          <text y={30} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={84} fill="#fff">
            STOP 7. EMPTY.
          </text>
        </g>
      )}
      <Sign T={T} at={56.13} x={540} y={620} text={"EXCEPT YOU."} size={100} fill="#d8e6ff" />
    </Shot>
  );
};

const S9Shoulder: React.FC<{ T: number }> = ({ T }) => {
  const lean = r01(T, 67.0, 67.8, BACK);
  return (
    <Shot T={T} vig={0.55}>
      <rect width={W} height={H} fill="#1a2030" />
      <rect y={1500} width={W} height={420} fill="#2a303a" />
      <Toon>
        <Sam x={760 - lean * 120} y={1500 + lean * 20} s={1.2} pose="stand" expr={T > SAM2[0] + 2.5 ? "sad" : "surprised"} look={[-0.6, 0.7]} talk={T > SAM2[0] && T < SAM2[1]} />
        <Kid x={360} y={1640} s={1.2} expr="surprised" look={[0.8, 0]} />
      </Toon>
      <SmallPhone x={520} y={1200} s={0.9} rot={-8} glow={1} T={T} label="ME" />
      {T > SAM2[0] - 0.1 && (
        <g transform={`translate(540 560) scale(${pop(T, SAM2[0] - 0.1)})`}>
          <rect x={-460} y={-150} width={920} height={300} rx={30} fill="#fff" {...O} />
          <text x={-420} y={-90} fontFamily={mono} fontWeight={800} fontSize={30} fill="#ff9f43">
            SAM
          </text>
          {wrap(typed(T, SAM2, "Why are you texting yourself? And why does it say… I don't come home?"), 28).map((ln, j) => (
            <text key={j} x={-420} y={-25 + j * 60} fontFamily={font} fontWeight={800} fontSize={50} fill={INK}>
              {ln}
            </text>
          ))}
        </g>
      )}
      <Sign T={T} at={65.99} out={69.1} x={540} y={480} text={"TOO LATE."} size={110} fill="#ffe1d8" rot={-3} />
    </Shot>
  );
};

const S10Rule: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} bg="#0c0f1e" vig={0.6}>
    <rect width={W} height={H} fill="#0c0f1e" />
    <g transform={`translate(540 900) scale(${slam(T, 74.72)}) rotate(-3)`}>
      <circle cx={-330} cy={0} r={90} fill={RED} {...O} strokeWidth={8} />
      <text x={-330} y={40} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={120} fill={INK}>
        2
      </text>
      <rect x={-220} y={-110} width={640} height={220} rx={24} fill="#fff" {...O} strokeWidth={8} />
      <text x={100} y={-15} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={70} fill={INK}>
        DON'T TELL
      </text>
      <text x={100} y={70} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={70} fill={RED}>
        ANYONE.
      </text>
    </g>
  </Shot>
);

const Choice: React.FC<{ T: number }> = ({ T }) => {
  const a = pop(T, 78.2);
  const b = pop(T, 79.6);
  const pulse = 1 + 0.03 * Math.sin(T * 6);
  const Card = ({ y, s, color, letter, l1, l2, sub }: { y: number; s: number; color: string; letter: string; l1: string; l2: string; sub: string }) => (
    <g transform={`translate(540 ${y}) scale(${s * pulse})`}>
      <rect x={-470} y={-300} width={940} height={600} rx={40} fill={INK} transform="translate(14 16)" />
      <rect x={-470} y={-300} width={940} height={600} rx={40} fill={color} {...O} strokeWidth={10} />
      <circle cx={-330} cy={-160} r={90} fill="#fff" {...O} />
      <text x={-330} y={-125} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill={color}>
        {letter}
      </text>
      <text x={40} y={-110} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={84} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">
        {l1}
      </text>
      <text x={0} y={40} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={104} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">
        {l2}
      </text>
      <text x={0} y={200} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={42} fill="#fff">
        {sub}
      </text>
    </g>
  );
  return (
    <Shot T={T} vig={0.5}>
      <rect width={W} height={H} fill="#0b0d16" />
      <Card y={640} s={a} color={RED} letter="A" l1="TELL SAM" l2="THE TRUTH" sub="BREAKS RULE 2" />
      <Card y={1320} s={b} color={GREEN} letter="B" l1="LIE AND" l2="DELETE IT ALL" sub="FOLLOWS RULE 3" />
      {T > 81.52 && (
        <g transform={`translate(540 985) scale(${slam(T, 81.52)}) rotate(-4)`}>
          <rect x={-200} y={-70} width={400} height={140} rx={16} fill={GOLD} {...O} strokeWidth={9} />
          <text y={42} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill={INK}>
            VOTE
          </text>
        </g>
      )}
      {T > 82.2 && (
        <g transform={`translate(0 ${(1 - r01(T, 82.2, 82.6, OUT)) * 300})`}>
          <rect y={1700} width={W} height={220} fill={GOLD} />
          <text x={540} y={1790} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={56} fill={INK}>
            TEXTS FROM TOMORROW · PART 3
          </text>
          <text x={540} y={1870} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={46} fill={BRICK}>
            YOU DECIDE · COMMENT A OR B
          </text>
        </g>
      )}
    </Shot>
  );
};

const SCENES: [number, React.FC<{ T: number }>][] = [
  [0, S0Poll],
  [4.4, S1Bus],
  [10.6, ({ T }) => <PhoneTM T={T} t={TM1} text={TM1T} at={10.9} />],
  [17.2, ({ T }) => <PhoneDA T={T} t={DA1} text={DA1T} at={17.5} />],
  [26.6, S4Stops],
  [36.4, S5Calc],
  [44.9, S6Truck],
  [57.0, ({ T }) => <PhoneTM T={T} t={TM2} text={TM2T} at={57.2} earlier />],
  [61.4, ({ T }) => <PhoneDA T={T} t={DA2} text={DA2T} at={61.55} earlier />],
  [65.9, S9Shoulder],
  [74.6, S10Rule],
  [77.6, Choice],
];

const clockAt = (T: number) => {
  if (T < 4.4) return "6:39 AM";
  if (T < 26.6) return "6:4" + Math.min(9, Math.floor((T - 4.4) / 4)) + " AM";
  return "7:" + String(Math.min(59, 2 + Math.floor((T - 26.6) / 3))).padStart(2, "0") + " AM";
};
const STATUS: [number, string][] = [
  [0, "YOU CHOSE: THE BUS"],
  [7.8, "SAM: SAVING YOUR SEAT"],
  [13.25, "TOMORROW-YOU: ANGRY"],
  [20.44, "WARNING: STOP 7"],
  [26.88, "STOP 1 OF 7"],
  [27.98, "STOP 2 OF 7"],
  [29.4, "STOP 3 OF 7"],
  [30.9, "STOP 4 OF 7"],
  [32.26, "STOP 5 OF 7"],
  [33.42, "STOP 6 OF 7"],
  [34.34, "MAPLE ST."],
  [44.0, "SAM: STAYED"],
  [51.0, "SAM: SAFE?"],
  [66.0, "SAM: READING YOUR PHONE"],
];

const Hud: React.FC<{ T: number }> = ({ T }) => {
  const [lastT, status] = [...STATUS].reverse().find(([t]) => T >= t)!;
  const bump = Math.exp(-(T - lastT) * 6);
  const danger = T > 34.3;
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <g transform="translate(36 40)">
        <rect x={8} y={9} width={330} height={150} rx={12} fill="#000" opacity={0.7} />
        <rect width={330} height={150} rx={12} fill="#14110f" stroke={GOLD} strokeWidth={6} />
        <circle cx={300} cy={36} r={12} fill={RED} opacity={Math.floor(T * 2) % 2 ? 1 : 0.4} />
        <text x={22} y={48} fontFamily={font} fontWeight={900} fontSize={34} letterSpacing={2} fill={GOLD}>
          PART 2 OF 7
        </text>
        <text x={22} y={118} fontFamily={mono} fontWeight={800} fontSize={54} fill="#fff">
          DAY 2
        </text>
      </g>
      <g transform="translate(704 40)">
        <rect x={8} y={9} width={340} height={150} rx={12} fill="#000" opacity={0.7} />
        <rect width={340} height={150} rx={12} fill="#14110f" stroke={danger ? RED : "#8fd3ff"} strokeWidth={6} />
        <text x={22} y={48} fontFamily={font} fontWeight={900} fontSize={26} letterSpacing={2} fill="#8fd3ff">
          TEXTS STOP IN 6 DAYS
        </text>
        <text x={22} y={118} fontFamily={mono} fontWeight={800} fontSize={56} fill="#fff">
          {clockAt(T)}
        </text>
      </g>
      {T < 77.6 && (
        <g transform={`translate(540 1868) scale(${1 + 0.12 * bump})`}>
          <rect x={-330} y={-38} width={660} height={64} rx={10} fill="#0d0f17" stroke={danger ? RED : "#3b4256"} strokeWidth={4} opacity={0.92} />
          <text y={8} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={34} fill={danger ? "#ff9a8f" : "#cfe6ff"}>
            {status}
          </text>
        </g>
      )}
    </svg>
  );
};

const HIDE: [number, number][] = [
  [0, 2.5],
  [77.6, 99],
];
const Captions: React.FC<{ T: number }> = ({ T }) => {
  if (HIDE.some(([a, b]) => T >= a && T < b)) return null;
  const groups: number[][] = [];
  let g: number[] = [];
  WORDS2B.forEach(([w], i) => {
    g.push(i);
    if (g.length >= 3 || /[.?!,:…"]$/.test(w)) {
      groups.push(g);
      g = [];
    }
  });
  if (g.length) groups.push(g);
  const gi = groups.findIndex((gr, i) => T >= WORDS2B[gr[0]][1] - 0.05 && (i + 1 >= groups.length || T < WORDS2B[groups[i + 1][0]][1] - 0.05));
  if (gi < 0) return null;
  const gr = groups[gi];
  if (T > WORDS2B[gr[gr.length - 1]][2] + 0.6) return null;
  const p = interpolate((T - WORDS2B[gr[0]][1]) * 30, [0, 5], [0.86, 1], { ...C, easing: BACK });
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top: 1640, textAlign: "center", transform: `scale(${p})` }}>
      {gr.map((i) => {
        const [w, s0] = WORDS2B[i];
        const next = WORDS2B[i + 1]?.[1] ?? 999;
        const on = T >= s0 - 0.03;
        const cur = on && T < next - 0.03;
        return (
          <span
            key={i}
            style={{
              fontFamily: font,
              fontWeight: 900,
              fontSize: 84,
              lineHeight: 1.1,
              color: cur ? GOLD : on ? "#fff" : "rgba(255,255,255,0.35)",
              WebkitTextStroke: `14px ${INK}`,
              paintOrder: "stroke fill",
              marginRight: 22,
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

export const TextsTomorrow2: React.FC = () => {
  const T = useT() / 30;
  let si = 0;
  SCENES.forEach(([t], i) => {
    if (T >= t) si = i;
  });
  const [t0, Scene] = SCENES[si];
  const flash = Math.max(0, 1 - (T - t0) / 0.12) * (si > 0 ? 1 : 0);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <PrintDefs />
      <Scene T={T} />
      {flash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: flash * 0.45 }} />}
      <Hud T={T} />
      <Captions T={T} />
    </AbsoluteFill>
  );
};
// keep rnd/BLUE referenced for lint parity with Part 1
void rnd;
void BLUE;

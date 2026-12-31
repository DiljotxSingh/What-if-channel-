import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { Kid, INK } from "../demo/Kid";
import { Dog } from "../demo/Dog";
import { useT } from "../full/time";
import { BACK, C, OUT } from "../ep05/motion";
import { PrintDefs, Toon, GOLD, BRICK, PAPER } from "../style2/fastkit";
import { Shot, Sign, NameTag, r01, pop, slam, rnd } from "../shorts-s1/LastGuard1";
import { TOTAL2, WORDS2 } from "./words1";

// Shorts Series 2 "Texts From Tomorrow" — Part 1 of 7 (stickfields-style "You Decide" series, bible §5).
// Script: episodes/shorts-s2-texts/part1-script.md. Voice: public/s2/p1-*.wav (narrator + "Me · Tomorrow" + "Me · The Day After"),
// mixed outside Remotion (scripts/make_audio_s2p1.py + scripts/mix_s2p1.sh). Picture only. 1080×1920, 60 fps, Style 3.
export const FPS_S2P1 = 60;
const HOLD = 1.6;
export const S2P1_FRAMES = Math.round((TOTAL2 + HOLD) * FPS_S2P1);

const W = 1080;
const H = 1920;
const font = "Inter Display, Inter, sans-serif";
const mono = "JetBrains Mono, monospace";
const RED = "#e0483a";
const GREEN = "#3fc36f";
const BLUE = "#3d8bff";
const NIGHTROOM = "#141a33";
const O = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const };

// text clips on the voice timeline (start, end)
const T1: [number, number] = [8.15, 12.52];
const T2: [number, number] = [19.46, 27.89];
const T3: [number, number] = [30.75, 32.88];
const T4: [number, number] = [37.18, 39.54];
const T5: [number, number] = [50.81, 54.24];
const DA: [number, number] = [64.55, 70.21];

const typed = (T: number, [a, b]: [number, number], text: string) => text.slice(0, Math.floor(text.length * r01(T, a, b - 0.2, (t) => t)));

// ── props ───────────────────────────────────────────────────────────────────
export const wrap = (t: string, n: number) => {
  const out: string[] = [];
  let cur = "";
  t.split(" ").forEach((w) => {
    if ((cur + " " + w).trim().length > n) {
      out.push(cur.trim());
      cur = w;
    } else cur += " " + w;
  });
  if (cur.trim()) out.push(cur.trim());
  return out;
};

export type Msg = { text: string; at: number; full?: string; color?: string; ink?: string; stamp?: string };

/** Big phone filling the frame: header (contact, date), bubbles from the left. */
export const ChatPhone: React.FC<{ T: number; who: string; date: string; msgs: Msg[]; battery?: number; shake?: number; accent?: string; buzzAt?: number; children?: React.ReactNode; time?: string; initial?: string }> = ({
  T,
  children,
  initial = "ME",
  time = "3:14",
  who,
  date,
  msgs,
  battery = 64,
  shake = 0,
  accent = BLUE,
  buzzAt,
}) => {
  const buzz = buzzAt !== undefined && T > buzzAt && T < buzzAt + 0.5 ? Math.sin(T * 120) * 8 : 0;
  const jx = shake ? (rnd(Math.floor(T * 30)) - 0.5) * shake : 0;
  return (
    <g transform={`translate(${540 + buzz + jx} 1010) scale(0.88)`}>
      <rect x={-430} y={-800} width={860} height={1560} rx={90} fill={INK} transform="translate(16 18)" />
      <rect x={-430} y={-800} width={860} height={1560} rx={90} fill="#15161c" {...O} strokeWidth={10} />
      <rect x={-395} y={-765} width={790} height={1490} rx={64} fill="#f3f1ec" />
      <rect x={-90} y={-750} width={180} height={34} rx={17} fill="#15161c" />
      {/* status bar */}
      <text x={-340} y={-680} fontFamily={mono} fontWeight={800} fontSize={34} fill={INK}>
        {time}
      </text>
      <g transform="translate(250 -705)">
        <rect width={80} height={36} rx={8} fill="none" stroke={INK} strokeWidth={4} />
        <rect x={4} y={4} width={72 * (battery / 100)} height={28} rx={4} fill={battery < 5 ? RED : INK} />
        <text x={-12} y={29} textAnchor="end" fontFamily={mono} fontWeight={800} fontSize={28} fill={battery < 5 ? RED : INK}>
          {battery}%
        </text>
      </g>
      {/* header */}
      <rect x={-395} y={-650} width={790} height={170} fill="#e6e2da" />
      <circle cx={-290} cy={-565} r={52} fill={accent} {...O} strokeWidth={5} />
      <text x={-290} y={-548} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={44} fill="#fff">
        {initial}
      </text>
      <text x={-210} y={-582} fontFamily={font} fontWeight={900} fontSize={54} fill={INK}>
        {who}
      </text>
      <text x={-210} y={-528} fontFamily={mono} fontWeight={800} fontSize={30} fill={accent}>
        {date}
      </text>
      {/* bubbles, newest at the bottom (laid out from the top) */}
      {(() => {
        const shown = msgs.filter((m) => T >= m.at);
        let yy = -430;
        return shown.map((m, i) => {
          const lines = m.full ? wrap(m.full, 24) : wrap(m.text, 24);
          const shownText = m.text;
          const h = lines.length * 62 + 50;
          const top = yy;
          yy += h + 30;
          const p = pop(T, m.at, 0.25);
          // live text: re-wrap what has been typed so far
          const live = wrap(shownText, 24);
          return (
            <g key={i} transform={`translate(-360 ${top}) scale(${p})`}>
              <rect width={620} height={h} rx={34} fill={m.color ?? "#ffffff"} {...O} strokeWidth={5} />
              {live.map((ln, j) => (
                <text key={j} x={30} y={62 + j * 62} fontFamily={font} fontWeight={800} fontSize={48} fill={m.ink ?? INK}>
                  {ln}
                </text>
              ))}
              {m.stamp && (
                <text x={620} y={h + 36} textAnchor="end" fontFamily={mono} fontWeight={800} fontSize={26} fill="#8a8478">
                  {m.stamp}
                </text>
              )}
            </g>
          );
        });
      })()}
      {children}
    </g>
  );
};

const DigiClock: React.FC<{ x: number; y: number; text: string; s?: number }> = ({ x, y, text, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-60} width={300} height={120} rx={18} fill="#0c0c10" {...O} strokeWidth={6} />
    <text y={30} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={84} fill="#ff4d4d">
      {text}
    </text>
  </g>
);

export const SmallPhone: React.FC<{ x: number; y: number; s?: number; rot?: number; glow?: number; buzz?: number; T: number; label?: string }> = ({ x, y, s = 1, rot = 0, glow = 0, buzz = 0, T, label }) => (
  <g transform={`translate(${x + (buzz ? Math.sin(T * 110) * 6 * buzz : 0)} ${y}) rotate(${rot}) scale(${s})`}>
    {glow > 0 && <circle r={260} fill="#9fc4ff" opacity={0.25 * glow} />}
    <rect x={-70} y={-130} width={140} height={260} rx={22} fill="#15161c" {...O} strokeWidth={6} />
    <rect x={-58} y={-116} width={116} height={232} rx={14} fill={glow > 0 ? "#cfe0ff" : "#22252e"} />
    {label && glow > 0 && (
      <text y={10} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={30} fill={INK}>
        {label}
      </text>
    )}
  </g>
);

export const Bedroom: React.FC<{ T: number; lamp?: number }> = ({ T, lamp = 0 }) => (
  <g>
    <rect width={W} height={H} fill={NIGHTROOM} />
    {/* window with rain */}
    <rect x={560} y={260} width={420} height={520} fill="#0a0f24" {...O} />
    <path d="M 770 260 V 780 M 560 520 H 980" stroke={INK} strokeWidth={10} />
    {Array.from({ length: 26 }).map((_, i) => {
      const x = 575 + rnd(i) * 390;
      const yy = 270 + ((T * 400 + rnd(i + 5) * 500) % 500);
      return <path key={i} d={`M ${x} ${yy} l -6 22`} stroke="#9fb4d8" strokeWidth={3} opacity={0.6} />;
    })}
    {lamp > 0 && <circle cx={200} cy={900} r={500} fill="#ffd89a" opacity={0.18 * lamp} />}
    {/* floor */}
    <rect y={1350} width={W} height={570} fill="#1d2140" />
    {/* bed */}
    <rect x={-40} y={1060} width={760} height={330} rx={30} fill="#4a5a8a" {...O} />
    <rect x={-40} y={1000} width={240} height={120} rx={40} fill="#e8e4f0" {...O} />
    {/* nightstand */}
    <rect x={760} y={1150} width={260} height={240} fill="#6b4a3a" {...O} />
    <path d="M 760 1260 H 1020" stroke={INK} strokeWidth={6} />
  </g>
);

const Glass: React.FC<{ x: number; y: number; tip: number; spill: number }> = ({ x, y, tip, spill }) => (
  <g>
    {spill > 0 && <ellipse cx={x + 160} cy={y + 30 + spill * 160} rx={60 + 150 * spill} ry={14 + 26 * spill} fill="#8fc8ff" opacity={0.7} />}
    <g transform={`translate(${x} ${y + spill * 170}) rotate(${tip * 100})`}>
      <path d="M -45 -150 L 45 -150 L 36 0 L -36 0 Z" fill="#d8ecff" opacity={0.85} {...O} strokeWidth={6} />
      {tip < 0.4 && <path d="M -42 -100 L 42 -100 L 36 0 L -36 0 Z" fill="#8fc8ff" opacity={0.8} />}
    </g>
  </g>
);

const Check: React.FC<{ T: number; n: number; at: number[] }> = ({ T, n, at }) => (
  <g transform="translate(60 390)">
    <rect x={8} y={9} width={430} height={230} rx={12} fill="#000" opacity={0.6} />
    <rect width={430} height={230} rx={12} fill={PAPER} {...O} strokeWidth={6} />
    <text x={20} y={46} fontFamily={mono} fontWeight={800} fontSize={30} fill={BRICK}>
      PREDICTIONS
    </text>
    {["Glass falls", "Mom's keys", "Power cut"].slice(0, n).map((t, i) => (
      <g key={i} transform={`translate(24 ${90 + i * 52})`}>
        <rect width={34} height={34} rx={6} fill="#fff" stroke={INK} strokeWidth={4} />
        {T > at[i] && <path d="M 6 18 L 15 28 L 32 4" stroke={GREEN} strokeWidth={8} fill="none" strokeLinecap="round" transform={`scale(${slam(T, at[i])})`} />}
        <text x={52} y={29} fontFamily={font} fontWeight={900} fontSize={36} fill={INK}>
          {t}
        </text>
      </g>
    ))}
  </g>
);

// ── scenes ──────────────────────────────────────────────────────────────────
const S1Wake: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} vig={0.7}>
    <Bedroom T={T} />
    <DigiClock x={870} y={900} text="3:14" s={0.7} />
    <Toon>
      <Kid x={300} y={1300} s={0.95} pose="sit" expr={T > 3.2 ? "surprised" : "neutral"} look={T > 1.8 ? [1, 0.3] : [0, 0]} eyesShut={T < 1.5 ? true : undefined} />
    </Toon>
    <rect x={-40} y={1180} width={640} height={210} rx={30} fill="#5b6ea6" {...O} />
    <SmallPhone x={890} y={1000} s={0.6} rot={-8} glow={T > 0.3 ? 1 : 0} buzz={T > 0.3 && T < 2.6 ? 1 : 0} T={T} label="ME" />
    <NameTag T={T} at={1.0} x={60} y={1500} name="YOU" role="15, CAN'T SLEEP" />
    <Sign T={T} at={4.12} out={6.9} x={540} y={600} text={"FROM: ME"} size={100} />
    <Sign T={T} at={7.02} x={540} y={600} text={"TOMORROW"} size={120} fill="#ffe1d8" rot={-5} />
  </Shot>
);

const T1TEXT = "Don't panic. In ten seconds, the dog knocks your water off the desk.";
const T2TEXT = "Rule 1: never text back. Rule 2: don't tell anyone. Rule 3: delete everything before midnight.";
const T3TEXT = "7 AM. Mom calls. She forgot her keys.";
const T4TEXT = "4 PM. The power goes out. 40 seconds.";
const T5TEXT = "Tomorrow, do NOT get on the 6:40 bus.";
const DATEXT = "Ignore him. You HAVE to get on that bus. If you don't... Sam doesn't come home.";

const tomorrowMsgs = (T: number): Msg[] => [
  { at: T1[0], text: typed(T, T1, T1TEXT), stamp: "Tomorrow · 3:14 AM" },
  { at: T2[0], text: typed(T, T2, T2TEXT), stamp: "Tomorrow · 3:15 AM" },
];

const S2Text1: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} bg="#0c0f1e" vig={0.5}>
    <ChatPhone T={T} who="Me" date="TOMORROW · 3:14 AM" msgs={tomorrowMsgs(T).slice(0, 1)} buzzAt={8.15} />
    <NameTag T={T} at={8.4} x={60} y={205} name="ME" role="TOMORROW" color="#8fd3ff" />
  </Shot>
);

const S3Glass: React.FC<{ T: number }> = ({ T }) => {
  const stretch = r01(T, 14.63, 15.6);
  const tip = r01(T, 16.0, 16.45, BACK);
  const fall = r01(T, 16.4, 16.75);
  return (
    <Shot T={T} vig={0.6}>
      <rect width={W} height={H} fill={NIGHTROOM} />
      <circle cx={700} cy={760} r={600} fill="#9fc4ff" opacity={0.08} />
      {/* desk */}
      <rect x={60} y={1050} width={960} height={70} fill="#7a5a44" {...O} />
      <rect x={100} y={1120} width={60} height={600} fill="#6b4a3a" {...O} />
      <rect x={920} y={1120} width={60} height={600} fill="#6b4a3a" {...O} />
      <rect y={1720} width={W} height={200} fill="#1d2140" />
      <SmallPhone x={300} y={1000} s={0.45} rot={80} glow={0.6} T={T} />
      <Glass x={820} y={1050} tip={tip} spill={fall} />
      <Toon>
        <Dog x={560 + stretch * 60} y={1050} s={0.75} asleep={T < 14.6} expr="neutral" headTilt={stretch * 12} earFlop={stretch * 20} />
      </Toon>
      {T > 16.45 &&
        Array.from({ length: 10 }).map((_, i) => {
          const k = r01(T, 16.7, 17.2);
          return <circle key={i} cx={980 + Math.cos(i) * 150 * k} cy={1700 - Math.abs(Math.sin(i * 1.7)) * 160 * k} r={10} fill="#8fc8ff" opacity={1 - k} />;
        })}
      <NameTag T={T} at={13.2} x={60} y={300} name="BISCUIT" role="SUSPICIOUS" color="#3aa39a" />
      <Sign T={T} at={16.8} x={540} y={600} text={"10 SECONDS."} size={110} fill="#ffe1d8" />
    </Shot>
  );
};

const S4Rules: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} bg="#0c0f1e" vig={0.5}>
    <ChatPhone T={T} who="Me" date="TOMORROW · 3:15 AM" msgs={tomorrowMsgs(T)} buzzAt={19.46} />
    {[0, 1, 2].map((i) => {
      const at = T2[0] + [0.33, 2.95, 5.6][i];
      return T > at ? (
        <g key={i} transform={`translate(${790} ${1290 + i * 120}) scale(${slam(T, at)})`}>
          <circle r={50} fill={i === 2 ? RED : GOLD} {...O} strokeWidth={6} />
          <text y={22} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={62} fill={INK}>
            {i + 1}
          </text>
        </g>
      ) : null;
    })}
  </Shot>
);

const S5Mom: React.FC<{ T: number }> = ({ T }) => {
  const ringing = T > 33.4 && T < 34.5;
  return (
    <Shot T={T} vig={0.45} cold={false}>
      <rect width={W} height={H} fill="#e9dcc4" />
      <rect x={560} y={300} width={420} height={460} fill="#bfe3ff" {...O} />
      <path d="M 770 300 V 760 M 560 530 H 980" stroke={INK} strokeWidth={10} />
      <rect y={1300} width={W} height={620} fill="#c9a77e" />
      <rect x={40} y={1150} width={1000} height={70} fill="#8a6a4a" {...O} />
      <g transform="translate(760 820)">
        <rect x={-260} y={-300} width={520} height={330} rx={30} fill="#fff" {...O} />
        <text y={-210} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={34} fill={BLUE}>
          Me · Tomorrow
        </text>
        {wrap(typed(T, T3, T3TEXT), 18).map((ln, j) => (
          <text key={j} y={-140 + j * 62} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={50} fill={INK}>
            {ln}
          </text>
        ))}
      </g>
      <Toon>
        <Kid x={420} y={1720} s={1} tired={0.6} expr={T > 33.4 ? "surprised" : "neutral"} look={T > 33.4 ? [1, 0.2] : [0.4, -0.4]} />
      </Toon>
      <SmallPhone x={760} y={1080} s={0.7} glow={ringing ? 1 : 0.3} buzz={ringing ? 1 : 0} T={T} label={ringing ? "MOM 📞" : undefined} />
      <Sign T={T} at={29.66} x={540} y={250} text={"7:00 AM"} size={100} fill="#fff3c0" />
      <Check T={T} n={2} at={[0, 34.56]} />
    </Shot>
  );
};

const S6Power: React.FC<{ T: number }> = ({ T }) => {
  const dark = T > 40.08 && T < 43.78;
  const count = Math.min(40, Math.max(1, Math.floor(interpolate(T, [40.2, 43.6], [1, 40], C))));
  return (
    <AbsoluteFill>
      <Shot T={T} vig={dark ? 0.9 : 0.5} cold={false}>
        <rect width={W} height={H} fill={dark ? "#05060c" : "#e9dcc4"} />
        {/* fridge */}
        <rect x={560} y={500} width={420} height={1000} rx={30} fill={dark ? "#1a1c24" : "#f6f6f2"} {...O} />
        <path d="M 560 860 H 980" stroke={INK} strokeWidth={8} />
        <rect x={600} y={620} width={20} height={150} rx={10} fill={INK} />
        <circle cx={930} cy={560} r={16} fill={dark ? "#30353f" : "#4ee07a"} stroke={INK} strokeWidth={4} />
        <rect y={1500} width={W} height={420} fill={dark ? "#0a0b12" : "#c9a77e"} />
        {T < 40.08 && (
          <g transform="translate(300 760)">
            <rect x={-230} y={-200} width={460} height={260} rx={30} fill="#fff" {...O} />
            <text y={-120} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={32} fill={BLUE}>
              Me · Tomorrow
            </text>
            {wrap(typed(T, T4, T4TEXT), 16).map((ln, j) => (
              <text key={j} y={-60 + j * 58} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={46} fill={INK}>
                {ln}
              </text>
            ))}
          </g>
        )}
        <Toon>
          <g opacity={dark ? 0.25 : 1}>
            <Kid x={300} y={1780} s={0.95} expr={dark ? "surprised" : T > 43.8 ? "surprised" : "neutral"} look={[0.8, -0.3]} />
          </g>
        </Toon>
        {dark && T > 41.5 && (
          <text x={540} y={1100} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={300} fill="#fff" opacity={0.9}>
            {count}
          </text>
        )}
        {!dark && <Sign T={T} at={36.12} out={40.0} x={540} y={260} text={"4:00 PM"} size={100} fill="#fff3c0" />}
        {T > 43.78 && <Check T={T} n={3} at={[0, 0, 44.0]} />}
        <Sign T={T} at={45.54} x={540} y={300} text={"3 FOR 3."} size={120} fill="#e0ffe8" rot={-4} />
      </Shot>
    </AbsoluteFill>
  );
};

const S7Bus: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} bg="#0c0f1e" vig={0.6}>
    {T < 54.6 ? (
      <ChatPhone T={T} who="Me" date="TOMORROW · 3:14 AM" msgs={[{ at: T5[0], text: typed(T, T5, T5TEXT), color: "#ffe1d8", stamp: "Tomorrow · 3:14 AM" }]} buzzAt={50.81} />
    ) : (
      <g>
        <rect width={W} height={H} fill="#141a33" />
        {/* photo on the phone: you + Sam on the bus */}
        <g transform="translate(540 900) rotate(-3)">
          <rect x={-400} y={-470} width={800} height={900} fill="#fff" {...O} strokeWidth={8} />
          <rect x={-360} y={-430} width={720} height={680} fill="#9cc4e8" />
          <rect x={-360} y={-430} width={720} height={150} fill="#f2c94c" />
          <text x={0} y={-330} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={60} fill={INK}>
            6:40 · ROUTE 12
          </text>
          {[-240, -80, 80, 240].map((x) => (
            <rect key={x} x={x - 60} y={-250} width={120} height={110} rx={10} fill="#dff1ff" stroke={INK} strokeWidth={5} />
          ))}
          <text x={0} y={360} textAnchor="middle" fontFamily="Caveat, Comic Sans MS, cursive" fontWeight={700} fontSize={70} fill={INK}>
            me + Sam, every morning
          </text>
        </g>
        <Toon>
          <g transform="translate(0 -10)">
            <Kid x={400} y={1150} s={0.6} expr="happy" />
            <Kid x={660} y={1150} s={0.6} expr="happy" turn={-0.4} flip />
          </g>
        </Toon>
        <NameTag T={T} at={55.0} x={60} y={1500} name="SAM" role="BEST FRIEND" color="#ff9f43" />
      </g>
    )}
    <Sign T={T} at={46.86} out={50.7} x={540} y={300} text={"3:14 AM\nAGAIN"} size={96} fill="#d8e6ff" />
  </Shot>
);

const S8DayAfter: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} bg="#0c0f1e" vig={0.6}>
    {T < 60.4 ? (
      <ChatPhone T={T} who="Me" date="TOMORROW · 3:14 AM" msgs={[{ at: 0, text: T5TEXT, color: "#ffe1d8", stamp: "Tomorrow · 3:14 AM" }]} />
    ) : (
      <ChatPhone
        T={T}
        who="Me"
        date="THE DAY AFTER · 3:14 AM"
        battery={1}
        accent={RED}
        shake={T > DA[0] ? 5 : 0}
        msgs={[{ at: DA[0], text: typed(T, DA, DATEXT), color: "#2a1418", ink: "#ffd8d0", stamp: "The day after · 3:14 AM" }]}
        buzzAt={60.4}
      />
    )}
    {T > 57.5 && T < 60.4 && (
      <g transform={`translate(540 1500) scale(${pop(T, 57.6)})`}>
        <rect x={-380} y={-70} width={760} height={140} rx={20} fill="#fff" {...O} />
        <text y={20} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={52} fill={RED}>
          NEW CONTACT: Me
        </text>
      </g>
    )}
    <NameTag T={T} at={63.13} x={60} y={205} name="ME" role="THE DAY AFTER" color={RED} />
  </Shot>
);

const S9Dog: React.FC<{ T: number }> = ({ T }) => {
  const reveal = T > 73.3;
  return (
    <Shot T={T} vig={0.65}>
      {!reveal ? (
        <g>
          <Bedroom T={T} />
          <SmallPhone x={540} y={1240} s={0.8} rot={90} glow={1} T={T} />
          <Toon>
            <Dog x={760} y={1300} s={0.9} expr="meh" headTilt={-8} />
          </Toon>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${640 - i * 26} ${1060 - i * 24} q -18 -12 0 -24 q 18 -12 0 -24`} stroke={GOLD} strokeWidth={7} fill="none" opacity={0.5 + 0.5 * Math.sin(T * 30 + i)} />
          ))}
        </g>
      ) : (
        <g>
          <rect width={W} height={H} fill="#0c0f1e" />
          <ChatPhone T={T} who="Me" date="TOMORROW · 3:14 AM" msgs={[{ at: 0, text: T1TEXT, stamp: "Tomorrow · 3:14 AM" }]}>
            {/* circle "the dog" in the first bubble (2nd line) */}
            <ellipse cx={-8} cy={-322} rx={100 * pop(T, 74.9)} ry={44 * pop(T, 74.9)} fill="none" stroke={RED} strokeWidth={10} />
          </ChatPhone>
          <Sign T={T} at={74.9} x={540} y={1500} text={'"THE DOG"?'} size={110} fill="#ffe1d8" rot={-4} />
        </g>
      )}
    </Shot>
  );
};

const Choice: React.FC<{ T: number }> = ({ T }) => {
  const a = pop(T, 76.6);
  const b = pop(T, 77.6);
  const pulse = 1 + 0.03 * Math.sin(T * 6);
  const Card = ({ y, s, color, letter, l1, l2, sub }: { y: number; s: number; color: string; letter: string; l1: string; l2: string; sub: string }) => (
    <g transform={`translate(540 ${y}) scale(${s * pulse})`}>
      <rect x={-470} y={-300} width={940} height={600} rx={40} fill={INK} transform="translate(14 16)" />
      <rect x={-470} y={-300} width={940} height={600} rx={40} fill={color} {...O} strokeWidth={10} />
      <circle cx={-330} cy={-160} r={90} fill="#fff" {...O} />
      <text x={-330} y={-125} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill={color}>
        {letter}
      </text>
      <text x={40} y={-110} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={88} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">
        {l1}
      </text>
      <text x={0} y={40} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={120} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">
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
      <Card y={640} s={a} color={RED} letter="A" l1="GET ON" l2="THE BUS" sub="TRUST THE DAY AFTER" />
      <Card y={1320} s={b} color={GREEN} letter="B" l1="STAY" l2="HOME" sub="TRUST TOMORROW" />
      {T > 78.84 && (
        <g transform={`translate(540 985) scale(${slam(T, 78.84)}) rotate(-4)`}>
          <rect x={-200} y={-70} width={400} height={140} rx={16} fill={GOLD} {...O} strokeWidth={9} />
          <text y={42} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill={INK}>
            VOTE
          </text>
        </g>
      )}
      {T > 80.0 && (
        <g transform={`translate(0 ${(1 - r01(T, 80.0, 80.4, OUT)) * 300})`}>
          <rect y={1700} width={W} height={220} fill={GOLD} />
          <text x={540} y={1790} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={56} fill={INK}>
            TEXTS FROM TOMORROW · PART 2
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
  [0, S1Wake],
  [7.95, S2Text1],
  [12.9, S3Glass],
  [17.95, S4Rules],
  [28.3, S5Mom],
  [35.95, S6Power],
  [46.7, S7Bus],
  [57.3, S8DayAfter],
  [70.6, S9Dog],
  [76.1, Choice],
];

const clockAt = (T: number) => {
  if (T < 28.4) return "3:" + String(14 + Math.floor(T / 6)).padStart(2, "0") + " AM";
  if (T < 36.0) return "7:0" + Math.min(9, Math.floor((T - 28.4) / 2)) + " AM";
  if (T < 46.8) return "4:0" + Math.min(9, Math.floor((T - 36) / 2)) + " PM";
  return "3:14 AM";
};
const STATUS: [number, string][] = [
  [0, "UNKNOWN SENDER: ME"],
  [16.6, "PREDICTIONS: 1/3"],
  [34.56, "PREDICTIONS: 2/3"],
  [43.9, "PREDICTIONS: 3/3"],
  [50.81, "WARNING: THE 6:40 BUS"],
  [60.4, "2ND SENDER: ME · 1%"],
  [72.6, "WHICH ONE IS YOU?"],
];

const Hud: React.FC<{ T: number }> = ({ T }) => {
  const [lastT, status] = [...STATUS].reverse().find(([t]) => T >= t)!;
  const bump = Math.exp(-(T - lastT) * 6);
  const danger = T > 60.4;
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <g transform="translate(36 40)">
        <rect x={8} y={9} width={330} height={150} rx={12} fill="#000" opacity={0.7} />
        <rect width={330} height={150} rx={12} fill="#14110f" stroke={GOLD} strokeWidth={6} />
        <circle cx={300} cy={36} r={12} fill={RED} opacity={Math.floor(T * 2) % 2 ? 1 : 0.4} />
        <text x={22} y={48} fontFamily={font} fontWeight={900} fontSize={34} letterSpacing={2} fill={GOLD}>
          PART 1 OF 7
        </text>
        <text x={22} y={118} fontFamily={mono} fontWeight={800} fontSize={54} fill="#fff">
          DAY 1
        </text>
      </g>
      <g transform="translate(704 40)">
        <rect x={8} y={9} width={340} height={150} rx={12} fill="#000" opacity={0.7} />
        <rect width={340} height={150} rx={12} fill="#14110f" stroke={danger ? RED : "#8fd3ff"} strokeWidth={6} />
        <text x={22} y={48} fontFamily={font} fontWeight={900} fontSize={26} letterSpacing={2} fill="#8fd3ff">
          TEXTS STOP IN 7 DAYS
        </text>
        <text x={22} y={118} fontFamily={mono} fontWeight={800} fontSize={56} fill="#fff">
          {clockAt(T)}
        </text>
      </g>
      {T < 76.1 && (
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

// captions: narrator only; hidden over the chat screens (the bubbles carry the words) and the A/B cards
const HIDE: [number, number][] = [
  [76.1, 99],
];
const Captions: React.FC<{ T: number }> = ({ T }) => {
  if (HIDE.some(([a, b]) => T >= a && T < b)) return null;
  const groups: number[][] = [];
  let g: number[] = [];
  WORDS2.forEach(([w], i) => {
    g.push(i);
    if (g.length >= 3 || /[.?!,:…"]$/.test(w)) {
      groups.push(g);
      g = [];
    }
  });
  if (g.length) groups.push(g);
  const gi = groups.findIndex((gr, i) => T >= WORDS2[gr[0]][1] - 0.05 && (i + 1 >= groups.length || T < WORDS2[groups[i + 1][0]][1] - 0.05));
  if (gi < 0) return null;
  const gr = groups[gi];
  if (T > WORDS2[gr[gr.length - 1]][2] + 0.6) return null;
  const p = interpolate((T - WORDS2[gr[0]][1]) * 30, [0, 5], [0.86, 1], { ...C, easing: BACK });
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top: 1640, textAlign: "center", transform: `scale(${p})` }}>
      {gr.map((i) => {
        const [w, s0] = WORDS2[i];
        const next = WORDS2[i + 1]?.[1] ?? 999;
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

export const TextsTomorrow1: React.FC = () => {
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

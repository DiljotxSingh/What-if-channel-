import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { Kid, INK } from "../demo/Kid";
import { Person } from "../characters/Person";
import { Astronaut } from "../full/props";
import { Sfx } from "../full/scene-kit";
import { useT } from "../full/time";
import { BACK, C, OUT } from "../ep05/motion";
import { Bill, Burst, O, RED, YEL, rnd } from "../ep06/kit6";
import { GOLD, GREEN, H, Label, Spot, W, WallCal, font, money, pop, slam } from "./ShortBillion";
import { SEC8, WORDS8 } from "./short2Words";

// Ep 7 — Short #2 (Part 2 of the decision series). B won: rocket seats for the whole class.
// Script: episodes/ep07-billion/short2-script.md. Flash-forward (launch delayed) → "Okay. Back up. You voted B." →
// seats ($55M each, 16 kids) → broke... kind of → give it all away → storm, launch moves to day 32 → tickets are still money → A/B.
// Vertical-first 1080×1920 at 60 fps, no camera moves; the frame is still, things move inside it.
export const FPS8 = 60;
const HOLD = 1.1;
export const SHORT8_FRAMES = Math.round((SEC8 + HOLD) * FPS8);

const SILVER = "#e8ecf0";
const NIGHTSKY = "#0a0f24";

// ── props ────────────────────────────────────────────────────────────────────

const Rocket: React.FC<{ x: number; y: number; s?: number; flame?: number; steam?: number; T: number }> = ({ x, y, s = 1, flame = 0, steam = 0, T }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {steam > 0 &&
      Array.from({ length: 10 }).map((_, i) => (
        <circle key={i} cx={(i - 4.5) * 50 + Math.sin(T * 2 + i) * 20} cy={40 - ((T * 60 + i * 30) % 160)} r={40 + rnd(i) * 30} fill="#fff" opacity={0.35 * steam * (1 - ((T * 60 + i * 30) % 160) / 160)} />
      ))}
    {flame > 0 && <path d={`M -40 40 L 0 ${40 + 200 * flame * (0.8 + 0.2 * Math.sin(T * 40))} L 40 40 Z`} fill="#ffb020" {...O} strokeWidth={6} />}
    <path d="M -80 40 V -460 Q 0 -640 80 -460 V 40 Z" fill="#eef2fa" {...O} strokeWidth={10} />
    <rect x={-80} y={-200} width={160} height={40} fill={RED} {...O} strokeWidth={6} />
    <circle cy={-360} r={40} fill="#7fd8ff" {...O} strokeWidth={8} />
    <path d="M -80 -60 L -170 50 L -80 40 Z M 80 -60 L 170 50 L 80 40 Z" fill={RED} {...O} strokeWidth={8} />
  </g>
);

const Tower: React.FC = () => (
  <g stroke="#4a5470" strokeWidth={10}>
    <path d="M 160 1500 V 560 M 260 1500 V 560" />
    {Array.from({ length: 9 }).map((_, i) => (
      <path key={i} d={`M 160 ${600 + i * 100} L 260 ${660 + i * 100} M 260 ${600 + i * 100} L 160 ${660 + i * 100}`} strokeWidth={6} />
    ))}
    <path d="M 260 760 H 420" strokeWidth={14} />
  </g>
);

const Ticket: React.FC<{ x: number; y: number; s?: number; rot?: number; price?: string; glow?: number }> = ({ x, y, s = 1, rot = 0, price, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow > 0 && <rect x={-200} y={-110} width={400} height={220} rx={40} fill={GOLD} opacity={0.35 * glow} />}
    <path d="M -170 -80 H 170 V -24 A 24 24 0 0 0 170 24 V 80 H -170 V 24 A 24 24 0 0 0 -170 -24 Z" fill="#fff3c4" {...O} strokeWidth={8} />
    <path d="M 80 -80 V 80" stroke={INK} strokeWidth={4} strokeDasharray="10 10" />
    <text x={-45} y={-22} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={34} fill={INK}>
      ROCKET SEAT
    </text>
    <text x={-45} y={34} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={price ? 32 : 30} fill={price ? RED : "#7a6a55"}>
      {price ?? "1 PASSENGER"}
    </text>
    <path d="M 125 -20 L 125 -50 Q 135 -70 145 -50 V -20 Z" fill="#4f7fbf" stroke={INK} strokeWidth={3} />
  </g>
);

const Stamp: React.FC<{ x: number; y: number; T: number; at: number; text: string; color?: string; rot?: number; size?: number }> = ({ x, y, T, at, text, color = RED, rot = -8, size = 120 }) => {
  if (T < at) return null;
  const w = text.length * size * 0.66 + 80;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${slam(T, at)})`}>
      <rect x={-w / 2} y={-size * 0.75} width={w} height={size * 1.35} rx={18} fill="rgba(255,255,255,0.92)" stroke={color} strokeWidth={14} />
      <text y={size * 0.36} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={size} fill={color}>
        {text}
      </text>
    </g>
  );
};

const Jet: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -330 0 Q -200 -70 260 -40 Q 360 -20 330 10 Q 200 50 -300 40 Z" fill="#fff" {...O} strokeWidth={9} />
    <path d="M -40 0 L -200 180 L -110 180 L 90 10 Z" fill="#d9dde6" {...O} strokeWidth={8} />
    <path d="M -260 -20 L -360 -170 L -290 -170 L -200 -30 Z" fill={GOLD} {...O} strokeWidth={8} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <circle key={i} cx={-160 + i * 60} cy={-12} r={14} fill="#7fd8ff" stroke={INK} strokeWidth={4} />
    ))}
  </g>
);

const House: React.FC<{ x: number; y: number; s?: number; sign?: string; color?: string }> = ({ x, y, s = 1, sign, color = "#fff4dc" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-220} y={-380} width={440} height={380} fill={color} {...O} strokeWidth={10} />
    <path d="M -260 -370 L 0 -560 L 260 -370 Z" fill="#c9584a" {...O} strokeWidth={10} strokeLinejoin="round" />
    {[0, 1].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={-170 + c * 220} y={-330 + r * 150} width={120} height={100} rx={8} fill="#7fd8ff" {...O} strokeWidth={6} />))}
    <rect x={-50} y={-130} width={100} height={130} rx={8} fill="#8a5a3c" {...O} strokeWidth={6} />
    {sign && (
      <g transform="translate(0 -440)">
        <rect x={-150} y={-36} width={300} height={72} rx={12} fill={YEL} {...O} strokeWidth={6} />
        <text y={20} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={50} fill={INK}>
          {sign}
        </text>
      </g>
    )}
  </g>
);

const Toy: React.FC<{ x: number; y: number; i: number; s?: number }> = ({ x, y, i, s = 1 }) => {
  const c = ["#e5533d", "#4f7fbf", "#ffd23f", "#9ed39a", "#c78bff", "#ff9f43"][i % 6];
  return i % 2 ? <rect x={x - 34 * s} y={y - 34 * s} width={68 * s} height={68 * s} rx={10} fill={c} {...O} strokeWidth={5} /> : <circle cx={x} cy={y} r={34 * s} fill={c} {...O} strokeWidth={5} />;
};

const Rain: React.FC<{ T: number; k: number }> = ({ T, k }) =>
  k <= 0 ? null : (
    <g opacity={k} stroke="#9fb4d8" strokeWidth={4} strokeLinecap="round">
      {Array.from({ length: 70 }).map((_, i) => {
        const x = rnd(i) * (W + 200) - 100;
        const y = ((T * 1500 + rnd(i + 7) * 2200) % 2200) - 150;
        return <path key={i} d={`M ${x} ${y} l -14 46`} opacity={0.5} />;
      })}
    </g>
  );

const Bubble2: React.FC<{ x: number; y: number; T: number; at: number; text: string; size?: number; tail?: number }> = ({ x, y, T, at, text, size = 70, tail = -1 }) => {
  if (T < at) return null;
  const w = text.length * size * 0.62 + 90;
  return (
    <g transform={`translate(${x} ${y}) scale(${pop(T, at)})`}>
      <rect x={-w / 2} y={-size} width={w} height={size * 1.8} rx={size * 0.6} fill="#fff" {...O} strokeWidth={8} />
      <path d={`M ${tail * 40} ${size * 0.8} L ${tail * 110} ${size * 1.7} L ${tail * 110 - tail * 80} ${size * 0.8} Z`} fill="#fff" {...O} strokeWidth={8} strokeLinejoin="round" />
      <rect x={-w / 2 + 6} y={size * 0.55} width={w - 12} height={size * 0.3} fill="#fff" />
      <text y={size * 0.33} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={size} fill={INK}>
        {text}
      </text>
    </g>
  );
};

// ── scenes (T = Short seconds) ───────────────────────────────────────────────

/** 0 → 5.8: launch day at night; 16 kids in silver suits walk to the rocket. */
const P1Launch: React.FC<{ T: number }> = ({ T }) => {
  const walk = interpolate(T, [2.1, 5.8], [0, 1], C);
  const sweep = Math.sin(T * 0.9);
  return (
    <g>
      <rect width={W} height={H} fill={NIGHTSKY} />
      {Array.from({ length: 50 }).map((_, i) => (
        <circle key={i} cx={rnd(i) * W} cy={rnd(i + 21) * 1100} r={1.5 + rnd(i + 3) * 3} fill="#fff" opacity={0.4 + 0.4 * Math.sin(T * 3 + i)} />
      ))}
      {/* searchlights */}
      {[-1, 1].map((d) => (
        <path key={d} d={`M ${540 + d * 420} 1560 L ${540 + d * 120 + sweep * 160 * d} 300 L ${540 + d * 260 + sweep * 160 * d} 300 Z`} fill="rgba(255,245,200,0.09)" />
      ))}
      <Spot cx={640} cy={1000} r={600} o={0.22} color="170,200,255" />
      <rect y={1500} width={W} height={420} fill="#1c2236" />
      <Tower />
      <Rocket x={640} y={1500} s={1.25} steam={interpolate(T, [0.2, 2], [0, 1], C)} T={T} />
      <Label x={540} y={440} T={T} at={0.4} text="LAUNCH DAY" size={120} color="#fff" hit />
      {/* the class walking out in silver suits, two rows of eight */}
      {T >= 2.1 &&
        Array.from({ length: 16 }).map((_, i) => {
          const row = Math.floor(i / 8);
          const col = i % 8;
          const x = -120 + walk * 260 + col * 140 + row * 60;
          const y = 1700 + row * 110 + Math.abs(Math.sin(T * 6 + i)) * -10;
          return <Astronaut key={i} x={x} y={y} s={0.55 - row * 0.05} visor="#2b3f5f" />;
        })}
      <Label x={540} y={570} T={T} at={2.2} text="16 KIDS" size={110} color={GOLD} hit />
      <Label x={540} y={670} T={T} at={4.1} text="IN SILVER SUITS" size={70} color={SILVER} />
    </g>
  );
};

/** 5.8 → 9.6: the countdown board: 12, 11, 10... and it stops (HOLD flashes). */
const P2Count: React.FC<{ T: number }> = ({ T }) => {
  const n = T < 6.0 ? 12 : T < 6.73 ? 11 : 10;
  const held = T >= 8.55;
  const blink = held && Math.floor(T * 4) % 2 === 0;
  const red = interpolate(T, [5.8, 7.3], [0, 0.35], C) * (held ? 0.4 : 1) * (0.7 + 0.3 * Math.sin(T * 12));
  return (
    <g>
      <rect width={W} height={H} fill="#07070f" />
      <rect width={W} height={H} fill={RED} opacity={red} />
      <Rocket x={540} y={1880} s={0.9} steam={held ? 0.3 : 1} T={T} />
      <g transform="translate(540 820)">
        <rect x={-430} y={-280} width={860} height={560} rx={40} fill="#111" {...O} strokeWidth={12} />
        <rect x={-390} y={-240} width={780} height={480} rx={24} fill="#050505" />
        <text y={-150} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={50} fill="#ff8a7a" letterSpacing={6}>
          T-MINUS
        </text>
        <text y={140} textAnchor="middle" fontFamily="monospace" fontWeight={900} fontSize={330} fill={held ? "#ffb020" : RED} opacity={held && blink ? 0.25 : 1}>
          {String(n).padStart(2, "0")}
        </text>
      </g>
      {held && T < 9.62 && (
        <g transform={`translate(540 1250) scale(${pop(T, 8.6)})`}>
          <rect x={-200} y={-70} width={400} height={130} rx={20} fill="#ffb020" {...O} strokeWidth={10} />
          <text y={30} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={84} fill={INK}>
            HOLD
          </text>
        </g>
      )}
      <Label x={540} y={440} T={T} at={5.9} out={8.5} text="THE COUNTDOWN..." size={86} color="#fff" />
      <Label x={540} y={440} T={T} at={8.6} text="...STOPS." size={110} color="#ffb020" hit />
    </g>
  );
};

/** 9.6 → 11.45: DELAYED slams on the board. */
const P3Delayed: React.FC<{ T: number }> = ({ T }) => (
  <g>
    <rect width={W} height={H} fill="#100406" />
    <rect width={W} height={H} fill={RED} opacity={interpolate(T, [9.62, 9.8, 11.4], [0.75, 0.35, 0.15], C)} />
    <Rocket x={540} y={1880} s={0.9} T={T} />
    <g transform="translate(540 820)" opacity={0.6}>
      <rect x={-430} y={-280} width={860} height={560} rx={40} fill="#111" {...O} strokeWidth={12} />
      <text y={140} textAnchor="middle" fontFamily="monospace" fontWeight={900} fontSize={330} fill="#ffb020">
        10
      </text>
    </g>
    <Stamp x={540} y={840} T={T} at={9.82} text="DELAYED" size={150} />
    <Label x={540} y={1320} T={T} at={10.3} text="DAY 29" size={90} color="#fff" />
  </g>
);

/** 11.45 → 13.15: "Okay. Back up." — a tape rewind back to day 5. */
const P4Rewind: React.FC<{ T: number }> = ({ T }) => {
  const day = Math.round(interpolate(T, [11.6, 13.0], [29, 5], { ...C, easing: OUT }));
  return (
    <g>
      <rect width={W} height={H} fill="#101425" />
      {Array.from({ length: 14 }).map((_, i) => (
        <rect key={i} x={0} y={((i * 160 - T * 2400) % 2100 + 2100) % 2100 - 100} width={W} height={6 + rnd(i) * 14} fill="#fff" opacity={0.08 + rnd(i + 2) * 0.1} />
      ))}
      <g transform={`translate(540 860) scale(${pop(T, 11.5)})`}>
        <path d="M -40 -110 L -220 0 L -40 110 Z M 160 -110 L -20 0 L 160 110 Z" fill="#fff" {...O} strokeWidth={10} strokeLinejoin="round" />
      </g>
      <Label x={540} y={500} T={T} at={11.55} text="OKAY. BACK UP." size={100} color="#fff" />
      <g transform={`translate(540 1200) scale(${pop(T, 11.7)})`}>
        <rect x={-260} y={-90} width={520} height={180} rx={30} fill="#111" stroke={YEL} strokeWidth={8} />
        <text y={40} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={120} fill={YEL}>
          DAY {day}
        </text>
      </g>
    </g>
  );
};

/** 13.15 → 14.6: "You voted B." — the vote bar fills, B wins. Thanks for voting. */
const P5Voted: React.FC<{ T: number }> = ({ T }) => {
  const k = interpolate(T, [13.2, 14.0], [0, 1], { ...C, easing: OUT });
  return (
    <g>
      <rect width={W} height={H} fill="#14204a" />
      <Spot cy={900} r={700} o={0.3} color="120,170,255" />
      <Label x={540} y={520} T={T} at={13.2} text="YOU VOTED" size={110} color="#fff" />
      <g transform={`translate(540 860) scale(${slam(T, 13.9)})`}>
        <circle r={190} fill="#4f7fbf" {...O} strokeWidth={14} />
        <text y={90} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={260} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">
          B
        </text>
      </g>
      <g transform="translate(540 1200)">
        <rect x={-430} y={-40} width={860} height={80} rx={40} fill="#222" {...O} strokeWidth={6} />
        <rect x={-430} y={-40} width={860 * 0.38 * k} height={80} rx={40} fill="#c040c0" />
        <rect x={430 - 860 * 0.62 * k} y={-40} width={860 * 0.62 * k} height={80} rx={40} fill="#4f7fbf" />
        <text x={-400} y={110} fontFamily={font} fontWeight={900} fontSize={44} fill="#ff9ad5">
          A · PARTY
        </text>
        <text x={400} y={110} textAnchor="end" fontFamily={font} fontWeight={900} fontSize={44} fill="#9cc2ff">
          B · ROCKET
        </text>
      </g>
      <Label x={540} y={1450} T={T} at={14.0} text="THANKS FOR VOTING!" size={66} color={GOLD} />
    </g>
  );
};

/** 14.6 → 16.8: "A billion dollars. Thirty days." */
const P6Recap: React.FC<{ T: number }> = ({ T }) => (
  <g>
    <rect width={W} height={H} fill="#0d1a12" />
    <Spot cy={900} r={700} o={0.3} color="71,209,122" />
    {Array.from({ length: 16 }).map((_, i) => (
      <g key={i} transform={`translate(${rnd(i) * W} ${((T - 14.6) * (240 + rnd(i + 2) * 200) + rnd(i + 5) * 1900) % 2100 - 150}) rotate(${(T * 60 + i * 40) % 360})`}>
        <Bill x={0} y={0} s={0.42} />
      </g>
    ))}
    <Label x={540} y={760} T={T} at={14.7} text="$1,000,000,000" size={118} color={GREEN} hit />
    <g transform={`translate(540 1180) scale(${pop(T, 15.95)})`}>
      <rect x={-260} y={-110} width={520} height={220} rx={30} fill="#fff8ea" {...O} strokeWidth={10} />
      <rect x={-260} y={-110} width={520} height={70} rx={30} fill={RED} {...O} strokeWidth={10} />
      <text y={80} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill={INK}>
        30 DAYS
      </text>
    </g>
  </g>
);

/** 16.8 → 19.7: "And you just bought rocket seats for your whole class." */
const P7Bought: React.FC<{ T: number }> = ({ T }) => (
  <g>
    <rect width={W} height={H} fill="#1b1233" />
    <Spot cy={800} r={650} o={0.3} color="255,214,110" />
    {Array.from({ length: 16 }).map((_, i) => {
      const t0 = 17.3 + i * 0.07;
      const k = interpolate(T, [t0, t0 + 0.5], [0, 1], { ...C, easing: OUT });
      const tx = 140 + (i % 4) * 270;
      const ty = 560 + Math.floor(i / 4) * 210;
      return k > 0 ? <Ticket key={i} x={interpolate(k, [0, 1], [540, tx])} y={interpolate(k, [0, 1], [1500, ty])} s={0.55 * k} rot={(rnd(i) - 0.5) * 24} /> : null;
    })}
    <Label x={540} y={430} T={T} at={17.35} text="ROCKET SEATS" size={100} color={GOLD} hit />
    <Label x={540} y={1430} T={T} at={18.6} text="×16 — YOUR WHOLE CLASS" size={64} color="#fff" />
    <g transform="translate(540 1880)">
      <Kid x={0} y={0} s={0.62} expr="happy" leftHand={[-150, -380]} rightHand={[150, -380]} />
    </g>
  </g>
);

/** 19.7 → 23.15: one ticket: $55,000,000. EACH. */
const P8Price: React.FC<{ T: number }> = ({ T }) => (
  <g>
    <rect width={W} height={H} fill="#170d0d" />
    <Spot cy={900} r={700} o={0.3} color="255,120,90" />
    <Ticket x={540} y={880} s={2.3 * pop(T, 19.75, 0.35)} rot={-4 + Math.sin(T * 2) * 2} price={T >= 20.9 ? "$55,000,000" : "$ ? ? ?"} glow={T >= 20.9 ? 1 : 0} />
    <Stamp x={540} y={1330} T={T} at={22.45} text="EACH" size={130} />
  </g>
);

/** 23.15 → 25.5: "That's roughly the real price, by the way." */
const P9Real: React.FC<{ T: number }> = ({ T }) => (
  <g>
    <rect width={W} height={H} fill="#0f1a2c" />
    <g transform={`translate(540 860) rotate(-2) scale(${pop(T, 23.2)})`}>
      <rect x={-420} y={-300} width={840} height={600} rx={30} fill="#fbf7ea" {...O} strokeWidth={10} />
      <text y={-190} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={54} fill={INK}>
        REAL LIFE:
      </text>
      <text y={-90} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={44} fill="#5a4a3a">
        a private seat to the
      </text>
      <text y={-30} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={44} fill="#5a4a3a">
        space station
      </text>
      <text y={110} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={120} fill={RED}>
        ≈ $55M
      </text>
      <text y={230} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={30} fill="#8a7a6a">
        (reported price, 2022)
      </text>
    </g>
    <Stamp x={760} y={1260} T={T} at={24.3} text="REAL" color={GREEN} rot={10} size={100} />
  </g>
);

/** 25.5 → 30.3: the teacher reads the bill and sits down. "Sixteen seats?!" */
const P10Teacher: React.FC<{ T: number }> = ({ T }) => {
  const unroll = interpolate(T, [25.7, 26.9], [0, 1], { ...C, easing: OUT });
  const sit = T >= 26.98;
  return (
    <g>
      <rect width={W} height={H} fill="#e9dcc3" />
      <rect y={1480} width={W} height={440} fill="#a7835f" />
      {/* chalkboard */}
      <rect x={90} y={360} width={900} height={420} rx={16} fill="#2f4a3a" {...O} strokeWidth={12} />
      <text x={540} y={520} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={60} fill="#e9f2ea" opacity={0.9}>
        FIELD TRIP: SPACE
      </text>
      <text x={540} y={620} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={44} fill="#e9f2ea" opacity={0.7}>
        bring a jacket?
      </text>
      {/* chair */}
      <g transform="translate(400 1560)">
        <rect x={-120} y={-170} width={240} height={30} rx={8} fill="#7a5233" {...O} strokeWidth={6} />
        <rect x={-110} y={-420} width={30} height={260} fill="#7a5233" {...O} strokeWidth={6} />
        <path d="M -100 -140 V 0 M 100 -140 V 0" stroke={INK} strokeWidth={14} />
      </g>
      <Person who="okafor" x={400} y={sit ? 1560 : 1640} s={1.05} pose={sit ? "sit" : "stand"} expr={T >= 27.9 ? "surprised" : "curious"} look={[0, 0.6]} leftHand={[-120, -420]} rightHand={[230, -420]} talk={T >= 27.95 && T < 29.4} />
      {/* the bill, unrolling to the floor */}
      <g transform={`translate(720 ${sit ? 1140 : 1220})`}>
        <rect x={-110} y={-30} width={220} height={60 + 520 * unroll} fill="#fff" {...O} strokeWidth={6} />
        {Array.from({ length: Math.floor(unroll * 9) }).map((_, i) => (
          <rect key={i} x={-80} y={50 + i * 55} width={160 - (i % 2) * 40} height={12} rx={6} fill="#c9c2ad" />
        ))}
        {unroll > 0.9 && (
          <text y={50 + 520 * unroll - 10} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={34} fill={RED}>
            $880,000,000
          </text>
        )}
      </g>
      <Bubble2 x={540} y={900} T={T} at={27.98} text="SIXTEEN SEATS?!" size={78} tail={-0.6} />
    </g>
  );
};

/** 30.3 → 32.8: "Eight hundred and eighty million... gone." */
const P11Gone: React.FC<{ T: number }> = ({ T }) => {
  const drain = interpolate(T, [31.4, 32.4], [0, 1], { ...C, easing: (x) => x * x });
  return (
    <g>
      <rect width={W} height={H} fill="#0a0a12" />
      <Spot cy={1100} r={650} o={0.3 * (1 - drain)} />
      {Array.from({ length: 26 }).map((_, i) => (
        <g key={i} transform={`translate(${540 + (rnd(i) - 0.5) * 800 * (1 - drain * 0.7)} ${1250 - rnd(i + 3) * 400 + drain * (700 + rnd(i + 8) * 500)}) rotate(${rnd(i + 1) * 90 + drain * 200})`}>
          <Bill x={0} y={0} s={0.5} />
        </g>
      ))}
      <Label x={540} y={760} T={T} at={30.4} text="−$880,000,000" size={120} color={RED} hit />
      <Label x={540} y={980} T={T} at={32.1} text="GONE." size={140} color="#fff" hit />
    </g>
  );
};

/** 32.8 → 35.2: "You're basically broke. Kind of." */
const P12Broke: React.FC<{ T: number }> = ({ T }) => (
  <g>
    <rect width={W} height={H} fill="#1d1d24" />
    <Spot cy={1000} r={600} o={0.25} color="200,200,220" />
    <g transform="translate(540 1500)">
      <Kid x={0} y={0} s={1.1} expr={T >= 34.4 ? "curious" : "sad"} look={T >= 34.4 ? [0.8, -0.4] : [0, 0.5]} leftHand={[-210, -330]} rightHand={[210, -330]} headTilt={T >= 34.4 ? 8 : 0} />
      {/* pockets turned out */}
      <path d="M -230 -330 q -30 50 10 80 q 40 -10 30 -80 Z M 230 -330 q 30 50 -10 80 q -40 -10 -30 -80 Z" fill="#fff" {...O} strokeWidth={6} />
      {T >= 33.0 && <circle cx={-230 + Math.sin(T * 3) * 6} cy={-220 + ((T - 33) * 300) % 200} r={6} fill="#bbb" />}
    </g>
    <Stamp x={540} y={560} T={T} at={33.7} text="BROKE" size={140} />
    <Label x={780} y={800} T={T} at={34.46} text="...KIND OF." size={80} color={GOLD} rot={8} wob />
  </g>
);

/** 35.2 → 40.1: "Except the jet, the mansion, the toys. On day thirty, they still count." */
const P13Except: React.FC<{ T: number }> = ({ T }) => (
  <g>
    <rect width={W} height={H} fill="#1a0b0f" />
    <Spot cy={900} r={700} o={0.28} color="255,90,90" />
    <g transform={`translate(540 600) scale(${0.55 * pop(T, 35.84)})`}>
      <Jet x={0} y={0} />
    </g>
    <Label x={540} y={760} T={T} at={35.95} text="$75M" size={60} color={RED} />
    <g transform={`translate(300 1180) scale(${0.62 * pop(T, 36.44)})`}>
      <House x={0} y={0} />
    </g>
    <Label x={300} y={1260} T={T} at={36.55} text="$40M" size={60} color={RED} />
    {T >= 37.16 &&
      Array.from({ length: 9 }).map((_, i) => <Toy key={i} x={700 + (i % 3) * 90} y={1150 - Math.floor(i / 3) * 80} i={i} s={pop(T, 37.16 + i * 0.03)} />)}
    <Label x={790} y={1260} T={T} at={37.25} text="$2M" size={60} color={RED} />
    <Label x={540} y={1420} T={T} at={37.94} text="ON DAY 30..." size={74} color="#fff" />
    <Label x={540} y={1540} T={T} at={39.1} text="THEY STILL COUNT" size={86} color={GOLD} hit />
  </g>
);

/** 40.1 → 41.85: "So you give it all away." */
const P14Give: React.FC<{ T: number }> = ({ T }) => {
  const tie = interpolate(T, [40.3, 41.0], [0, 1], { ...C, easing: OUT });
  return (
    <g>
      <rect width={W} height={H} fill="#0f2a1c" />
      <Spot cy={900} r={700} o={0.35} color="120,255,170" />
      <g transform={`translate(540 900) scale(${pop(T, 40.15)})`}>
        <rect x={-260} y={-200} width={520} height={400} rx={20} fill="#e5533d" {...O} strokeWidth={12} />
        <rect x={-40} y={-200} width={80} height={400 * tie} fill={GOLD} {...O} strokeWidth={6} />
        <rect x={-260} y={-40} width={520 * tie} height={80} fill={GOLD} {...O} strokeWidth={6} />
        {tie > 0.95 && <path d="M 0 -200 q -140 -120 -150 -10 q 60 40 150 10 q 140 -120 150 -10 q -60 40 -150 10 Z" fill={GOLD} {...O} strokeWidth={8} />}
      </g>
      <Label x={540} y={1400} T={T} at={40.9} text="GIVE IT ALL AWAY" size={92} color="#fff" hit />
    </g>
  );
};

/** 41.85 → 43.3: the jet goes to a hospital. */
const P15Hospital: React.FC<{ T: number }> = ({ T }) => {
  const k = interpolate(T, [41.9, 43.0], [0, 1], { ...C, easing: OUT });
  return (
    <g>
      <rect width={W} height={H} fill="#bfe6ff" />
      <rect y={1450} width={W} height={470} fill="#8fd18a" />
      <g transform="translate(760 1450)">
        <rect x={-260} y={-700} width={520} height={700} fill="#fff" {...O} strokeWidth={10} />
        <rect x={-60} y={-640} width={120} height={120} fill="#fff" />
        <path d="M -20 -660 H 20 V -620 H 60 V -580 H 20 V -540 H -20 V -580 H -60 V -620 H -20 Z" fill={RED} {...O} strokeWidth={4} />
        {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-210 + c * 150} y={-470 + r * 140} width={110} height={90} rx={8} fill="#7fd8ff" {...O} strokeWidth={5} />))}
        <text y={-720} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={56} fill={INK}>
          HOSPITAL
        </text>
      </g>
      <g transform={`translate(${-300 + k * 650} ${700 + k * 500})`}>
        <Jet x={0} y={0} s={0.55} rot={10 - k * 10} />
        <path d="M -20 -20 H 20 V 20 H -20 Z M -8 -32 H 8 V 32 H -8 Z M -32 -8 H 32 V 8 H -32 Z" fill={RED} transform="translate(-60 -8)" />
      </g>
      <Label x={540} y={460} T={T} at={41.95} text="JET → HOSPITAL" size={90} color="#fff" />
    </g>
  );
};

/** 43.3 → 44.9: the mansion becomes a school. */
const P16School: React.FC<{ T: number }> = ({ T }) => (
  <g>
    <rect width={W} height={H} fill="#8fd3ff" />
    <rect y={1500} width={W} height={420} fill="#7ccf6a" />
    <House x={540} y={1500} s={1.25} sign={T >= 44.28 ? "SCHOOL" : undefined} />
    {T >= 43.6 &&
      Array.from({ length: 5 }).map((_, i) => {
        const k = ((T - 43.6) * 0.8 + i * 0.18) % 1;
        return (
          <g key={i} transform={`translate(${100 + k * 400 + i * 10} 1560)`}>
            <Person who={(["girl", "maya", "leo", "girl", "maya"] as const)[i]} x={0} y={0} s={0.38} pose="walk" expr="happy" />
          </g>
        );
      })}
    <Label x={540} y={460} T={T} at={43.4} text="MANSION → SCHOOL" size={84} color="#fff" />
  </g>
);

/** 44.9 → 47.4: every toy to every kid on your street. */
const P17Street: React.FC<{ T: number }> = ({ T }) => (
  <g>
    <rect width={W} height={H} fill="#ffd9a8" />
    {[0, 1, 2].map((i) => (
      <House key={i} x={180 + i * 360} y={1050} s={0.5} color={["#fff4dc", "#dff1ff", "#ffe6f0"][i]} />
    ))}
    <rect y={1050} width={W} height={870} fill="#9aa4b0" />
    <path d="M 0 1250 H 1080" stroke="#fff" strokeWidth={12} strokeDasharray="70 50" />
    {Array.from({ length: 6 }).map((_, i) => {
      const t0 = 45.1 + i * 0.25;
      const k = interpolate(T, [t0, t0 + 0.6], [0, 1], { ...C, easing: OUT });
      const kx = 120 + i * 170;
      return (
        <g key={i}>
          <Person who={(["girl", "leo", "maya", "girl", "leo", "maya"] as const)[i]} x={kx} y={1560} s={0.4} expr={k > 0.9 ? "happy" : "neutral"} leftHand={k > 0.9 ? [-90, -330] : undefined} rightHand={k > 0.9 ? [90, -330] : undefined} />
          {k > 0 && <Toy x={interpolate(k, [0, 1], [540, kx])} y={interpolate(k, [0, 1], [1150, 1300]) - Math.sin(k * Math.PI) * 300} i={i} s={0.8} />}
        </g>
      );
    })}
    <Label x={540} y={460} T={T} at={45.0} text="TOYS → EVERY KID" size={84} color="#fff" />
    <Label x={540} y={580} T={T} at={46.5} text="ON YOUR STREET" size={70} color={RED} />
  </g>
);

/** 47.4 → 49.5: "Then the sky turns black." Storm over the launch pad. */
const P18Storm: React.FC<{ T: number }> = ({ T }) => {
  const dark = interpolate(T, [47.5, 48.6], [0, 1], C);
  const flash = T > 48.76 && T < 49.0 ? 1 - (T - 48.76) / 0.24 : 0;
  const sky = `rgb(${Math.round(120 - 110 * dark)},${Math.round(170 - 158 * dark)},${Math.round(230 - 200 * dark)})`;
  return (
    <g>
      <rect width={W} height={H} fill={sky} />
      {Array.from({ length: 6 }).map((_, i) => (
        <g key={i} transform={`translate(${((i * 260 + T * 60) % 1500) - 200} ${300 + (i % 3) * 140}) scale(${0.6 + dark})`} opacity={dark}>
          <ellipse rx={220} ry={80} fill="#2a2f3e" />
          <ellipse cx={120} cy={-40} rx={160} ry={80} fill="#323848" />
        </g>
      ))}
      {flash > 0 && <path d="M 640 300 L 560 620 L 650 620 L 520 1000" fill="none" stroke="#fffbe0" strokeWidth={16} strokeLinejoin="round" opacity={flash} />}
      <rect y={1500} width={W} height={420} fill="#1c2236" />
      <Tower />
      <Rocket x={640} y={1500} s={1.25} T={T} />
      <Rain T={T} k={dark} />
      <rect width={W} height={H} fill="#fff" opacity={flash * 0.6} />
      <Label x={540} y={1250} T={T} at={48.4} text="STORM" size={130} color="#fff" hit />
    </g>
  );
};

/** 49.5 → 51.9: the launch moves to day 32 — past the end of your calendar. */
const P19Day32: React.FC<{ T: number }> = ({ T }) => {
  const arrow = interpolate(T, [50.5, 51.1], [0, 1], { ...C, easing: OUT });
  return (
    <g>
      <rect width={W} height={H} fill="#0e1220" />
      <Rain T={T} k={0.5} />
      <WallCal T={T} x={480} y={820} s={0.95} />
      {/* day 29 (bottom-left cell) circled, then an arrow runs off the end of the calendar */}
      <path d="M 215 1103 A 62 58 0 1 1 214 1095" fill="none" stroke="#ffb020" strokeWidth={10} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - interpolate(T, [49.7, 50.2], [0, 1], C)} />
      {arrow > 0 && <path d={`M 215 1170 C 300 1420, 600 1560, ${215 + 540 * arrow} ${1170 + 200 * arrow}`} fill="none" stroke={RED} strokeWidth={16} strokeLinecap="round" />}
      <g transform={`translate(880 1380) scale(${pop(T, 50.92)})`}>
        <rect x={-150} y={-100} width={300} height={200} rx={24} fill="#fff" stroke={RED} strokeWidth={12} />
        <text y={-30} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={40} fill={RED}>
          DAY
        </text>
        <text y={70} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill={RED}>
          32
        </text>
      </g>
      <Label x={540} y={420} T={T} at={49.6} text="LAUNCH MOVES TO..." size={78} color="#fff" />
      <Label x={420} y={1530} T={T} at={51.2} text="TOO LATE!" size={80} color={GOLD} rot={-6} hit />
    </g>
  );
};

/** 51.9 → 54.6: the tickets in your pocket — still money. */
const P20Pocket: React.FC<{ T: number }> = ({ T }) => {
  const up = interpolate(T, [52.2, 52.9], [0, 1], { ...C, easing: OUT });
  return (
    <g>
      <rect width={W} height={H} fill="#1a0b0f" />
      <Spot cy={900} r={650} o={0.35} color="255,190,90" />
      <Rain T={T} k={0.3} />
      {/* hoodie pocket */}
      <rect x={140} y={1080} width={800} height={520} rx={60} fill="#f2b33d" {...O} strokeWidth={12} />
      <path d="M 220 1180 Q 540 1120 860 1180 V 1600 H 220 Z" fill="#d38f22" {...O} strokeWidth={10} />
      {Array.from({ length: 5 }).map((_, i) => (
        <Ticket key={i} x={540 + (i - 2) * 60} y={1150 - up * (220 + i * 30)} s={0.9} rot={(i - 2) * 9} glow={T >= 53.66 ? 1 : 0} />
      ))}
      <path d="M 220 1180 Q 540 1120 860 1180 V 1600 H 220 Z" fill="#d38f22" {...O} strokeWidth={10} />
      <Label x={540} y={470} T={T} at={52.2} text="THE TICKETS?" size={100} color="#fff" />
      <Label x={540} y={620} T={T} at={53.66} text="STILL MONEY" size={120} color={RED} hit />
    </g>
  );
};

/** 54.6 → 57.4: your best friend grabs your arm. "What do we do?" */
const P21Friend: React.FC<{ T: number }> = ({ T }) => {
  const grab = interpolate(T, [55.3, 55.7], [0, 1], { ...C, easing: OUT });
  return (
    <g>
      <rect width={W} height={H} fill="#141a2c" />
      <Rain T={T} k={0.8} />
      <rect y={1560} width={W} height={360} fill="#1c2236" />
      <g transform="translate(330 1570)">
        <Kid x={0} y={0} s={0.95} expr="surprised" look={[0.6, 0]} />
      </g>
      <g transform="translate(760 1570)">
        <Person who="maya" x={0} y={0} s={0.95} flip expr="surprised" look={[-0.8, 0]} leftHand={[-120 - 220 * grab, -420]} rightHand={[-60 - 140 * grab, -330]} talk={T >= 56.3 && T < 57.1} />
      </g>
      <Label x={540} y={430} T={T} at={54.7} text="YOUR BEST FRIEND" size={80} color={GOLD} />
      <Bubble2 x={620} y={700} T={T} at={56.35} text="WHAT DO WE DO?" size={74} tail={0.6} />
    </g>
  );
};

/** 57.4 → 66.65: A (top) / B (bottom), then COMMENT A OR B. */
const Choice2: React.FC<{ T: number }> = ({ T }) => {
  const pa = pop(T, 57.45, 0.35);
  const pb = pop(T, 61.39, 0.35);
  const focusA = T >= 57.45 && T < 61.39;
  const focusB = T >= 61.39 && T < 65.2;
  const both = T >= 65.2;
  const pulse = both ? 1 + 0.025 * Math.sin(T * 8) : 1;
  const lift = interpolate(T, [59.6, 61.2], [0, 1], { ...C, easing: (x) => x * x });
  const flame = 0.7 + 0.3 * Math.sin(T * 40);
  return (
    <g>
      <rect width={W} height={H} fill="#0d0b1e" />
      {/* A — give the tickets away: the rocket leaves without you */}
      <g transform={`translate(540 640) scale(${pa * pulse}) translate(-540 -640)`} opacity={focusB ? 0.4 : 1}>
        <rect x={30} y={330} width={1020} height={600} rx={40} fill="#14204a" {...O} strokeWidth={10} />
        {Array.from({ length: 24 }).map((_, i) => (
          <circle key={i} cx={60 + rnd(i) * 960} cy={450 + rnd(i + 8) * 460} r={2 + rnd(i + 3) * 3} fill="#fff" opacity={0.6} />
        ))}
        <rect x={30} y={330} width={1020} height={110} rx={40} fill="#4f7fbf" {...O} strokeWidth={10} />
        <text x={540} y={412} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={64} fill="#fff" stroke={INK} strokeWidth={12} paintOrder="stroke">
          A · GIVE THEM AWAY
        </text>
        <g transform={`translate(250 ${900 - lift * 300})`}>
          {lift > 0 && <path d={`M -30 20 L 0 ${20 + 110 * flame} L 30 20 Z`} fill="#ffb020" {...O} strokeWidth={5} />}
          <path d="M -45 20 V -200 Q 0 -300 45 -200 V 20 Z" fill="#eef2fa" {...O} strokeWidth={7} />
          <circle cy={-140} r={24} fill="#7fd8ff" {...O} strokeWidth={5} />
          <path d="M -45 -30 L -90 30 L -45 20 Z M 45 -30 L 90 30 L 45 20 Z" fill={RED} {...O} strokeWidth={5} />
        </g>
        <g transform="translate(250 925)">
          <Kid x={0} y={0} s={0.3} expr={lift > 0.5 ? "sad" : "soft"} look={[0, -1]} rightHand={[60, -330]} />
        </g>
        {[
          [59.35, "CLASS FLIES", "#cfe2ff"],
          [60.47, "WITHOUT YOU", "#ff8a7a"],
        ].map(([at, txt, col], i) =>
          T >= (at as number) ? (
            <g key={i} transform={`translate(450 ${620 + i * 110}) scale(${pop(T, at as number, 0.25)})`}>
              <text fontFamily={font} fontWeight={900} fontSize={70} fill={col as string} stroke={INK} strokeWidth={12} paintOrder="stroke">
                {txt}
              </text>
            </g>
          ) : null,
        )}
      </g>
      {/* B — cancel, refund, spend $880M in one day */}
      <g transform={`translate(540 1270) scale(${pb * pulse}) translate(-540 -1270)`} opacity={focusA ? 0.4 : 1}>
        <rect x={30} y={970} width={1020} height={600} rx={40} fill="#0f2418" {...O} strokeWidth={10} />
        <rect x={30} y={970} width={1020} height={110} rx={40} fill="#2f9a5a" {...O} strokeWidth={10} />
        <text x={540} y={1052} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={64} fill="#fff" stroke={INK} strokeWidth={12} paintOrder="stroke">
          B · CANCEL + REFUND
        </text>
        {T >= 61.95 && (
          <g transform="translate(250 1300)">
            <Ticket x={0} y={-40} s={0.75} rot={-8} />
            <path d="M -130 -110 L 130 30 M 130 -110 L -130 30" stroke={RED} strokeWidth={18} strokeLinecap="round" opacity={pop(T, 61.95)} />
          </g>
        )}
        {T >= 62.89 &&
          Array.from({ length: 12 }).map((_, i) => (
            <g key={i} transform={`translate(${250 + (rnd(i) - 0.5) * 380} ${1500 - ((T - 62.89) * 300 + rnd(i + 4) * 200) % 380}) rotate(${(T * 80 + i * 30) % 360})`}>
              <Bill x={0} y={0} s={0.3} />
            </g>
          ))}
        {[
          [62.89, "$880M BACK", "#9ef0a0"],
          [63.53, "SPEND IT ALL", "#ffe15a"],
          [64.57, "IN ONE DAY", "#ff8a7a"],
        ].map(([at, txt, col], i) =>
          T >= (at as number) ? (
            <g key={i} transform={`translate(450 ${1230 + i * 100}) scale(${pop(T, at as number, 0.25)})`}>
              <text fontFamily={font} fontWeight={900} fontSize={66} fill={col as string} stroke={INK} strokeWidth={12} paintOrder="stroke">
                {txt}
              </text>
            </g>
          ) : null,
        )}
      </g>
      {both && (
        <g transform={`translate(540 1690) scale(${pop(T, 65.25) * pulse})`}>
          <rect x={-450} y={-70} width={900} height={140} rx={70} fill={YEL} {...O} strokeWidth={10} />
          <text y={26} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={76} fill={INK}>
            COMMENT A OR B
          </text>
        </g>
      )}
    </g>
  );
};

/** 66.65 → end: the loop line, back to black + the $1 bill. */
const PLoop: React.FC<{ T: number }> = ({ T }) => (
  <g>
    <rect width={W} height={H} fill="#040409" />
    <Spot cy={960} r={500} o={0.25} />
    <g transform={`translate(540 ${960 + Math.sin(T * 2.5) * 16}) rotate(${Math.sin(T * 1.7) * 6}) scale(${pop(T, 66.75, 0.4)})`}>
      <rect x={-200} y={-90} width={400} height={180} rx={14} fill="#9ed39a" {...O} strokeWidth={9} />
      <text y={32} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={100} fill="#2e6a3a">
        $1
      </text>
    </g>
    <Label x={540} y={1260} T={T} at={68.6} text="YOU LOSE IT ALL" size={100} color={RED} hit />
    <Burst x={540} y={960} at={68.65 * 30} n={30} colors={[RED, "#fff", GOLD]} spread={600} life={50} />
  </g>
);

// ── header: title + money left + day ────────────────────────────────────────
const MONEY_KEYS: [number, number][] = [
  [11.5, 1e9],
  [30.4, 1e9],
  [31.4, 120e6],
  [42.2, 120e6],
  [42.6, 45e6],
  [43.9, 45e6],
  [44.3, 5e6],
  [46.3, 5e6],
  [46.7, 3e6],
  [53.6, 3e6],
  [54.1, 883e6],
];
const DAY_KEYS: [number, number][] = [
  [0, 29],
  [11.6, 5],
  [25.5, 6],
  [40.1, 9],
  [47.4, 29],
];
const Header: React.FC<{ T: number }> = ({ T }) => {
  let m = MONEY_KEYS[0][1];
  for (let i = 1; i < MONEY_KEYS.length; i++) {
    const [t0, v0] = MONEY_KEYS[i - 1];
    const [t1, v1] = MONEY_KEYS[i];
    if (T >= t0) m = T >= t1 ? v1 : interpolate(T, [t0, t1], [v0, v1], { ...C, easing: OUT });
  }
  let d = 0;
  for (const [t, v] of DAY_KEYS) if (T >= t) d = v;
  const showMoney = T >= 11.5 && T < 57.4;
  const red = T >= 53.6 && T < 57.4;
  return (
    <g>
      <defs>
        <linearGradient id="hdr8" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity={0.9} />
          <stop offset="1" stopColor="#000" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect width={W} height={330} fill="url(#hdr8)" />
      <text x={540} y={86} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={52} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">
        $1 BILLION IN 30 DAYS
      </text>
      <text x={540} y={150} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={46} fill={GOLD} stroke={INK} strokeWidth={10} paintOrder="stroke">
        PART 2 · YOU CHOSE THE ROCKET
      </text>
      {T < 11.5 && T >= 0.3 && (
        <g transform={`translate(540 246) scale(${pop(T, 0.3)})`}>
          <rect x={-170} y={-48} width={340} height={96} rx={48} fill="#3a1014" stroke={RED} strokeWidth={5} />
          <text y={17} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={46} fill={YEL}>
            DAY 29
          </text>
        </g>
      )}
      {showMoney && (
        <g transform={`translate(540 246) scale(${pop(T, 11.5)})`}>
          <rect x={-380} y={-48} width={760} height={96} rx={48} fill={red ? "#3a1014" : "#0f2418"} stroke={red ? RED : GREEN} strokeWidth={5} />
          <text x={-345} y={14} fontFamily={font} fontWeight={900} fontSize={30} fill="#9aa5b1">
            LEFT
          </text>
          <text x={-260} y={17} fontFamily={font} fontWeight={900} fontSize={46} fill={red ? "#ff8a7a" : GREEN}>
            {money(m)}
          </text>
          <path d="M 190 -30 V 30" stroke="rgba(255,255,255,0.4)" strokeWidth={4} />
          <text x={280} y={17} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={44} fill={YEL}>
            DAY {d}
          </text>
        </g>
      )}
    </g>
  );
};

// captions: hidden in the cold open (big labels carry it) and on the A/B cards
const Captions: React.FC<{ T: number }> = ({ T }) => {
  if (T < 11.45 || (T >= 57.4 && T < 66.65)) return null;
  const groups: number[][] = [];
  let g: number[] = [];
  WORDS8.forEach(([w], i) => {
    g.push(i);
    if (g.length >= 3 || /[.?!,:]["]?$/.test(w)) {
      groups.push(g);
      g = [];
    }
  });
  if (g.length) groups.push(g);
  const gi = groups.findIndex((gr, i) => T >= WORDS8[gr[0]][1] - 0.05 && (i + 1 >= groups.length || T < WORDS8[groups[i + 1][0]][1] - 0.05));
  if (gi < 0) return null;
  const gr = groups[gi];
  const p = interpolate((T - WORDS8[gr[0]][1]) * 30, [0, 5], [0.86, 1], { ...C, easing: BACK });
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top: 1600, textAlign: "center", transform: `scale(${p})` }}>
      {gr.map((i) => {
        const [w, s0] = WORDS8[i];
        const next = WORDS8[i + 1]?.[1] ?? 99;
        const on = T >= s0 - 0.03;
        const cur = on && T < next - 0.03;
        return (
          <span
            key={i}
            style={{
              fontFamily: font,
              fontWeight: 900,
              fontSize: 92,
              lineHeight: 1.1,
              color: cur ? GOLD : on ? "#fff" : "rgba(255,255,255,0.35)",
              WebkitTextStroke: `16px ${INK}`,
              paintOrder: "stroke fill",
              marginRight: 24,
              textTransform: "uppercase",
              display: "inline-block",
            }}
          >
            {w.replace(/"/g, "")}
          </span>
        );
      })}
    </div>
  );
};

const SCENES: [number, React.FC<{ T: number }>][] = [
  [0, P1Launch],
  [5.8, P2Count],
  [9.6, P3Delayed],
  [11.45, P4Rewind],
  [13.15, P5Voted],
  [14.6, P6Recap],
  [16.8, P7Bought],
  [19.7, P8Price],
  [23.15, P9Real],
  [25.5, P10Teacher],
  [30.3, P11Gone],
  [32.8, P12Broke],
  [35.2, P13Except],
  [40.1, P14Give],
  [41.85, P15Hospital],
  [43.3, P16School],
  [44.9, P17Street],
  [47.4, P18Storm],
  [49.5, P19Day32],
  [51.9, P20Pocket],
  [54.6, P21Friend],
  [57.4, Choice2],
  [66.65, PLoop],
];

// [name, start s, volume, duration (30-fps frames)?]. The opening's drone/rumble/heartbeat/countdown/boom live in the music track.
const SFX: [string, number, number, number?][] = [
  ["reverse-suck", 11.45, 0.45],
  ["rewind-tape", 11.6, 0.35, 45],
  ["smash-hit", 13.9, 0.4],
  ["crowd-cheer", 14.0, 0.2, 50],
  ["can-pop", 14.7, 0.4],
  ["stamp", 15.95, 0.4],
  ["paper-slide", 17.3, 0.35],
  ["sparkle", 17.4, 0.35],
  ["whoosh", 19.7, 0.3],
  ["low-boom", 20.9, 0.4],
  ["stamp", 22.45, 0.5],
  ["page-flip", 23.15, 0.4],
  ["ding", 24.3, 0.35],
  ["paper-slide", 25.7, 0.4],
  ["chair-scrape", 26.95, 0.45],
  ["thud", 27.05, 0.35],
  ["glass-smash", 30.4, 0.3],
  ["sub-drop", 31.4, 0.45],
  ["power-down", 32.1, 0.35],
  ["buzz-wrong", 33.7, 0.3],
  ["boing", 34.46, 0.35],
  ["text-pop", 35.84, 0.4],
  ["text-pop", 36.44, 0.4],
  ["text-pop", 37.16, 0.4],
  ["stamp", 39.1, 0.4],
  ["sparkle", 40.95, 0.45],
  ["engine-rev", 41.9, 0.3, 40],
  ["ding", 42.6, 0.35],
  ["class-laugh", 43.6, 0.25, 45],
  ["ding", 44.28, 0.35],
  ["boing", 45.2, 0.3],
  ["crowd-cheer", 45.6, 0.2, 50],
  ["rain", 47.5, 0.35, 300],
  ["thunder", 48.7, 0.6],
  ["pen-scratch", 49.7, 0.4],
  ["whoosh", 50.5, 0.3],
  ["stamp", 50.92, 0.45],
  ["low-boom", 53.66, 0.5],
  ["shimmer", 53.7, 0.35],
  ["rain", 54.6, 0.25, 85],
  ["heartbeat", 55.4, 0.45, 60],
  ["low-boom", 57.45, 0.45],
  ["text-pop", 57.5, 0.5],
  ["engine-rev", 59.6, 0.35, 50],
  ["text-pop", 61.4, 0.5],
  ["paper-slide", 61.95, 0.4],
  ["can-pop", 62.9, 0.4],
  ["ding", 65.25, 0.5],
  ["heartbeat", 66.65, 0.5, 60],
  ["sub-drop", 68.6, 0.55],
];

export const ShortBillion2: React.FC = () => {
  const T = useT() / 30;
  let Scene = SCENES[0][1];
  let cut = 0;
  for (const [t, S] of SCENES)
    if (T >= t) {
      Scene = S;
      cut = t;
    }
  const flash = cut > 0 ? interpolate(T - cut, [0, 0.12], [0.3, 0], C) : 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute" }}>
        <Scene T={T} />
        <rect width={W} height={H} fill="#fff" opacity={flash} />
        <Header T={T} />
      </svg>
      <Captions T={T} />
      {SFX.map(([n, at, v, d], i) => (
        <Sfx key={i} name={n} at={at * 30} vol={v} dur={d} />
      ))}
      <Audio name="Voice" src={staticFile("ep07/short2-voice.mp3")} />
      <Audio name="Music" src={staticFile("ep07/short2-music.wav")} />
    </AbsoluteFill>
  );
};

import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { Kid, INK } from "../demo/Kid";
import { Sfx } from "../full/scene-kit";
import { useT } from "../full/time";
import { BACK, C, OUT } from "../ep05/motion";
import { Bill, Burst, O, RED, YEL, rnd } from "../ep06/kit6";
import { SEC7, WORDS7 } from "./short1Words";

// Ep 7 — Short #1: "What If You Got $1 Billion but Had to Spend It in 30 Days?"
// Script: episodes/ep07-billion/short1-script.md (dopamine loop: stakes → big question → head fake → re-hook, A/B mid-story).
// Vertical-first 1080×1920 at 60 fps. No camera moves: the frame is still, things move inside it. New picture every ~2–3 s.
export const FPS7 = 60;
const HOLD = 0.9;
export const SHORT7_FRAMES = Math.round((SEC7 + HOLD) * FPS7);

export const W = 1080;
export const H = 1920;
export const font = "Inter Display";
export const GOLD = "#ffcf3f";
export const GREEN = "#47d17a";
export const pop = (T: number, at: number, d = 0.3) => interpolate(T, [at, at + d], [0, 1], { ...C, easing: BACK });
export const slam = (T: number, at: number) => interpolate(T, [at, at + 0.18], [2.4, 1], { ...C, easing: OUT });
export const money = (n: number) => "$" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

export const Label: React.FC<{ x: number; y: number; T: number; at: number; text: string; size?: number; color?: string; rot?: number; wob?: boolean; hit?: boolean; out?: number }> = ({ x, y, T, at, text, size = 90, color = YEL, rot = 0, wob, hit, out }) => {
  if (T < at || (out !== undefined && T > out)) return null;
  const p = hit ? slam(T, at) : pop(T, at);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot + (wob ? Math.sin(T * 9) * 3 : 0)}) scale(${p})`}>
      <text textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={size} fill={color} stroke={INK} strokeWidth={size / 6} paintOrder="stroke">
        {text}
      </text>
    </g>
  );
};

export const Spot: React.FC<{ cx?: number; cy?: number; r?: number; o?: number; color?: string }> = ({ cx = 540, cy = 960, r = 620, o = 0.35, color = "255,214,110" }) => (
  <g>
    <defs>
      <radialGradient id={`sp${cx}${cy}${r}`}>
        <stop offset="0" stopColor={`rgb(${color})`} stopOpacity={o} />
        <stop offset="1" stopColor={`rgb(${color})`} stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={cx} cy={cy} r={r} fill={`url(#sp${cx}${cy}${r})`} />
  </g>
);

export const Coin: React.FC<{ x: number; y: number; s?: number; spin?: number }> = ({ x, y, s = 1, spin = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * Math.max(0.15, Math.abs(Math.cos(spin)))} ${s})`}>
    <circle r={40} fill={GOLD} {...O} strokeWidth={6} />
    <text y={16} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={44} fill="#b8860b">
      $
    </text>
  </g>
);

const GoldPile: React.FC<{ T: number; crumble?: number }> = ({ T, crumble = 0 }) => (
  <g>
    {Array.from({ length: 60 }).map((_, i) => {
      const row = Math.floor(Math.sqrt(i * 2));
      const x = 540 + (rnd(i) - 0.5) * (700 - row * 50);
      const y = 1420 - row * 38 + rnd(i + 3) * 20;
      const fall = crumble * (300 + rnd(i + 9) * 900);
      return <Coin key={i} x={x + crumble * (rnd(i + 5) - 0.5) * 500} y={y + fall} s={0.9} spin={T * 2 + i} />;
    })}
  </g>
);

// ── scenes (T = Short seconds) ───────────────────────────────────────────────

/** 0–3.6: darkness, a briefcase. "You just got... one billion dollars." */
const S1Case: React.FC<{ T: number }> = ({ T }) => {
  const open = interpolate(T, [1.35, 1.75], [0, 1], { ...C, easing: OUT });
  const glow = interpolate(T, [1.35, 1.9], [0, 1], C);
  return (
    <g>
      <rect width={W} height={H} fill="#040409" />
      {/* a thin spotlight cone from above */}
      <path d={`M 470 0 L 610 0 L ${820 + glow * 80} 1500 L ${260 - glow * 80} 1500 Z`} fill={`rgba(255,240,200,${0.05 + 0.08 * glow})`} />
      <ellipse cx={540} cy={1480} rx={360} ry={40} fill="rgba(255,240,200,0.12)" />
      <Spot cy={1150} r={700} o={0.5 * glow} />
      {/* rays */}
      {glow > 0 &&
        Array.from({ length: 14 }).map((_, i) => (
          <path key={i} d="M 0 0 L -30 -900 L 30 -900 Z" fill={GOLD} opacity={0.18 * glow} transform={`translate(540 1180) rotate(${-90 + i * 13 + Math.sin(T + i) * 3})`} />
        ))}
      {/* briefcase */}
      <g transform="translate(540 1340)">
        <rect x={-300} y={-40} width={600} height={200} rx={24} fill="#2a1b12" {...O} strokeWidth={10} />
        <rect x={-70} y={-90} width={140} height={60} rx={16} fill="none" stroke={INK} strokeWidth={22} />
        <rect x={-70} y={-90} width={140} height={60} rx={16} fill="none" stroke="#5b3a24" strokeWidth={12} />
        {/* gold inside */}
        <rect x={-280} y={-30} width={560} height={40} fill={GOLD} opacity={glow} />
        <g transform={`translate(0 -40) scale(1 ${1 - 1.9 * open})`}>
          <rect x={-300} y={-150} width={600} height={150} rx={24} fill="#3b2618" {...O} strokeWidth={10} />
          <rect x={-40} y={-30} width={80} height={30} rx={6} fill={GOLD} {...O} strokeWidth={5} />
        </g>
      </g>
      {/* stacks of bills rising out */}
      {open > 0.3 &&
        Array.from({ length: 10 }).map((_, i) => {
          const k = Math.max(0, Math.min(1, (T - 1.5 - i * 0.05) * 1.6));
          return (
            <g key={i} transform={`translate(${540 + (i - 4.5) * 70} ${1300 - k * (300 + rnd(i) * 350)}) rotate(${(rnd(i + 4) - 0.5) * 60 * k})`}>
              <Bill x={0} y={0} s={0.6} />
            </g>
          );
        })}
      <Label x={540} y={720} T={T} at={1.85} text="$1,000,000,000" size={128} color={GOLD} hit />
      <Burst x={540} y={1200} at={1.85 * 30} n={40} colors={[GOLD, "#fff", GREEN]} spread={700} life={50} />
    </g>
  );
};

/** 3.6–7.3: "The catch? Spend every cent in thirty days." */
const S2Thirty: React.FC<{ T: number }> = ({ T }) => {
  const flip = Math.min(30, Math.max(0, Math.floor((T - 5.9) * 40)));
  return (
    <g>
      <rect width={W} height={H} fill="#0b0b1a" />
      <Spot cy={900} r={700} o={0.25} color="255,90,90" />
      <Label x={540} y={520} T={T} at={3.65} text="THE CATCH?" size={110} color="#fff" hit />
      {/* calendar grid filling up */}
      <g transform={`translate(540 1000) scale(${pop(T, 4.4, 0.35)})`}>
        <rect x={-380} y={-260} width={760} height={560} rx={30} fill="#fff8ea" {...O} strokeWidth={10} />
        <rect x={-380} y={-260} width={760} height={110} rx={30} fill={RED} {...O} strokeWidth={10} />
        <text y={-180} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={66} fill="#fff">
          30 DAYS
        </text>
        {Array.from({ length: 30 }).map((_, i) => {
          const c = i % 6;
          const r = Math.floor(i / 6);
          return (
            <g key={i} transform={`translate(${-315 + c * 126} ${-95 + r * 76})`}>
              <rect x={-52} y={-30} width={104} height={60} rx={8} fill={i < flip ? "#ffe2dd" : "#fff"} stroke="#d5cdb8" strokeWidth={3} />
              <text y={14} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={34} fill={INK}>
                {i + 1}
              </text>
            </g>
          );
        })}
      </g>
      {/* a fuse burning along the bottom */}
      <path d="M 120 1460 H 960" stroke="#5a4a3a" strokeWidth={10} strokeLinecap="round" />
      <circle cx={120 + 840 * Math.min(1, (T - 3.6) / 3.7)} cy={1460} r={18 + Math.sin(T * 40) * 5} fill="#ffb020" />
    </g>
  );
};

/** 7.3–10.0: "One dollar left, and you lose it all." */
const S3Lose: React.FC<{ T: number }> = ({ T }) => {
  const crumble = interpolate(T, [8.95, 9.8], [0, 1], { ...C, easing: (x) => x * x });
  const red = interpolate(T, [8.95, 9.1, 9.9], [0, 0.55, 0.2], C);
  return (
    <g>
      <rect width={W} height={H} fill="#0a0a12" />
      <Spot cy={1200} r={650} o={0.35 * (1 - crumble)} />
      <GoldPile T={T} crumble={crumble} />
      <g transform={`translate(540 ${760 + Math.sin(T * 2.5) * 20}) rotate(${Math.sin(T * 1.7) * 8})`}>
        <rect x={-170} y={-75} width={340} height={150} rx={12} fill="#9ed39a" {...O} strokeWidth={8} />
        <text y={26} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={84} fill="#2e6a3a">
          $1
        </text>
      </g>
      <Label x={540} y={520} T={T} at={7.35} text="ONE DOLLAR LEFT…" size={90} color="#fff" />
      <rect width={W} height={H} fill={RED} opacity={red} />
      <Label x={540} y={1100} T={T} at={9.0} text="YOU LOSE IT ALL" size={110} color="#fff" hit />
    </g>
  );
};

/** 10.0–15.5: "Easy, right? That's 33 million. Every. Single. Day." */
const S4PerDay: React.FC<{ T: number }> = ({ T }) => {
  if (T < 11.0) {
    return (
      <g>
        <rect width={W} height={H} fill="#16233f" />
        <Spot cy={1100} r={700} o={0.3} color="120,200,255" />
        <g transform={`translate(540 1520) rotate(${Math.sin(T * 3) * 2})`}>
          <Kid x={0} y={0} s={1.3} expr="happy" look={[0.3, 0]} leftHand={[-150, -420]} rightHand={[170, -560]} />
          {/* sunglasses */}
          <g transform={`translate(0 ${-1.3 * 567 + interpolate(T, [10.05, 10.3], [-120, 0], { ...C, easing: OUT })})`}>
            <rect x={-130} y={-30} width={110} height={62} rx={20} fill={INK} />
            <rect x={20} y={-30} width={110} height={62} rx={20} fill={INK} />
            <path d="M -20 -6 H 20" stroke={INK} strokeWidth={10} />
            <path d="M -110 -16 L -70 -16" stroke="#fff" strokeWidth={6} opacity={0.6} />
          </g>
        </g>
        <Label x={540} y={520} T={T} at={10.1} text="EASY, RIGHT?" size={120} color="#fff" rot={-4} />
      </g>
    );
  }
  const words = [
    [13.6, "EVERY"],
    [14.2, "SINGLE"],
    [14.85, "DAY"],
  ] as const;
  return (
    <g>
      <rect width={W} height={H} fill="#0d1a12" />
      <Spot cy={900} r={700} o={0.3} color="71,209,122" />
      {/* bills raining */}
      {Array.from({ length: 22 }).map((_, i) => (
        <g key={i} transform={`translate(${rnd(i) * W} ${((T - 11) * (260 + rnd(i + 2) * 240) + rnd(i + 5) * 1900) % 2100 - 150}) rotate(${(T * 60 + i * 40) % 360})`}>
          <Bill x={0} y={0} s={0.45} />
        </g>
      ))}
      <Label x={540} y={640} T={T} at={11.05} text="$33,333,333" size={140} color={GREEN} hit />
      {words.map(([at, w], i) => (
        <Label key={w} x={540} y={900 + i * 170} T={T} at={at} text={w} size={150} color={i === 2 ? GOLD : "#fff"} hit />
      ))}
    </g>
  );
};

/** 15.5–21.2: the toy store. Two million. The bank account barely moves. */
const S5Toys: React.FC<{ T: number }> = ({ T }) => {
  const meter = T < 18.0 ? 1 : interpolate(T, [18.0, 18.6], [1, 0.998], C);
  const shelfColors = ["#e5533d", "#4f7fbf", "#ffd23f", "#9ed39a", "#c78bff", "#ff9f43"];
  return (
    <g>
      <rect width={W} height={H} fill="#f4ead2" />
      {/* tall shelves */}
      {[0, 1, 2, 3, 4].map((r) => (
        <g key={r}>
          <rect x={40} y={380 + r * 200} width={1000} height={22} fill="#a77b52" {...O} strokeWidth={5} />
          {Array.from({ length: 7 }).map((_, i) => {
            const gone = T > 16.3 + (r * 7 + i) * 0.035;
            if (gone) return null;
            const c = shelfColors[(r + i) % 6];
            return i % 2 ? (
              <rect key={i} x={70 + i * 140} y={380 + r * 200 - 110} width={100} height={110} rx={12} fill={c} {...O} strokeWidth={6} />
            ) : (
              <circle key={i} cx={120 + i * 140} cy={380 + r * 200 - 50} r={48} fill={c} {...O} strokeWidth={6} />
            );
          })}
        </g>
      ))}
      {/* toys flying into the cart */}
      {T > 16.3 &&
        Array.from({ length: 18 }).map((_, i) => {
          const k = ((T - 16.3) * 1.8 + rnd(i)) % 1;
          return <circle key={i} cx={interpolate(k, [0, 1], [100 + rnd(i + 1) * 900, 560])} cy={interpolate(k, [0, 1], [400 + rnd(i + 2) * 700, 1330]) - Math.sin(k * Math.PI) * 200} r={30} fill={shelfColors[i % 6]} {...O} strokeWidth={5} />;
        })}
      {/* the kid with the cart */}
      <g transform={`translate(${380 + Math.sin(T * 2) * 10} 1540)`}>
        <Kid x={-200} y={0} s={0.85} expr="happy" leftHand={[110, -330]} rightHand={[150, -330]} />
        <path d="M -60 -330 H 380 L 340 -120 H 0 Z" fill="#c9d3e3" {...O} strokeWidth={8} />
        {Array.from({ length: 9 }).map((_, i) => (
          <circle key={i} cx={30 + (i % 5) * 70} cy={-330 - (Math.floor(i / 5) * 60) - 20} r={34} fill={shelfColors[i % 6]} {...O} strokeWidth={5} opacity={T > 16.6 + i * 0.12 ? 1 : 0} />
        ))}
        <circle cx={40} cy={-80} r={30} fill={INK} />
        <circle cx={300} cy={-80} r={30} fill={INK} />
      </g>
      <Label x={600} y={990} T={T} at={17.9} text="−$2,000,000" size={110} color={RED} hit />
      {/* bank meter: barely moves */}
      {T > 18.75 && (
        <g transform={`translate(540 520) scale(${pop(T, 18.75)})`}>
          <rect x={-420} y={-80} width={840} height={160} rx={30} fill="#111" {...O} strokeWidth={8} />
          <rect x={-390} y={-30} width={780} height={60} rx={20} fill="#2a2a2a" />
          <rect x={-390} y={-30} width={780 * meter} height={60} rx={20} fill={GREEN} />
          <text y={-44} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={34} fill="#fff">
            BANK ACCOUNT
          </text>
          <text y={66} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={34} fill={GREEN}>
            99.8% LEFT
          </text>
        </g>
      )}
    </g>
  );
};

/** 21.2–25.6: "$1 every second → 31 years" */
const S6Seconds: React.FC<{ T: number }> = ({ T }) => {
  const yrs = Math.round(interpolate(T, [23.4, 25.0], [0, 31], { ...C, easing: OUT }));
  return (
    <g>
      <rect width={W} height={H} fill="#101425" />
      {/* a clock dropping a dollar every tick */}
      <g transform="translate(540 760)">
        <circle r={230} fill="#fff8ea" {...O} strokeWidth={12} />
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={-6} y={-210} width={12} height={i % 3 ? 20 : 36} fill={INK} transform={`rotate(${i * 30})`} />
        ))}
        <path d="M 0 0 V -180" stroke={RED} strokeWidth={8} strokeLinecap="round" transform={`rotate(${Math.floor(T * 1) * 6 * 4})`} />
        <circle r={16} fill={INK} />
      </g>
      {Array.from({ length: 6 }).map((_, i) => {
        const t0 = 21.4 + i * 0.7;
        if (T < t0) return null;
        const k = Math.min(1, (T - t0) / 1.2);
        return (
          <g key={i} transform={`translate(${540 + (i % 2 ? 90 : -90)} ${1000 + k * 420}) rotate(${(i % 2 ? 1 : -1) * k * 40})`} opacity={1 - k * 0.3}>
            <rect x={-80} y={-36} width={160} height={72} rx={8} fill="#9ed39a" {...O} strokeWidth={6} />
            <text y={16} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={42} fill="#2e6a3a">
              $1
            </text>
          </g>
        );
      })}
      <Label x={540} y={440} T={T} at={21.3} text="$1 EVERY SECOND" size={96} color="#fff" />
      {T > 23.4 && (
        <g transform={`translate(540 1330) scale(${pop(T, 23.4)})`}>
          <rect x={-330} y={-110} width={660} height={200} rx={40} fill={RED} {...O} strokeWidth={10} />
          <text y={50} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={140} fill="#fff">
            {yrs} YEARS
          </text>
        </g>
      )}
    </g>
  );
};

/** 25.6–29.4: the $75M jet */
const S7Jet: React.FC<{ T: number }> = ({ T }) => {
  const k = interpolate(T, [26.3, 28.4], [0, 1], { ...C, easing: OUT });
  return (
    <g>
      <defs>
        <linearGradient id="sky7" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3d8fe0" />
          <stop offset="1" stopColor="#bfe6ff" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sky7)" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${((i * 380 - T * 120) % 1400) + 1200 - 1300} ${520 + i * 330})`} opacity={0.85}>
          <ellipse rx={150} ry={50} fill="#fff" />
          <ellipse cx={80} cy={-20} rx={100} ry={50} fill="#fff" />
        </g>
      ))}
      <rect y={1560} width={W} height={360} fill="#5f6b7a" />
      <path d="M 0 1700 H 1080" stroke="#fff" strokeWidth={14} strokeDasharray="80 60" />
      <Label x={540} y={520} T={T} at={25.65} text="SO YOU GO BIG" size={110} color="#fff" />
      {/* the jet: rolls in and climbs, nose up */}
      <g transform={`translate(${-300 + k * 1000} ${1520 - k * k * 700}) rotate(${-k * 18})`}>
        <path d="M -330 0 Q -200 -70 260 -40 Q 360 -20 330 10 Q 200 50 -300 40 Z" fill="#fff" {...O} strokeWidth={9} />
        <path d="M -40 0 L -200 180 L -110 180 L 90 10 Z" fill="#d9dde6" {...O} strokeWidth={8} />
        <path d="M -260 -20 L -360 -170 L -290 -170 L -200 -30 Z" fill={GOLD} {...O} strokeWidth={8} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} cx={-160 + i * 60} cy={-12} r={14} fill="#7fd8ff" stroke={INK} strokeWidth={4} />
        ))}
        <path d="M -330 20 H -600" stroke="#fff" strokeWidth={18} opacity={0.5} strokeLinecap="round" />
      </g>
      <Label x={540} y={1150} T={T} at={27.9} text="−$75,000,000" size={110} color={RED} hit />
    </g>
  );
};

/** 29.4–32.1: the mansion with a water slide from the bedroom */
const S8Mansion: React.FC<{ T: number }> = ({ T }) => {
  const k = ((T - 30.3) / 1.4) % 1;
  const slide = T > 30.3 ? Math.max(0, k) : 0;
  // point along the slide curve
  const sx = interpolate(slide, [0, 1], [760, 300]);
  const sy = 760 + Math.pow(slide, 1.2) * 780 - Math.sin(slide * Math.PI) * 60;
  return (
    <g>
      <rect width={W} height={H} fill="#8fd3ff" />
      <Spot cx={900} cy={300} r={500} o={0.6} />
      <rect y={1500} width={W} height={420} fill="#7ccf6a" />
      {/* the mansion, tall */}
      <rect x={520} y={520} width={500} height={1000} fill="#fff4dc" {...O} strokeWidth={10} />
      <path d="M 490 530 L 770 340 L 1050 530 Z" fill="#c9584a" {...O} strokeWidth={10} strokeLinejoin="round" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1].map((c) => <rect key={`${r}${c}`} x={580 + c * 230} y={600 + r * 220} width={150} height={130} rx={10} fill={r === 0 && c === 0 ? "#ffe08a" : "#7fd8ff"} {...O} strokeWidth={6} />),
      )}
      {/* pool */}
      <ellipse cx={260} cy={1600} rx={250} ry={80} fill="#3fb6ff" {...O} strokeWidth={8} />
      {/* the slide from the top-left window */}
      <path d="M 600 700 C 300 760, 700 1100, 380 1200 S 200 1500, 260 1560" fill="none" stroke={INK} strokeWidth={70} strokeLinecap="round" />
      <path d="M 600 700 C 300 760, 700 1100, 380 1200 S 200 1500, 260 1560" fill="none" stroke="#ff9f43" strokeWidth={52} strokeLinecap="round" />
      <path d="M 600 700 C 300 760, 700 1100, 380 1200 S 200 1500, 260 1560" fill="none" stroke="#7fd8ff" strokeWidth={16} strokeLinecap="round" strokeDasharray="30 30" strokeDashoffset={-T * 300} />
      {/* the kid sliding down (rough path follow) */}
      {T > 30.3 && slide < 0.97 && (
        <g transform={`translate(${sx} ${sy}) rotate(-30)`}>
          <Kid x={0} y={60} s={0.3} expr="happy" />
        </g>
      )}
      {slide > 0.9 && (
        <g>
          {Array.from({ length: 10 }).map((_, i) => (
            <circle key={i} cx={260 + (rnd(i) - 0.5) * 300} cy={1560 - rnd(i + 2) * 200 * (1 - (slide - 0.9) * 5)} r={16} fill="#bfe8ff" {...O} strokeWidth={3} />
          ))}
        </g>
      )}
      <Label x={540} y={430} T={T} at={29.5} text="A MANSION" size={110} color="#fff" />
      <Label x={780} y={1440} T={T} at={30.8} text="−$40,000,000" size={76} color={RED} hit />
    </g>
  );
};

/** 32.1–38.4: the small print (a magnifying glass moves, the text inside it is big) */
const S9Print: React.FC<{ T: number }> = ({ T }) => {
  const mx = interpolate(T, [33.2, 34.6, 36.9], [300, 540, 540], { ...C, easing: OUT });
  const my = interpolate(T, [33.2, 34.6], [1300, 1110], { ...C, easing: OUT });
  const reveal = T > 34.7;
  return (
    <g>
      <rect width={W} height={H} fill="#141018" />
      <Spot cy={1000} r={700} o={0.25} />
      {/* the contract */}
      <g transform="rotate(-3 540 1000)">
        <rect x={130} y={380} width={820} height={1100} rx={14} fill="#fbf7ea" {...O} strokeWidth={10} />
        <text x={540} y={480} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={60} fill={INK}>
          THE $1 BILLION DEAL
        </text>
        {Array.from({ length: 11 }).map((_, i) => (
          <rect key={i} x={190} y={540 + i * 48} width={700 - (i % 3) * 120} height={16} rx={8} fill="#c9c2ad" />
        ))}
        <path d="M 180 1360 C 260 1320, 300 1400, 380 1350 S 480 1340, 520 1370" stroke="#2f4fbf" strokeWidth={6} fill="none" />
        {/* tiny print */}
        <text x={540} y={1112} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={14} fill="#888">
          *Anything you still own on day 30 counts as money left.
        </text>
      </g>
      {/* magnifier */}
      <g transform={`translate(${mx} ${my})`}>
        <path d="M 150 150 L 330 330" stroke="#5b3a24" strokeWidth={50} strokeLinecap="round" />
        <circle r={230} fill="#fffdf4" stroke={INK} strokeWidth={22} />
        <circle r={230} fill="none" stroke="#c9a45a" strokeWidth={10} />
        {reveal && (
          <g opacity={interpolate(T, [34.7, 35.0], [0, 1], C)}>
            <text y={-60} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={50} fill={INK}>
              ANYTHING YOU
            </text>
            <text y={0} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={50} fill={INK}>
              STILL OWN ON
            </text>
            <text y={60} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={50} fill={RED}>
              DAY 30 COUNTS
            </text>
            <text y={120} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={42} fill={RED}>
              AS MONEY LEFT
            </text>
          </g>
        )}
      </g>
    </g>
  );
};

/** 38.4–41.9: "So on paper... you still have a billion dollars." — the jet and mansion fly back INTO the counter */
const S10Paper: React.FC<{ T: number }> = ({ T }) => {
  const k = interpolate(T, [38.6, 39.9], [0, 1], { ...C, easing: (x) => x * x });
  const val = interpolate(T, [39.6, 40.6], [883000000, 1000000000], C);
  return (
    <g>
      <rect width={W} height={H} fill="#1a0b0f" />
      <Spot cy={760} r={600} o={0.3} color="255,90,90" />
      {/* things flying into the counter */}
      {k < 1 && (
        <g>
          <g transform={`translate(${interpolate(k, [0, 1], [250, 540])} ${interpolate(k, [0, 1], [1350, 760])}) scale(${1 - k * 0.9})`}>
            <path d="M -150 0 Q -90 -36 120 -20 Q 170 -10 150 6 Q 90 26 -140 20 Z" fill="#fff" {...O} strokeWidth={7} />
            <path d="M -110 -10 L -160 -90 L -120 -90 L -80 -14 Z" fill={GOLD} {...O} strokeWidth={6} />
          </g>
          <g transform={`translate(${interpolate(k, [0, 1], [820, 540])} ${interpolate(k, [0, 1], [1380, 760])}) scale(${1 - k * 0.9})`}>
            <rect x={-110} y={-120} width={220} height={200} fill="#fff4dc" {...O} strokeWidth={7} />
            <path d="M -130 -110 L 0 -200 L 130 -110 Z" fill="#c9584a" {...O} strokeWidth={7} />
          </g>
          <g transform={`translate(540 ${interpolate(k, [0, 1], [1500, 760])}) scale(${1 - k * 0.9})`}>
            <circle r={60} fill="#e5533d" {...O} strokeWidth={6} />
          </g>
        </g>
      )}
      <g transform={`translate(540 760) scale(${T > 40.5 ? 1 + 0.05 * Math.sin(T * 12) : 1})`}>
        <rect x={-480} y={-120} width={960} height={240} rx={40} fill="#111" {...O} strokeWidth={10} />
        <text y={-60} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={40} fill="#ff8a7a">
          MONEY LEFT (ON PAPER)
        </text>
        <text y={70} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill={val >= 999999999 ? RED : "#fff"}>
          {money(val)}
        </text>
      </g>
      <g transform="translate(540 1560)">
        <Kid x={0} y={0} s={0.95} expr="surprised" look={[0, -1]} />
      </g>
    </g>
  );
};

/** 41.9–45.75: "So what can you buy... that you can't own?" — BUY yes, OWN no. */
const S11Own: React.FC<{ T: number }> = ({ T }) => {
  const xOwn = interpolate(T, [45.0, 45.25], [0, 1], C);
  return (
    <g>
      <rect width={W} height={H} fill="#1b1233" />
      <Spot cy={820} r={640} o={0.28} color="190,140,255" />
      {/* BUY: shopping bag */}
      <g transform={`translate(300 760) scale(${pop(T, 43.5)})`}>
        <rect x={-130} y={-110} width={260} height={240} rx={22} fill={GREEN} {...O} strokeWidth={9} />
        <path d="M -60 -110 Q -60 -200 0 -200 Q 60 -200 60 -110" fill="none" stroke={INK} strokeWidth={14} />
        <text y={45} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={66} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">
          BUY
        </text>
      </g>
      {/* OWN: house with a red X */}
      <g transform={`translate(780 760) scale(${pop(T, 44.6)})`}>
        <rect x={-120} y={-80} width={240} height={200} fill="#fff4dc" {...O} strokeWidth={9} />
        <path d="M -150 -70 L 0 -200 L 150 -70 Z" fill="#c9584a" {...O} strokeWidth={9} />
        <text y={70} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={60} fill={INK}>
          OWN
        </text>
        {xOwn > 0 && (
          <g stroke={RED} strokeWidth={30} strokeLinecap="round">
            <path d={`M -150 -200 L ${-150 + 300 * xOwn} ${-200 + 330 * xOwn}`} />
            {xOwn > 0.5 && <path d={`M 150 -200 L ${150 - 300 * (xOwn - 0.5) * 2} ${-200 + 330 * (xOwn - 0.5) * 2}`} />}
          </g>
        )}
      </g>
      <Label x={540} y={470} T={T} at={42.4} text="WHAT CAN YOU BUY..." size={74} color="#fff" />
      <Label x={540} y={1150} T={T} at={45.0} text="...BUT NOT OWN?" size={92} color={GOLD} hit />
      <g transform="translate(540 1700)">
        <Kid x={0} y={0} s={0.78} expr="curious" look={[0, -1]} headTilt={Math.sin(T * 2) * 4} />
      </g>
    </g>
  );
};

/** wall calendar: days 1–5 crossed, optional birthday circle on day 8 and the crayon rocket on day 22 */
export const WallCal: React.FC<{ T: number; x: number; y: number; s?: number; bday?: number; rocketGlow?: number }> = ({ T, x, y, s = 1, bday = 0, rocketGlow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-400} y={-330} width={800} height={700} rx={24} fill="#fffaf0" {...O} strokeWidth={10} />
    <rect x={-400} y={-330} width={800} height={120} rx={24} fill={RED} {...O} strokeWidth={10} />
    <text y={-245} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={66} fill="#fff">
      30 DAYS
    </text>
    {Array.from({ length: 30 }).map((_, i) => {
      const cx = -342 + (i % 7) * 114;
      const cy = -150 + Math.floor(i / 7) * 112;
      const d = i + 1;
      return (
        <g key={i}>
          <rect x={cx - 52} y={cy - 50} width={104} height={100} rx={10} fill={d === 8 && bday > 0 ? "#ffe8a3" : "#fff"} stroke="#d9cbb0" strokeWidth={4} />
          <text x={cx - 40} y={cy - 18} fontFamily={font} fontWeight={800} fontSize={28} fill="#7a6a55">
            {d}
          </text>
          {d <= 5 && <path d={`M ${cx - 36} ${cy - 34} L ${cx + 36} ${cy + 38} M ${cx + 36} ${cy - 34} L ${cx - 36} ${cy + 38}`} stroke={RED} strokeWidth={9} strokeLinecap="round" opacity={0.8} />}
        </g>
      );
    })}
    {/* birthday: cake + red circle drawn on day 8 */}
    {bday > 0 && (
      <g transform="translate(-342 -38)">
        <g transform={`scale(${Math.min(1, bday * 1.6)})`}>
          <rect x={-30} y={-6} width={60} height={34} rx={6} fill="#ff9ac8" {...O} strokeWidth={4} />
          <path d="M 0 -6 V -26" stroke={INK} strokeWidth={4} />
          <circle cy={-32} r={7} fill="#ffb020" />
        </g>
        <path d="M 62 0 A 62 56 0 1 1 61 -8" fill="none" stroke={RED} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - bday} />
      </g>
    )}
    {/* kid's crayon rocket on day 22 */}
    <g transform={`translate(0 298) scale(${1 + rocketGlow * 0.25})`}>
      {rocketGlow > 0 && <circle r={70} fill={GOLD} opacity={0.35 * rocketGlow + 0.1 * Math.sin(T * 10) * rocketGlow} />}
      <path d="M -14 26 V -24 Q 0 -54 14 -24 V 26 Z M -14 10 L -28 30 L -14 26 Z M 14 10 L 28 30 L 14 26 Z" fill="none" stroke="#3b6fd8" strokeWidth={6} strokeLinejoin="round" />
      <path d="M -8 30 L 0 46 L 8 30" fill="none" stroke="#ff7a1a" strokeWidth={6} />
    </g>
  </g>
);

/** 45.75–51.0: the calendar on your wall — birthday in three days. */
const S12Calendar: React.FC<{ T: number }> = ({ T }) => (
  <g>
    <rect width={W} height={H} fill="#f3d9b1" />
    <rect y={1480} width={W} height={440} fill="#b9825a" />
    <WallCal T={T} x={540} y={800} bday={interpolate(T, [48.7, 49.4], [0, 1], C)} />
    <Label x={540} y={1260} T={T} at={49.7} text="IN 3 DAYS!" size={100} color={GOLD} hit />
    <g transform="translate(910 1530)">
      <Kid x={0} y={0} s={0.55} expr={T > 48.7 ? "surprised" : "curious"} look={[-0.6, -1]} />
    </g>
  </g>
);

/** 51.0–56.2: the most expensive party in history... and again... every night. */
const S13Party: React.FC<{ T: number }> = ({ T }) => {
  const nights = Math.max(0, Math.min(23, Math.floor(interpolate(T, [54.4, 55.9], [0, 23], C))));
  return (
    <g>
      <rect width={W} height={H} fill="#170a26" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M 540 520 L ${100 + i * 220 + Math.sin(T * 2.4 + i) * 120} 1920 L ${200 + i * 220 + Math.sin(T * 2.4 + i) * 120} 1920 Z`} fill={["#ff5aa0", "#5ad1ff", "#ffe15a", "#9dff5a", "#c47bff"][i]} opacity={0.2} />
      ))}
      <g transform={`translate(540 520) rotate(${T * 50}) scale(${pop(T, 51.1)})`}>
        <circle r={110} fill="#cfd6e4" {...O} strokeWidth={8} />
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={-90 + (i % 4) * 46} y={-70 + Math.floor(i / 4) * 50} width={38} height={38} fill="#fff" opacity={0.4 + 0.6 * Math.abs(Math.sin(T * 9 + i))} />
        ))}
      </g>
      <Burst x={540} y={560} at={51.9 * 30} n={40} spread={700} life={70} />
      <Label x={540} y={840} T={T} at={51.0} out={51.85} text="WAIT." size={150} color={RED} hit />
      <Label x={540} y={800} T={T} at={51.9} text="THE MOST EXPENSIVE" size={74} color="#fff" />
      <Label x={540} y={910} T={T} at={53.1} text="PARTY IN HISTORY" size={92} color="#ff9ad5" hit />
      {/* calendar strip: party stamps on nights 8–30 */}
      {T >= 54.4 && (
        <g transform="translate(540 1060)">
          <rect x={-500} y={-60} width={1000} height={170} rx={20} fill="#2a1240" stroke="#c47bff" strokeWidth={6} />
          {Array.from({ length: 23 }).map((_, i) => (
            <g key={i} transform={`translate(${-470 + (i % 12) * 85} ${-18 + Math.floor(i / 12) * 80}) scale(${i < nights ? 1 : 0.6})`}>
              <rect x={-34} y={-30} width={68} height={62} rx={8} fill={i < nights ? "#ff5aa0" : "#3a2356"} />
              <text y={12} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={30} fill="#fff">
                {i < nights ? "★" : i + 8}
              </text>
            </g>
          ))}
        </g>
      )}
      <Label x={540} y={1300} T={T} at={54.4} text="AND AGAIN..." size={70} color={YEL} />
      <Label x={540} y={1410} T={T} at={55.1} text="EVERY NIGHT!" size={100} color={GOLD} hit />
      <g transform={`translate(540 ${1880 - Math.abs(Math.sin(T * 6)) * 40})`}>
        <Kid x={0} y={0} s={0.62} expr="happy" leftHand={[-130, -360]} rightHand={[130, -360]} />
      </g>
    </g>
  );
};

/** 56.2–62.85: the rocket you drew on the calendar → rocket seats for your whole class. */
const S14Rocket: React.FC<{ T: number }> = ({ T }) => {
  const live = interpolate(T, [59.9, 60.6], [0, 1], C);
  const flame = 0.7 + 0.3 * Math.sin(T * 40);
  return (
    <g>
      <rect width={W} height={H} fill={live > 0 ? "#0d1430" : "#f3d9b1"} />
      {live > 0 &&
        Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 11) * 1500} r={2 + rnd(i + 4) * 4} fill="#fff" opacity={0.7 * live} />)}
      {live < 1 && (
        <g opacity={1 - live}>
          <WallCal T={T} x={540} y={760} bday={1} rocketGlow={interpolate(T, [57.1, 57.6], [0, 1], C)} />
          <Label x={540} y={1250} T={T} at={57.2} text="YOUR ROCKET DRAWING" size={64} color="#3b6fd8" />
        </g>
      )}
      {live > 0 && (
        <g transform={`translate(540 ${1080 - (T > 61.3 ? 0 : 0)}) scale(${live * 1.6})`}>
          <path d={`M -30 40 L 0 ${40 + 120 * flame} L 30 40 Z`} fill="#ffb020" {...O} strokeWidth={5} />
          <path d="M -60 40 V -250 Q 0 -390 60 -250 V 40 Z" fill="#eef2fa" {...O} strokeWidth={8} />
          <circle cy={-180} r={32} fill="#7fd8ff" {...O} strokeWidth={6} />
          <path d="M -60 -30 L -120 50 L -60 40 Z M 60 -30 L 120 50 L 60 40 Z" fill={RED} {...O} strokeWidth={6} />
        </g>
      )}
      <Label x={540} y={430} T={T} at={59.3} text="WAIT..." size={110} color={GOLD} hit />
      <Label x={540} y={560} T={T} at={60.0} text="ROCKET SEATS!" size={96} color="#fff" hit />
      {T >= 61.3 && (
        <g>
          {Array.from({ length: 10 }).map((_, i) => (
            <g key={i} transform={`translate(${110 + i * 96} 1600) scale(${pop(T, 61.3 + i * 0.05, 0.25)})`}>
              <rect x={-38} y={-20} width={76} height={90} rx={14} fill="#4f7fbf" {...O} strokeWidth={5} />
              <circle cy={-46} r={30} fill={["#f2c9a0", "#c98d62", "#8a5a3c", "#f6d5b5"][i % 4]} {...O} strokeWidth={5} />
            </g>
          ))}
          <Label x={540} y={1800} T={T} at={61.6} text="YOUR WHOLE CLASS" size={80} color={GOLD} hit />
        </g>
      )}
    </g>
  );
};

/** 62.85 → 74.2: "So what do you do?" A = party (top) / B = rocket (bottom), then COMMENT A OR B. */
const Choice: React.FC<{ T: number }> = ({ T }) => {
  const pa = pop(T, 64.1, 0.35);
  const pb = pop(T, 67.25, 0.35);
  const focusA = T >= 64.1 && T < 67.25;
  const focusB = T >= 67.25 && T < 72.9;
  const both = T >= 72.9;
  const pulse = both ? 1 + 0.025 * Math.sin(T * 8) : 1;
  const flame = 0.7 + 0.3 * Math.sin(T * 40);
  return (
    <g>
      <rect width={W} height={H} fill="#0d0b1e" />
      {T < 64.1 && <Label x={540} y={960} T={T} at={62.92} text="SO WHAT DO YOU DO?" size={84} color="#fff" hit />}
      {/* A — party */}
      <g transform={`translate(540 640) scale(${pa * pulse}) translate(-540 -640)`} opacity={focusB ? 0.4 : 1}>
        <rect x={30} y={330} width={1020} height={600} rx={40} fill="#2a0f3a" {...O} strokeWidth={10} />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M 300 450 L ${120 + i * 120 + Math.sin(T * 3 + i) * 60} 930 L ${200 + i * 120 + Math.sin(T * 3 + i) * 60} 930 Z`} fill={["#ff5aa0", "#5ad1ff", "#ffe15a", "#9dff5a"][i]} opacity={0.25} />
        ))}
        <rect x={30} y={330} width={1020} height={110} rx={40} fill="#c040c0" {...O} strokeWidth={10} />
        <text x={540} y={412} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={70} fill="#fff" stroke={INK} strokeWidth={12} paintOrder="stroke">
          A · MEGA PARTY
        </text>
        <g transform={`translate(300 540) rotate(${T * 40})`}>
          <circle r={70} fill="#cfd6e4" {...O} strokeWidth={6} />
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={i} x={-60 + (i % 4) * 30} y={-40 + Math.floor(i / 4) * 40} width={24} height={24} fill="#fff" opacity={0.5 + 0.5 * Math.sin(T * 10 + i)} />
          ))}
        </g>
        <g transform={`translate(300 ${900 - Math.abs(Math.sin(T * 6)) * 30})`}>
          <Kid x={0} y={0} s={0.42} expr="happy" leftHand={[-120, -330]} rightHand={[120, -330]} />
        </g>
        {T > 64.1 && <Burst x={300} y={560} at={64.15 * 30} n={30} spread={500} life={60} />}
        {[
          [64.84, "EVERY NIGHT", "#ffd0f0"],
          [66.12, "UNTIL DAY 30", "#ffe15a"],
          [66.6, "23 PARTIES", "#9ef0a0"],
        ].map(([at, txt, col], i) =>
          T >= (at as number) ? (
            <g key={i} transform={`translate(500 ${600 + i * 90}) scale(${pop(T, at as number, 0.25)})`}>
              <text fontFamily={font} fontWeight={900} fontSize={60} fill={col as string} stroke={INK} strokeWidth={11} paintOrder="stroke">
                {txt}
              </text>
            </g>
          ) : null,
        )}
      </g>
      {/* B — rocket */}
      <g transform={`translate(540 1270) scale(${pb * pulse}) translate(-540 -1270)`} opacity={focusA ? 0.4 : 1}>
        <rect x={30} y={970} width={1020} height={600} rx={40} fill="#14204a" {...O} strokeWidth={10} />
        {Array.from({ length: 30 }).map((_, i) => (
          <circle key={i} cx={60 + rnd(i) * 960} cy={990 + rnd(i + 8) * 560} r={2 + rnd(i + 3) * 3} fill="#fff" opacity={0.6} />
        ))}
        <rect x={30} y={970} width={1020} height={110} rx={40} fill="#4f7fbf" {...O} strokeWidth={10} />
        <text x={540} y={1052} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={70} fill="#fff" stroke={INK} strokeWidth={12} paintOrder="stroke">
          B · SPACE TRIP
        </text>
        <g transform={`translate(270 ${1500 - (T > 69.8 && T < 71.6 ? (T - 69.8) * 60 : T >= 71.6 ? 108 : 0)})`}>
          {T > 69.8 && T < 71.6 && <path d={`M -40 30 L 0 ${30 + 140 * flame} L 40 30 Z`} fill="#ffb020" {...O} strokeWidth={5} />}
          <path d="M -60 30 V -260 Q 0 -400 60 -260 V 30 Z" fill="#eef2fa" {...O} strokeWidth={8} />
          <circle cy={-190} r={34} fill="#7fd8ff" {...O} strokeWidth={6} />
          <path d="M -60 -40 L -120 40 L -60 30 Z M 60 -40 L 120 40 L 60 30 Z" fill={RED} {...O} strokeWidth={6} />
        </g>
        {T > 72.0 && (
          <g transform={`translate(270 1280) rotate(-10) scale(${slam(T, 72.0)})`}>
            <rect x={-190} y={-50} width={380} height={100} rx={12} fill="rgba(255,255,255,0.9)" stroke={RED} strokeWidth={10} />
            <text y={22} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={60} fill={RED}>
              DELAYED?
            </text>
          </g>
        )}
        {[
          [68.76, "WHOLE CLASS", "#cfe2ff"],
          [69.78, "GONE IN 1 DAY", "#9ef0a0"],
          [71.14, "IF IT LAUNCHES", "#ff8a7a"],
        ].map(([at, txt, col], i) =>
          T >= (at as number) ? (
            <g key={i} transform={`translate(500 ${1240 + i * 90}) scale(${pop(T, at as number, 0.25)})`}>
              <text fontFamily={font} fontWeight={900} fontSize={60} fill={col as string} stroke={INK} strokeWidth={11} paintOrder="stroke">
                {txt}
              </text>
            </g>
          ) : null,
        )}
      </g>
      {both && (
        <g transform={`translate(540 1690) scale(${pop(T, 72.94) * pulse})`}>
          <rect x={-450} y={-70} width={900} height={140} rx={70} fill={YEL} {...O} strokeWidth={10} />
          <text y={26} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={76} fill={INK}>
            COMMENT A OR B
          </text>
        </g>
      )}
    </g>
  );
};

/** 74.2 → end: the loop line goes back to black + the $1 bill, like the opening. */
const S12Loop: React.FC<{ T: number }> = ({ T }) => (
  <g>
    <rect width={W} height={H} fill="#040409" />
    <Spot cy={960} r={500} o={0.25} />
    <g transform={`translate(540 ${960 + Math.sin(T * 2.5) * 16}) rotate(${Math.sin(T * 1.7) * 6}) scale(${pop(T, 74.3, 0.4)})`}>
      <rect x={-200} y={-90} width={400} height={180} rx={14} fill="#9ed39a" {...O} strokeWidth={9} />
      <text y={32} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={100} fill="#2e6a3a">
        $1
      </text>
    </g>
    <Label x={540} y={1260} T={T} at={76.36} text="YOU LOSE IT ALL" size={100} color={RED} hit />
  </g>
);

/** money-left meter + day, under the title */
const MONEY_KEYS: [number, number][] = [
  [0, 0],
  [1.85, 1e9],
  [17.9, 1e9],
  [18.3, 998e6],
  [27.9, 998e6],
  [28.4, 923e6],
  [30.8, 923e6],
  [31.2, 883e6],
  [39.6, 883e6],
  [40.6, 1e9],
];
const DAY_KEYS: [number, number][] = [
  [0, 0],
  [15.55, 1],
  [25.6, 3],
  [32.1, 5],
];
const Header: React.FC<{ T: number }> = ({ T }) => {
  let m = 0;
  for (let i = 1; i < MONEY_KEYS.length; i++) {
    const [t0, v0] = MONEY_KEYS[i - 1];
    const [t1, v1] = MONEY_KEYS[i];
    if (T >= t0) m = T >= t1 ? v1 : interpolate(T, [t0, t1], [v0, v1]);
  }
  let d = 0;
  for (const [t, v] of DAY_KEYS) if (T >= t) d = v;
  const show = T >= 1.85 && T < 74.2;
  const red = T >= 39.6 && T < 41.9;
  return (
    <g>
      <defs>
        <linearGradient id="hdr7" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity={0.9} />
          <stop offset="1" stopColor="#000" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect width={W} height={330} fill="url(#hdr7)" />
      <text x={540} y={86} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={52} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">
        WHAT IF YOU GOT $1 BILLION
      </text>
      <text x={540} y={150} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={46} fill={GOLD} stroke={INK} strokeWidth={10} paintOrder="stroke">
        BUT HAD TO SPEND IT IN 30 DAYS?
      </text>
      {show && (
        <g transform={`translate(540 246) scale(${pop(T, 1.85)})`}>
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

const Captions: React.FC<{ T: number }> = ({ T }) => {
  if (T >= 41.9 && T < 74.2 && !(T >= 45.75 && T < 51.0)) return null; // bridge labels + A/B cards carry their own words // the A/B cards carry their own words
  const groups: number[][] = [];
  let g: number[] = [];
  WORDS7.forEach(([w], i) => {
    g.push(i);
    if (g.length >= 3 || /[.?!,:]$/.test(w)) {
      groups.push(g);
      g = [];
    }
  });
  if (g.length) groups.push(g);
  const gi = groups.findIndex((gr, i) => T >= WORDS7[gr[0]][1] - 0.05 && (i + 1 >= groups.length || T < WORDS7[groups[i + 1][0]][1] - 0.05));
  if (gi < 0) return null;
  const gr = groups[gi];
  const p = interpolate((T - WORDS7[gr[0]][1]) * 30, [0, 5], [0.86, 1], { ...C, easing: BACK });
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top: 1580, textAlign: "center", transform: `scale(${p})` }}>
      {gr.map((i) => {
        const [w, s0] = WORDS7[i];
        const next = WORDS7[i + 1]?.[1] ?? 99;
        const on = T >= s0 - 0.03;
        const cur = on && T < next - 0.03;
        return (
          <span
            key={i}
            style={{
              fontFamily: font,
              fontWeight: 900,
              fontSize: 96,
              lineHeight: 1.1,
              color: cur ? GOLD : on ? "#fff" : "rgba(255,255,255,0.35)",
              WebkitTextStroke: `16px ${INK}`,
              paintOrder: "stroke fill",
              marginRight: 24,
              textTransform: "uppercase",
              display: "inline-block",
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

const SCENES: [number, React.FC<{ T: number }>][] = [
  [0, S1Case],
  [3.6, S2Thirty],
  [7.3, S3Lose],
  [10.0, S4PerDay],
  [15.5, S5Toys],
  [21.2, S6Seconds],
  [25.6, S7Jet],
  [29.45, S8Mansion],
  [32.1, S9Print],
  [38.4, S10Paper],
  [41.9, S11Own],
  [45.75, S12Calendar],
  [51.0, S13Party],
  [56.2, S14Rocket],
  [62.85, Choice],
  [74.2, S12Loop],
];

const SFX: [string, number, number, number?][] = [
  ["heartbeat", 0.0, 0.5, 45],
  ["slot-machine-earshot", 0.05, 0.55],
  ["smash-hit", 1.85, 0.4],
  ["sparkle", 1.9, 0.45],
  ["stamp", 3.65, 0.5],
  ["tick-tock", 4.4, 0.4, 90],
  ["glass-smash", 9.0, 0.35],
  ["sub-drop", 9.0, 0.6],
  ["whoosh", 10.0, 0.3],
  ["can-pop", 11.05, 0.5],
  ["stamp", 13.6, 0.45],
  ["stamp", 14.2, 0.45],
  ["stamp", 14.85, 0.55],
  ["ding", 15.6, 0.4],
  ["buzz-wrong", 18.8, 0.3],
  ["tick", 21.4, 0.4],
  ["tick", 22.1, 0.4],
  ["tick", 22.8, 0.4],
  ["low-boom", 23.4, 0.5],
  ["engine-rev", 26.2, 0.45, 70],
  ["whoosh", 27.4, 0.5],
  ["milk-splash", 31.3, 0.45],
  ["page-flip", 32.15, 0.45],
  ["paper-slide", 33.2, 0.4],
  ["low-boom", 34.7, 0.6],
  ["reverse-suck", 38.6, 0.5],
  ["smash-hit", 40.6, 0.45],
  ["text-pop", 42.4, 0.4],
  ["ding", 43.5, 0.35],
  ["buzz-wrong", 45.0, 0.35],
  ["whoosh", 45.75, 0.3],
  ["pen-scratch", 48.7, 0.5],
  ["stamp", 49.7, 0.45],
  ["smash-hit", 51.0, 0.5],
  ["crowd-cheer", 51.9, 0.3, 150],
  ["sparkle", 53.1, 0.4],
  ["stamp", 54.4, 0.35],
  ["stamp", 55.1, 0.45],
  ["whoosh", 56.2, 0.3],
  ["shimmer", 57.2, 0.4],
  ["tension-riser", 59.3, 0.3, 40],
  ["engine-rev", 59.95, 0.4, 50],
  ["text-pop", 61.3, 0.4],
  ["low-boom", 62.92, 0.5],
  ["text-pop", 64.1, 0.6],
  ["crowd-cheer", 64.3, 0.25, 110],
  ["text-pop", 67.25, 0.6],
  ["engine-rev", 69.8, 0.35, 45],
  ["buzz-wrong", 72.0, 0.35],
  ["ding", 72.94, 0.5],
  ["heartbeat", 74.2, 0.5, 60],
  ["sub-drop", 76.36, 0.55],
];

export const ShortBillion: React.FC = () => {
  const T = useT() / 30;
  let Scene = SCENES[0][1];
  let cut = 0;
  for (const [t, S] of SCENES) if (T >= t) {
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
      <Audio name="Voice" src={staticFile("ep07/short1v2-voice.mp3")} />
      <Audio name="Music" src={staticFile("ep07/short1v2-music.wav")} />
    </AbsoluteFill>
  );
};

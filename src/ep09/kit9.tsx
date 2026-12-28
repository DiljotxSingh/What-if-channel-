import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { INK } from "../demo/Kid";
import { useT } from "../full/time";
import { C, EASE } from "../ep05/motion";
import { O } from "../ep05/kit5";
import { OldPhone, rnd } from "../ep08/kit8";
import { BRICK, GOLD, PrintFinish, TEAL } from "../style2/fastkit";
import { CUE, type CueName } from "./cues";

// Episode 9 kit: "What If You Woke Up in 1985 With Only Your Phone's Memory?" — Style 3 (bible §4b).
// All times are 30 fps units. World coordinates: 1920×1080, ground ≈ y 960.

export const useScene9 = (start: CueName) => {
  const f = useT();
  const c = (k: CueName) => CUE[k] - CUE[start];
  return { f, c };
};
export { rnd };
export const ramp = (f: number, a: number, b: number, e = EASE) => interpolate(f, [a, b], [0, 1], { ...C, easing: e });

export const PINK = "#e889a8";
export const MINT = "#7fd1b9";
export const NEON = "#ff5fa8";

/** Plain SVG layer (screen space). */
export const SVG: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
    {children}
  </svg>
);

/** Muted printed palette (bible §4b). */
export const Muted: React.FC<{ children: React.ReactNode; night?: boolean }> = ({ children, night }) => (
  <AbsoluteFill style={{ filter: night ? "saturate(0.7) contrast(1.08) brightness(0.98)" : "saturate(0.78) contrast(1.07) sepia(0.12) brightness(1.02)" }}>{children}</AbsoluteFill>
);

/** One shot: muted world + print finish + overlay (labels) on top. era "85" warm, "26" cool memory, "night". */
export const Shot: React.FC<{ era?: "85" | "26" | "night" | "none"; children: React.ReactNode; over?: React.ReactNode; bg?: string; dots?: number }> = ({ era = "85", children, over, bg = "#000", dots = 0.26 }) => (
  <AbsoluteFill style={{ background: bg }}>
    <Muted night={era === "night"}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        {children}
      </svg>
    </Muted>
    <PrintFinish era={era === "85" ? "2019" : era === "26" ? "memory" : era === "night" ? "2026" : "none"} dots={dots} vig={era === "night" ? 0.6 : 0.45} />
    {over && <SVG>{over}</SVG>}
  </AbsoluteFill>
);

// ───────────── phone + screens (screen box 360×700 centred at 0,0) ─────────────

export const Phone: React.FC<{ x: number; y: number; s?: number; rot?: number; buzz?: number; children?: React.ReactNode; screen?: string; glow?: number }> = ({ x, y, s = 1, rot = 0, buzz = 0, children, screen, glow = 0 }) => (
  <g>
    {glow > 0 && <circle cx={x} cy={y} r={520 * s} fill="#cfe6ff" opacity={0.18 * glow} />}
    <OldPhone x={x} y={y} s={s} rot={rot} buzz={buzz} screen={screen}>
      {children}
    </OldPhone>
  </g>
);

export const StatusBar: React.FC<{ pct: number; bars?: number; service?: boolean }> = ({ pct, bars = 0, service = false }) => (
  <g>
    <text x={-150} y={-306} fontFamily="Inter" fontWeight={700} fontSize={24} fill="#fff">
      {service ? "" : "No Service"}
    </text>
    {Array.from({ length: 4 }).map((_, i) => (
      <rect key={i} x={40 + i * 12} y={-312 - i * 6} width={8} height={10 + i * 6} rx={2} fill="#fff" opacity={i < bars ? 1 : 0.25} />
    ))}
    <rect x={104} y={-328} width={52} height={26} rx={6} fill="none" stroke="#fff" strokeWidth={3} />
    <rect x={158} y={-320} width={5} height={10} rx={2} fill="#fff" />
    <rect x={108} y={-324} width={Math.max(2, 44 * pct / 100)} height={18} rx={3} fill={pct <= 10 ? "#ff5a4a" : pct <= 20 ? "#ffd23f" : "#6ddc7a"} />
  </g>
);

/** Big battery icon (world space). */
export const Battery: React.FC<{ x: number; y: number; s?: number; pct: number; blink?: boolean }> = ({ x, y, s = 1, pct, blink }) => {
  const f = useT();
  const col = pct <= 5 ? "#ff3b30" : pct <= 12 ? "#ff8a3d" : pct <= 25 ? "#ffd23f" : "#6ddc7a";
  const on = !blink || Math.floor(f / 8) % 2 === 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-260} y={-120} width={500} height={240} rx={40} fill="#1b1a1f" {...O} strokeWidth={12} />
      <rect x={244} y={-50} width={40} height={100} rx={12} fill={INK} />
      {on && <rect x={-236} y={-96} width={Math.max(8, 452 * pct / 100)} height={192} rx={24} fill={col} />}
      <text x={0} y={40} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={120} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">
        {pct}%
      </text>
    </g>
  );
};

/** Map screen: grey grid; future = roads + mall + highway (offline map); dot = blue location dot. */
export const ScrMap: React.FC<{ dot?: number; future?: boolean; float?: number }> = ({ dot = 1, future = false, float = 0 }) => {
  const f = useT();
  return (
    <g>
      <rect x={-180} y={-350} width={360} height={700} fill="#e8e6e0" />
      {Array.from({ length: 12 }).map((_, i) => (
        <path key={i} d={`M ${-180 + i * 40} -350 V 350 M -180 ${-350 + i * 64} H 180`} stroke="#d4d1c9" strokeWidth={3} />
      ))}
      {future && (
        <g>
          <path d="M -200 120 C -60 60 60 40 200 -40" stroke="#f7c948" strokeWidth={34} fill="none" />
          <path d="M -200 120 C -60 60 60 40 200 -40" stroke="#fff" strokeWidth={4} strokeDasharray="14 12" fill="none" />
          <rect x={-130} y={-230} width={180} height={110} rx={10} fill="#c9b6e8" stroke="#8a74b8" strokeWidth={4} />
          <text x={-40} y={-165} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={24} fill="#4a3a78">MALL</text>
          <path d="M -180 250 H 180 M 40 -350 V 350" stroke="#fff" strokeWidth={16} />
        </g>
      )}
      {dot > 0 && (
        <g transform={`translate(0 ${Math.sin(f / 9) * 10 * float})`} opacity={dot}>
          <circle r={40 + (f % 30)} fill="#3b82f6" opacity={0.25 * (1 - (f % 30) / 30)} />
          <circle r={20} fill="#3b82f6" stroke="#fff" strokeWidth={6} />
        </g>
      )}
      <StatusBar pct={22} />
    </g>
  );
};

export const ScrCall: React.FC<{ who: string; failed: boolean }> = ({ who, failed }) => (
  <g>
    <rect x={-180} y={-350} width={360} height={700} fill="#1c2233" />
    <circle cx={0} cy={-150} r={70} fill="#4a5470" />
    <text x={0} y={-130} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={60} fill="#fff">
      {who[0]}
    </text>
    <text x={0} y={-30} textAnchor="middle" fontFamily="Inter Display" fontWeight={800} fontSize={48} fill="#fff">
      {who}
    </text>
    <text x={0} y={30} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={30} fill={failed ? "#ff6b5a" : "#aab3c8"}>
      {failed ? "No Service" : "Calling…"}
    </text>
    <circle cx={0} cy={240} r={52} fill="#ff3b30" />
    <path d="M -24 236 Q 0 220 24 236" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" />
    <StatusBar pct={23} />
  </g>
);

export const ScrMusic: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={-180} y={-350} width={360} height={700} fill="#2a1b3d" />
    <rect x={-130} y={-240} width={260} height={260} rx={20} fill="#ff5fa8" />
    <circle cx={0} cy={-110} r={70} fill="#2a1b3d" />
    <circle cx={0} cy={-110} r={18} fill="#ff5fa8" />
    <text x={0} y={80} textAnchor="middle" fontFamily="Inter Display" fontWeight={800} fontSize={30} fill="#fff">Downloaded · 2026</text>
    <rect x={-140} y={120} width={280} height={8} rx={4} fill="#5a4a6d" />
    <rect x={-140} y={120} width={280 * Math.min(1, t)} height={8} rx={4} fill="#fff" />
    {Array.from({ length: 9 }).map((_, i) => (
      <rect key={i} x={-120 + i * 30} y={200 - 30 - Math.abs(Math.sin(t * 40 + i)) * 50} width={18} height={30 + Math.abs(Math.sin(t * 40 + i)) * 50} rx={6} fill="#7fd1b9" />
    ))}
    <StatusBar pct={21} />
  </g>
);

/** Photos app: grid of thumbnails, count label. */
export const ScrPhotos: React.FC<{ n: number; scroll?: number; pick?: number }> = ({ n, scroll = 0, pick = -1 }) => (
  <g>
    <rect x={-180} y={-350} width={360} height={700} fill="#fbfbfb" />
    <g transform={`translate(0 ${-scroll})`}>
      {Array.from({ length: 60 }).map((_, i) => {
        const cx = -180 + (i % 3) * 120;
        const cy = -260 + Math.floor(i / 3) * 120;
        const hue = Math.floor(rnd(i) * 360);
        return (
          <g key={i}>
            <rect x={cx + 4} y={cy + 4} width={112} height={112} fill={i === pick ? "#f4d35e" : `hsl(${hue} 45% 62%)`} />
            {i === pick && <path d={`M ${cx + 30} ${cy + 96} V ${cy + 58} L ${cx + 60} ${cy + 32} L ${cx + 90} ${cy + 58} V ${cy + 96} Z`} fill="#fff8d6" stroke={INK} strokeWidth={3} />}
          </g>
        );
      })}
    </g>
    <rect x={-180} y={-350} width={360} height={90} fill="#fbfbfb" />
    <text x={-160} y={-280} fontFamily="Inter Display" fontWeight={900} fontSize={40} fill={INK}>
      {n.toLocaleString("en-US")} Photos
    </text>
    <StatusBar pct={22} />
  </g>
);

/** The screenshot meme: "Weird things that happened in 1985". hi = highlighted line index; last = the last line is shown. */
export const LIST = [
  ["APR 23", "Coca-Cola changes its recipe. \"New Coke.\" People HATE it."],
  ["JUL 11", "The old Coke comes back. \"Classic.\""],
  ["JUL 13", "Live Aid: 1.9 billion people watch one concert."],
  ["SEP 1", "The Titanic is found."],
  ["NOV 20", "Windows 1.0 comes out."],
] as const;
export const LAST_LINE = "SEP 1985 · A stranger called \"The Diner Prophet\" predicts New Coke and the Titanic… then vanishes. Never seen again.";

export const ScrList: React.FC<{ hi?: number; scroll?: number; last?: number; pct?: number }> = ({ hi = -1, scroll = 0, last = 0, pct = 22 }) => (
  <g>
    <rect x={-180} y={-350} width={360} height={700} fill="#fff8e6" />
    <g transform={`translate(0 ${-scroll})`}>
      <rect x={-160} y={-270} width={320} height={120} rx={8} fill={BRICK} />
      <text x={0} y={-222} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={32} fill="#fff">WEIRD THINGS THAT</text>
      <text x={0} y={-180} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={32} fill="#fff">HAPPENED IN 1985 😂</text>
      {LIST.map(([d, t], i) => (
        <g key={i} transform={`translate(0 ${-120 + i * 108})`}>
          {i === hi && <rect x={-166} y={-12} width={332} height={100} rx={8} fill="#ffe680" />}
          <text x={-156} y={16} fontFamily="JetBrains Mono" fontWeight={800} fontSize={22} fill={BRICK}>{d}</text>
          {wrap(t, 26).map((ln, k) => (
            <text key={k} x={-156} y={44 + k * 24} fontFamily="Inter" fontWeight={700} fontSize={20} fill={INK}>{ln}</text>
          ))}
        </g>
      ))}
      <g transform="translate(0 440)" opacity={last}>
        <rect x={-166} y={-14} width={332} height={150} rx={8} fill="#ffd6cc" stroke={BRICK} strokeWidth={4} />
        {wrap(LAST_LINE, 27).map((ln, k) => (
          <text key={k} x={-156} y={16 + k * 24} fontFamily="Inter" fontWeight={800} fontSize={20} fill={INK}>{ln}</text>
        ))}
      </g>
    </g>
    <rect x={-180} y={-350} width={360} height={60} fill="#fff8e6" />
    <StatusBar pct={pct} />
  </g>
);

export const wrap = (t: string, n: number) => {
  const out: string[] = [];
  let cur = "";
  for (const w of t.split(" ")) {
    if ((cur + " " + w).trim().length > n) {
      out.push(cur.trim());
      cur = w;
    } else cur += " " + w;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
};

export const ScrVoice: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={-180} y={-350} width={360} height={700} fill="#f2f2f6" />
    <text x={-160} y={-250} fontFamily="Inter Display" fontWeight={900} fontSize={36} fill={INK}>Voicemail</text>
    <rect x={-160} y={-200} width={320} height={240} rx={18} fill="#fff" stroke="#ddd" strokeWidth={3} />
    <text x={-140} y={-150} fontFamily="Inter Display" fontWeight={800} fontSize={30} fill={INK}>Grandma ❤</text>
    <text x={-140} y={-112} fontFamily="Inter" fontWeight={600} fontSize={20} fill="#888">Mar 2020 · 0:06</text>
    {Array.from({ length: 22 }).map((_, i) => {
      const h = 10 + Math.abs(Math.sin(i * 1.7)) * 46;
      return <rect key={i} x={-140 + i * 13} y={-40 - h / 2} width={8} height={h} rx={4} fill={i / 22 < t ? "#3b82f6" : "#c8ccd6"} />;
    })}
    <circle cx={0} cy={140} r={60} fill="#3b82f6" />
    <path d="M -14 112 V 168 M 14 112 V 168" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
    <StatusBar pct={11} />
  </g>
);

export const ScrMessage: React.FC<{ show: number; text?: string }> = ({ show, text = "Don't let them open the other one." }) => (
  <g>
    <rect x={-180} y={-350} width={360} height={700} fill="#0d0f16" />
    <text x={0} y={-180} textAnchor="middle" fontFamily="Inter Display" fontWeight={300} fontSize={110} fill="#fff">3:33</text>
    <g opacity={show} transform={`translate(0 ${(1 - show) * 40})`}>
      <rect x={-164} y={-80} width={328} height={170} rx={24} fill="rgba(255,255,255,0.16)" />
      <text x={-140} y={-38} fontFamily="Inter" fontWeight={800} fontSize={24} fill="#fff">MESSAGES · now</text>
      <text x={-140} y={0} fontFamily="Inter Display" fontWeight={900} fontSize={30} fill="#fff">From: You</text>
      {wrap(text, 24).map((ln, k) => (
        <text key={k} x={-140} y={36 + k * 26} fontFamily="Inter" fontWeight={600} fontSize={22} fill="#dfe4f0">{ln}</text>
      ))}
    </g>
    <StatusBar pct={1} bars={1} service />
  </g>
);

// ───────────── sets ─────────────

/** 1985 diner interior. Counter top at y 700, stools in front. */
export const Diner: React.FC<{ tv?: React.ReactNode; night?: boolean; w?: number }> = ({ tv, night = false }) => {
  const f = useT();
  return (
    <g>
      <rect x={-600} y={-400} width={3200} height={1000} fill="#8fd3c4" />
      <rect x={-600} y={300} width={3200} height={40} fill={PINK} {...O} />
      {/* windows to the street */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={-200 + i * 520} y={-40} width={440} height={300} rx={14} fill={night ? "#1d2a4a" : "#cfeaf5"} {...O} strokeWidth={8} />
          <path d={`M ${20 + i * 520} -40 V 260`} stroke={INK} strokeWidth={8} />
        </g>
      ))}
      {/* neon sign */}
      <g transform="translate(1640 40)">
        <rect x={-210} y={-70} width={420} height={140} rx={70} fill="#1d1a24" {...O} />
        <text x={0} y={28} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={84} fill={NEON} opacity={0.75 + 0.25 * Math.sin(f / 3)} style={{ filter: "drop-shadow(0 0 10px #ff5fa8)" }}>
          DINER
        </text>
      </g>
      {/* wall TV */}
      <g transform="translate(1640 200)">
        <rect x={-170} y={-50} width={340} height={230} rx={16} fill="#5a4636" {...O} />
        <rect x={-150} y={-32} width={300} height={190} rx={10} fill="#1c2a24" />
        <svg x={-150} y={-32} width={300} height={190} viewBox="-150 -95 300 190" overflow="hidden">
          {tv}
        </svg>
      </g>
      {/* checker floor */}
      <rect x={-600} y={740} width={3200} height={500} fill="#f4f1ea" />
      {Array.from({ length: 40 }).map((_, i) =>
        Array.from({ length: 4 }).map((__, r) => ((i + r) % 2 === 0 ? <rect key={`${i}-${r}`} x={-600 + i * 80} y={740 + r * 80} width={80} height={80} fill="#2b2d36" /> : null)),
      )}
      {/* counter */}
      <rect x={-600} y={560} width={3200} height={200} fill="#d84a5a" {...O} />
      <rect x={-600} y={540} width={3200} height={36} rx={10} fill="#e8e6e0" {...O} />
      {Array.from({ length: 16 }).map((_, i) => (
        <path key={i} d={`M ${-560 + i * 200} 600 V 740`} stroke="rgba(255,255,255,0.35)" strokeWidth={10} />
      ))}
    </g>
  );
};

export const Stool: React.FC<{ x: number; y?: number }> = ({ x, y = 960 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-10} y={-200} width={20} height={200} fill="#9aa3ad" {...O} strokeWidth={4} />
    <ellipse cx={0} cy={-210} rx={80} ry={26} fill="#d84a5a" {...O} />
    <ellipse cx={0} cy={0} rx={60} ry={14} fill="#9aa3ad" {...O} strokeWidth={4} />
  </g>
);

export const CoffeePot: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -50 -40 Q -60 60 -40 80 H 40 Q 60 60 50 -40 Z" fill="rgba(200,230,240,0.85)" {...O} />
    <path d="M -46 20 Q -50 70 -36 76 H 36 Q 50 70 46 20 Z" fill="#5a3420" />
    <rect x={-56} y={-70} width={112} height={36} rx={8} fill="#e2742c" {...O} />
    <path d="M 50 -30 Q 100 -20 90 40 Q 80 60 48 50" fill="none" {...O} strokeWidth={12} />
  </g>
);

export const Mug: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -34 -60 H 34 L 28 0 H -28 Z" fill="#f4f1ea" {...O} strokeWidth={5} />
    <path d="M 32 -46 Q 60 -40 52 -18 Q 46 -6 30 -12" fill="none" {...O} strokeWidth={8} />
  </g>
);

/** 1985 street: storefronts, sidewalk (y 700–760), road (760–1000). */
export const Street85: React.FC<{ night?: boolean; dawn?: boolean }> = ({ night = false, dawn = false }) => {
  const sky = night ? ["#14203d", "#2c3a66"] : dawn ? ["#f6b07a", "#fde3b8"] : ["#8fcbe8", "#e3f3fa"];
  const shops = [
    { x: -900, w: 480, c: "#d9a26b", sign: "VIDEO RENTAL", s: "#3b5a9a" },
    { x: -400, w: 420, c: "#8fb8a0", sign: "RECORDS", s: BRICK },
    { x: 40, w: 520, c: "#e7c06a", sign: "ARCADE", s: "#6a3a9a" },
    { x: 580, w: 420, c: "#c98a8a", sign: "PHOTO 1HR", s: TEAL },
    { x: 1020, w: 500, c: "#a8b8d8", sign: "DRUGSTORE", s: "#d84a5a" },
    { x: 1540, w: 460, c: "#e0b890", sign: "DINER", s: NEON },
    { x: 2020, w: 520, c: "#b0c898", sign: "HARDWARE", s: "#2a5a9a" },
    { x: 2560, w: 460, c: "#d8a8c0", sign: "SHOES", s: "#7a4a2a" },
  ];
  return (
    <g>
      <defs>
        <linearGradient id={`s85-sky-${night ? "n" : dawn ? "d" : "a"}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect x={-1400} y={-800} width={5000} height={1600} fill={`url(#s85-sky-${night ? "n" : dawn ? "d" : "a"})`} />
      {night && Array.from({ length: 50 }).map((_, i) => <circle key={i} cx={-1300 + rnd(i) * 4800} cy={-700 + rnd(i + 9) * 900} r={2 + rnd(i + 3) * 2} fill="#fff" opacity={0.7} />)}
      {shops.map((s, i) => (
        <g key={i}>
          <rect x={s.x} y={200} width={s.w} height={500} fill={s.c} {...O} />
          <rect x={s.x + 30} y={230} width={s.w - 60} height={90} rx={10} fill={s.s} {...O} />
          <text x={s.x + s.w / 2} y={292} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={48} fill="#fff8e6">
            {s.sign}
          </text>
          <rect x={s.x + 40} y={380} width={s.w - 200} height={240} fill={night ? "#ffd98a" : "#cfe6f0"} {...O} strokeWidth={5} opacity={night ? 0.85 : 1} />
          <rect x={s.x + s.w - 140} y={400} width={100} height={300} fill="#6a4a3a" {...O} strokeWidth={5} />
          {/* striped awning */}
          <path d={`M ${s.x + 20} 340 H ${s.x + s.w - 20} L ${s.x + s.w} 380 H ${s.x} Z`} fill="#f4f1ea" {...O} strokeWidth={4} />
          {Array.from({ length: Math.floor(s.w / 60) }).map((_, k) => (
            <path key={k} d={`M ${s.x + 30 + k * 60} 340 L ${s.x + 20 + k * 60} 380 H ${s.x + 50 + k * 60} L ${s.x + 60 + k * 60} 340 Z`} fill={s.s} opacity={0.8} />
          ))}
        </g>
      ))}
      <rect x={-1400} y={700} width={5000} height={70} fill="#cfc8bc" {...O} />
      <rect x={-1400} y={770} width={5000} height={330} fill="#4a4d57" />
      {Array.from({ length: 26 }).map((_, i) => (
        <rect key={i} x={-1380 + i * 200} y={900} width={110} height={12} rx={6} fill="#e8e2d0" />
      ))}
      {night && <rect x={-1400} y={-800} width={5000} height={1900} fill="#0a1230" opacity={0.35} />}
    </g>
  );
};

/** Boxy 80s car. Origin = ground centre. */
export const Car85: React.FC<{ x: number; y: number; s?: number; color?: string; flip?: boolean; dist?: number; wagon?: boolean }> = ({ x, y, s = 1, color = "#b8452f", flip = false, dist = 0, wagon = false }) => {
  const wheel = (dist / (2 * Math.PI * 46)) * 360;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={0} rx={400} ry={16} fill="rgba(0,0,0,0.3)" />
      <path d={`M -390 -50 V -130 H -250 L -170 ${-230} H ${wagon ? 300 : 140} L ${wagon ? 320 : 230} -130 H 390 V -50 Z`} fill={color} {...O} />
      <path d={`M -160 -136 L -110 -212 H 0 V -136 Z`} fill="#bfe4f2" {...O} strokeWidth={5} />
      <path d={`M 20 -136 V -212 H ${wagon ? 280 : 130} L ${wagon ? 300 : 200} -136 Z`} fill="#bfe4f2" {...O} strokeWidth={5} />
      <rect x={-396} y={-78} width={792} height={20} fill="#c4ccd4" {...O} strokeWidth={4} />
      <rect x={350} y={-120} width={36} height={26} fill="#fff6c8" {...O} strokeWidth={3} />
      <path d="M -300 -100 H 330" stroke="#8a6a3a" strokeWidth={8} opacity={0.5} />
      {[-240, 240].map((wx) => (
        <g key={wx} transform={`translate(${wx} -46) rotate(${wheel})`}>
          <circle r={46} fill="#1e2026" {...O} />
          <circle r={22} fill="#c4ccd4" {...O} strokeWidth={4} />
          <path d="M -18 0 H 18 M 0 -18 V 18" stroke={INK} strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};

export const Bench: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-320} y={-260} width={640} height={110} rx={12} fill="#2f8f6f" {...O} />
    <text x={0} y={-188} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={54} fill="#fff8e6">CITY BUS · 1985</text>
    <rect x={-320} y={-130} width={640} height={40} rx={10} fill="#a0683f" {...O} />
    <rect x={-290} y={-90} width={20} height={90} fill="#3a3d45" {...O} strokeWidth={4} />
    <rect x={270} y={-90} width={20} height={90} fill="#3a3d45" {...O} strokeWidth={4} />
  </g>
);

export const Payphone: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-12} y={-420} width={24} height={420} fill="#5a5d66" {...O} />
    <rect x={-120} y={-760} width={240} height={360} rx={18} fill="#c0c6ce" {...O} />
    <rect x={-120} y={-800} width={240} height={70} rx={14} fill="#2f5fb3" {...O} />
    <text x={0} y={-752} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={40} fill="#fff">PHONE</text>
    {Array.from({ length: 12 }).map((_, i) => (
      <rect key={i} x={-60 + (i % 3) * 44} y={-640 + Math.floor(i / 3) * 44} width={32} height={32} rx={6} fill="#eee" {...O} strokeWidth={3} />
    ))}
    <path d="M -100 -700 V -480" stroke={INK} strokeWidth={8} />
    <rect x={-136} y={-720} width={40} height={140} rx={16} fill="#2b2d36" {...O} />
  </g>
);

/** Boombox (for the shoulder). Origin = centre. */
export const Boombox: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => {
  const f = useT();
  const p = 1 + Math.abs(Math.sin(f / 3)) * 0.06;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M -150 -110 Q 0 -170 150 -110" fill="none" stroke="#c4ccd4" strokeWidth={14} />
      <rect x={-220} y={-110} width={440} height={220} rx={24} fill="#3a3d45" {...O} />
      {[-120, 120].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={20} r={70 * p} fill="#1e2026" {...O} />
          <circle cx={cx} cy={20} r={28} fill="#9aa3ad" />
        </g>
      ))}
      <rect x={-60} y={-80} width={120} height={60} rx={6} fill="#c8d8a8" {...O} strokeWidth={4} />
    </g>
  );
};

export const Newspaper: React.FC<{ x: number; y: number; s?: number; rot?: number; headline: string; date?: string; photo?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, headline, date = "MONDAY, APRIL 22, 1985", photo }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-330} y={-420} width={660} height={840} fill="#f1ead8" {...O} />
    <text x={0} y={-330} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={70} fill={INK}>The Daily Herald</text>
    <path d="M -300 -300 H 300 M -300 -250 H 300" stroke={INK} strokeWidth={4} />
    <text x={0} y={-262} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={28} fill={INK}>{date}</text>
    {wrap(headline, 16).map((ln, i) => (
      <text key={i} x={0} y={-170 + i * 78} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={70} fill={INK}>{ln}</text>
    ))}
    <rect x={-300} y={20} width={280} height={240} fill="#cfc6b2" {...O} strokeWidth={4} />
    <svg x={-300} y={20} width={280} height={240} viewBox="-140 -120 280 240" overflow="hidden">{photo}</svg>
    {Array.from({ length: 9 }).map((_, i) => (
      <rect key={i} x={10} y={30 + i * 30} width={290 - (i % 3) * 30} height={12} rx={4} fill="#b8ae98" />
    ))}
    {Array.from({ length: 4 }).map((_, i) => (
      <rect key={`b${i}`} x={-300} y={300 + i * 28} width={600 - (i % 2) * 80} height={12} rx={4} fill="#b8ae98" />
    ))}
  </g>
);

/** Cray-2: C-shaped tower, liquid-cooled (blue, bubbling). Origin = floor centre. */
export const Cray: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useT();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={520} ry={60} fill="rgba(0,0,0,0.25)" />
      <path d="M -460 0 V -560 A 460 120 0 0 1 460 -560 V 0 A 460 120 0 0 1 -460 0 Z" fill="#3a6ab8" {...O} strokeWidth={8} />
      <path d="M -460 -560 A 460 120 0 0 1 460 -560 A 460 120 0 0 1 -460 -560 Z" fill="#6a9ae0" {...O} strokeWidth={8} />
      <path d="M -120 -40 V -580 A 120 40 0 0 1 120 -580 V -40 Z" fill="#1d2a48" {...O} />
      {Array.from({ length: 6 }).map((_, i) => (
        <path key={i} d={`M ${-400 + i * 160} -40 V -520`} stroke="rgba(255,255,255,0.18)" strokeWidth={30} />
      ))}
      {Array.from({ length: 22 }).map((_, i) => {
        const bx = -420 + rnd(i) * 840;
        const by = -60 - ((f * (2 + rnd(i + 4) * 3) + rnd(i + 2) * 500) % 480);
        return <circle key={i} cx={bx} cy={by} r={6 + rnd(i + 7) * 10} fill="#cfe6ff" opacity={0.7} />;
      })}
    </g>
  );
};

export const ColaCan: React.FC<{ x: number; y: number; s?: number; kind?: "new" | "classic" | "plain"; rot?: number }> = ({ x, y, s = 1, kind = "plain", rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-90} y={-160} width={180} height={320} rx={30} fill={kind === "new" ? "#e8e6e0" : "#c8202a"} {...O} strokeWidth={8} />
    <rect x={-90} y={-170} width={180} height={30} rx={12} fill="#c4ccd4" {...O} strokeWidth={6} />
    <path d="M -90 -10 Q 0 -60 90 -10" stroke={kind === "new" ? "#c8202a" : "#fff"} strokeWidth={14} fill="none" />
    <text x={0} y={60} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontWeight={900} fontSize={58} fill={kind === "new" ? "#c8202a" : "#fff"}>Cola</text>
    {kind !== "plain" && (
      <g transform="translate(0 -80)">
        <rect x={-80} y={-26} width={160} height={46} rx={10} fill={kind === "new" ? "#c8202a" : GOLD} {...O} strokeWidth={4} />
        <text x={0} y={8} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={30} fill={kind === "new" ? "#fff" : INK}>
          {kind === "new" ? "NEW!" : "CLASSIC"}
        </text>
      </g>
    )}
  </g>
);

/** Banknote. kind 2017 = modern $20 (colour, big portrait frame); 1985 = plain green. */
export const Note: React.FC<{ x: number; y: number; s?: number; rot?: number; kind?: "2017" | "1985"; light?: number }> = ({ x, y, s = 1, rot = 0, kind = "1985", light = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {light > 0 && <circle r={360} fill="#fff6c8" opacity={0.35 * light} />}
    <rect x={-300} y={-130} width={600} height={260} rx={10} fill={kind === "2017" ? "#e6dcc0" : "#cfdcc0"} {...O} />
    <rect x={-280} y={-110} width={560} height={220} rx={6} fill="none" stroke={kind === "2017" ? "#c9945a" : "#3c6a3c"} strokeWidth={6} />
    {kind === "2017" && <ellipse cx={-120} cy={0} rx={150} ry={100} fill="#f1c890" opacity={0.6} />}
    <ellipse cx={0} cy={0} rx={70} ry={86} fill={kind === "2017" ? "#d9b07a" : "#a8c0a0"} {...O} strokeWidth={4} />
    <text x={-230} y={-60} fontFamily="Georgia, serif" fontWeight={900} fontSize={52} fill={kind === "2017" ? "#9a5a2a" : "#2a4a2a"}>20</text>
    <text x={230} y={90} textAnchor="end" fontFamily="Georgia, serif" fontWeight={900} fontSize={70} fill={kind === "2017" ? "#2a6a3a" : "#2a4a2a"}>20</text>
    <text x={150} y={-70} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={24} fill={INK}>{kind === "2017" ? "SERIES 2017" : "SERIES 1981"}</text>
  </g>
);

export const Goose: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => {
  const f = useT();
  const tilt = Math.sin(f / 9) * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={-60} rx={90} ry={56} fill="#f4f1ea" {...O} />
      <path d="M 50 -90 Q 70 -170 60 -200" stroke={INK} strokeWidth={36} fill="none" strokeLinecap="round" />
      <path d="M 50 -90 Q 70 -170 60 -200" stroke="#f4f1ea" strokeWidth={24} fill="none" strokeLinecap="round" />
      <g transform={`translate(60 -210) rotate(${tilt})`}>
        <circle r={30} fill="#f4f1ea" {...O} />
        <path d="M 22 0 L 62 8 L 22 16 Z" fill="#f29a2a" {...O} strokeWidth={4} />
        <circle cx={8} cy={-6} r={5} fill={INK} />
      </g>
      <path d="M -20 0 V 30 M 20 0 V 30" stroke="#f29a2a" strokeWidth={10} />
      <text x={-40} y={-150} fontFamily="Inter Display" fontWeight={900} fontSize={60} fill={INK} opacity={0.7}>?</text>
    </g>
  );
};

/** Radio studio: ON AIR light, mic arm, desk. */
export const RadioStudio: React.FC<{ on?: number }> = ({ on = 1 }) => {
  const f = useT();
  return (
    <g>
      <rect x={-600} y={-400} width={3200} height={1500} fill="#6a5a8a" />
      {Array.from({ length: 30 }).map((_, i) =>
        Array.from({ length: 12 }).map((__, r) => <rect key={`${i}-${r}`} x={-600 + i * 110} y={-400 + r * 110} width={96} height={96} rx={10} fill="#5a4a78" />),
      )}
      <g transform="translate(1500 120)">
        <rect x={-200} y={-70} width={400} height={140} rx={20} fill={on > 0 && Math.floor(f / 15) % 2 === 0 ? "#ff3b30" : "#7a2a2a"} {...O} />
        <text x={0} y={26} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={80} fill="#fff">ON AIR</text>
      </g>
      <rect x={-600} y={640} width={3200} height={500} fill="#3a2a2a" {...O} />
      <rect x={300} y={600} width={1400} height={60} rx={10} fill="#8a6a4a" {...O} />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={1100 + i * 60} y={560} width={40} height={40} rx={6} fill={i % 3 === 0 ? GOLD : "#c4ccd4"} {...O} strokeWidth={4} />
      ))}
    </g>
  );
};

/** Underwater sonar view; found 0..1 reveals the bow. */
export const Sonar: React.FC<{ found: number }> = ({ found }) => {
  const f = useT();
  const a = (f * 4) % 360;
  return (
    <g>
      <rect x={-600} y={-400} width={3200} height={1900} fill="#06231f" />
      {[150, 300, 450].map((r) => (
        <circle key={r} cx={960} cy={560} r={r} fill="none" stroke="#2aa880" strokeWidth={3} opacity={0.5} />
      ))}
      <path d={`M 960 560 L ${960 + 470 * Math.cos((a * Math.PI) / 180)} ${560 + 470 * Math.sin((a * Math.PI) / 180)}`} stroke="#5cffb8" strokeWidth={6} />
      <g opacity={found} transform="translate(1040 600)">
        <path d="M -260 80 L -120 -100 L 260 -60 L 230 80 Z" fill="#5cffb8" opacity={0.25} stroke="#5cffb8" strokeWidth={5} />
        <path d="M -120 -100 L -60 -170 M 40 -88 V -170 M 140 -74 V -150" stroke="#5cffb8" strokeWidth={8} />
      </g>
    </g>
  );
};

/** Grandma's little yellow house, #41. Origin = ground centre. */
export const YellowHouse: React.FC<{ x: number; y: number; s?: number; door?: number; night?: boolean }> = ({ x, y, s = 1, door = 0, night }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-380} y={-460} width={760} height={460} fill="#f4d35e" {...O} />
    <path d="M -440 -440 L 0 -760 L 440 -440 Z" fill="#a0523a" {...O} />
    <rect x={-300} y={-340} width={180} height={160} fill={night ? "#ffd98a" : "#cfe6f0"} {...O} />
    <path d="M -210 -340 V -180 M -300 -260 H -120" stroke={INK} strokeWidth={6} />
    <rect x={120} y={-340} width={180} height={160} fill={night ? "#ffd98a" : "#cfe6f0"} {...O} />
    <path d="M 210 -340 V -180 M 120 -260 H 300" stroke={INK} strokeWidth={6} />
    <rect x={-80} y={-300} width={160} height={300} fill="#3a2a20" />
    <g transform={`translate(-80 -300) scale(${1 - door * 0.8} 1)`}>
      <rect x={0} y={0} width={160} height={300} fill="#5f8fa8" {...O} />
      <circle cx={130} cy={160} r={10} fill={GOLD} />
    </g>
    <rect x={-50} y={-380} width={100} height={60} rx={8} fill="#fff8e6" {...O} strokeWidth={4} />
    <text x={0} y={-336} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={42} fill={INK}>41</text>
    {[-340, 340].map((bx) => (
      <ellipse key={bx} cx={bx} cy={-20} rx={90} ry={50} fill="#5f9a4a" {...O} />
    ))}
  </g>
);

export const Lemonade: React.FC<{ x: number; y: number; s?: number; level?: number }> = ({ x, y, s = 1, level = 0.7 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -70 -200 L -80 0 H 80 L 70 -200 Z" fill="rgba(220,240,250,0.6)" {...O} />
    <path d={`M ${-80 + 10 * (1 - level)} ${-200 * level} L -80 0 H 80 L ${80 - 10 * (1 - level)} ${-200 * level} Z`} fill="#ffe680" opacity={0.9} />
    <circle cx={20} cy={-120} r={30} fill="#fff6a8" {...O} strokeWidth={4} />
    <path d="M 70 -180 Q 130 -150 110 -70 Q 100 -40 76 -50" fill="none" {...O} strokeWidth={12} />
  </g>
);

/** Motel room (night). */
export const MotelRoom: React.FC<{ lamp?: number }> = ({ lamp = 1 }) => {
  const f = useT();
  return (
    <g>
      <rect x={-600} y={-400} width={3200} height={1400} fill="#7a6a8a" />
      {Array.from({ length: 30 }).map((_, i) => (
        <path key={i} d={`M ${-600 + i * 110} -400 V 720`} stroke="#6a5a7a" strokeWidth={30} />
      ))}
      <rect x={1180} y={60} width={460} height={380} fill="#0d1430" {...O} strokeWidth={10} />
      <text x={1410} y={300} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={90} fill={NEON} opacity={0.6 + 0.4 * (Math.floor(f / 20) % 2)} style={{ filter: "drop-shadow(0 0 12px #ff5fa8)" }}>
        MOTEL
      </text>
      <path d="M 1410 60 V 440 M 1180 250 H 1640" stroke={INK} strokeWidth={10} />
      <rect x={-600} y={720} width={3200} height={500} fill="#5a4a3a" />
      <rect x={100} y={560} width={900} height={240} rx={20} fill="#e0c8a8" {...O} />
      <rect x={100} y={500} width={220} height={120} rx={30} fill="#f4f1ea" {...O} />
      <rect x={340} y={560} width={660} height={120} rx={14} fill="#c0566a" {...O} />
      <g transform="translate(1100 720)">
        <rect x={-90} y={-200} width={180} height={200} fill="#8a6a4a" {...O} />
        <path d="M 0 -200 V -300" stroke={INK} strokeWidth={10} />
        <path d="M -70 -300 H 70 L 40 -400 H -40 Z" fill="#f4d9a0" {...O} />
        {lamp > 0 && <circle cx={0} cy={-320} r={260} fill="#ffd98a" opacity={0.22 * lamp} />}
      </g>
    </g>
  );
};

/** Polaroid frame with content (local 300×300 photo area). */
export const Polaroid: React.FC<{ x: number; y: number; s?: number; rot?: number; dev?: number; children?: React.ReactNode; caption?: string }> = ({ x, y, s = 1, rot = 0, dev = 1, children, caption }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-180} y={-200} width={360} height={420} fill="#fbfaf5" {...O} />
    <rect x={-150} y={-170} width={300} height={300} fill="#2a2a30" />
    <svg x={-150} y={-170} width={300} height={300} viewBox="-150 -150 300 300" overflow="hidden">
      <g opacity={dev}>{children}</g>
    </svg>
    {caption && (
      <text x={0} y={180} textAnchor="middle" fontFamily="Inter" fontStyle="italic" fontWeight={700} fontSize={30} fill="#4a4a6a">
        {caption}
      </text>
    )}
  </g>
);

export const Briefcase: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-320} y={-40} width={640} height={260} rx={20} fill="#3a2a20" {...O} />
    {open > 0 &&
      Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={-290 + (i % 6) * 98} y={-20 + Math.floor(i / 6) * 100} width={90} height={90} rx={6} fill="#9fc49a" {...O} strokeWidth={4} />
      ))}
    <g transform={`translate(0 -40) scale(1 ${1 - open * 1.9})`}>
      <rect x={-320} y={-200} width={640} height={200} rx={20} fill="#4a3628" {...O} />
    </g>
    <rect x={-60} y={-70} width={120} height={36} rx={10} fill={GOLD} {...O} strokeWidth={4} opacity={1 - open} />
  </g>
);

export const Mansion: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-560} y={-420} width={1120} height={420} fill="#f4ead0" {...O} />
    <path d="M -600 -400 L 0 -640 L 600 -400 Z" fill="#7a4a3a" {...O} />
    {[-420, -260, 260, 420].map((cx) => (
      <rect key={cx} x={cx - 50} y={-340} width={100} height={150} fill="#cfe6f0" {...O} />
    ))}
    {[-160, -60, 60, 160].map((cx) => (
      <rect key={cx} x={cx - 18} y={-400} width={36} height={400} fill="#fff" {...O} strokeWidth={5} />
    ))}
    <rect x={-70} y={-200} width={140} height={200} fill="#5a3a2a" {...O} />
  </g>
);

/** Empty lot with a FOR SALE sign. */
export const EmptyLot: React.FC = () => (
  <g>
    <rect x={-1000} y={-600} width={4000} height={1400} fill="#a8d4ea" />
    {[-400, 2400].map((hx) => (
      <g key={hx} transform={`translate(${hx} 760)`}>
        <rect x={-500} y={-420} width={1000} height={420} fill="#d9c0a0" {...O} />
        <path d="M -560 -400 L 0 -640 L 560 -400 Z" fill="#7a4a3a" {...O} />
      </g>
    ))}
    <rect x={-1000} y={760} width={4000} height={600} fill="#a89a6a" {...O} />
    {Array.from({ length: 50 }).map((_, i) => (
      <path key={i} d={`M ${200 + rnd(i) * 1600} ${780 + rnd(i + 5) * 200} l -10 -40 M ${200 + rnd(i) * 1600} ${780 + rnd(i + 5) * 200} l 12 -36`} stroke="#6a7a3a" strokeWidth={6} />
    ))}
    {Array.from({ length: 22 }).map((_, i) => (
      <rect key={`p${i}`} x={160 + i * 76} y={640} width={14} height={140} fill="#8a6a4a" {...O} strokeWidth={3} />
    ))}
    <path d="M 160 670 H 1840 M 160 720 H 1840" stroke="#8a6a4a" strokeWidth={8} />
    <g transform="translate(1200 820) rotate(-4)">
      <rect x={-8} y={-300} width={16} height={300} fill="#6a4a3a" {...O} strokeWidth={4} />
      <rect x={-170} y={-380} width={340} height={170} rx={8} fill="#f4f1ea" {...O} />
      <text x={0} y={-300} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={64} fill={BRICK}>FOR SALE</text>
      <text x={0} y={-244} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={30} fill={INK}>CALL 555-0142</text>
    </g>
  </g>
);

/** A small scruffy dog (NOT Biscuit). Origin = ground. */
export const Mutt: React.FC<{ x: number; y: number; s?: number; bark?: number; flip?: boolean }> = ({ x, y, s = 1, bark = 0, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={-80} rx={110} ry={60} fill="#8a6a4a" {...O} />
    {[-70, -30, 40, 80].map((lx) => (
      <rect key={lx} x={lx - 12} y={-50} width={24} height={50} rx={8} fill="#8a6a4a" {...O} strokeWidth={5} />
    ))}
    <path d="M -100 -100 Q -150 -150 -140 -170" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M -100 -100 Q -150 -150 -140 -170" stroke="#8a6a4a" strokeWidth={12} fill="none" strokeLinecap="round" />
    <g transform={`translate(110 -140) rotate(${-bark * 12})`}>
      <ellipse cx={0} cy={0} rx={66} ry={56} fill="#9a7a5a" {...O} />
      <path d={`M 30 10 L 90 ${10 + bark * 10} L 30 ${30 + bark * 24} Z`} fill="#9a7a5a" {...O} strokeWidth={5} />
      <path d="M -40 -40 L -60 -90 L -10 -50 Z" fill="#5a4030" {...O} strokeWidth={5} />
      <circle cx={10} cy={-14} r={8} fill={INK} />
      <circle cx={88} cy={8 + bark * 8} r={9} fill={INK} />
    </g>
    {bark > 0.5 && (
      <text x={210} y={-220} fontFamily="Inter Display" fontWeight={900} fontSize={70} fill={INK} transform="rotate(-8 210 -220)">
        WOOF!
      </text>
    )}
  </g>
);

/** A 1985 shop counter: register + soda cooler. */
export const StoreCounter: React.FC = () => (
  <g>
    <rect x={-600} y={-400} width={3200} height={1300} fill="#e8dcc0" />
    {Array.from({ length: 6 }).map((_, i) => (
      <g key={i}>
        <rect x={-300 + i * 220} y={80 + (i % 2) * 0} width={180} height={420} fill="#c9b892" {...O} strokeWidth={5} />
        {Array.from({ length: 4 }).map((__, r) => (
          <rect key={r} x={-290 + i * 220} y={100 + r * 100} width={160} height={70} fill={`hsl(${(i * 70 + r * 40) % 360} 50% 62%)`} {...O} strokeWidth={3} />
        ))}
      </g>
    ))}
    <rect x={1100} y={60} width={460} height={620} rx={16} fill="#c8202a" {...O} />
    <rect x={1140} y={140} width={380} height={500} fill="#cfe6f0" {...O} />
    <text x={1330} y={115} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontWeight={900} fontSize={58} fill="#fff">ice cold</text>
    <rect x={-600} y={640} width={3200} height={500} fill="#8a5a3a" {...O} />
    <rect x={-600} y={620} width={3200} height={40} fill="#c9a072" {...O} />
    <g transform="translate(400 620)">
      <rect x={-140} y={-200} width={280} height={200} rx={14} fill="#9aa3ad" {...O} />
      <rect x={-110} y={-260} width={220} height={70} rx={8} fill="#2b2d36" {...O} />
      <text x={0} y={-212} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={36} fill="#7cf29a">$0.45</text>
    </g>
  </g>
);

/** Grandma's kitchen (1985: avocado + orange). */
export const Kitchen85: React.FC = () => (
  <g>
    <rect x={-600} y={-400} width={3200} height={1300} fill="#f2d6a0" />
    {Array.from({ length: 40 }).map((_, i) => (
      <circle key={i} cx={-500 + (i % 10) * 300} cy={-300 + Math.floor(i / 10) * 220} r={36} fill="#e9c47a" />
    ))}
    <rect x={160} y={80} width={460} height={340} rx={10} fill="#cfeaf5" {...O} strokeWidth={8} />
    <path d="M 390 80 V 420 M 160 250 H 620" stroke="#f4f1ea" strokeWidth={14} />
    <rect x={1100} y={40} width={760} height={260} rx={10} fill="#8a9a3a" {...O} />
    <rect x={-600} y={700} width={3200} height={500} fill="#c87a3a" {...O} />
    <rect x={-600} y={540} width={3200} height={180} fill="#8a9a3a" {...O} />
    <rect x={-600} y={520} width={3200} height={36} rx={8} fill="#f4ead0" {...O} />
    <g transform="translate(1560 520)">
      <circle cx={0} cy={-250} r={70} fill="#f4f1ea" {...O} />
      <path d="M 0 -250 V -290 M 0 -250 L 28 -236" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </g>
  </g>
);

/** Two cut-out photo cards (parents) pulling apart. */
export const PhotoCard: React.FC<{ x: number; y: number; s?: number; rot?: number; label: string; children?: React.ReactNode; color?: string }> = ({ x, y, s = 1, rot = 0, label, children, color = "#cfe6f0" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-170} y={-210} width={340} height={420} rx={10} fill="#fbfaf5" {...O} />
    <rect x={-145} y={-185} width={290} height={300} fill={color} />
    <svg x={-145} y={-185} width={290} height={300} viewBox="-145 -150 290 300" overflow="hidden">
      {children}
    </svg>
    <text x={0} y={170} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={34} fill={INK}>
      {label}
    </text>
  </g>
);

/** Crossed-out tag for inventories. */
export const Tag: React.FC<{ x: number; y: number; text: string; at: number; f: number; cross?: number; color?: string }> = ({ x, y, text, at, f, cross, color = "#fbf1dc" }) => {
  if (f < at) return null;
  const p = ramp(f, at, at + 8);
  const w = text.length * 40 + 80;
  const cp = cross === undefined ? 0 : ramp(f, cross, cross + 6);
  return (
    <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * p})`} opacity={p}>
      <rect x={-w / 2 + 8} y={-50 + 10} width={w} height={100} rx={10} fill={INK} />
      <rect x={-w / 2} y={-50} width={w} height={100} rx={10} fill={color} {...O} strokeWidth={7} />
      <text x={0} y={22} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={64} fill={INK}>
        {text}
      </text>
      {cp > 0 && <path d={`M ${-w / 2 - 10} 30 L ${-w / 2 - 10 + (w + 20) * cp} ${30 - 60 * cp}`} stroke={BRICK} strokeWidth={18} strokeLinecap="round" />}
    </g>
  );
};

/** Section title card (TEST 1/2/3): big stamped number with a label. */
export const SectionCard: React.FC<{ n: string; title: string; f: number; color?: string }> = ({ n, title, f, color = GOLD }) => {
  const p = ramp(f, 0, 9);
  return (
    <g>
      <rect x={-200} y={-200} width={2400} height={1500} fill={color} />
      {Array.from({ length: 14 }).map((_, i) => (
        <path key={i} d={`M ${-300 + i * 180} 1200 L ${200 + i * 180} -200`} stroke="rgba(0,0,0,0.07)" strokeWidth={60} />
      ))}
      <g transform={`translate(960 520) scale(${interpolate(p, [0, 1], [1.8, 1])}) rotate(${-4 + (1 - p) * 10})`}>
        <rect x={-560} y={-230} width={1120} height={440} rx={20} fill={INK} transform="translate(16 18)" />
        <rect x={-560} y={-230} width={1120} height={440} rx={20} fill="#fbf1dc" stroke={INK} strokeWidth={12} />
        <text x={0} y={-60} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={70} fill={BRICK}>
          {n}
        </text>
        <text x={0} y={110} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={170} fill={INK}>
          {title}
        </text>
      </g>
    </g>
  );
};

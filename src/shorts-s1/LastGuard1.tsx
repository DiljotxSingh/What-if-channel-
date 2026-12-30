import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { Kid, INK } from "../demo/Kid";
import { Dog } from "../demo/Dog";
import { Person } from "../characters/Person";
import { useT } from "../full/time";
import { BACK, C, EASE, OUT } from "../ep05/motion";
import { PrintDefs, Toon, GOLD, BRICK, PAPER } from "../style2/fastkit";
import { TOTAL1, WORDS1 } from "./words1";

// Shorts Series 1 "The Last Guard" — Part 1 of 7 (stickfields-style "You Decide" series, bible §5).
// Script: episodes/shorts-s1-mall/part1-script.md. Voice: public/s1/p1-*.wav (narrator + Leo on the PA + Dana on the radio),
// mixed OUTSIDE Remotion (scripts/mix_s1p1.sh) — this composition is picture only.
// Vertical 1080×1920, 60 fps, Style 3 (toon shade + print finish). Still frame; things move inside it (no zooms).
export const FPS_S1P1 = 60;
const HOLD = 1.2;
export const S1P1_FRAMES = Math.round((TOTAL1 + HOLD) * FPS_S1P1);

const W = 1080;
const H = 1920;
const font = "Inter Display, Inter, sans-serif";
const mono = "JetBrains Mono, monospace";
const NIGHT = "#0b1022";
const WALL = "#1d2742";
const WALL2 = "#243152";
const FLOOR = "#141a2c";
const TEAL = "#3aa39a";
const RED = "#e0483a";
const GREEN = "#3fc36f";
const PINK = "#ff5fa8";
const O = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const };

export const r01 = (T: number, a: number, b: number, e = EASE) => interpolate(T, [a, b], [0, 1], { ...C, easing: e });
export const pop = (T: number, at: number, d = 0.28) => interpolate(T, [at, at + d], [0, 1], { ...C, easing: BACK });
export const slam = (T: number, at: number) => interpolate(T, [at, at + 0.16], [2.2, 1], { ...C, easing: OUT });
export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const flick = (T: number, seed: number) => (rnd(Math.floor(T * 14) + seed * 97) > 0.82 ? 0.25 : 1);

// ── finish (vertical version of the Style 3 print finish) ───────────────────
export const VFinish: React.FC<{ T: number; vig?: number; cold?: boolean }> = ({ T, vig = 0.62, cold = true }) => {
  const seed = Math.floor(T * 30) % 6;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: cold ? "rgba(110,140,200,0.16)" : "rgba(255,196,120,0.14)", mixBlendMode: "multiply" }} />
      <AbsoluteFill style={{ background: PAPER, mixBlendMode: "multiply", opacity: 0.22 }} />
      <svg width={W} height={H} style={{ position: "absolute", mixBlendMode: "multiply", opacity: 0.2 }}>
        <defs>
          <linearGradient id="vf-shade" x1={0} y1={0} x2={0.6} y2={1}>
            <stop offset={0.35} stopColor="#fff" stopOpacity={0} />
            <stop offset={1} stopColor="#fff" stopOpacity={1} />
          </linearGradient>
          <mask id="vf-m">
            <rect width={W} height={H} fill="url(#vf-shade)" />
          </mask>
        </defs>
        <rect width={W} height={H} fill="url(#s2-dots)" mask="url(#vf-m)" />
      </svg>
      <svg width={W} height={H} style={{ position: "absolute", opacity: 0.1, mixBlendMode: "multiply" }}>
        <filter id={`vf-grain${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency={0.85} numOctaves={2} seed={seed} />
          <feColorMatrix values="0 0 0 0 0.25  0 0 0 0 0.15  0 0 0 0 0.08  0 0 0 1.2 -0.15" />
        </filter>
        <rect width={W} height={H} filter={`url(#vf-grain${seed})`} />
      </svg>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 48%, rgba(6,6,18,${vig}) 100%)` }} />
    </AbsoluteFill>
  );
};

/** One vertical shot: muted night palette + finish. */
export const Shot: React.FC<{ T: number; children: React.ReactNode; bg?: string; vig?: number; cold?: boolean }> = ({ T, children, bg = NIGHT, vig, cold }) => (
  <AbsoluteFill style={{ background: bg }}>
    <AbsoluteFill style={{ filter: "saturate(0.8) contrast(1.06)" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute" }}>
        {children}
      </svg>
    </AbsoluteFill>
    <VFinish T={T} vig={vig} cold={cold} />
  </AbsoluteFill>
);

// ── shared bits ─────────────────────────────────────────────────────────────
/** Boxed retro sign (Style 3 label), stamps in. */
export const Sign: React.FC<{ T: number; at: number; out?: number; x: number; y: number; text: string; size?: number; fill?: string; ink?: string; rot?: number; sub?: string }> = ({
  T,
  at,
  out,
  x,
  y,
  text,
  size = 70,
  fill = PAPER,
  ink = INK,
  rot = -3,
  sub,
}) => {
  if (T < at || (out !== undefined && T > out)) return null;
  const lines = text.split("\n");
  const w = Math.max(...lines.map((l) => l.length)) * size * 0.62 + size;
  const h = lines.length * size * 1.08 + size * 0.7 + (sub ? size * 0.6 : 0);
  const p = r01(T, at, at + 0.14, BACK);
  return (
    <g transform={`translate(${x} ${y}) scale(${interpolate(p, [0, 1], [1.7, 1])}) rotate(${rot + (1 - p) * 8})`} opacity={r01(T, at, at + 0.04)}>
      <rect x={-w / 2 + 12} y={-h / 2 + 14} width={w} height={h} rx={10} fill={INK} opacity={0.9} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={fill} stroke={ink} strokeWidth={7} />
      <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={6} fill="none" stroke={ink} strokeWidth={2.5} opacity={0.5} />
      {lines.map((ln, i) => (
        <text key={i} y={-h / 2 + size * 0.35 + (i + 1) * size * 1.02} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={size} fill={ink}>
          {ln}
        </text>
      ))}
      {sub && (
        <text y={h / 2 - size * 0.4} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={size * 0.46} fill={BRICK}>
          {sub}
        </text>
      )}
    </g>
  );
};

/** stickfields-style name tag: [NAME] ROLE. */
export const NameTag: React.FC<{ T: number; at: number; out?: number; x: number; y: number; name: string; role: string; color?: string }> = ({ T, at, out, x, y, name, role, color = GOLD }) => {
  if (T < at || (out !== undefined && T > out)) return null;
  const p = r01(T, at, at + 0.22, OUT);
  const w = (name.length + 2) * 36 + role.length * 27 + 70;
  return (
    <g transform={`translate(${x + (1 - p) * -60} ${y})`} opacity={p}>
      <rect x={6} y={8} width={w} height={84} rx={8} fill="#000" opacity={0.6} />
      <rect x={0} y={0} width={w} height={84} rx={8} fill="#0d0f17" stroke={color} strokeWidth={5} />
      <text x={22} y={57} fontFamily={mono} fontWeight={800} fontSize={44} fill={color}>
        [{name}]
      </text>
      <text x={22 + (name.length + 2) * 27 + 26} y={56} fontFamily={font} fontWeight={900} fontSize={40} fill="#fff">
        {role}
      </text>
    </g>
  );
};

/** Quoted line for a character voice (Leo, Dana, Ray), typed on with the voice. */
const Quote: React.FC<{ T: number; at: number; end: number; out?: number; x: number; y: number; text: string; color?: string; w?: number; size?: number; shake?: number }> = ({
  T,
  at,
  end,
  out,
  x,
  y,
  text,
  color = "#fff",
  w = 900,
  size = 64,
  shake = 0,
}) => {
  if (T < at || (out !== undefined && T > out)) return null;
  const n = Math.floor(text.length * r01(T, at, end, (t) => t));
  const words = text.slice(0, n);
  const lines: string[] = [];
  const per = Math.floor(w / (size * 0.56));
  let cur = "";
  words.split(" ").forEach((wd) => {
    if ((cur + " " + wd).trim().length > per) {
      lines.push(cur.trim());
      cur = wd;
    } else cur += " " + wd;
  });
  if (cur.trim()) lines.push(cur.trim());
  const jx = shake ? (rnd(Math.floor(T * 30)) - 0.5) * shake : 0;
  return (
    <g transform={`translate(${x + jx} ${y})`}>
      {lines.map((ln, i) => (
        <text key={i} y={i * size * 1.18} textAnchor="middle" fontFamily={font} fontWeight={900} fontStyle="italic" fontSize={size} fill={color} stroke={INK} strokeWidth={size / 5} paintOrder="stroke">
          {i === 0 ? "“" : ""}
          {ln}
          {i === lines.length - 1 && n >= text.length ? "”" : ""}
        </text>
      ))}
    </g>
  );
};

const Flashlight: React.FC<{ x: number; y: number; rot?: number; s?: number; on?: number; beam?: number }> = ({ x, y, rot = 0, s = 1, on = 1, beam = 700 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {on > 0 && (
      <g opacity={on}>
        <defs>
          <linearGradient id="beam" x1={0} y1={0} x2={1} y2={0}>
            <stop offset={0} stopColor="#fff3c0" stopOpacity={0.75} />
            <stop offset={1} stopColor="#fff3c0" stopOpacity={0} />
          </linearGradient>
        </defs>
        <path d={`M 60 -20 L ${beam} ${-beam * 0.32} L ${beam} ${beam * 0.32} L 60 20 Z`} fill="url(#beam)" />
      </g>
    )}
    <rect x={-70} y={-16} width={110} height={32} rx={8} fill="#2b2f3a" {...O} strokeWidth={5} />
    <path d="M 36 -16 L 64 -26 V 26 L 36 16 Z" fill="#454b5a" {...O} strokeWidth={5} />
    <rect x={60} y={-24} width={8} height={48} fill={on > 0 ? "#fff6c8" : "#8a8f9c"} stroke={INK} strokeWidth={3} />
    <rect x={-30} y={-24} width={16} height={10} rx={2} fill={RED} stroke={INK} strokeWidth={3} />
  </g>
);

const Radio: React.FC<{ x: number; y: number; s?: number; rot?: number; led?: number; back?: boolean; cover?: number }> = ({ x, y, s = 1, rot = 0, led = 0, back = false, cover = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={30} y={-230} width={22} height={120} rx={8} fill="#1b1d24" {...O} strokeWidth={5} />
    <rect x={-80} y={-130} width={160} height={290} rx={26} fill="#2b2f3a" {...O} />
    {!back ? (
      <g>
        {Array.from({ length: 6 }).map((_, i) => (
          <path key={i} d={`M -50 ${-90 + i * 18} H 50`} stroke="#151820" strokeWidth={8} strokeLinecap="round" />
        ))}
        <rect x={-55} y={30} width={110} height={56} rx={8} fill={led > 0 ? "#9ef0c0" : "#3a5248"} stroke={INK} strokeWidth={4} />
        <text y={68} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={26} fill="#103020" opacity={led}>
          CH 1
        </text>
        <circle cx={58} cy={-112} r={10} fill={led > 0 ? "#ff4040" : "#5a2020"} stroke={INK} strokeWidth={3} />
        <rect x={-96} y={-40} width={18} height={70} rx={6} fill="#454b5a" stroke={INK} strokeWidth={4} />
      </g>
    ) : (
      <g>
        {/* battery bay, empty: two bare springs */}
        <rect x={-58} y={-90} width={116} height={210} rx={10} fill="#0f1117" stroke={INK} strokeWidth={5} />
        {[-26, 26].map((cx, i) => (
          <g key={i}>
            <path d={`M ${cx - 14} -78 q 14 8 28 0 q -14 8 -28 16 q 14 8 28 0 q -14 8 -28 16`} stroke="#c9ccd4" strokeWidth={4} fill="none" />
            <rect x={cx - 10} y={100} width={20} height={10} fill="#c9ccd4" />
            <text x={cx} y={30} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={24} fill="#4a5060">
              {i ? "−" : "+"}
            </text>
          </g>
        ))}
        {/* cover swinging open */}
        <g transform={`translate(-80 -130) rotate(${-cover * 115})`}>
          <rect x={0} y={0} width={160} height={290} rx={26} fill="#353a47" {...O} opacity={cover > 0.98 ? 0 : 1} />
        </g>
      </g>
    )}
  </g>
);

/** Ceiling speaker with its wires cut. */
const Speaker: React.FC<{ x: number; y: number; s?: number; notes?: number; T: number; ring?: number }> = ({ x, y, s = 1, notes = 0, T, ring = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -10 -120 C -30 -80 10 -70 -6 -40 M 10 -120 C 30 -90 -4 -76 14 -48" stroke="#2a2f3c" strokeWidth={8} fill="none" />
    <path d="M -16 -42 l -8 -10 M 8 -50 l 10 -6" stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
    <path d="M -70 -10 H 70 L 50 50 H -50 Z" fill="#c9ccd4" {...O} strokeWidth={6} />
    <ellipse cy={50} rx={52} ry={14} fill="#2a2f3c" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 5 }).map((_, i) => (
      <path key={i} d={`M ${-40 + i * 20} 4 V 40`} stroke="#8d93a3" strokeWidth={5} />
    ))}
    {ring > 0 &&
      [0, 1, 2].map((i) => {
        const k = ((T * 1.4 + i / 3) % 1);
        return <ellipse key={i} cy={70 + k * 120} rx={60 + k * 140} ry={18 + k * 40} fill="none" stroke="#cfe6ff" strokeWidth={5} opacity={(1 - k) * ring * 0.7} />;
      })}
    {notes > 0 &&
      [0, 1, 2, 3].map((i) => {
        const k = (T * 0.45 + i / 4) % 1;
        return (
          <text key={i} x={-60 + i * 40 + Math.sin(T * 3 + i) * 30} y={80 + k * 260} fontFamily={font} fontWeight={900} fontSize={70} fill="#d9e6ff" opacity={notes * Math.sin(k * Math.PI) * 0.9}>
            {i % 2 ? "♪" : "♫"}
          </text>
        );
      })}
  </g>
);

/** Shop front: shutter, sign. */
const Shop: React.FC<{ x: number; y: number; w: number; h: number; name: string; color: string; shut?: number; lit?: number }> = ({ x, y, w, h, name, color, shut = 1, lit = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={w} height={h} fill="#10141f" {...O} strokeWidth={6} />
    {lit > 0 && <rect x={6} y={90} width={w - 12} height={h - 96} fill={color} opacity={0.25 * lit} />}
    <rect x={0} y={0} width={w} height={84} fill={WALL2} {...O} strokeWidth={6} />
    <text x={w / 2} y={58} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={42} fill={color} opacity={0.55 + 0.45 * lit}>
      {name}
    </text>
    <g>
      <rect x={6} y={84} width={w - 12} height={(h - 84) * shut} fill="#5a6274" />
      {Array.from({ length: Math.floor(((h - 84) * shut) / 22) }).map((_, i) => (
        <path key={i} d={`M 6 ${96 + i * 22} H ${w - 6}`} stroke="#3d4454" strokeWidth={5} />
      ))}
      <rect x={6} y={84 + (h - 84) * shut - 16} width={w - 12} height={16} fill="#2c3240" />
    </g>
  </g>
);

/** Escalator going down-left, with moving steps. */
const Escalator: React.FC<{ x: number; y: number; s?: number; run?: number; T: number }> = ({ x, y, s = 1, run = 0, T }) => {
  const off = (T * 60 * run) % 60;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M 0 0 L 420 -340 L 520 -340 L 100 0 Z" fill="#2a3146" {...O} />
      <clipPath id="esc-clip">
        <path d="M 14 -6 L 424 -334 L 506 -334 L 96 -6 Z" />
      </clipPath>
      <g clipPath="url(#esc-clip)">
        {Array.from({ length: 16 }).map((_, i) => {
          const t = i * 60 - off;
          return <path key={i} d={`M ${t * 0.78} ${-t * 0.63} h 100`} stroke="#b8c0d4" strokeWidth={9} />;
        })}
      </g>
      <path d="M -30 -40 L 400 -390 Q 430 -410 450 -380" stroke="#141822" strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d="M 70 -20 L 500 -370 Q 530 -390 550 -360" stroke="#141822" strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d="M -30 -40 L 400 -390 M 70 -20 L 500 -370" stroke="#3b4256" strokeWidth={8} fill="none" opacity={0.8} />
    </g>
  );
};

const Atrium: React.FC<{ T: number; esc?: number; notes?: number; ring?: number; shut?: number }> = ({ T, esc = 0, notes = 0, ring = 0, shut = 1 }) => (
  <g>
    <rect width={W} height={H} fill={WALL} />
    {/* skylight with moon */}
    <path d="M 120 0 L 960 0 L 860 260 L 220 260 Z" fill="#0a0e1c" {...O} />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M ${300 + i * 160} 0 L ${290 + i * 140} 260`} stroke="#2a3146" strokeWidth={10} />
    ))}
    <circle cx={720} cy={120} r={56} fill="#e9edf7" opacity={0.85} />
    <path d="M 220 260 L 120 0" stroke="#2a3146" strokeWidth={10} />
    {/* moonlight shaft */}
    <path d="M 640 260 L 900 260 L 1080 1500 L 520 1500 Z" fill="#cfe0ff" opacity={0.06} />
    <rect y={260} width={W} height={24} fill="#141a2c" />
    {/* upper shops */}
    <Shop x={40} y={420} w={300} h={420} name="SHOE CITY" color="#8fd3ff" shut={shut} />
    <Shop x={390} y={420} w={300} h={420} name="VIDEO PALACE" color="#ffd23f" shut={shut} />
    <Shop x={740} y={420} w={300} h={420} name="PRETZELS" color="#ff9f43" shut={shut} />
    {/* floor + railing over the drop */}
    <rect y={840} width={W} height={1080} fill={FLOOR} />
    {Array.from({ length: 9 }).map((_, i) => (
      <path key={i} d={`M ${-200 + i * 180} 840 L ${-600 + i * 300} 1920`} stroke="#1d2438" strokeWidth={4} />
    ))}
    <rect y={1240} width={W} height={680} fill="#0e1322" />
    <path d="M 0 1240 H 1080" stroke="#3b4256" strokeWidth={10} />
    {Array.from({ length: 14 }).map((_, i) => (
      <path key={i} d={`M ${i * 80 + 20} 1160 V 1240`} stroke="#3b4256" strokeWidth={8} />
    ))}
    <path d="M 0 1160 H 1080" stroke="#9aa3b8" strokeWidth={14} />
    <Escalator x={300} y={1720} s={1.1} run={esc} T={T} />
    <Speaker x={300} y={330} s={1} notes={notes} T={T} ring={ring} />
    <Speaker x={800} y={330} s={1} notes={notes * 0.8} T={T + 0.4} ring={ring} />
  </g>
);

// ── scenes (T = seconds on the voice timeline) ───────────────────────────────

const S1Outside: React.FC<{ T: number }> = ({ T }) => {
  const walkP = r01(T, 0, 3.2, (t) => t);
  const kx = interpolate(walkP, [0, 1], [1250, 640]);
  const bx = interpolate(r01(T, 0.3, 3.6, (t) => t), [0, 1], [1450, 860]);
  return (
    <Shot T={T}>
      <defs>
        <linearGradient id="sky1" x1={0} y1={0} x2={0} y2={1}>
          <stop offset={0} stopColor="#050814" />
          <stop offset={1} stopColor="#1b2444" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sky1)" />
      {Array.from({ length: 40 }).map((_, i) => (
        <circle key={i} cx={rnd(i) * W} cy={rnd(i + 50) * 600} r={2 + rnd(i + 9) * 2} fill="#fff" opacity={0.3 + 0.5 * rnd(i + 3)} />
      ))}
      <circle cx={850} cy={240} r={80} fill="#e9edf7" opacity={0.9} />
      {/* the mall */}
      <rect x={-40} y={620} width={1160} height={700} fill="#2a3048" {...O} strokeWidth={9} />
      <rect x={-40} y={600} width={1160} height={50} fill="#353c58" {...O} strokeWidth={9} />
      <g>
        {"BROOKFIELD MALL".split("").map((c, i) => {
          const dead = [3, 9, 12].includes(i);
          return (
            <text key={i} x={80 + i * 66} y={760} fontFamily={font} fontWeight={900} fontSize={96} fill={dead ? "#3a3550" : "#ff7fb0"} opacity={dead ? 1 : flick(T + i * 0.13, i)} stroke={INK} strokeWidth={5} paintOrder="stroke">
              {c}
            </text>
          );
        })}
      </g>
      {/* doors boarded */}
      <rect x={300} y={900} width={480} height={420} fill="#0c0f1a" {...O} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={260} y={960 + i * 110} width={560} height={52} fill="#8a6a4a" {...O} strokeWidth={5} transform={`rotate(${i % 2 ? 4 : -5} 540 ${990 + i * 110})`} />
      ))}
      <g transform={`rotate(-6 540 1090) translate(0 ${(1 - pop(T, 5.6)) * 0})`}>
        <rect x={380} y={1040} width={320} height={110} rx={8} fill="#f4ead5" {...O} />
        <text x={540} y={1112} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={58} fill={RED}>
          CLOSED 1999
        </text>
      </g>
      {/* parking lot */}
      <rect y={1320} width={W} height={600} fill="#161b2b" />
      {Array.from({ length: 7 }).map((_, i) => (
        <path key={i} d={`M ${i * 190 - 60} 1400 L ${i * 230 - 200} 1920`} stroke="#e8e2c8" strokeWidth={8} opacity={0.35} />
      ))}
      <path d="M 120 1600 V 1060" stroke="#2c3244" strokeWidth={18} />
      <path d="M 120 1060 H 200" stroke="#2c3244" strokeWidth={14} />
      <path d={`M 200 1070 L 120 1600 L 330 1600 Z`} fill="#fff3c0" opacity={0.12 * flick(T, 4)} />
      <Toon>
        <Dog x={bx} y={1700} s={0.7} flip expr="meh" wag={0.5} />
        <Kid x={kx} y={1760} s={0.95} flip pose={T < 3.2 ? "walk" : "stand"} age="adult" expr={T > 5.6 ? "curious" : "neutral"} look={T > 5.6 ? [-0.6, -0.4] : [-0.6, 0]} rightHand={[150, -260]} holding={<Flashlight x={160} y={-250} rot={200} s={0.9} on={1} beam={520} />} />
      </Toon>
      <Sign T={T} at={3.6} x={540} y={430} text={"7 NIGHTS"} size={110} sub="NIGHT SHIFT · BROOKFIELD MALL" />
    </Shot>
  );
};

const S2Rules0: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T}>
    <Atrium T={T} ring={T > 10.1 ? 0.4 : 0} />
    <Sign T={T} at={7.7} out={10.1} x={540} y={1460} text={"DON'T TAKE THE\nESCALATOR"} size={76} fill="#ffe1d8" ink={INK} sub="AFTER MIDNIGHT" />
    {T > 12.0 && (
      <g transform={`translate(300 330)`}>
        <circle r={140 * pop(T, 12.0)} fill="none" stroke={RED} strokeWidth={12} />
      </g>
    )}
    <Sign T={T} at={12.2} x={560} y={640} text={"WIRES CUT\n1999"} size={70} fill="#ffe1d8" rot={4} />
    <Sign T={T} at={10.2} x={540} y={1460} text={"IF THE MUSIC\nTURNS ON…"} size={76} />
  </Shot>
);

const S3Ray: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T}>
    <rect width={W} height={H} fill={WALL} />
    {/* guard booth */}
    <rect x={60} y={360} width={960} height={900} fill="#18203a" {...O} />
    <rect x={120} y={420} width={420} height={300} fill="#0a0e1c" {...O} strokeWidth={6} />
    {/* CCTV monitors */}
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x={140 + (i % 2) * 200} y={440 + Math.floor(i / 2) * 140} width={180} height={120} fill="#1e3a33" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 6 }).map((_, k) => (
          <path key={k} d={`M ${140 + (i % 2) * 200} ${452 + Math.floor(i / 2) * 140 + k * 20} h 180`} stroke="#3e7a6b" strokeWidth={3} opacity={0.6} />
        ))}
      </g>
    ))}
    <rect x={620} y={440} width={340} height={70} fill={GOLD} {...O} strokeWidth={5} />
    <text x={790} y={490} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={42} fill={INK}>
      SECURITY
    </text>
    <rect y={1260} width={W} height={660} fill={FLOOR} />
    <rect x={40} y={1180} width={1000} height={90} fill="#2b3350" {...O} />
    <Toon>
      <Person who="ray" x={540} y={1640} s={1.05} expr={T > 18 ? "surprised" : "neutral"} look={T > 18 ? [0.7, 0] : [0, 0]} rightHand={T > 16.3 ? [70, -520] : undefined} talk={T > 16.45 && T < 19.8} holding={T > 16.3 ? <Radio x={70} y={-560} s={0.5} led={1} /> : undefined} />
    </Toon>
    {/* guard cap */}
    <g transform="translate(540 1640) scale(1.05)">
      <path d="M -120 -700 Q 0 -790 120 -700 L 120 -665 H -120 Z" fill="#1d2440" {...O} />
      <path d="M -120 -668 H 150 Q 170 -660 150 -650 H -120 Z" fill="#111" stroke={INK} strokeWidth={5} />
      <circle cy={-720} r={20} fill={GOLD} stroke={INK} strokeWidth={4} />
    </g>
    <NameTag T={T} at={14.7} x={60} y={250} name="RAY" role="THE LAST GUARD" />
    <Quote T={T} at={18.05} end={19.6} x={540} y={1430} text="Somebody's in the toy store." color="#cfe6ff" size={66} />
    <Sign T={T} at={16.45} out={18.0} x={540} y={1420} text={"HIS LAST NIGHT"} size={70} />
  </Shot>
);

const S4Flashlight: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} vig={0.7}>
    <rect width={W} height={H} fill="#0c1120" />
    <rect y={900} width={W} height={1020} fill={FLOOR} />
    {Array.from({ length: 9 }).map((_, i) => (
      <path key={i} d={`M ${-200 + i * 180} 900 L ${-600 + i * 300} 1920`} stroke="#1d2438" strokeWidth={4} />
    ))}
    {/* escalator mouth at the right, far */}
    <g transform="translate(560 1020) scale(0.9)">
      <Escalator x={0} y={0} T={T} />
    </g>
    <Flashlight x={250} y={1440} rot={-28} s={1.8} on={0.9 + 0.1 * flick(T, 2)} beam={620} />
    <Sign T={T} at={20.3} out={22.3} x={540} y={520} text={"ONLY THIS\nWAS FOUND"} size={84} />
    <Sign T={T} at={22.35} x={540} y={520} text={"STILL ON."} size={110} fill="#fff3c0" />
    {T > 23.45 && (
      <g opacity={pop(T, 23.45)}>
        <path d="M 560 1200 Q 700 1100 760 960" stroke={RED} strokeWidth={16} fill="none" strokeLinecap="round" strokeDasharray={`${600 * r01(T, 23.45, 23.9)} 900`} />
        <path d="M 730 980 L 765 950 L 785 995" stroke={RED} strokeWidth={16} fill="none" strokeLinecap="round" opacity={r01(T, 23.8, 23.9)} />
      </g>
    )}
  </Shot>
);

const RULES = [
  { at: 27.45, line: 28.37, end: 29.9, n: "1", text: "Lock every gate\nby midnight." },
  { at: 30.41, line: 31.39, end: 33.9, n: "2", text: "If the music plays,\ndon't move until\nit stops." },
  { at: 34.53, line: 35.69, end: 37.2, n: "3", text: "Never go below\nthe ground floor." },
];

const S5Rules: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} cold={false} vig={0.55}>
    <rect width={W} height={H} fill="#3a2a22" />
    {Array.from({ length: 12 }).map((_, i) => (
      <path key={i} d={`M 0 ${i * 170 + 40} H 1080`} stroke="#2e2019" strokeWidth={6} />
    ))}
    {/* lamp pool */}
    <circle cx={540} cy={900} r={760} fill="#ffd89a" opacity={0.12} />
    <g transform="rotate(-2 540 960)">
      <rect x={110} y={250} width={860} height={1300} fill="#f4ead5" {...O} strokeWidth={8} />
      {Array.from({ length: 22 }).map((_, i) => (
        <path key={i} d={`M 150 ${420 + i * 52} H 930`} stroke="#9fc0e0" strokeWidth={3} opacity={0.6} />
      ))}
      <path d="M 220 250 V 1550" stroke="#e08a8a" strokeWidth={4} opacity={0.7} />
      <text x={540} y={370} textAnchor="middle" fontFamily="Caveat, Comic Sans MS, cursive" fontWeight={700} fontSize={96} fill={INK}>
        RULES — Ray
      </text>
      {RULES.map((r, i) => {
        if (T < r.at) return null;
        const y = 520 + i * 360;
        const k = r01(T, r.line, r.end, (t) => t);
        const lines = r.text.split("\n");
        const total = r.text.replace(/\n/g, "").length;
        let left = Math.floor(total * k);
        return (
          <g key={i}>
            <g transform={`translate(190 ${y}) scale(${slam(T, r.at)})`}>
              <circle r={52} fill={i === 2 ? RED : GOLD} {...O} strokeWidth={6} />
              <text y={24} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={66} fill={INK}>
                {r.n}
              </text>
            </g>
            {lines.map((ln, j) => {
              const show = ln.slice(0, Math.max(0, left));
              left -= ln.length;
              return (
                <text key={j} x={280} y={y + 22 + j * 76} fontFamily="Caveat, Comic Sans MS, cursive" fontWeight={700} fontSize={74} fill={i === 2 ? "#a3261c" : "#1d2a5a"}>
                  {show}
                </text>
              );
            })}
          </g>
        );
      })}
    </g>
    {/* coffee ring + Ray's cap on the desk */}
    <circle cx={900} cy={1700} r={90} fill="none" stroke="#6a4a30" strokeWidth={8} opacity={0.5} />
    <g transform="translate(220 1720) rotate(-12)">
      <path d="M -120 0 Q 0 -110 120 0 Z" fill="#1d2440" {...O} />
      <path d="M -120 0 H 170 Q 190 10 160 22 H -120 Z" fill="#111" stroke={INK} strokeWidth={5} />
      <circle cy={-50} r={18} fill={GOLD} stroke={INK} strokeWidth={4} />
    </g>
    <Sign T={T} at={25.19} out={27.4} x={540} y={140} text={"3 RULES"} size={90} />
  </Shot>
);

const S6Gate: React.FC<{ T: number }> = ({ T }) => {
  const shut = r01(T, 38.79, 39.9, EASE);
  const growl = T > 40.31;
  return (
    <Shot T={T} vig={0.75}>
      <rect width={W} height={H} fill={WALL} />
      {/* corridor into darkness on the left */}
      <path d="M 0 300 L 380 640 L 380 1260 L 0 1700 Z" fill="#05070f" />
      <rect y={1260} width={W} height={660} fill={FLOOR} />
      {/* the gate: big roll-down shutter on the right */}
      <rect x={430} y={340} width={600} height={920} fill="#0d111d" {...O} />
      <rect x={430} y={300} width={600} height={70} fill="#2b3350" {...O} />
      <text x={730} y={352} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={42} fill="#8fd3ff">
        GATE 4 · FOOD COURT
      </text>
      <g>
        <rect x={440} y={370} width={580} height={880 * shut} fill="#6a7286" />
        {Array.from({ length: Math.floor((880 * shut) / 26) }).map((_, i) => (
          <path key={i} d={`M 440 ${384 + i * 26} H 1020`} stroke="#4a5162" strokeWidth={6} />
        ))}
        <rect x={440} y={370 + 880 * shut - 22} width={580} height={22} fill="#2c3240" />
      </g>
      <Toon>
        <Kid x={760} y={1720} s={0.95} age="adult" expr={growl ? "surprised" : "neutral"} look={growl ? [-1, 0] : [0, -0.5]} turn={growl ? -0.6 : 0} leftHand={T < 40 ? [-80, -560 + 300 * shut] : undefined} rightHand={T < 40 ? [80, -560 + 300 * shut] : undefined} />
        <Dog x={300} y={1690} s={0.85} flip={false} expr="meh" headTilt={-6} />
      </Toon>
      {growl &&
        [0, 1, 2].map((i) => (
          <path key={i} d={`M ${170 - i * 30} ${1440 - i * 26} q -20 -14 0 -28 q 20 -14 0 -28`} stroke="#ffd23f" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(T * 30 + i)} transform={`translate(${Math.sin(T * 50) * 3} 0)`} />
        ))}
      <Sign T={T} at={37.93} x={540} y={330} text={"12:00 AM"} size={110} fill="#d8e6ff" />
      <NameTag T={T} at={40.31} x={60} y={1050} name="BISCUIT" role="OFF-DUTY" color={TEAL} />
      <NameTag T={T} at={38.79} out={40.3} x={60} y={1050} name="YOU" role="NIGHT GUARD" />
    </Shot>
  );
};

const S7Escalator: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} vig={0.7}>
    <Atrium T={T} esc={T > 44.17 ? r01(T, 44.17, 45.0) : 0} notes={T > 47.19 ? r01(T, 47.19, 48.0) : 0} ring={T > 47.19 ? 1 : 0} />
    <Sign T={T} at={42.87} x={540} y={760} text={"2:00 AM"} size={110} fill="#d8e6ff" />
    <Sign T={T} at={45.93} out={47.1} x={540} y={1460} text={"NOBODY'S ON IT"} size={78} fill="#ffe1d8" />
    <Sign T={T} at={48.61} x={540} y={1460} text={"SPEAKERS:\nDISCONNECTED"} size={76} fill="#ffe1d8" rot={2} />
  </Shot>
);

const S8PA: React.FC<{ T: number }> = ({ T }) => {
  const talking = T > 51.94 && T < 57.3;
  const amp = talking ? 0.5 + 0.5 * Math.abs(Math.sin(T * 17) * Math.sin(T * 5.3)) : 0.08;
  return (
    <Shot T={T} vig={0.75}>
      <rect width={W} height={H} fill="#121830" />
      <rect y={0} width={W} height={300} fill="#0a0e1c" />
      {/* big PA horn hanging */}
      <g transform="translate(540 540)">
        <path d="M 0 -540 V -260" stroke="#2a2f3c" strokeWidth={14} />
        <path d="M -40 -260 H 40 L 220 -60 H -220 Z" fill="#c9ccd4" {...O} strokeWidth={9} />
        <ellipse cy={-60} rx={220} ry={50} fill="#1a1d26" stroke={INK} strokeWidth={8} />
        {[0, 1, 2].map((i) => {
          const k = (T * 1.6 + i / 3) % 1;
          return <ellipse key={i} cy={-20 + k * 260} rx={220 + k * 260} ry={50 + k * 80} fill="none" stroke="#cfe6ff" strokeWidth={6} opacity={(1 - k) * amp} />;
        })}
      </g>
      {/* waveform */}
      <g transform="translate(0 1000)">
        <rect x={60} y={-90} width={960} height={180} rx={14} fill="#0b0f1c" stroke="#3b4256" strokeWidth={5} />
        <path
          d={Array.from({ length: 120 })
            .map((_, i) => {
              const x = 80 + i * 7.7;
              const y = Math.sin(i * 0.9 + T * 22) * Math.sin(i * 0.13 + T * 3) * 70 * amp;
              return `${i ? "L" : "M"} ${x} ${y}`;
            })
            .join(" ")}
          stroke="#9ef0c0"
          strokeWidth={5}
          fill="none"
        />
      </g>
      <Quote T={T} at={51.94} end={57.0} x={540} y={1240} text="Hello? I can't find my mom. I'm in the toy store." color="#ffe3a3" size={68} w={900} shake={4} />
      <NameTag T={T} at={52.3} x={60} y={340} name="LEO" role="ON THE PA" color={PINK} />
    </Shot>
  );
};

const S9Radio: React.FC<{ T: number }> = ({ T }) => {
  const dana = T > 63.61 && T < 69.37;
  return (
    <Shot T={T} vig={0.7}>
      <rect width={W} height={H} fill={WALL} />
      <rect y={1300} width={W} height={620} fill={FLOOR} />
      <Toon>
        <Kid x={560} y={1960} s={1.6} age="adult" expr={dana ? "curious" : "surprised"} look={[-0.5, -0.1]} turn={-0.2} leftHand={[-150, -560]} holding={<Radio x={-170} y={-600} s={0.62} rot={-8} led={T > 60.44 ? 1 : 0} />} />
        <Dog x={170} y={1880} s={0.8} flip={false} expr="meh" headTilt={T > 65 ? -10 : 0} />
      </Toon>
      {T > 60.44 &&
        Array.from({ length: 8 }).map((_, i) => {
          const k = (T * 2.2 + i / 8) % 1;
          return <path key={i} d={`M ${300 - k * 120} ${700 - i * 18} l -30 10 l 20 10 l -30 10`} stroke="#cfe6ff" strokeWidth={5} fill="none" opacity={(1 - k) * (dana ? 0.9 : 0.5)} />;
        })}
      {T > 64.5 &&
        [0, 1].map((i) => (
          <path key={i} d={`M ${120 - i * 30} ${1560 - i * 24} q -18 -12 0 -24 q 18 -12 0 -24`} stroke="#ffd23f" strokeWidth={6} fill="none" opacity={0.5 + 0.5 * Math.sin(T * 30 + i)} />
        ))}
      <NameTag T={T} at={61.81} x={60} y={300} name="DANA" role="MANAGER (RADIO)" color="#8fd3ff" />
      <Quote T={T} at={63.61} end={69.0} x={560} y={560} text="There's no kid. Nobody's been in there for twenty years. Stay at the desk." color="#d8f0ff" size={62} w={880} />
      <Sign T={T} at={60.44} out={63.5} x={540} y={560} text={"KSHHT—"} size={100} fill="#d8e6ff" />
    </Shot>
  );
};

const S10Battery: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} vig={0.65}>
    <rect width={W} height={H} fill="#181f36" />
    <circle cx={540} cy={980} r={620} fill="#cfe0ff" opacity={0.07} />
    <Toon>
      <Radio x={540} y={1050} s={2.4} back cover={r01(T, 70.6, 71.5, BACK)} />
    </Toon>
    <Sign T={T} at={69.96} out={71.6} x={540} y={300} text={"FLIP IT OVER"} size={84} />
    <Sign T={T} at={71.66} x={540} y={300} text={"NO BATTERY."} size={118} fill="#ffe1d8" rot={-5} />
    {T > 72.2 && <Sign T={T} at={72.2} x={540} y={1520} text={"SO WHO'S TALKING?"} size={72} rot={3} />}
  </Shot>
);

const S11Down: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} vig={0.75}>
    <rect width={W} height={H} fill={WALL} />
    {/* we look over the railing, down into B1 */}
    <rect y={700} width={W} height={1220} fill="#05070f" />
    <g transform="translate(140 1180)">
      <rect x={0} y={0} width={800} height={460} fill="#0c0f1a" {...O} />
      <rect x={0} y={0} width={800} height={110} fill="#2b2140" {...O} />
      <text x={400} y={82} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={84} fill={PINK} opacity={flick(T, 7)} stroke={INK} strokeWidth={4} paintOrder="stroke">
        TOYLAND
      </text>
      <rect x={40} y={140} width={720} height={300} fill={PINK} opacity={0.12 * flick(T, 11)} />
      {/* toys in the window */}
      <circle cx={180} cy={360} r={50} fill="#e5533d" {...O} strokeWidth={5} opacity={0.7} />
      <rect x={300} y={320} width={90} height={90} rx={10} fill="#4f7fbf" {...O} strokeWidth={5} opacity={0.7} />
      <path d="M 520 410 L 560 300 L 600 410 Z" fill="#ffd23f" {...O} strokeWidth={5} opacity={0.7} />
    </g>
    <path d="M 0 700 H 1080" stroke="#9aa3b8" strokeWidth={16} />
    {Array.from({ length: 14 }).map((_, i) => (
      <path key={i} d={`M ${i * 80 + 20} 620 V 700`} stroke="#3b4256" strokeWidth={8} />
    ))}
    <path d="M 0 620 H 1080" stroke="#9aa3b8" strokeWidth={14} />
    <Toon>
      <Dog x={880} y={700} s={0.6} expr="sad" headDown={0.4} />
    </Toon>
    {T > 75.28 && (
      <g opacity={pop(T, 75.28)}>
        <path d="M 540 780 V 1120" stroke={RED} strokeWidth={16} strokeDasharray="30 22" />
        <path d="M 500 1080 L 540 1130 L 580 1080" stroke={RED} strokeWidth={16} fill="none" strokeLinecap="round" />
      </g>
    )}
    <Sign T={T} at={75.28} x={540} y={420} text={"ONE FLOOR DOWN"} size={84} fill="#ffe1d8" />
    <Sign T={T} at={73.58} out={75.2} x={540} y={420} text={"…crying."} size={90} />
  </Shot>
);

const Choice: React.FC<{ T: number }> = ({ T }) => {
  const a = pop(T, 78.3);
  const b = pop(T, 79.6);
  const pulse = 1 + 0.03 * Math.sin(T * 6);
  return (
    <Shot T={T} vig={0.5}>
      <rect width={W} height={H} fill="#0b0d16" />
      <g transform={`translate(540 640) scale(${a * pulse})`}>
        <rect x={-470} y={-300} width={940} height={600} rx={40} fill={INK} transform="translate(14 16)" />
        <rect x={-470} y={-300} width={940} height={600} rx={40} fill={RED} {...O} strokeWidth={10} />
        <circle cx={-330} cy={-160} r={90} fill="#fff" {...O} />
        <text x={-330} y={-125} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill={RED}>
          A
        </text>
        <text x={40} y={-110} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={88} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">
          GO TO THE
        </text>
        <text x={0} y={40} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">
          TOY STORE
        </text>
        <text x={0} y={200} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={44} fill="#ffe1d8">
          BREAKS RULE 3
        </text>
      </g>
      <g transform={`translate(540 1320) scale(${b * pulse})`}>
        <rect x={-470} y={-300} width={940} height={600} rx={40} fill={INK} transform="translate(14 16)" />
        <rect x={-470} y={-300} width={940} height={600} rx={40} fill={GREEN} {...O} strokeWidth={10} />
        <circle cx={-330} cy={-160} r={90} fill="#fff" {...O} />
        <text x={-330} y={-125} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill={GREEN}>
          B
        </text>
        <text x={40} y={-110} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={88} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">
          LOCK THE
        </text>
        <text x={0} y={40} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={120} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">
          STAIRS
        </text>
        <text x={0} y={200} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={44} fill="#e0ffe8">
          WAIT FOR MORNING
        </text>
      </g>
      {T > 81.9 && (
        <g transform={`translate(540 985) scale(${slam(T, 81.9)}) rotate(-4)`}>
          <rect x={-200} y={-70} width={400} height={140} rx={16} fill={GOLD} {...O} strokeWidth={9} />
          <text y={42} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill={INK}>
            VOTE
          </text>
        </g>
      )}
      {T > 84.4 && (
        <g transform={`translate(0 ${(1 - r01(T, 84.4, 84.8, OUT)) * 300})`}>
          <rect y={1700} width={W} height={220} fill={GOLD} />
          <text x={540} y={1790} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={60} fill={INK}>
            THE LAST GUARD · PART 2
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
  [0, S1Outside],
  [7.45, S2Rules0],
  [14.35, S3Ray],
  [19.95, S4Flashlight],
  [25.0, S5Rules],
  [37.75, S6Gate],
  [42.7, S7Escalator],
  [51.7, S8PA],
  [60.2, S9Radio],
  [69.75, S10Battery],
  [73.35, S11Down],
  [77.75, Choice],
];

// ── HUD (persistent): PART 1 OF 7, NIGHT 1 + clock, status line ─────────────
const clockAt = (T: number) => {
  if (T < 37.93) return "11:4" + Math.min(9, 2 + Math.floor(T / 6)) + " PM";
  if (T < 42.87) return "12:0" + Math.floor((T - 37.93) / 2) + " AM";
  return "2:0" + Math.min(9, Math.floor((T - 42.87) / 5)) + " AM";
};
const STATUS: [number, string][] = [
  [0, "STATUS: ALONE"],
  [14.35, "LAST GUARD: MISSING"],
  [25.0, "RULES: 3"],
  [38.8, "GATES: LOCKED"],
  [44.17, "ESCALATOR: MOVING"],
  [51.94, "PA: ACTIVE"],
  [60.44, "RADIO: ON"],
  [71.66, "RADIO: NO BATTERY"],
  [77.75, "WHAT DO YOU DO?"],
];

const Hud: React.FC<{ T: number }> = ({ T }) => {
  const status = [...STATUS].reverse().find(([t]) => T >= t)![1];
  const lastBump = [...STATUS].reverse().find(([t]) => T >= t)![0];
  const bump = Math.exp(-(T - lastBump) * 6);
  const danger = T > 71.66;
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <g transform="translate(36 40)">
        <rect x={8} y={9} width={330} height={150} rx={12} fill="#000" opacity={0.7} />
        <rect width={330} height={150} rx={12} fill="#14110f" stroke={GOLD} strokeWidth={6} />
        <text x={22} y={48} fontFamily={font} fontWeight={900} fontSize={34} letterSpacing={2} fill={GOLD}>
          PART 1 OF 7
        </text>
        <text x={22} y={118} fontFamily={mono} fontWeight={800} fontSize={54} fill="#fff">
          NIGHT 1
        </text>
      </g>
      <g transform="translate(704 40)">
        <rect x={8} y={9} width={340} height={150} rx={12} fill="#000" opacity={0.7} />
        <rect width={340} height={150} rx={12} fill="#14110f" stroke={danger ? RED : "#8fd3ff"} strokeWidth={6} />
        <text x={22} y={48} fontFamily={font} fontWeight={900} fontSize={26} letterSpacing={2} fill="#8fd3ff">
          SHIFT ENDS IN 7 NIGHTS
        </text>
        <text x={22} y={118} fontFamily={mono} fontWeight={800} fontSize={56} fill={danger && Math.floor(T * 2) % 2 ? RED : "#fff"}>
          {clockAt(T)}
        </text>
      </g>
      {T < 77.75 && (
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

// captions (narrator only; the character lines, rule sheet and A/B cards carry their own words)
const HIDE: [number, number][] = [
  [27.4, 37.4],
  [77.75, 99],
];
const Captions: React.FC<{ T: number }> = ({ T }) => {
  if (HIDE.some(([a, b]) => T >= a && T < b)) return null;
  const groups: number[][] = [];
  let g: number[] = [];
  WORDS1.forEach(([w], i) => {
    g.push(i);
    if (g.length >= 3 || /[.?!,:…"]$/.test(w)) {
      groups.push(g);
      g = [];
    }
  });
  if (g.length) groups.push(g);
  const gi = groups.findIndex((gr, i) => T >= WORDS1[gr[0]][1] - 0.05 && (i + 1 >= groups.length || T < WORDS1[groups[i + 1][0]][1] - 0.05));
  if (gi < 0) return null;
  const gr = groups[gi];
  const lastEnd = WORDS1[gr[gr.length - 1]][2];
  if (T > lastEnd + 0.6) return null;
  const p = interpolate((T - WORDS1[gr[0]][1]) * 30, [0, 5], [0.86, 1], { ...C, easing: BACK });
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top: 1640, textAlign: "center", transform: `scale(${p})` }}>
      {gr.map((i) => {
        const [w, s0] = WORDS1[i];
        const next = WORDS1[i + 1]?.[1] ?? 999;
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

export const LastGuard1: React.FC = () => {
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
      {flash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: flash * 0.5 }} />}
      <Hud T={T} />
      <Captions T={T} />
    </AbsoluteFill>
  );
};

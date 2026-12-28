import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { INK } from "../demo/Kid";
import { useT } from "../full/time";
import { BACK, C, EASE, OUT } from "../ep05/motion";

// "Style 2" (Dec 2026): our flat cartoon + a printed-paper finish (halftone shade, warm paper, hard drop
// shadows, retro boxed labels), with a faster edit (HUD counter, bounce drops, paper-tear / page-turn /
// split / whip transitions). Characters keep their exact look; only the finish around them changes.

export const PAPER = "#fbf1dc";
export const GOLD = "#ffd23f";
export const BRICK = "#d8452f";
export const TEAL = "#2f8f86";

export const r01 = (f: number, a: number, b: number, e = EASE) => interpolate(f, [a, b], [0, 1], { ...C, easing: e });

/** Shared SVG defs: hard drop shadow, halftone dots, horizontal motion blur. Mount once per frame. */
export const PrintDefs: React.FC = () => (
  <svg width={0} height={0} style={{ position: "absolute" }}>
    <defs>
      <filter id="s2-shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx={9} dy={11} stdDeviation={0} floodColor="#2a160c" floodOpacity={0.28} />
      </filter>
      <filter id="s2-shadow-sm" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx={5} dy={6} stdDeviation={0} floodColor="#2a160c" floodOpacity={0.3} />
      </filter>
      <filter id="s2-whip" x="-10%" y="0%" width="120%" height="100%">
        <feGaussianBlur stdDeviation="60 0" />
      </filter>
      {/* toon finish for characters/props: halftone cel shade on the side away from the light (bottom-right),
          a soft flat shade band, a warm rim light top-left, then the hard drop shadow */}
      <filter id="s3-toon" x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB">
        <feOffset in="SourceAlpha" dx={-46} dy={-38} result="sh" />
        <feComposite in="SourceAlpha" in2="sh" operator="out" result="band" />
        <feImage href="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10'%3E%3Ccircle cx='5' cy='5' r='2.6' fill='%233a1a10'/%3E%3C/svg%3E" x={0} y={0} width={10} height={10} result="cell" />
        <feTile in="cell" result="dots" />
        <feComposite in="dots" in2="band" operator="in" result="dotsIn" />
        <feComponentTransfer in="dotsIn" result="dotsSoft"><feFuncA type="linear" slope={0.95} /></feComponentTransfer>
        <feFlood floodColor="#3a1a10" floodOpacity={0.22} />
        <feComposite in2="band" operator="in" result="flat" />
        <feOffset in="SourceAlpha" dx={12} dy={12} result="hl0" />
        <feComposite in="SourceAlpha" in2="hl0" operator="out" result="hband" />
        <feFlood floodColor="#fff3d6" floodOpacity={0.5} />
        <feComposite in2="hband" operator="in" result="rim" />
        <feMerge result="lit">
          <feMergeNode in="SourceGraphic" />
          <feMergeNode in="flat" />
          <feMergeNode in="dotsSoft" />
          <feMergeNode in="rim" />
        </feMerge>
        <feComposite in="lit" in2="SourceAlpha" operator="in" result="litIn" />
        <feDropShadow in="litIn" dx={10} dy={12} stdDeviation={0} floodColor="#2a160c" floodOpacity={0.3} />
      </filter>
      <pattern id="s2-dots" width={11} height={11} patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
        <circle cx={5.5} cy={5.5} r={2.3} fill="#3a1e10" />
      </pattern>
      <pattern id="s2-dots-lt" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
        <circle cx={4.5} cy={4.5} r={1.6} fill="#ffffff" />
      </pattern>
    </defs>
  </svg>
);

/** Wrap characters/props: a hard printed drop shadow. */
export const Shadowed: React.FC<{ children: React.ReactNode; sm?: boolean }> = ({ children, sm }) => (
  <g filter={`url(#${sm ? "s2-shadow-sm" : "s2-shadow"})`}>{children}</g>
);

/** Style 3: toon-shaded (halftone cel shadow + rim light + drop shadow). */
export const Toon: React.FC<{ children: React.ReactNode }> = ({ children }) => <g filter="url(#s3-toon)">{children}</g>;

/** The print finish over a whole shot: warm paper, halftone shade (heavier toward the shadow side), grain, vignette. */
export const PrintFinish: React.FC<{ era?: "2019" | "2026" | "memory" | "none"; light?: number; vig?: number; dots?: number }> = ({ era = "2019", light = 0.3, vig = 0.45, dots = 0.22 }) => {
  const f = useT();
  const tint = era === "2019" ? "rgba(255,196,120,0.16)" : era === "2026" ? "rgba(120,150,200,0.2)" : era === "memory" ? "rgba(150,150,170,0.35)" : "rgba(0,0,0,0)";
  const seed = Math.floor(f / 2) % 6;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {era === "memory" && <AbsoluteFill style={{ backdropFilter: "saturate(0.35) sepia(0.25)" }} />}
      <AbsoluteFill style={{ background: tint, mixBlendMode: "multiply" }} />
      <AbsoluteFill style={{ background: PAPER, mixBlendMode: "multiply", opacity: 0.32 }} />
      {/* halftone shade: light from top-left, dots grow toward bottom-right */}
      <svg width={1920} height={1080} style={{ position: "absolute", mixBlendMode: "multiply", opacity: dots }}>
        <defs>
          <linearGradient id="s2-shade" x1={0} y1={0} x2={1} y2={1}>
            <stop offset={0} stopColor="#fff" stopOpacity={0} />
            <stop offset={light} stopColor="#fff" stopOpacity={0} />
            <stop offset={1} stopColor="#fff" stopOpacity={1} />
          </linearGradient>
          <mask id="s2-shade-m">
            <rect width={1920} height={1080} fill="url(#s2-shade)" />
          </mask>
        </defs>
        <rect width={1920} height={1080} fill="url(#s2-dots)" mask="url(#s2-shade-m)" />
      </svg>
      {/* paper fibre grain (steps every 2 frames like printed film) */}
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: 0.09, mixBlendMode: "multiply" }}>
        <filter id={`s2-grain${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency={0.85} numOctaves={2} seed={seed} />
          <feColorMatrix values="0 0 0 0 0.25  0 0 0 0 0.15  0 0 0 0 0.08  0 0 0 1.2 -0.15" />
        </filter>
        <rect width={1920} height={1080} filter={`url(#s2-grain${seed})`} />
      </svg>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 45% 45%, rgba(0,0,0,0) 55%, rgba(40,18,8,${vig}) 100%)` }} />
    </AbsoluteFill>
  );
};

/** Retro boxed sign: cream card, ink frame, inner rule, hard shadow. Stamps in (or drops in) and pops out. */
export const Label: React.FC<{
  text: string;
  x: number;
  y: number;
  at: number;
  out?: number;
  size?: number;
  band?: string;
  sub?: string;
  rot?: number;
  mode?: "stamp" | "drop" | "slide";
  fill?: string;
  ink?: string;
}> = ({ text, x, y, at, out, size = 64, band, sub, rot = -2, mode = "stamp", fill = PAPER, ink = INK }) => {
  const f = useT();
  if (f < at || (out !== undefined && f > out + 6)) return null;
  const lines = text.split("\n");
  const w = Math.max(...lines.map((l) => l.length)) * size * 0.62 + size * 1.0;
  const h = lines.length * size * 1.08 + size * 0.7 + (sub ? size * 0.62 : 0) + (band ? size * 0.75 : 0);
  const pOut = out !== undefined ? r01(f, out, out + 6) : 0;
  let tf = "";
  if (mode === "stamp") {
    const p = r01(f, at, at + 7, BACK);
    tf = `scale(${interpolate(p, [0, 1], [1.7, 1]) * (1 - pOut)}) rotate(${rot + (1 - p) * 8})`;
  } else if (mode === "drop") {
    const d = drop(f, at);
    tf = `translate(0 ${d.y}) scale(${d.sx * (1 - pOut)} ${d.sy * (1 - pOut)}) rotate(${rot})`;
  } else {
    const p = r01(f, at, at + 10, OUT);
    tf = `translate(${(1 - p) * -900} 0) rotate(${rot}) scale(${1 - pOut})`;
  }
  const op = mode === "stamp" ? r01(f, at, at + 2) : 1;
  return (
    <g transform={`translate(${x} ${y}) ${tf}`} opacity={op}>
      <rect x={-w / 2 + 12} y={-h / 2 + 14} width={w} height={h} rx={10} fill={ink} opacity={0.9} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={fill} stroke={ink} strokeWidth={7} />
      <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={6} fill="none" stroke={ink} strokeWidth={2.5} opacity={0.55} />
      {band && (
        <g>
          <rect x={-w / 2 + 3.5} y={-h / 2 + 3.5} width={w - 7} height={size * 0.75} fill={band} />
          <path d={`M ${-w / 2} ${-h / 2 + size * 0.75 + 3.5} H ${w / 2}`} stroke={ink} strokeWidth={5} />
        </g>
      )}
      {lines.map((ln, i) => (
        <text
          key={i}
          x={0}
          y={-h / 2 + (band ? size * 0.75 : 0) + size * 0.35 + (i + 1) * size * 1.02}
          textAnchor="middle"
          fontFamily="Inter Display, Inter, sans-serif"
          fontWeight={900}
          fontSize={size}
          letterSpacing={size * 0.02}
          fill={ink}
        >
          {ln}
        </text>
      ))}
      {sub && (
        <text x={0} y={h / 2 - size * 0.42} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight={800} fontSize={size * 0.46} fill={BRICK}>
          {sub}
        </text>
      )}
    </g>
  );
};

/** Fall-and-bounce with squash: y offset and x/y scale for something dropped in at frame `at`. */
export const drop = (f: number, at: number, height = 700) => {
  const t = f - at;
  if (t < 0) return { y: -height * 3, sx: 1, sy: 1 };
  const fall = 9;
  if (t < fall) {
    const u = t / fall;
    return { y: -height * (1 - u * u), sx: 0.92, sy: 1.1 };
  }
  const k = t - fall;
  const squash = Math.exp(-k / 3.2) * Math.cos(k * 0.9);
  return { y: -Math.abs(Math.sin(k * 0.55)) * 40 * Math.exp(-k / 4), sx: 1 + 0.18 * squash, sy: 1 - 0.18 * squash };
};

/** Drop a group in at `at` (pivot at its base). */
export const Drop: React.FC<{ x: number; y: number; at: number; children: React.ReactNode; height?: number }> = ({ x, y, at, children, height }) => {
  const f = useT();
  if (f < at) return null;
  const d = drop(f, at, height);
  return <g transform={`translate(${x} ${y + d.y}) scale(${d.sx} ${d.sy})`}>{children}</g>;
};

/** HUD counter, top-left, persistent: yellow-framed box with label + rolling value. */
export const Hud: React.FC<{ rows: { label: string; value: string; color?: string }[]; bumpAt?: number[]; o?: number }> = ({ rows, bumpAt = [], o = 1 }) => {
  const f = useT();
  const last = bumpAt.filter((b) => b <= f).pop();
  const bump = last === undefined ? 0 : Math.exp(-(f - last) / 3) * Math.cos((f - last) * 0.9);
  const w = 470;
  const rh = 96;
  const h = 18 + rows.length * rh;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", opacity: o }}>
      <g transform={`translate(${44 + w / 2} ${40 + h / 2}) scale(${1 + 0.07 * bump}) translate(${-w / 2} ${-h / 2})`}>
        <rect x={9} y={10} width={w} height={h} rx={12} fill={INK} />
        <rect x={0} y={0} width={w} height={h} rx={12} fill="#14110f" stroke={GOLD} strokeWidth={7} />
        {rows.map((r, i) => (
          <g key={i} transform={`translate(0 ${12 + i * rh})`}>
            <text x={22} y={36} fontFamily="Inter Display, Inter, sans-serif" fontWeight={900} fontSize={28} letterSpacing={3} fill={GOLD} opacity={0.9}>
              {r.label}
            </text>
            <text x={22} y={84} fontFamily="JetBrains Mono, monospace" fontWeight={800} fontSize={52} fill={r.color ?? "#fff"}>
              {r.value}
            </text>
            {i < rows.length - 1 && <path d={`M 18 ${rh - 2} H ${w - 18}`} stroke={GOLD} strokeWidth={2} opacity={0.35} />}
          </g>
        ))}
      </g>
    </svg>
  );
};

// ───────────── transitions (both shots are rendered; `p` 0→1) ─────────────

const jag = (n: number, seed: number) => Array.from({ length: n + 1 }).map((_, i) => Math.sin(i * 12.9898 + seed * 78.233) * 0.5 + 0.5);

/** Paper tear: the next shot rips in from the bottom, with a torn white paper edge. */
export const PaperTear: React.FC<{ p: number; from: React.ReactNode; to: React.ReactNode; seed?: number }> = ({ p, from, to, seed = 1 }) => {
  const e = interpolate(p, [0, 1], [1180, -140], { ...C, easing: EASE });
  const js = jag(24, seed);
  const pts = js.map((j, i) => `${(i / 24) * 100}% ${((e + (j - 0.5) * 70 + Math.sin(i * 0.9) * 30) / 1080) * 100}%`);
  const clip = `polygon(0% 100%, ${pts.join(", ")}, 100% 100%)`;
  const edge = js.map((j, i) => `${i === 0 ? "M" : "L"} ${(i / 24) * 1920} ${e + (j - 0.5) * 70 + Math.sin(i * 0.9) * 30}`).join(" ");
  return (
    <AbsoluteFill>
      <AbsoluteFill>{from}</AbsoluteFill>
      <AbsoluteFill style={{ clipPath: clip }}>{to}</AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <path d={edge} stroke="#fffaf0" strokeWidth={22} fill="none" strokeLinejoin="round" />
        <path d={edge} stroke="rgba(60,30,10,0.35)" strokeWidth={4} fill="none" transform="translate(0 14)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Page turn: a diagonal fold sweeps right→left revealing the next shot, with a curled paper back. */
export const PageTurn: React.FC<{ p: number; from: React.ReactNode; to: React.ReactNode }> = ({ p, from, to }) => {
  const x = interpolate(p, [0, 1], [2300, -700], { ...C, easing: EASE });
  const sk = 420; // fold slant
  const clip = `polygon(${((x + sk) / 1920) * 100}% 0%, 100% 0%, 100% 100%, ${((x - sk) / 1920) * 100}% 100%)`;
  const curlW = 260 * Math.sin(Math.PI * Math.min(1, Math.max(0, p)));
  return (
    <AbsoluteFill>
      <AbsoluteFill>{to}</AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `polygon(0% 0%, ${((x + sk) / 1920) * 100}% 0%, ${((x - sk) / 1920) * 100}% 100%, 0% 100%)` }}>{from}</AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <path d={`M ${x + sk} 0 L ${x - sk} 1080 L ${x - sk + 60} 1080 L ${x + sk + 60} 0 Z`} fill="rgba(30,15,5,0.25)" />
        <path d={`M ${x + sk} 0 L ${x - sk} 1080 L ${x - sk - curlW} 1080 Q ${x - curlW * 1.2} 540 ${x + sk - curlW * 0.6} 0 Z`} fill={PAPER} stroke={INK} strokeWidth={5} />
        <path d={`M ${x + sk - curlW * 0.3} 0 Q ${x - curlW * 0.7} 540 ${x - sk - curlW * 0.5} 1080`} stroke="rgba(120,80,40,0.25)" strokeWidth={30} fill="none" />
      </svg>
      <span style={{ display: "none" }}>{clip}</span>
    </AbsoluteFill>
  );
};

/** Vertical split: the right half slides/wipes in with an ink divider. */
export const SplitWipe: React.FC<{ p: number; left: React.ReactNode; right: React.ReactNode; at?: number }> = ({ p, left, right, at = 0.5 }) => {
  const x = interpolate(p, [0, 1], [1, at], { ...C, easing: EASE }) * 1920;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `inset(0 ${1920 - x}px 0 0)` }}>{left}</AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `inset(0 0 0 ${x}px)` }}>{right}</AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={x - 9} y={0} width={18} height={1080} fill={INK} />
        <rect x={x - 3} y={0} width={6} height={1080} fill={GOLD} />
      </svg>
    </AbsoluteFill>
  );
};

/** Whip pan: both shots slide sideways with heavy horizontal motion blur. */
export const Whip: React.FC<{ p: number; from: React.ReactNode; to: React.ReactNode; dir?: 1 | -1 }> = ({ p, from, to, dir = 1 }) => {
  const u = interpolate(p, [0, 1], [0, 1], { ...C, easing: EASE });
  const blur = Math.sin(Math.PI * u) > 0.15;
  return (
    <AbsoluteFill style={{ filter: blur ? "url(#s2-whip)" : undefined, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translateX(${-dir * u * 1920}px)` }}>{from}</AbsoluteFill>
      <AbsoluteFill style={{ transform: `translateX(${dir * (1 - u) * 1920}px)` }}>{to}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Looping background walkers: x wraps across the width. */
export const loopX = (f: number, x0: number, speed: number, w = 2400, margin = 240) => (((x0 + f * speed) % w) + w) % w - margin;

export { OUT, BACK, EASE };

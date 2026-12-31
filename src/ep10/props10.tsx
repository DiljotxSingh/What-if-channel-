import React from "react";
import { AbsoluteFill } from "remotion";
import { INK } from "../demo/Kid";
import { BACK, OUT } from "../ep05/motion";
import { PrintFinish, PAPER, GOLD, BRICK } from "../style2/fastkit";
import { r01, pop, rnd } from "../shorts-s1/LastGuard1";

// Ep 10 "The Three Rules" props, 1920×1080 world (floor ≈ y 960). Time T is in seconds on the episode timeline.
export const W = 1920;
export const H = 1080;
export const font = "Inter Display, Inter, sans-serif";
export const mono = "JetBrains Mono, monospace";
export const hand = "Caveat, Comic Sans MS, cursive";
export const RED = "#e0483a";
export const GREEN = "#3fc36f";
export const BRASS = "#d4a843";
export const SAGE = "#7fc49a";
export const WALL = "#3a3346";
export const O = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const };
export { r01, pop, rnd, PAPER, GOLD, BRICK, INK, BACK, OUT };

/** One 16:9 shot: muted palette + Style 3 print finish. warm = lamp-lit interior, else cold night. */
export const Shot: React.FC<{ children: React.ReactNode; warm?: boolean; vig?: number; bg?: string; over?: React.ReactNode }> = ({ children, warm = false, vig = 0.55, bg = "#000", over }) => (
  <AbsoluteFill style={{ background: bg }}>
    <AbsoluteFill style={{ filter: warm ? "saturate(0.8) contrast(1.06) sepia(0.1)" : "saturate(0.72) contrast(1.08)" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute" }}>
        {children}
      </svg>
    </AbsoluteFill>
    <PrintFinish era={warm ? "2019" : "2026"} vig={vig} dots={0.22} />
    {over && (
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute" }}>
        {over}
      </svg>
    )}
  </AbsoluteFill>
);

/** Boxed Style 3 sign that stamps in. */
export const Sign: React.FC<{ T: number; at: number; out?: number; x: number; y: number; text: string; size?: number; fill?: string; ink?: string; rot?: number; sub?: string }> = ({
  T,
  at,
  out,
  x,
  y,
  text,
  size = 64,
  fill = PAPER,
  ink = INK,
  rot = -3,
  sub,
}) => {
  if (T < at || (out !== undefined && T > out)) return null;
  const lines = text.split("\n");
  const w = Math.max(...lines.map((l) => l.length), (sub ?? "").length * 0.75) * size * 0.62 + size;
  const h = lines.length * size * 1.08 + size * 0.7 + (sub ? size * 0.62 : 0);
  const p = r01(T, at, at + 0.14, BACK);
  return (
    <g transform={`translate(${x} ${y}) scale(${1.7 - 0.7 * p}) rotate(${rot + (1 - p) * 8})`} opacity={r01(T, at, at + 0.04)}>
      <rect x={-w / 2 + 10} y={-h / 2 + 12} width={w} height={h} rx={9} fill={INK} opacity={0.9} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={9} fill={fill} stroke={ink} strokeWidth={6} />
      <rect x={-w / 2 + 10} y={-h / 2 + 10} width={w - 20} height={h - 20} rx={5} fill="none" stroke={ink} strokeWidth={2.2} opacity={0.5} />
      {lines.map((ln, i) => (
        <text key={i} y={-h / 2 + size * 0.35 + (i + 1) * size * 1.02} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={size} fill={ink}>
          {ln}
        </text>
      ))}
      {sub && (
        <text y={h / 2 - size * 0.38} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={size * 0.46} fill={BRICK}>
          {sub}
        </text>
      )}
    </g>
  );
};

/** [NAME] ROLE tag. */
export const NameTag: React.FC<{ T: number; at: number; out?: number; x: number; y: number; name: string; role: string; color?: string }> = ({ T, at, out, x, y, name, role, color = GOLD }) => {
  if (T < at || (out !== undefined && T > out)) return null;
  const p = r01(T, at, at + 0.22, OUT);
  const w = (name.length + 2) * 27 + role.length * 20 + 56;
  return (
    <g transform={`translate(${x + (1 - p) * -50} ${y})`} opacity={p}>
      <rect x={5} y={6} width={w} height={64} rx={7} fill="#000" opacity={0.6} />
      <rect width={w} height={64} rx={7} fill="#0d0f17" stroke={color} strokeWidth={4} />
      <text x={18} y={44} fontFamily={mono} fontWeight={800} fontSize={33} fill={color}>
        [{name}]
      </text>
      <text x={(name.length + 2) * 27 + 30} y={44} fontFamily={font} fontWeight={900} fontSize={30} fill="#fff">
        {role}
      </text>
    </g>
  );
};

/** Speech/voice box with typed text (for character lines). */
export const VoiceBox: React.FC<{ T: number; a: number; b: number; x: number; y: number; text: string; color?: string; label?: string; w?: number; tail?: "left" | "right" | "down" | "none"; size?: number; muffled?: boolean }> = ({
  T,
  a,
  b,
  x,
  y,
  text,
  color = PAPER,
  label,
  w = 640,
  tail = "down",
  size = 40,
  muffled = false,
}) => {
  if (T < a - 0.05 || T > b + 0.9) return null;
  const n = Math.floor(text.length * Math.min(1, (T - a) / Math.max(0.3, b - a - 0.2)));
  const lines = wrapText(text.slice(0, n), Math.floor(w / (size * 0.52)));
  const allLines = wrapText(text, Math.floor(w / (size * 0.52)));
  const h = allLines.length * size * 1.2 + 50 + (label ? 34 : 0);
  const s = pop(T, a, 0.22) * (1 - r01(T, b + 0.6, b + 0.9));
  const jit = muffled ? Math.sin(T * 40) * 1.5 : 0;
  return (
    <g transform={`translate(${x + jit} ${y}) scale(${s})`}>
      <rect x={-w / 2 + 9} y={-h + 10} width={w} height={h} rx={22} fill={INK} opacity={0.85} />
      <rect x={-w / 2} y={-h} width={w} height={h} rx={22} fill={color} stroke={INK} strokeWidth={6} strokeDasharray={muffled ? "18 10" : undefined} />
      {tail === "down" && <path d="M -30 -4 L 10 50 L 30 -4 Z" fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />}
      {tail === "left" && <path d={`M ${-w / 2 + 4} ${-h / 2 - 20} L ${-w / 2 - 50} ${-h / 2 + 10} L ${-w / 2 + 4} ${-h / 2 + 20} Z`} fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />}
      {tail === "right" && <path d={`M ${w / 2 - 4} ${-h / 2 - 20} L ${w / 2 + 50} ${-h / 2 + 10} L ${w / 2 - 4} ${-h / 2 + 20} Z`} fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />}
      {label && (
        <text x={-w / 2 + 26} y={-h + 40} fontFamily={mono} fontWeight={800} fontSize={24} fill={BRICK}>
          {label}
        </text>
      )}
      {lines.map((l, i) => (
        <text key={i} x={-w / 2 + 26} y={-h + (label ? 34 : 0) + 25 + (i + 1) * size * 1.15} fontFamily={font} fontWeight={800} fontSize={size} fill={INK} fontStyle={muffled ? "italic" : undefined}>
          {l}
        </text>
      ))}
    </g>
  );
};

export const wrapText = (t: string, n: number) => {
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

// ── rooms ──────────────────────────────────────────────────────────────────
/** Old-house hallway: patterned wallpaper, wainscot, plank floor. */
export const Hall: React.FC<{ dark?: number; tint?: string }> = ({ dark = 0, tint = WALL }) => (
  <g>
    <rect width={W} height={H} fill={tint} />
    {Array.from({ length: 22 }).map((_, i) => (
      <path key={i} d={`M ${i * 90} 0 V 640`} stroke="#000" strokeWidth={14} opacity={0.08} />
    ))}
    {Array.from({ length: 22 }).map((_, i) =>
      Array.from({ length: 7 }).map((__, j) => <circle key={`${i}-${j}`} cx={45 + i * 90} cy={50 + j * 90} r={7} fill="#fff" opacity={0.05} />)
    )}
    <rect y={640} width={W} height={320} fill="#2f2630" />
    <path d={`M 0 640 H ${W}`} stroke={INK} strokeWidth={8} />
    {Array.from({ length: 16 }).map((_, i) => (
      <rect key={i} x={30 + i * 124} y={680} width={96} height={240} rx={6} fill="none" stroke="#000" strokeWidth={4} opacity={0.25} />
    ))}
    <rect y={960} width={W} height={120} fill="#3a2a1e" />
    {Array.from({ length: 4 }).map((_, i) => (
      <path key={i} d={`M 0 ${975 + i * 30} H ${W}`} stroke={INK} strokeWidth={3} opacity={0.4} />
    ))}
    <path d={`M 0 960 H ${W}`} stroke={INK} strokeWidth={8} />
    {dark > 0 && <rect width={W} height={H} fill="#05060c" opacity={dark} />}
  </g>
);

/** Mrs. Hale's kitchen: counter, fridge, window, hanging lamp. */
export const Kitchen: React.FC<{ night?: boolean; fridgeCard?: boolean; lamp?: number }> = ({ night = true, fridgeCard = true, lamp = 1 }) => (
  <g>
    <rect width={W} height={H} fill="#5a4a3c" />
    {Array.from({ length: 30 }).map((_, i) => (
      <path key={i} d={`M ${i * 66} 0 V 600`} stroke="#000" strokeWidth={2} opacity={0.1} />
    ))}
    {/* window */}
    <rect x={720} y={140} width={420} height={320} fill={night ? "#1a2240" : "#a9cbe8"} {...O} />
    <path d="M 930 140 V 460 M 720 300 H 1140" stroke={INK} strokeWidth={8} />
    {night && Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={740 + rnd(i) * 380} cy={160 + rnd(i + 4) * 280} r={4} fill="#fff" opacity={0.7} />)}
    {/* counter */}
    <rect x={0} y={600} width={1400} height={360} fill="#7a5a40" {...O} />
    <rect x={0} y={580} width={1400} height={40} fill="#d9cfb8" {...O} />
    {Array.from({ length: 5 }).map((_, i) => (
      <g key={i}>
        <rect x={40 + i * 270} y={650} width={230} height={270} rx={8} fill="#8a6a4c" stroke={INK} strokeWidth={5} />
        <circle cx={240 + i * 270} cy={700} r={9} fill={BRASS} stroke={INK} strokeWidth={3} />
      </g>
    ))}
    {/* fridge */}
    <rect x={1460} y={180} width={360} height={780} rx={26} fill="#e8e2d2" {...O} />
    <path d="M 1460 460 H 1820" stroke={INK} strokeWidth={7} />
    <rect x={1490} y={300} width={18} height={120} rx={8} fill="#bbb" stroke={INK} strokeWidth={3} />
    <rect x={1490} y={500} width={18} height={160} rx={8} fill="#bbb" stroke={INK} strokeWidth={3} />
    {fridgeCard && (
      <g transform="translate(1640 600) rotate(4)">
        <rect x={-90} y={-60} width={180} height={130} fill="#f7d6dd" {...O} strokeWidth={5} />
        <circle cx={0} cy={-62} r={12} fill={RED} stroke={INK} strokeWidth={3} />
        <text y={10} textAnchor="middle" fontFamily={hand} fontWeight={700} fontSize={34} fill={INK}>
          Happy 80th!
        </text>
      </g>
    )}
    {/* lamp */}
    <path d="M 420 0 V 120" stroke={INK} strokeWidth={5} />
    <path d="M 340 190 L 380 110 H 460 L 500 190 Z" fill="#c9a24a" {...O} strokeWidth={6} />
    {lamp > 0 && <ellipse cx={420} cy={420} rx={420} ry={330} fill="#ffd98a" opacity={0.13 * lamp} />}
    <rect y={960} width={W} height={120} fill="#3a2e28" />
    {Array.from({ length: 12 }).map((_, i) => (
      <rect key={i} x={i * 160} y={960} width={160} height={120} fill={i % 2 ? "#4a3a30" : "#3a2e28"} stroke="#000" strokeWidth={2} opacity={0.9} />
    ))}
    <path d={`M 0 960 H ${W}`} stroke={INK} strokeWidth={8} />
  </g>
);

/** Basement door (plank door + brass bolt). Centre x, door 460×780, bottom at 960. */
export const BasementDoor: React.FC<{ T: number; x?: number; knocks?: number[]; bolt?: number; glow?: number; open?: number }> = ({ T, x = 960, knocks = [], bolt = 0, glow = 0.5, open = 0 }) => {
  const k = knocks.reduce((a, t) => a + (T > t && T < t + 0.18 ? Math.sin((T - t) * 90) * 5 * (1 - (T - t) / 0.18) : 0), 0);
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x={-260} y={150} width={520} height={815} fill="#2a2018" {...O} strokeWidth={9} />
      {open > 0 && (
        <g>
          <rect x={-230} y={180} width={460} height={780} fill="#0a0806" />
          <path d="M -230 960 L -150 600 H 150 L 230 960 Z" fill="#1a140e" />
          {Array.from({ length: 6 }).map((_, i) => (
            <path key={i} d={`M ${-210 + i * 14} ${930 - i * 55} H ${210 - i * 14}`} stroke="#3a2a1e" strokeWidth={10} />
          ))}
          <rect x={-230} y={180} width={460} height={780} fill="#ffcf7a" opacity={0.08 * open} />
        </g>
      )}
      <g transform={`translate(${k - 230} 0) scale(${1 - open * 0.85} 1)`}>
        <rect x={0} y={180} width={460} height={780} fill="#5b3e2c" {...O} strokeWidth={8} />
        {Array.from({ length: 5 }).map((_, i) => (
          <path key={i} d={`M ${92 * (i + 1)} 186 V 954`} stroke={INK} strokeWidth={3} opacity={0.45} />
        ))}
        <path d="M 30 300 L 430 300 M 30 800 L 430 800 M 40 310 L 420 790" stroke="#3e2a1e" strokeWidth={30} />
        <path d="M 30 300 L 430 300 M 30 800 L 430 800" stroke={INK} strokeWidth={3} opacity={0.5} />
        <circle cx={420} cy={600} r={20} fill={BRASS} {...O} strokeWidth={5} />
        <g transform="translate(330 480)">
          <rect x={-10} y={-30} width={150} height={60} rx={7} fill="#b8902f" {...O} strokeWidth={5} />
          <rect x={-60 + bolt * 100} y={-12} width={130} height={24} rx={9} fill={BRASS} stroke={INK} strokeWidth={4} />
          <circle cx={20 + bolt * 100} cy={-24} r={12} fill={BRASS} stroke={INK} strokeWidth={4} />
        </g>
      </g>
      {open === 0 && <rect x={-226} y={952} width={452} height={10} fill="#ffcf7a" opacity={glow * (0.8 + 0.2 * Math.sin(T * 3))} />}
    </g>
  );
};

/** Close-up of the brass bolt with a hand on it. slide 0..1 */
export const BoltCU: React.FC<{ T: number; slide?: number; hand?: number; shake?: number }> = ({ T, slide = 0, hand = 1, shake = 0 }) => {
  const sh = shake * Math.sin(T * 50) * 3;
  return (
    <g>
      <rect width={W} height={H} fill="#4a3324" />
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={i} d={`M ${i * 230} 0 V ${H}`} stroke={INK} strokeWidth={5} opacity={0.4} />
      ))}
      {Array.from({ length: 30 }).map((_, i) => (
        <path key={i} d={`M ${rnd(i) * W} ${rnd(i + 5) * H} q 60 ${10 - rnd(i + 2) * 20} 160 0`} stroke="#2e1f14" strokeWidth={4} fill="none" opacity={0.6} />
      ))}
      <g transform={`translate(${780 + sh} 540)`}>
        <rect x={-40} y={-120} width={560} height={240} rx={20} fill="#b8902f" {...O} strokeWidth={9} />
        <circle cx={0} cy={-80} r={14} fill="#8a6a20" stroke={INK} strokeWidth={4} />
        <circle cx={0} cy={80} r={14} fill="#8a6a20" stroke={INK} strokeWidth={4} />
        <circle cx={480} cy={-80} r={14} fill="#8a6a20" stroke={INK} strokeWidth={4} />
        <circle cx={480} cy={80} r={14} fill="#8a6a20" stroke={INK} strokeWidth={4} />
        <rect x={-260 + slide * 320} y={-46} width={520} height={92} rx={30} fill={BRASS} stroke={INK} strokeWidth={7} />
        <path d={`M ${-240 + slide * 320} -20 H ${240 + slide * 320}`} stroke="#fff3c0" strokeWidth={8} opacity={0.5} />
        <g transform={`translate(${60 + slide * 320} -46)`}>
          <rect x={-26} y={-110} width={52} height={120} rx={20} fill={BRASS} stroke={INK} strokeWidth={6} />
        </g>
        {hand > 0 && (
          <g transform={`translate(${60 + slide * 320} ${-150 + (1 - hand) * -500})`}>
            <rect x={-80} y={-560} width={180} height={480} rx={70} fill="#e0a43a" {...O} strokeWidth={8} />
            <path d="M -80 -150 H 100" stroke={INK} strokeWidth={6} opacity={0.5} />
            <ellipse cx={10} cy={-40} rx={110} ry={90} fill="#f0c19a" {...O} strokeWidth={8} />
            {[-60, -20, 20, 60].map((dx, i) => (
              <rect key={i} x={dx - 18} y={10} width={36} height={70} rx={18} fill="#f0c19a" stroke={INK} strokeWidth={6} />
            ))}
          </g>
        )}
      </g>
    </g>
  );
};

/** Wall phone with caller-ID screen (centre at x,y). */
export const WallPhone: React.FC<{ T: number; x: number; y: number; s?: number; ring?: boolean; screen?: string; lift?: number }> = ({ T, x, y, s = 1, ring = false, screen, lift = 0 }) => {
  const sh = ring ? Math.sin(T * 70) * 4 : 0;
  return (
    <g transform={`translate(${x + sh} ${y}) scale(${s})`}>
      <rect x={-150} y={-230} width={300} height={460} rx={30} fill="#d9cfb8" {...O} strokeWidth={8} />
      <rect x={-115} y={-195} width={230} height={80} rx={10} fill={screen ? "#bfe8a6" : "#5f6b55"} {...O} strokeWidth={5} />
      {screen && (
        <text y={-142} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={38} fill={INK}>
          {screen}
        </text>
      )}
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={-95 + (i % 3) * 68} y={-90 + Math.floor(i / 3) * 58} width={52} height={42} rx={8} fill="#efe8d8" stroke={INK} strokeWidth={4} />
      ))}
      <g transform={`translate(0 ${-lift * 120}) rotate(${ring ? Math.sin(T * 60) * 3 : 0})`}>
        <rect x={-180} y={-270} width={360} height={70} rx={35} fill="#c9bea4" {...O} strokeWidth={7} />
      </g>
      <path d="M 150 140 C 240 190 190 300 280 340 C 350 380 310 460 380 500" stroke={INK} strokeWidth={8} fill="none" />
      {ring &&
        [0, 1, 2].map((i) => {
          const p = ((T * 2.2 + i / 3) % 1) as number;
          return <circle key={i} r={180 + p * 160} fill="none" stroke={GOLD} strokeWidth={6} opacity={(1 - p) * 0.7} />;
        })}
    </g>
  );
};

/** Answering machine (centre x,y). rec = blinking red light. */
export const Machine: React.FC<{ T: number; x: number; y: number; rec?: boolean; s?: number }> = ({ T, x, y, rec = false, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-70} width={340} height={100} rx={12} fill="#2a2a30" {...O} strokeWidth={6} />
    <rect x={-130} y={-48} width={130} height={60} rx={7} fill="#1a1a1e" stroke={INK} strokeWidth={3} />
    <circle cx={-95} cy={-18} r={15} fill="#444" />
    <circle cx={-35} cy={-18} r={15} fill="#444" />
    {rec && <circle cx={-95} cy={-18} r={6} fill="#777" transform={`rotate(${T * 200} -95 -18)`} />}
    <circle cx={120} cy={-18} r={17} fill={rec && Math.floor(T * 3) % 2 ? "#ff3b30" : "#4a1a1a"} stroke={INK} strokeWidth={4} />
    <text x={40} y={-10} fontFamily={mono} fontWeight={800} fontSize={20} fill="#aaa">
      REC
    </text>
  </g>
);

/** Salt the white cat (from Part 1). */
export const Cat: React.FC<{ x: number; y: number; s?: number; eat?: number; look?: number; flip?: boolean; judge?: number }> = ({ x, y, s = 1, eat = 0, look = 0, flip = false, judge = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M 60 -40 C 160 -60 170 -170 120 -190" stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" />
    <path d="M 60 -40 C 160 -60 170 -170 120 -190" stroke="#f1efe9" strokeWidth={16} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={-70} rx={110} ry={80} fill="#f1efe9" {...O} />
    <g transform={`translate(${-80 + eat * -20} ${-150 + eat * 70}) rotate(${look * 10})`}>
      <path d="M -70 -40 L -60 -120 L -15 -70 Z M 70 -40 L 60 -120 L 15 -70 Z" fill="#f1efe9" {...O} strokeWidth={6} />
      <path d="M -55 -60 L -52 -100 L -28 -72 Z M 55 -60 L 52 -100 L 28 -72 Z" fill="#f3b0b8" />
      <circle r={75} fill="#f1efe9" {...O} />
      <ellipse cx={-28 + look * 10} cy={-6} rx={12} ry={eat > 0.5 ? 3 : 16 - judge * 9} fill="#4a8a3a" stroke={INK} strokeWidth={4} />
      <ellipse cx={28 + look * 10} cy={-6} rx={12} ry={eat > 0.5 ? 3 : 16 - judge * 9} fill="#4a8a3a" stroke={INK} strokeWidth={4} />
      {judge > 0 && <path d="M -48 -26 L -10 -18 M 48 -26 L 10 -18" stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={judge} />}
      <path d="M -8 22 L 8 22 L 0 32 Z" fill="#e88a9a" />
      <path d="M -90 22 H -40 M -90 38 L -40 30 M 90 22 H 40 M 90 38 L 40 30" stroke={INK} strokeWidth={3} />
      <path d="M -55 55 Q 0 85 55 55" stroke={RED} strokeWidth={14} fill="none" />
      <circle cx={0} cy={80} r={16} fill={BRASS} stroke={INK} strokeWidth={4} />
    </g>
  </g>
);

export const Bowl: React.FC<{ x: number; y: number; full?: number }> = ({ x, y, full = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    {full > 0 && <ellipse cx={0} cy={-34} rx={70 * full} ry={16} fill="#a0603a" stroke={INK} strokeWidth={4} />}
    <path d="M -90 -36 H 90 L 66 0 H -66 Z" fill="#3a7ab8" {...O} strokeWidth={6} />
    <text y={-8} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={22} fill="#fff">
      SALT
    </text>
  </g>
);

/** Snow falling over the whole frame. */
export const Snow: React.FC<{ T: number; n?: number }> = ({ T, n = 60 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = (rnd(i) * W + Math.sin(T + i) * 20 + W) % W;
      const y = (rnd(i + 9) * H + T * (50 + rnd(i + 3) * 50)) % H;
      return <circle key={i} cx={x} cy={y} r={3 + rnd(i + 2) * 4} fill="#fff" opacity={0.75} />;
    })}
  </g>
);

/** Mrs. Hale's old house, outside, at night. */
export const HaleHouse: React.FC<{ x?: number; s?: number; lit?: number; sale?: number; police?: number; T?: number }> = ({ x = 960, s = 1, lit = 1, sale = 0, police = 0, T = 0 }) => (
  <g transform={`translate(${x} 960) scale(${s})`}>
    <rect x={-420} y={-560} width={840} height={560} fill="#6e5a6a" {...O} strokeWidth={9} />
    <path d="M -480 -540 L 0 -840 L 480 -540 Z" fill="#3b2f3a" {...O} strokeWidth={9} />
    <rect x={-60} y={-760} width={120} height={120} fill="#2b3550" {...O} strokeWidth={6} />
    <rect x={-360} y={-470} width={200} height={230} fill={lit ? "#e8c070" : "#2b3550"} {...O} />
    <rect x={160} y={-470} width={200} height={230} fill="#2b3550" {...O} />
    <path d="M -260 -470 V -240 M -360 -355 H -160 M 260 -470 V -240 M 160 -355 H 360" stroke={INK} strokeWidth={6} />
    <rect x={-90} y={-330} width={180} height={330} fill="#4a2f22" {...O} />
    <circle cx={60} cy={-160} r={10} fill={BRASS} />
    <rect x={-40} y={-390} width={80} height={40} rx={8} fill="#ffe7a8" {...O} strokeWidth={4} />
    {lit > 0 && <circle cx={0} cy={-370} r={200} fill="#ffd98a" opacity={0.18 * lit} />}
    <rect x={-150} y={-20} width={300} height={20} fill="#7a6a5a" {...O} strokeWidth={5} />
    <text x={300} y={-580} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={26} fill="#d9cfb8" opacity={0.8}>
      EST. 1916
    </text>
    {sale > 0 && (
      <g transform={`translate(260 ${-355}) rotate(-4) scale(${sale})`}>
        <rect x={-88} y={-56} width={176} height={112} fill="#fff" {...O} strokeWidth={5} />
        <text y={-6} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={34} fill={RED}>
          FOR
        </text>
        <text y={34} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={34} fill={RED}>
          SALE
        </text>
      </g>
    )}
    {police > 0 && <rect x={-600} y={-900} width={1200} height={920} fill={Math.floor(T * 4) % 2 ? "#ff2a2a" : "#2a5aff"} opacity={0.16 * police} />}
  </g>
);

/** Pickup truck (Gary's), facing left. mud = muddy splash on the doors. */
export const Truck: React.FC<{ x: number; y: number; s?: number; lights?: number; mud?: boolean }> = ({ x, y, s = 1, lights = 0, mud = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {lights > 0 && <path d="M -330 -110 L -1200 -260 L -1200 120 Z" fill="#fff3c0" opacity={0.22 * lights} />}
    <rect x={-330} y={-170} width={660} height={140} rx={20} fill="#4a5a6a" {...O} />
    <path d="M -300 -170 L -250 -290 H -20 L 20 -170 Z" fill="#9cc4e8" {...O} />
    <rect x={40} y={-210} width={290} height={40} fill="#3a4a5a" {...O} strokeWidth={5} />
    <path d="M -135 -290 V -170" stroke={INK} strokeWidth={7} />
    <rect x={-340} y={-130} width={30} height={34} rx={6} fill="#fff3c0" stroke={INK} strokeWidth={4} />
    {mud && (
      <g fill="#5a4026" opacity={0.95}>
        <path d="M -290 -60 q 40 -40 80 -10 q 30 -40 70 -5 q 40 -30 70 10 q 30 -20 60 15 L 60 -30 H -300 Z" />
        <path d="M 120 -60 q 40 -30 80 0 q 40 -30 90 5 L 300 -30 H 110 Z" />
      </g>
    )}
    <circle cx={-200} cy={-30} r={60} fill="#222" {...O} strokeWidth={6} />
    <circle cx={-200} cy={-30} r={24} fill="#888" />
    <circle cx={200} cy={-30} r={60} fill="#222" {...O} strokeWidth={6} />
    <circle cx={200} cy={-30} r={24} fill="#888" />
  </g>
);

/** Muddy boot print. */
export const BootPrint: React.FC<{ x: number; y: number; s?: number; rot?: number; op?: number }> = ({ x, y, s = 1, rot = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={op} fill="#5a4026">
    <ellipse cx={0} cy={-60} rx={46} ry={70} />
    <ellipse cx={0} cy={60} rx={38} ry={44} />
    {Array.from({ length: 5 }).map((_, i) => (
      <rect key={i} x={-34} y={-110 + i * 26} width={68} height={10} fill="#3a2814" />
    ))}
    {Array.from({ length: 3 }).map((_, i) => (
      <rect key={i} x={-28} y={36 + i * 20} width={56} height={9} fill="#3a2814" />
    ))}
  </g>
);

/** The rules note: sharp slanted capitals (someone else's hand). */
export const RulesNote: React.FC<{ T: number; x: number; y: number; s?: number; rot?: number; times?: number[]; full?: boolean }> = ({ T, x, y, s = 1, rot = -2, times = [0, 0, 0], full = false }) => {
  const lines: [string, string][] = [
    ["1. FEED THE CAT AT 8.", "NEVER LATE."],
    ["2. NEVER OPEN THE", "BASEMENT DOOR."],
    ["3. IF I CALL...", "DON'T ANSWER."],
  ];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-380} y={-430} width={760} height={860} fill="#000" opacity={0.5} transform="translate(16 18)" />
      <rect x={-380} y={-430} width={760} height={860} fill={PAPER} {...O} strokeWidth={7} />
      {Array.from({ length: 12 }).map((_, i) => (
        <path key={i} d={`M -350 ${-300 + i * 62} H 350`} stroke="#9fb4d8" strokeWidth={2} opacity={0.5} />
      ))}
      <path d="M -290 -430 V 430" stroke="#e08a8a" strokeWidth={3} opacity={0.6} />
      <text x={-260} y={-330} fontFamily={hand} fontWeight={700} fontSize={70} fill={INK} transform="skewX(-14)">
        THE RULES
      </text>
      {lines.map(([a, b], i) => {
        const at = times[i];
        if (!full && T < at) return null;
        const k = full ? 1 : r01(T, at, at + 1.5, (t) => t);
        return (
          <g key={i} transform={`translate(-250 ${-210 + i * 190}) skewX(-14)`}>
            <text fontFamily={hand} fontWeight={700} fontSize={52} fill={INK}>
              {a.slice(0, Math.ceil(a.length * Math.min(1, k * 1.6)))}
            </text>
            <text y={68} fontFamily={hand} fontWeight={700} fontSize={52} fill={i === 1 ? BRICK : INK}>
              {b.slice(0, Math.ceil(b.length * Math.max(0, k * 1.6 - 0.6)))}
            </text>
          </g>
        );
      })}
      {(full || (times[3] !== undefined && T > times[3])) && (
        <text x={-240} y={370} fontFamily={hand} fontWeight={700} fontSize={56} fill={BRICK} transform="skewX(-14)" opacity={full ? 1 : r01(T, times[3], times[3] + 0.5)}>
          I won't be calling.
        </text>
      )}
    </g>
  );
};

/** Birthday card in Mrs. Hale's own round hand. */
export const BirthdayCard: React.FC<{ T: number; x: number; y: number; s?: number; rot?: number; open?: number }> = ({ x, y, s = 1, rot = 3, open = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-340} y={-250} width={680} height={500} fill="#000" opacity={0.45} transform="translate(14 16)" />
    <rect x={-340} y={-250} width={680} height={500} fill="#fbe4ea" {...O} strokeWidth={7} />
    <path d="M 0 -250 V 250" stroke={INK} strokeWidth={3} opacity={0.3} />
    <g opacity={open}>
      <text x={-300} y={-140} fontFamily={hand} fontSize={62} fill="#2a3a7a">
        Happy 80th,
      </text>
      <text x={-260} y={-60} fontFamily={hand} fontSize={62} fill="#2a3a7a">
        Ruthie!
      </text>
      <text x={60} y={80} fontFamily={hand} fontSize={56} fill="#2a3a7a">
        Love,
      </text>
      <text x={80} y={160} fontFamily={hand} fontSize={62} fill="#2a3a7a">
        Margaret
      </text>
      <text x={-290} y={190} fontFamily={mono} fontWeight={700} fontSize={26} fill="#2a3a7a">
        ☎ 604-555-0148
      </text>
    </g>
    {/* cake doodle */}
    <g transform="translate(-170 80)">
      <rect x={-70} y={-30} width={140} height={70} fill="#f7b8c8" stroke={INK} strokeWidth={4} />
      <path d="M -40 -30 V -60 M 0 -30 V -66 M 40 -30 V -60" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={-74} r={7} fill={GOLD} />
    </g>
  </g>
);

/** A hand in your hoodie sleeve, reaching from the bottom edge to (x,y). */
export const MyHand: React.FC<{ x: number; y: number; rot?: number; s?: number; open?: boolean }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={40} width={150} height={600} rx={60} fill="#e0a43a" {...O} strokeWidth={8} />
    <ellipse cx={5} cy={20} rx={90} ry={76} fill="#f0c19a" {...O} strokeWidth={8} />
    {[-48, -16, 16, 48].map((dx, i) => (
      <rect key={i} x={dx - 15} y={-60} width={30} height={70} rx={15} fill="#f0c19a" stroke={INK} strokeWidth={5} />
    ))}
  </g>
);

/** Little candle with a bite out of it. */
export const Candle: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -40 0 V -160 Q -20 -190 0 -170 Q 20 -150 40 -175 V 0 Z" fill="#f4ead5" {...O} strokeWidth={6} />
    <path d="M 0 -170 V -200" stroke={INK} strokeWidth={4} />
    <ellipse cx={0} cy={0} rx={70} ry={16} fill={BRASS} {...O} strokeWidth={5} />
  </g>
);

/** Police car lights wash. */
export const PoliceWash: React.FC<{ T: number; k?: number }> = ({ T, k = 1 }) => (
  <g>
    <rect width={W} height={H} fill="#ff2a2a" opacity={(Math.floor(T * 4) % 2 ? 0.16 : 0.02) * k} />
    <rect width={W} height={H} fill="#2a5aff" opacity={(Math.floor(T * 4) % 2 ? 0.02 : 0.16) * k} />
  </g>
);

import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { INK } from "../demo/Kid";
import { YELLOW, clamp, pop } from "../full/kit";
import { CUE, type CueName } from "./cues";

// Episode 4 helpers: scene-local cues, thought clouds (different from speech bubbles),
// whisper ripples, and the HOUR / THOUGHTS HEARD overlay.

export const useScene4 = (start: CueName) => {
  const f = useCurrentFrame();
  const c = (k: CueName) => CUE[k] - CUE[start];
  return { f, c };
};

export const fadeIn = (f: number, at: number, d = 12) => interpolate(f, [at, at + d], [0, 1], clamp);
export const fadeOut = (f: number, at: number, d = 12) => interpolate(f, [at, at + d], [1, 0], clamp);

export const TONES = {
  kind: { fill: "#f3ecff", text: "#3b2a6b", glow: "#b79cff" },
  dog: { fill: "#fff4d6", text: "#6b4a10", glow: YELLOW },
  sad: { fill: "#e3ecf7", text: "#2b3f5f", glow: "#7fa8d9" },
  dark: { fill: "#2a2440", text: "#f3ecff", glow: "#7a6aa8" },
  red: { fill: "#3a0f14", text: "#ff8a8a", glow: "#ff3b3b" },
  gold: { fill: "#fff8e0", text: "#7a4a00", glow: "#ffd23f" },
} as const;
export type Tone = keyof typeof TONES;

/** Cloud-shaped THOUGHT bubble (never a speech bubble): puffy outline, a trail of dots to the
 *  thinker's head, italic text typed in like a whisper, soft glow. SVG coords. */
export const Thought: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  text: string;
  start: number;
  end?: number;
  from?: [number, number];
  tone?: Tone;
  size?: number;
  type?: boolean; // typewriter reveal
  shake?: boolean;
}> = ({ x, y, w, h, text, start, end, from, tone = "kind", size = 46, type = true, shake = false }) => {
  const f = useCurrentFrame();
  if (f < start || (end !== undefined && f >= end + 8)) return null;
  const T = TONES[tone];
  const s = pop(f, start, 10) * (end !== undefined ? interpolate(f, [end, end + 8], [1, 0], clamp) : 1);
  const n = Math.max(8, Math.round((w + h) / 55));
  const puffs = Array.from({ length: n }).map((_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [x + Math.cos(a) * (w / 2 - 26), y + Math.sin(a) * (h / 2 - 22), 34 + ((i * 7) % 3) * 8] as const;
  });
  const lines = text.split("\n");
  const total = text.length;
  const shown = type ? Math.floor(interpolate(f, [start + 4, start + 4 + total * 0.6], [0, total], clamp)) : total;
  let used = 0;
  const jx = shake ? Math.sin(f * 2.3) * 4 : Math.sin(f / 14) * 3;
  const jy = shake ? Math.cos(f * 2.9) * 4 : Math.cos(f / 17) * 4;
  return (
    <g transform={`translate(${jx} ${jy}) translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}>
      <ellipse cx={x} cy={y} rx={w / 2 + 40} ry={h / 2 + 40} fill={T.glow} opacity={0.22 + Math.sin(f / 8) * 0.06} />
      {from &&
        [0.25, 0.5, 0.72].map((t, i) => (
          <circle key={i} cx={from[0] + (x - from[0]) * t * 0.85} cy={from[1] + (y + h / 2 - from[1]) * t} r={10 + i * 7} fill={T.fill} stroke={INK} strokeWidth={5} />
        ))}
      {puffs.map(([px, py, r], i) => (
        <circle key={`o${i}`} cx={px} cy={py} r={r} fill={T.fill} stroke={INK} strokeWidth={6} />
      ))}
      <ellipse cx={x} cy={y} rx={w / 2 - 20} ry={h / 2 - 16} fill={T.fill} />
      {puffs.map(([px, py, r], i) => (
        <circle key={`i${i}`} cx={px} cy={py} r={r - 6} fill={T.fill} />
      ))}
      {lines.map((ln, i) => {
        const vis = ln.slice(0, Math.max(0, shown - used));
        used += ln.length + 1;
        return (
          <text key={i} x={x} y={y + size * 0.36 + (i - (lines.length - 1) / 2) * size * 1.15} textAnchor="middle" fontFamily="Inter Display" fontStyle="italic" fontWeight={800} fontSize={size} fill={T.text}>
            {vis}
          </text>
        );
      })}
    </g>
  );
};

/** Whisper ripples coming off a head (sound-wave arcs) — shows "you hear it". */
export const Ripples: React.FC<{ x: number; y: number; start: number; color?: string; n?: number; s?: number }> = ({ x, y, start, color = "#b79cff", n = 3, s = 1 }) => {
  const f = useCurrentFrame();
  if (f < start) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({ length: n }).map((_, i) => {
        const t = ((f - start + i * 12) % 36) / 36;
        return <circle key={i} cx={0} cy={0} r={60 + t * 140} fill="none" stroke={color} strokeWidth={8 * (1 - t)} opacity={1 - t} />;
      })}
    </g>
  );
};

/** A small floating word for crowd chatter. */
export const Chatter: React.FC<{ words: string[]; start: number; seed?: number; x0?: number; x1?: number; y0?: number; y1?: number; size?: number; rate?: number; color?: string }> = ({
  words,
  start,
  seed = 1,
  x0 = 100,
  x1 = 1820,
  y0 = 120,
  y1 = 700,
  size = 34,
  rate = 6,
  color = "#3b2a6b",
}) => {
  const f = useCurrentFrame();
  if (f < start) return null;
  const items = [];
  const count = Math.min(60, Math.floor((f - start) / rate) + 1);
  for (let i = 0; i < count; i++) {
    const r1 = Math.abs(Math.sin((i + 1) * 12.9898 * seed) * 43758.5453) % 1;
    const r2 = Math.abs(Math.sin((i + 1) * 78.233 * seed) * 12345.678) % 1;
    const born = start + i * rate;
    const age = f - born;
    if (age > 70) continue;
    const op = interpolate(age, [0, 6, 50, 70], [0, 1, 1, 0], clamp);
    const w = words[i % words.length];
    const px = x0 + r1 * (x1 - x0);
    const py = y0 + r2 * (y1 - y0) - age * 0.6;
    items.push(
      <g key={i} opacity={op}>
        <rect x={px - w.length * size * 0.29 - 18} y={py - size * 0.95} width={w.length * size * 0.58 + 36} height={size * 1.4} rx={size * 0.7} fill="#f3ecff" stroke={INK} strokeWidth={4} />
        <text x={px} y={py} textAnchor="middle" fontFamily="Inter Display" fontStyle="italic" fontWeight={800} fontSize={size} fill={color}>
          {w}
        </text>
      </g>,
    );
  }
  return <g>{items}</g>;
};

/** Top-left HOUR clock + THOUGHTS HEARD counter (HTML overlay on the whole video). */
export const Hud: React.FC<{ hour: number; time: string; heard: number; red?: boolean; pulse?: number }> = ({ hour, time, heard, red = false, pulse = 0 }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div
      style={{
        position: "absolute",
        left: 40,
        top: 34,
        display: "flex",
        gap: 14,
        fontFamily: "Inter Display",
        fontWeight: 900,
        scale: String(1 + pulse * 0.12),
        transformOrigin: "left top",
      }}
    >
      <div style={{ background: red ? "#d43b3b" : "rgba(20,14,30,0.82)", color: "#fff", borderRadius: 18, padding: "10px 20px", border: `4px solid ${INK}`, fontSize: 34, lineHeight: 1.05 }}>
        <div style={{ fontSize: 18, letterSpacing: 3, opacity: 0.8 }}>HOUR</div>
        {String(hour).padStart(2, "0")} <span style={{ fontSize: 26, opacity: 0.85 }}>· {time}</span>
      </div>
      <div style={{ background: "rgba(20,14,30,0.82)", color: red ? "#ff8a8a" : YELLOW, borderRadius: 18, padding: "10px 20px", border: `4px solid ${INK}`, fontSize: 34, lineHeight: 1.05 }}>
        <div style={{ fontSize: 18, letterSpacing: 3, opacity: 0.8, color: "#fff" }}>THOUGHTS HEARD</div>
        {heard.toLocaleString("en-US")}
      </div>
    </div>
  </AbsoluteFill>
);

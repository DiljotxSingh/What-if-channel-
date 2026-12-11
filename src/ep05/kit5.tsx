import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { INK } from "../demo/Kid";
import { CUE, type CueName } from "./cues";
import { BACK, C, EASE, OUT, kf, sp } from "./motion";

// Episode 5 kit: scene-local cues, story-time maps (so actions can literally run backwards),
// the REWIND overlay, the rewind counter, ringing waves, text, and the street/bus/sketchbook props.

export const YEL = "#ffd23f";
export const RED = "#ff4f4f";
export const O = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const useScene5 = (start: CueName) => {
  const f = useCurrentFrame();
  const c = (k: CueName) => CUE[k] - CUE[start];
  return { f, c };
};

/** Piecewise-linear map from frame to "story time". Use it to run an action forwards, then backwards. */
export const tmap = (f: number, keys: [number, number][]) => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f1, t1] = keys[i];
    const [f0, t0] = keys[i - 1];
    if (f <= f1) return f1 === f0 ? t1 : t0 + ((t1 - t0) * (f - f0)) / (f1 - f0);
  }
  const [fl, tl] = keys[keys.length - 1];
  return tl + (f - fl); // keep running forwards after the last key
};

/** Fade/zoom a scene in over its first frames so cuts feel smooth (the previous scene runs underneath). */
export const SceneIn: React.FC<{ children: React.ReactNode; d?: number; from?: "zoom" | "left" | "right" | "fade" }> = ({ children, d = 10, from = "zoom" }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, d], [0, 1], { ...C, easing: OUT });
  const tr = from === "zoom" ? `scale(${1.06 - 0.06 * t})` : from === "left" ? `translateX(${(1 - t) * -140}px)` : from === "right" ? `translateX(${(1 - t) * 140}px)` : "none";
  return <AbsoluteFill style={{ opacity: t, transform: tr, filter: t < 1 ? `blur(${(1 - t) * 6}px)` : undefined }}>{children}</AbsoluteFill>;
};

/** Outlined SVG text that pops in (and out). */
export const Txt: React.FC<{
  text: string;
  x: number;
  y: number;
  at: number;
  out?: number;
  size?: number;
  color?: string;
  rot?: number;
  anchor?: "middle" | "start" | "end";
  wob?: boolean;
  italic?: boolean;
}> = ({ text, x, y, at, out, size = 90, color = "#fff", rot = 0, anchor = "middle", wob = false, italic = false }) => {
  const f = useCurrentFrame();
  if (f < at || (out !== undefined && f > out + 8)) return null;
  const pIn = interpolate(f, [at, at + 9], [0.2, 1], { ...C, easing: BACK });
  const pOut = out !== undefined ? interpolate(f, [out, out + 8], [1, 0], C) : 1;
  const r = rot + (wob ? Math.sin(f / 4) * 3 : Math.sin(f / 19) * 1.2);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${pIn * pOut})`}>
      {text.split("\n").map((ln, i, a) => (
        <text
          key={i}
          x={0}
          y={(i - (a.length - 1) / 2) * size * 1.05 + size * 0.35}
          textAnchor={anchor}
          fontFamily="Inter Display"
          fontWeight={900}
          fontStyle={italic ? "italic" : undefined}
          fontSize={size}
          fill={color}
          stroke={INK}
          strokeWidth={size * 0.16}
          paintOrder="stroke"
          strokeLinejoin="round"
        >
          {ln}
        </text>
      ))}
    </g>
  );
};

/** Speech bubble (rounded, with a tail) — spoken lines. */
export const Say: React.FC<{ text: string; x: number; y: number; at: number; out?: number; size?: number; tail?: [number, number]; w?: number }> = ({ text, x, y, at, out, size = 50, tail, w }) => {
  const f = useCurrentFrame();
  if (f < at || (out !== undefined && f > out + 8)) return null;
  const p = interpolate(f, [at, at + 8], [0.3, 1], { ...C, easing: BACK }) * (out !== undefined ? interpolate(f, [out, out + 8], [1, 0], C) : 1);
  const lines = text.split("\n");
  const bw = w ?? Math.max(...lines.map((l) => l.length)) * size * 0.56 + 70;
  const bh = lines.length * size * 1.2 + 50;
  const bob = Math.sin(f / 11) * 3;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${p})`}>
      {tail && <path d={`M -30 ${bh / 2 - 10} L ${tail[0] - x} ${tail[1] - y} L 30 ${bh / 2 - 10} Z`} fill="#fff" {...O} />}
      <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={36} fill="#fff" {...O} />
      {tail && <path d={`M -27 ${bh / 2 - 14} L 27 ${bh / 2 - 14}`} stroke="#fff" strokeWidth={10} />}
      {lines.map((ln, i) => (
        <text key={i} x={0} y={(i - (lines.length - 1) / 2) * size * 1.2 + size * 0.36} textAnchor="middle" fontFamily="Inter Display" fontWeight={800} fontSize={size} fill={INK}>
          {ln}
        </text>
      ))}
    </g>
  );
};

/** Concentric "ringing" arcs coming off a point (an ear, the air). k = intensity 0..2. */
export const Rings: React.FC<{ x: number; y: number; k?: number; color?: string; dir?: 1 | -1; full?: boolean }> = ({ x, y, k = 1, color = "#9fe8ff", dir = 1, full = false }) => {
  const f = useCurrentFrame();
  if (k <= 0) return null;
  return (
    <g>
      {[0, 1, 2, 3].map((i) => {
        const t = ((f * (0.9 + k * 0.5) + i * 12) % 48) / 48;
        const r = 20 + t * (60 + 80 * k);
        const op = (1 - t) * Math.min(1, k);
        return full ? (
          <circle key={i} cx={x} cy={y} r={r} fill="none" stroke={color} strokeWidth={6 + 4 * k} opacity={op} />
        ) : (
          <path key={i} d={`M ${x + dir * r * 0.25} ${y - r * 0.8} A ${r} ${r} 0 0 ${dir === -1 ? 0 : 1} ${x + dir * r * 0.25} ${y + r * 0.8}`} fill="none" stroke={color} strokeWidth={6 + 4 * k} strokeLinecap="round" opacity={op} />
        );
      })}
    </g>
  );
};

/**
 * REWIND overlay (HTML): VHS tint, scanlines, tear bands, ◀◀ and a timecode running backwards.
 * spans: [[startFrame, endFrame], ...] in the scene's local frames.
 */
export const RewindFX: React.FC<{ spans: [number, number][]; label?: string }> = ({ spans, label = "-10s" }) => {
  const f = useCurrentFrame();
  const span = spans.find(([a, b]) => f >= a - 3 && f <= b + 6);
  if (!span) return null;
  const [a, b] = span;
  const inK = interpolate(f, [a - 3, a + 2], [0, 1], C);
  const outK = interpolate(f, [b, b + 6], [1, 0], C);
  const k = Math.min(inK, outK);
  const prog = interpolate(f, [a, b], [0, 1], C);
  const secs = 10 - prog * 10;
  const flash = interpolate(f, [a - 3, a, a + 4], [0, 0.85, 0], C) + interpolate(f, [b, b + 2, b + 6], [0, 0.6, 0], C);
  const bands = [0, 1, 2].map((i) => ((f * (17 + i * 7) + i * 333) % 1180) - 50);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: `rgba(40,120,200,${0.18 * k})`, mixBlendMode: "screen" }} />
      <AbsoluteFill style={{ opacity: 0.35 * k, background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.5) 0px, rgba(0,0,0,0.5) 2px, transparent 2px, transparent 6px)" }} />
      {bands.map((y, i) => (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: y, height: 14 + i * 10, background: "rgba(255,255,255,0.22)", opacity: k, transform: `translateX(${Math.sin(f * 3 + i) * 30}px)` }} />
      ))}
      <div style={{ position: "absolute", left: 70, top: 56, opacity: k, fontFamily: "JetBrains Mono", fontWeight: 800, fontSize: 64, color: "#fff", textShadow: "0 0 12px #6cf, 4px 4px 0 #000" }}>
        ◀◀ REWIND
      </div>
      <div style={{ position: "absolute", left: 74, top: 140, opacity: k, fontFamily: "JetBrains Mono", fontWeight: 700, fontSize: 44, color: "#bff3ff", textShadow: "3px 3px 0 #000" }}>
        {label === "-10s" ? `00:00:${secs.toFixed(1).padStart(4, "0")}` : label}
      </div>
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </AbsoluteFill>
  );
};

/** Rewind counter in the top-right corner. keys: [[frame, value], ...]; it rolls between keys. */
export const Counter: React.FC<{ keys: [number, number][]; showMax?: number; red?: number; label?: string }> = ({ keys, showMax, red = 0, label = "REWINDS" }) => {
  const f = useCurrentFrame();
  let v = keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f1, v1] = keys[i];
    const [f0, v0] = keys[i - 1];
    if (f >= f1) v = v1;
    else if (f >= f0) {
      v = Math.round(interpolate(f, [f0, f1], [v0, v1], { ...C, easing: EASE }));
      break;
    }
  }
  // pop when the number changes
  let last = 0;
  for (let i = 0; i < keys.length; i++) if (f >= keys[i][0]) last = keys[i][0];
  const pop = 1 + 0.25 * Math.exp(-(f - last) / 5) * (f >= last ? 1 : 0);
  const maxIn = showMax !== undefined ? sp(f, showMax, 10) : 0;
  const col = red > 0 ? `rgb(255,${Math.round(210 - 130 * red)},${Math.round(63 - 20 * red)})` : YEL;
  return (
    <div style={{ position: "absolute", right: 54, top: 40, display: "flex", alignItems: "center", gap: 18, background: "rgba(20,14,10,0.72)", border: `5px solid ${INK}`, borderRadius: 26, padding: "10px 26px", boxShadow: "0 6px 0 rgba(0,0,0,0.35)" }}>
      <div style={{ fontFamily: "Inter Display", fontWeight: 900, fontSize: 30, color: "#fff", letterSpacing: 2 }}>◀◀ {label}</div>
      <div style={{ fontFamily: "Inter Display", fontWeight: 900, fontSize: 64, color: col, transform: `scale(${pop})`, minWidth: 70, textAlign: "center", WebkitTextStroke: `3px ${INK}`, paintOrder: "stroke fill" }}>{v}</div>
      {maxIn > 0.01 && (
        <div style={{ fontFamily: "Inter Display", fontWeight: 900, fontSize: 52, color: "#fff", opacity: maxIn, transform: `scale(${maxIn})`, WebkitTextStroke: `3px ${INK}`, paintOrder: "stroke fill" }}>/ 1000</div>
      )}
    </div>
  );
};

/** Time card: "3 DAYS EARLIER" with a clock spinning backwards. */
export const TimeCard: React.FC<{ text: string; at?: number }> = ({ text, at = 0 }) => {
  const f = useCurrentFrame() - at;
  const p = sp(f, 0, 11);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #2b3a66 0%, #0d1020 75%)" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <g transform={`translate(960 430) scale(${0.6 + 0.4 * p})`}>
          <circle r={190} fill="#f4f1ea" {...O} strokeWidth={12} />
          {Array.from({ length: 12 }).map((_, i) => (
            <path key={i} d={`M 0 -165 V -140`} stroke={INK} strokeWidth={10} transform={`rotate(${i * 30})`} />
          ))}
          <path d="M 0 0 V -120" stroke={INK} strokeWidth={14} strokeLinecap="round" transform={`rotate(${-f * 24})`} />
          <path d="M 0 0 V -80" stroke={RED} strokeWidth={14} strokeLinecap="round" transform={`rotate(${-f * 4})`} />
          <circle r={14} fill={INK} />
          <path d="M -250 -40 a 250 250 0 0 1 120 -190" fill="none" stroke="#9fe8ff" strokeWidth={14} strokeLinecap="round" opacity={0.8} />
          <path d="M -150 -245 l 26 -6 l -14 26 z" fill="#9fe8ff" />
        </g>
        <Txt text={text} x={960} y={790} at={4} size={120} color={YEL} />
      </svg>
    </AbsoluteFill>
  );
};

// ───────────── props ─────────────

/** Red city bus, side view, facing right. Wheels spin with distance travelled (pass x). */
export const CityBus: React.FC<{ x: number; y: number; s?: number; lights?: boolean; flip?: boolean }> = ({ x, y, s = 1, lights = true, flip = false }) => {
  const f = useCurrentFrame();
  const wheel = (x / (2 * Math.PI * 62)) * 360;
  return (
    <g transform={`translate(${x} ${y + Math.sin(f * 1.1) * 1.5}) scale(${flip ? -s : s} ${s})`}>
      <rect x={-560} y={-420} width={1120} height={380} rx={46} fill="#d9382e" {...O} />
      <rect x={-560} y={-140} width={1120} height={40} fill="#a82a22" />
      <rect x={-540} y={-410} width={1080} height={40} rx={20} fill="#e8564b" />
      {[-500, -350, -200, -50, 100].map((wx) => (
        <rect key={wx} x={wx} y={-360} width={130} height={150} rx={14} fill="#bfe4f2" {...O} />
      ))}
      <rect x={260} y={-360} width={150} height={300} rx={10} fill="#2b2d36" {...O} />
      <rect x={266} y={-354} width={66} height={288} fill="#bfe4f2" />
      <rect x={338} y={-354} width={66} height={288} fill="#bfe4f2" />
      <path d="M 430 -400 H 520 Q 556 -400 556 -360 V -200 H 430 Z" fill="#bfe4f2" {...O} />
      <rect x={-200} y={-200} width={300} height={44} rx={8} fill="#f4f1ea" {...O} strokeWidth={4} />
      <text x={-50} y={-168} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={30} fill={INK}>
        ROUTE 10
      </text>
      {lights && <ellipse cx={546} cy={-110} rx={18} ry={26} fill="#fff6c8" {...O} strokeWidth={4} />}
      {[-330, 330].map((wx) => (
        <g key={wx} transform={`translate(${wx} -40) rotate(${wheel})`}>
          <circle r={62} fill="#2b2d36" {...O} />
          <circle r={26} fill="#aeb7c2" {...O} />
          <path d="M -24 0 H 24 M 0 -24 V 24" stroke={INK} strokeWidth={5} />
        </g>
      ))}
    </g>
  );
};

/** Street: sky, buildings, sidewalk (top), road with a crosswalk, far sidewalk. Road from y=700 to 960. */
export const Street: React.FC<{ tint?: number; day?: boolean }> = ({ tint = 0, day = true }) => (
  <g>
    <defs>
      <linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={day ? "#8fd0f0" : "#1d2a4a"} />
        <stop offset="100%" stopColor={day ? "#d8f0fb" : "#3a4a70"} />
      </linearGradient>
    </defs>
    <rect x={-1600} y={-600} width={5200} height={1300} fill="url(#st-sky)" />
    {[
      [-1500, 420, 300, "#b8d0a8"], [-1200, 520, 300, "#e0b0c8"], [-900, 360, 300, "#c8c0e8"], [-600, 480, 300, "#f0d0a0"],
      [-300, 380, 300, "#e9c8a0"], [10, 470, 280, "#c9a0e0"], [300, 340, 320, "#a8d0b8"], [630, 520, 260, "#f0b8a0"], [900, 420, 320, "#b8c8e8"], [1230, 560, 280, "#e8d8a0"], [1520, 400, 300, "#d0a8b8"], [1830, 500, 300, "#a8c8d8"], [2130, 440, 300, "#e8c0a0"], [2430, 540, 300, "#b0d8c8"],
    ].map(([bx, bh, bw, col], i) => (
      <g key={i}>
        <rect x={bx as number} y={560 - (bh as number)} width={bw as number} height={bh as number} fill={col as string} {...O} />
        {Array.from({ length: Math.floor((bh as number) / 110) }).map((_, r) =>
          [0, 1].map((cc) => <rect key={`${r}${cc}`} x={(bx as number) + 40 + cc * ((bw as number) / 2)} y={560 - (bh as number) + 40 + r * 110} width={70} height={64} rx={6} fill="#fff8e0" {...O} strokeWidth={4} />),
        )}
      </g>
    ))}
    <rect x={-1600} y={560} width={5200} height={140} fill="#cfc8bc" {...O} />
    {Array.from({ length: 29 }).map((_, i) => (
      <path key={i} d={`M ${-1600 + i * 180} 560 L ${-1630 + i * 180} 700`} stroke="rgba(0,0,0,0.12)" strokeWidth={4} />
    ))}
    <rect x={-1600} y={700} width={5200} height={260} fill="#4a4d57" {...O} />
    {Array.from({ length: 26 }).map((_, i) => (
      <rect key={i} x={-1580 + i * 200} y={824} width={110} height={14} rx={6} fill="#e8e2d0" />
    ))}
    {Array.from({ length: 7 }).map((_, i) => (
      <rect key={`z${i}`} x={1280} y={712 + i * 36} width={220} height={20} fill="#f4f1ea" />
    ))}
    <rect x={-1600} y={960} width={5200} height={500} fill="#cfc8bc" {...O} />
    {tint > 0 && <rect x={-1600} y={-600} width={5200} height={2100} fill="#ff2a2a" opacity={tint * 0.25} />}
  </g>
);

/** Bus-stop shelter. Origin = bottom centre (on the sidewalk). */
export const BusStop: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-420} y={-560} width={840} height={40} rx={12} fill="#2f8f6f" {...O} />
    <rect x={-400} y={-520} width={20} height={520} fill="#3a3d45" {...O} />
    <rect x={380} y={-520} width={20} height={520} fill="#3a3d45" {...O} />
    <rect x={-380} y={-500} width={760} height={330} fill="rgba(190,230,245,0.35)" {...O} strokeWidth={4} />
    <rect x={-320} y={-200} width={640} height={26} rx={8} fill="#a0683f" {...O} />
    <rect x={-300} y={-174} width={16} height={174} fill="#3a3d45" />
    <rect x={284} y={-174} width={16} height={174} fill="#3a3d45" />
    <g transform="translate(470 0)">
      <rect x={-8} y={-640} width={16} height={640} fill="#3a3d45" {...O} />
      <circle cx={0} cy={-680} r={58} fill="#2f8f6f" {...O} />
      <text x={0} y={-664} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={50} fill="#fff">
        10
      </text>
    </g>
  </g>
);

/** Football, rotating. */
export const Ball: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <circle r={46} fill="#fff" {...O} />
    <path d="M 0 -16 L 15 -5 L 9 13 L -9 13 L -15 -5 Z" fill={INK} />
    {[0, 72, 144, 216, 288].map((a) => (
      <path key={a} d="M 0 -16 L 0 -44" stroke={INK} strokeWidth={4} transform={`rotate(${a})`} />
    ))}
  </g>
);

/** Closed or open sketchbook. page: 0 = cover, otherwise which spread. flip 0..1 animates a page turning. */
export const Sketchbook: React.FC<{ x: number; y: number; s?: number; rot?: number; open?: number; children?: React.ReactNode; right?: React.ReactNode; flip?: number }> = ({ x, y, s = 1, rot = 0, open = 1, children, right, flip = 0 }) => {
  const w = 300;
  const h = 380;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {open < 0.5 ? (
        <g>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill="#2f5f9f" {...O} />
          <rect x={-w / 2 + 30} y={-60} width={w - 60} height={70} rx={8} fill="#f4f1ea" {...O} strokeWidth={4} />
          {Array.from({ length: 9 }).map((_, i) => (
            <circle key={i} cx={-w / 2 + 12} cy={-h / 2 + 30 + i * 40} r={8} fill="none" stroke={INK} strokeWidth={4} />
          ))}
        </g>
      ) : (
        <g>
          <rect x={-w} y={-h / 2} width={w} height={h} rx={10} fill="#fffdf6" {...O} />
          <rect x={0} y={-h / 2} width={w} height={h} rx={10} fill="#fffdf6" {...O} />
          <g transform={`translate(${-w / 2} 0)`}>{children}</g>
          <g transform={`translate(${w / 2} 0)`}>{right}</g>
          {flip > 0 && flip < 1 && (
            <path d={`M 0 ${-h / 2} L ${w * Math.cos(flip * Math.PI)} ${-h / 2 - 20 * Math.sin(flip * Math.PI)} L ${w * Math.cos(flip * Math.PI)} ${h / 2 - 20 * Math.sin(flip * Math.PI)} L 0 ${h / 2} Z`} fill="#f4efe0" {...O} />
          )}
          {Array.from({ length: 9 }).map((_, i) => (
            <circle key={i} cx={0} cy={-h / 2 + 30 + i * 40} r={9} fill="none" stroke={INK} strokeWidth={4} />
          ))}
        </g>
      )}
    </g>
  );
};

/** A pencil (tip at origin's right). */
export const Pencil: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={-9} width={110} height={18} fill={YEL} stroke={INK} strokeWidth={4} />
    <rect x={-84} y={-9} width={16} height={18} fill="#e07aa0" stroke={INK} strokeWidth={4} />
    <path d="M 40 -9 L 66 0 L 40 9 Z" fill="#e9c8a0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 58 -3 L 66 0 L 58 3 Z" fill={INK} />
  </g>
);

/** Kitchen backdrop with a window, cabinets and an oven clock that shows `clock`. */
export const Kitchen: React.FC<{ clock: string }> = ({ clock }) => (
  <g>
    <rect x={-400} y={-400} width={2720} height={1240} fill="#f3e3c4" />
    <rect x={-400} y={820} width={2720} height={500} fill="#c98a5a" {...O} />
    {[-300, 0, 300, 600].map((dx) => (
      <path key={dx} d={`M ${dx} 820 L ${dx - 200} 1300`} stroke="rgba(0,0,0,0.1)" strokeWidth={5} />
    ))}
    <rect x={120} y={120} width={420} height={330} rx={10} fill="#bfe8f7" {...O} strokeWidth={8} />
    <path d="M 330 120 V 450 M 120 285 H 540" stroke="#f4f1ea" strokeWidth={14} />
    <circle cx={460} cy={190} r={40} fill="#ffe27a" />
    <rect x={1200} y={60} width={800} height={240} rx={10} fill="#7fb8a8" {...O} />
    {[1200, 1400, 1600, 1800].map((cx) => (
      <g key={cx}>
        <rect x={cx + 10} y={70} width={180} height={220} rx={8} fill="#8fc8b8" {...O} strokeWidth={4} />
        <circle cx={cx + 160} cy={180} r={8} fill={INK} />
      </g>
    ))}
    <rect x={1240} y={500} width={420} height={320} rx={10} fill="#e8e2d6" {...O} />
    <rect x={1290} y={600} width={320} height={180} rx={10} fill="#2b2d36" {...O} />
    <rect x={1360} y={520} width={180} height={56} rx={8} fill="#14161c" {...O} strokeWidth={4} />
    <text x={1450} y={560} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={38} fill="#7cf29a">
      {clock}
    </text>
  </g>
);

/** Classroom: board with writing, back wall. */
export const Classroom: React.FC<{ board?: string }> = ({ board = "CAPITALS 🌏" }) => (
  <g>
    <rect x={-400} y={-400} width={2720} height={1240} fill="#e9dcc0" />
    <rect x={-400} y={560} width={2720} height={260} fill="#d6c5a2" />
    <rect x={-400} y={820} width={2720} height={500} fill="#b9895c" {...O} />
    <rect x={200} y={90} width={1100} height={430} rx={14} fill="#2f5b4a" stroke="#8a5a3a" strokeWidth={22} />
    <text x={750} y={200} textAnchor="middle" fontFamily="Inter Display" fontWeight={800} fontSize={64} fill="#f4f1ea" opacity={0.92}>
      {board}
    </text>
    <path d="M 420 300 q 60 -40 130 0 t 130 0 M 820 330 q 50 -30 100 0" stroke="#f4f1ea" strokeWidth={6} fill="none" opacity={0.6} />
    <rect x={1500} y={120} width={360} height={250} rx={10} fill="#bfe8f7" {...O} strokeWidth={8} />
    <circle cx={1680} cy={60} r={0} />
  </g>
);

/** Small student seen from behind/side at a desk row (simple head + shoulders), bobbing when laughing. */
export const Student: React.FC<{ x: number; y: number; hair: string; shirt: string; laugh?: number; s?: number }> = ({ x, y, hair, shirt, laugh = 0, s = 1 }) => {
  const f = useCurrentFrame();
  const b = laugh * Math.abs(Math.sin(f * 0.9 + x)) * -16;
  return (
    <g transform={`translate(${x} ${y + b}) scale(${s})`}>
      <path d="M -90 0 Q -90 -110 0 -110 Q 90 -110 90 0 Z" fill={shirt} {...O} />
      <circle cx={0} cy={-170} r={72} fill="#c98d62" {...O} />
      <path d="M -74 -170 C -80 -260, 80 -260, 74 -170 Q 0 -220 -74 -170 Z" fill={hair} {...O} />
    </g>
  );
};

/** Wooden school desk (front view), top at y. */
export const SchoolDesk: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 420 }) => (
  <g>
    <rect x={x - w / 2} y={y} width={w} height={36} rx={8} fill="#c99a6a" {...O} />
    <rect x={x - w / 2 + 20} y={y + 36} width={22} height={180} fill="#8a8f9a" {...O} />
    <rect x={x + w / 2 - 42} y={y + 36} width={22} height={180} fill="#8a8f9a" {...O} />
  </g>
);

/** Cafeteria chair (side). */
export const Chair: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={-170} width={140} height={22} rx={6} fill="#e5533d" {...O} />
    <rect x={50} y={-330} width={22} height={170} rx={6} fill="#e5533d" {...O} />
    <path d="M -60 -148 L -70 0 M 60 -148 L 70 0" stroke={INK} strokeWidth={12} />
    <path d="M -60 -148 L -70 0 M 60 -148 L 70 0" stroke="#8a8f9a" strokeWidth={6} />
  </g>
);

/** Goal: posts + net. Origin = bottom centre. */
export const Goal: React.FC<{ x: number; y: number; w?: number; h?: number; bulge?: number; bulgeX?: number }> = ({ x, y, w = 1300, h = 520, bulge = 0, bulgeX = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} fill="rgba(255,255,255,0.12)" />
    {Array.from({ length: 22 }).map((_, i) => {
      const gx = -w / 2 + (i * w) / 21;
      const d = bulge * 40 * Math.exp(-(((gx - bulgeX) / 200) ** 2));
      return <path key={`v${i}`} d={`M ${gx} ${-h} Q ${gx} ${-h / 2 - d} ${gx} 0`} stroke="rgba(255,255,255,0.55)" strokeWidth={3} fill="none" />;
    })}
    {Array.from({ length: 10 }).map((_, i) => (
      <path key={`h${i}`} d={`M ${-w / 2} ${-h + (i * h) / 9} H ${w / 2}`} stroke="rgba(255,255,255,0.55)" strokeWidth={3} />
    ))}
    <path d={`M ${-w / 2} 0 V ${-h} H ${w / 2} V 0`} fill="none" stroke={INK} strokeWidth={34} strokeLinejoin="round" />
    <path d={`M ${-w / 2} 0 V ${-h} H ${w / 2} V 0`} fill="none" stroke="#f4f1ea" strokeWidth={22} strokeLinejoin="round" />
  </g>
);

/** Pitch background with crowd. */
export const Pitch: React.FC<{ chant?: number }> = ({ chant = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-400} width={2720} height={800} fill="#8fd0f0" />
      <rect x={-400} y={180} width={2720} height={260} fill="#5a6a8a" {...O} />
      {Array.from({ length: 46 }).map((_, i) => {
        const cx = -360 + i * 60;
        const row = i % 2;
        const jump = chant * Math.max(0, Math.sin(f * 0.5 + i * 0.7)) * -22;
        const col = ["#e5533d", "#f2b33d", "#4f9abf", "#e07aa0", "#7fbf6a"][i % 5];
        return (
          <g key={i} transform={`translate(${cx} ${300 + row * 70 + jump})`}>
            <circle r={24} fill="#c98d62" stroke={INK} strokeWidth={4} />
            <rect x={-26} y={22} width={52} height={50} rx={14} fill={col} stroke={INK} strokeWidth={4} />
            {chant > 0.3 && <path d={`M -24 30 L -40 ${-10 + jump * 0.5} M 24 30 L 40 ${-10 + jump * 0.5}`} stroke={INK} strokeWidth={8} strokeLinecap="round" />}
          </g>
        );
      })}
      <rect x={-400} y={440} width={2720} height={900} fill="#4f9a4a" {...O} />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={-400 + i * 340} y={440} width={170} height={900} fill="#5aa855" />
      ))}
      <path d="M -400 1000 H 2320" stroke="#f4f1ea" strokeWidth={10} />
    </g>
  );
};

/** Big rounded info panel. */
export const Panel: React.FC<{ x: number; y: number; w: number; h: number; p: number; color?: string; children?: React.ReactNode }> = ({ x, y, w, h, p, color = "#fff8ea", children }) => {
  if (p <= 0.001) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} rx={34} fill="rgba(0,0,0,0.28)" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill={color} {...O} strokeWidth={8} />
      {children}
    </g>
  );
};

/** Heart icon that beats. */
export const BeatHeart: React.FC<{ x: number; y: number; s?: number; bpm?: number }> = ({ x, y, s = 1, bpm = 72 }) => {
  const f = useCurrentFrame();
  const ph = ((f / 30) * (bpm / 60)) % 1;
  const k = 1 + 0.18 * Math.exp(-ph * 9);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * k})`}>
      <path d="M 0 60 C -120 -20, -80 -120, 0 -60 C 80 -120, 120 -20, 0 60 Z" fill="#ff4f6d" {...O} strokeWidth={8} />
      <ellipse cx={-38} cy={-52} rx={16} ry={10} fill="#fff" opacity={0.6} />
    </g>
  );
};

/** Earth with a light beam orbiting it `laps` times over [a,b]. */
export const EarthLight: React.FC<{ x: number; y: number; r?: number; a: number; b: number }> = ({ x, y, r = 170, a, b }) => {
  const f = useCurrentFrame();
  const ang = interpolate(f, [a, b], [0, 75 * 360], C) / 25; // visual: fast whirl (not literal)
  const pts = Array.from({ length: 14 }).map((_, i) => {
    const t = ((ang - i * 9) * Math.PI) / 180;
    return [x + Math.cos(t) * (r + 40), y + Math.sin(t) * (r + 40) * 0.45, 1 - i / 14] as const;
  });
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#3f8fd0" {...O} strokeWidth={8} />
      <path d={`M ${x - r * 0.6} ${y - r * 0.3} q 60 -60 120 -10 q 30 40 -20 70 q -60 20 -100 -60 Z M ${x + r * 0.2} ${y + r * 0.2} q 50 -30 90 10 q 10 50 -50 60 q -50 -10 -40 -70 Z`} fill="#6fbf6a" {...O} strokeWidth={5} />
      {pts.map(([px, py, k], i) => (
        <circle key={i} cx={px} cy={py} r={4 + 18 * k} fill="#fff8b0" opacity={k} />
      ))}
    </g>
  );
};

/** Frequency bars (human vs dog hearing). */
export const FreqBars: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => {
  const hu = interpolate(p, [0, 0.5], [0, 1], { ...C, easing: OUT });
  const dg = interpolate(p, [0.3, 1], [0, 1], { ...C, easing: OUT });
  return (
    <g transform={`translate(${x} ${y})`}>
      <text x={-40} y={-50} textAnchor="end" fontFamily="Inter Display" fontWeight={900} fontSize={54} fill={INK}>YOU</text>
      <rect x={0} y={-100} width={360 * hu} height={80} rx={14} fill="#4f9abf" {...O} />
      <text x={360 * hu + 20} y={-42} fontFamily="Inter Display" fontWeight={900} fontSize={46} fill={INK} opacity={hu}>20 kHz</text>
      <text x={-40} y={110} textAnchor="end" fontFamily="Inter Display" fontWeight={900} fontSize={54} fill={INK}>DOG</text>
      <rect x={0} y={60} width={810 * dg} height={80} rx={14} fill="#f2b33d" {...O} />
      <text x={810 * dg + 20} y={118} fontFamily="Inter Display" fontWeight={900} fontSize={46} fill={INK} opacity={dg}>45 kHz</text>
    </g>
  );
};

/** Hand shapes for rock / paper / scissors. */
export const RPSHand: React.FC<{ x: number; y: number; kind: "rock" | "paper" | "scissors"; s?: number; flip?: boolean; skin?: string }> = ({ x, y, kind, s = 1, flip = false, skin = "#c98d62" }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {kind === "rock" && <circle r={60} fill={skin} {...O} />}
    {kind === "rock" && <path d="M -30 -30 q 10 -10 20 0 M 0 -34 q 10 -10 20 0 M 28 -28 q 8 -8 16 2" stroke={INK} strokeWidth={5} fill="none" />}
    {kind === "paper" && (
      <g>
        {[-48, -16, 16, 46].map((fx, i) => (
          <rect key={i} x={fx - 14} y={-130 + Math.abs(i - 1.5) * 12} width={28} height={110} rx={14} fill={skin} {...O} />
        ))}
        <rect x={-62} y={-50} width={124} height={100} rx={40} fill={skin} {...O} />
        <rect x={-100} y={-20} width={70} height={28} rx={14} fill={skin} {...O} transform="rotate(-30 -60 0)" />
      </g>
    )}
    {kind === "scissors" && (
      <g>
        <rect x={-34} y={-150} width={28} height={130} rx={14} fill={skin} {...O} transform="rotate(-14 -20 -30)" />
        <rect x={6} y={-150} width={28} height={130} rx={14} fill={skin} {...O} transform="rotate(14 20 -30)" />
        <circle r={56} fill={skin} {...O} />
      </g>
    )}
  </g>
);

/** TV showing lottery balls that pop out one by one. */
export const LottoTV: React.FC<{ x: number; y: number; s?: number; shown: number; nums?: number[] }> = ({ x, y, s = 1, shown, nums = [7, 19, 23] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-330} y={-420} width={660} height={400} rx={24} fill="#2b2d36" {...O} />
    <rect x={-300} y={-390} width={600} height={340} rx={10} fill="#3a2a7a" />
    <text x={0} y={-320} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={48} fill={YEL}>LOTTO DRAW</text>
    {nums.map((n, i) => {
      const p = Math.max(0, Math.min(1, shown - i));
      if (p <= 0) return null;
      return (
        <g key={n} transform={`translate(${-180 + i * 180} -170) scale(${0.3 + 0.7 * p})`}>
          <circle r={70} fill={["#e5533d", "#f2b33d", "#4f9abf"][i]} {...O} />
          <circle r={42} fill="#fff" />
          <text y={18} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={52} fill={INK}>{n}</text>
        </g>
      );
    })}
    <rect x={-60} y={-20} width={120} height={60} fill="#3a3d45" {...O} />
  </g>
);

/** Shadowy stranger silhouette (the other rewinder). */
export const Shadow: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={-575} rx={140} ry={140} fill="#14101c" />
    <path d="M -130 -420 Q 0 -460 130 -420 L 170 0 H -170 Z" fill="#14101c" />
    <circle cx={-44} cy={-580} r={10} fill="#9fe8ff" />
    <circle cx={44} cy={-580} r={10} fill="#9fe8ff" />
  </g>
);

export { kf, EASE, OUT, BACK, C, sp };

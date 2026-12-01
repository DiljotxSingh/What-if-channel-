import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { INK } from "../demo/Kid";

export { INK };

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const out = Easing.bezier(0.16, 1, 0.3, 1);
export const inOut = Easing.bezier(0.45, 0, 0.55, 1);
export const lerp = (f: number, i: [number, number], o: [number, number], e: (t: number) => number = out) =>
  i[1] <= i[0] ? (f >= i[1] ? o[1] : o[0]) : interpolate(f, i, o, { ...clamp, easing: e });
/** 0 -> 1 with overshoot */
export const pop = (f: number, start: number, dur = 9) =>
  interpolate(f, [start, start + dur], [0, 1], { ...clamp, easing: Easing.bezier(0.34, 1.7, 0.64, 1) });
/** decaying wobble, e.g. for impacts */
export const wobble = (f: number, start: number, amp = 1, speed = 0.7, decay = 10) =>
  f < start ? 0 : Math.sin((f - start) * speed) * amp * Math.exp(-(f - start) / decay);

export const YELLOW = "#ffd23f";
export const RED = "#ff4f4f";

/** Bold outlined headline word(s) that pop in. */
export const BigText: React.FC<{
  text: string;
  x: number;
  y: number;
  appear: number;
  exit?: number;
  size?: number;
  color?: string;
  rot?: number;
  shake?: boolean;
}> = ({ text, x, y, appear, exit, size = 140, color = "#ffffff", rot = 0, shake = false }) => {
  const f = useCurrentFrame();
  if (f < appear || (exit !== undefined && f >= exit)) return null;
  const p = interpolate(f, [appear, appear + 9], [0.2, 1], { ...clamp, easing: Easing.bezier(0.34, 1.7, 0.64, 1) });
  const jx = shake ? Math.sin(f * 2.7) * 4 : 0;
  const jy = shake ? Math.cos(f * 3.1) * 3 : 0;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: `calc(-50% + ${jx}px) calc(-50% + ${jy}px)`,
        scale: String(p),
        rotate: `${rot}deg`,
        fontFamily: "Inter Display",
        fontWeight: 900,
        fontSize: size,
        lineHeight: 1,
        letterSpacing: -2,
        color,
        WebkitTextStroke: `${Math.round(size * 0.1)}px ${INK}`,
        paintOrder: "stroke fill",
        textShadow: `0 ${Math.round(size * 0.07)}px 0 ${INK}`,
        whiteSpace: "nowrap",
        textAlign: "center",
      }}
    >
      {text}
    </div>
  );
};

/** SVG stage with a camera: zoom `s` centred on (cx, cy), optional shake. */
export const Stage: React.FC<{ s?: number; cx?: number; cy?: number; children: React.ReactNode }> = ({
  s = 1,
  cx = 960,
  cy = 540,
  children,
}) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
    <g transform={`translate(960 540) scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>
  </svg>
);

export const Vignette: React.FC<{ strength?: number; color?: string }> = ({ strength = 0.5, color = "10,5,2" }) => (
  <AbsoluteFill
    style={{ background: `radial-gradient(ellipse at center, transparent 50%, rgba(${color},${strength}) 100%)`, pointerEvents: "none" }}
  />
);

export const Heart: React.FC<{ x: number; y: number; start: number; s?: number }> = ({ x, y, start, s = 1 }) => {
  const f = useCurrentFrame();
  if (f < start || f > start + 45) return null;
  const t = f - start;
  return (
    <g transform={`translate(${x + Math.sin(t / 5) * 12} ${y - t * 4}) scale(${s * lerp(t, [0, 8], [0.3, 1])})`} opacity={lerp(t, [30, 45], [1, 0])}>
      <path d="M 0 30 C -60 -10, -40 -60, 0 -30 C 40 -60, 60 -10, 0 30 Z" fill="#ff4f6d" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <ellipse cx={-18} cy={-26} rx={8} ry={5} fill="#fff" opacity={0.7} />
    </g>
  );
};

/** Radial light glow (lamps, sconces). */
export const Glow: React.FC<{ id: string; x: number; y: number; r: number; color?: string; opacity?: number }> = ({
  id,
  x,
  y,
  r,
  color = "#ffd27a",
  opacity = 0.7,
}) => (
  <>
    <defs>
      <radialGradient id={id}>
        <stop offset="0%" stopColor={color} stopOpacity={opacity} />
        <stop offset="100%" stopColor={color} stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
  </>
);

/** Speech/thought bubble with text, SVG coords. */
export const Bubble: React.FC<{ x: number; y: number; w: number; h: number; text: string; start: number; tail?: "left" | "right"; size?: number; thought?: boolean }> = ({
  x,
  y,
  w,
  h,
  text,
  start,
  tail = "left",
  size = 44,
  thought = false,
}) => {
  const f = useCurrentFrame();
  if (f < start) return null;
  const s = pop(f, start);
  const tx = tail === "left" ? x - w / 2 + 60 : x + w / 2 - 60;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}>
      {thought ? (
        <>
          <circle cx={tx} cy={y + h / 2 + 30} r={16} fill="#fff" stroke={INK} strokeWidth={5} />
          <circle cx={tx - (tail === "left" ? 24 : -24)} cy={y + h / 2 + 62} r={9} fill="#fff" stroke={INK} strokeWidth={5} />
        </>
      ) : (
        <path d={`M ${tx - 20} ${y + h / 2 - 4} L ${tx + (tail === "left" ? -40 : 40)} ${y + h / 2 + 50} L ${tx + 24} ${y + h / 2 - 4} Z`} fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      )}
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2.4} fill="#fff" stroke={INK} strokeWidth={6} />
      <rect x={tx - 18} y={y + h / 2 - 10} width={40} height={12} fill="#fff" />
      <text x={x} y={y + size * 0.36} textAnchor="middle" fontFamily="Inter Display" fontWeight={800} fontSize={size} fill={INK}>
        {text}
      </text>
    </g>
  );
};

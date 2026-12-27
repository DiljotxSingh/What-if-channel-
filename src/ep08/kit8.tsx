import { AbsoluteFill, interpolate } from "remotion";
import { INK } from "../demo/Kid";
import { useT } from "../full/time";
import { BACK, C, EASE, OUT, kf } from "../ep05/motion";
import { O, RED, YEL } from "../ep05/kit5";
import { CUE, type CueName } from "./cues";

// Episode 8 kit: "You just did time travel... or did you?"
// Sets (2019 bedroom, washroom with the chipped mirror, suburb in a storm, spaceship, 2026 room),
// first-person (POV) eyelids and arms, and the object props the narrator talks about.
// All timing is in 30 fps units (useT), so it renders smoothly at 60 fps.

export { O, RED, YEL };
export const CYAN = "#7ee8ff";
export const ROCK_GLOW = "#a66bff";

export const useScene8 = (start: CueName) => {
  const f = useT();
  const c = (k: CueName) => CUE[k] - CUE[start];
  return { f, c };
};

export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** 0→1 between two frames (eased). */
export const ramp = (f: number, a: number, b: number, e = EASE) => interpolate(f, [a, b], [0, 1], { ...C, easing: e });

// ───────────── grading ─────────────

/** Cinematic finish on top of every scene: vignette, soft light, fine animated film grain. */
export const Grade: React.FC<{ tint?: string; vig?: number; grain?: number; warm?: number }> = ({ tint, vig = 0.55, grain = 0.06, warm = 0 }) => {
  const f = Math.floor(useT());
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {tint && <AbsoluteFill style={{ background: tint, mixBlendMode: "multiply" }} />}
      {warm > 0 && <AbsoluteFill style={{ background: "radial-gradient(circle at 30% 20%, rgba(255,210,140,1) 0%, rgba(255,210,140,0) 60%)", opacity: warm, mixBlendMode: "soft-light" }} />}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(5,3,10,${vig}) 100%)` }} />
      {grain > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", opacity: grain, mixBlendMode: "overlay" }}>
          <filter id={`grain${f % 6}`}>
            <feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={1} seed={f % 6} />
          </filter>
          <rect width={1920} height={1080} filter={`url(#grain${f % 6})`} />
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** Blue "memory" filter with scanlines, for flashes of the 2026 life. */
export const MemoryFX: React.FC<{ o?: number }> = ({ o = 1 }) => {
  const f = useT();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: o }}>
      <AbsoluteFill style={{ background: "rgba(60,120,255,0.28)", mixBlendMode: "color" }} />
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 2px, transparent 2px, transparent 6px)", transform: `translateY(${(f * 2) % 6}px)` }} />
      <AbsoluteFill style={{ boxShadow: "inset 0 0 160px 40px rgba(120,190,255,0.55)" }} />
    </AbsoluteFill>
  );
};

/** Full-screen white flash (lightning, boom). */
export const Flash: React.FC<{ at: number[]; d?: number; color?: string }> = ({ at, d = 10, color = "#fff" }) => {
  const f = useT();
  const o = at.reduce((m, t) => Math.max(m, f >= t && f < t + d ? 1 - (f - t) / d : 0), 0);
  if (o <= 0) return null;
  return <AbsoluteFill style={{ background: color, opacity: o, pointerEvents: "none" }} />;
};

/** RGB-split glitch shake for the "or did you?" beats. Wraps content. */
export const Glitch: React.FC<{ spans: [number, number][]; children: React.ReactNode }> = ({ spans, children }) => {
  const f = useT();
  const on = spans.some(([a, b]) => f >= a && f < b);
  const j = on ? (rnd(Math.floor(f)) - 0.5) * 30 : 0;
  return (
    <AbsoluteFill style={{ transform: `translateX(${j}px)`, filter: on ? "contrast(1.3) saturate(1.4) hue-rotate(20deg)" : undefined }}>
      {children}
      {on && <AbsoluteFill style={{ background: `linear-gradient(0deg, transparent ${rnd(f) * 80}%, rgba(255,0,80,0.35) ${rnd(f) * 80}%, rgba(0,220,255,0.35) ${rnd(f) * 80 + 6}%, transparent ${rnd(f) * 80 + 7}%)` }} />}
    </AbsoluteFill>
  );
};

// ───────────── first-person view ─────────────

/** Eyelids: open 0 = closed, 1 = fully open. Blur while opening. Draw on top of a POV scene. */
export const Lids: React.FC<{ open: number }> = ({ open }) => {
  if (open >= 0.999) return null;
  const h = 560 * (1 - open);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
      <path d={`M -100 -100 H 2020 V ${h - 40} Q 960 ${h + 120 * open} -100 ${h - 40} Z`} fill="#050306" />
      <path d={`M -100 1180 H 2020 V ${1080 - h + 40} Q 960 ${1080 - h - 120 * open} -100 ${1080 - h + 40} Z`} fill="#050306" />
    </svg>
  );
};

/** Wrap a POV scene: blur that clears as the eyes focus. */
export const Focus: React.FC<{ blur: number; children: React.ReactNode }> = ({ blur, children }) => (
  <AbsoluteFill style={{ filter: blur > 0.2 ? `blur(${blur}px)` : undefined }}>{children}</AbsoluteFill>
);

type ArmKind = "kid" | "adult" | "alien";
const ARM = {
  kid: { skin: "#c98d62", shade: "#b07450", sleeve: "#7fd0f0", w: 120 },
  adult: { skin: "#c98d62", shade: "#b07450", sleeve: "#f2b33d", w: 136 },
  alien: { skin: "#7fcf6a", shade: "#5aa64a", sleeve: "#3a2a5c", w: 110 },
};

/** One first-person forearm from the bottom edge to a hand point. side -1 = left arm, 1 = right arm. */
export const PovArm: React.FC<{ kind: ArmKind; side: -1 | 1; hand: [number, number]; grip?: number; rot?: number; children?: React.ReactNode }> = ({ kind, side, hand, grip = 0, rot = 0, children }) => {
  const A = ARM[kind];
  const base: [number, number] = [960 + side * 560, 1240];
  const ang = (Math.atan2(hand[1] - base[1], hand[0] - base[0]) * 180) / Math.PI + 90;
  const sleeveEnd: [number, number] = [base[0] + (hand[0] - base[0]) * 0.35, base[1] + (hand[1] - base[1]) * 0.35];
  const fingers = kind === "alien" ? 3 : 4;
  return (
    <g>
      <path d={`M ${base[0]} ${base[1]} L ${hand[0]} ${hand[1]}`} stroke={INK} strokeWidth={A.w + 14} strokeLinecap="round" />
      <path d={`M ${base[0]} ${base[1]} L ${hand[0]} ${hand[1]}`} stroke={A.skin} strokeWidth={A.w} strokeLinecap="round" />
      <path d={`M ${base[0] + side * 20} ${base[1]} L ${hand[0] + side * 14} ${hand[1]}`} stroke={A.shade} strokeWidth={A.w * 0.3} strokeLinecap="round" opacity={0.5} />
      {kind !== "kid" || true ? (
        <g>
          <path d={`M ${base[0]} ${base[1]} L ${sleeveEnd[0]} ${sleeveEnd[1]}`} stroke={INK} strokeWidth={A.w + 50} strokeLinecap="round" />
          <path d={`M ${base[0]} ${base[1]} L ${sleeveEnd[0]} ${sleeveEnd[1]}`} stroke={A.sleeve} strokeWidth={A.w + 36} strokeLinecap="round" />
        </g>
      ) : null}
      <g transform={`translate(${hand[0]} ${hand[1]}) rotate(${ang + rot})`}>
        {/* palm + fingers pointing "up" (away from the viewer) */}
        {Array.from({ length: fingers }).map((_, i) => {
          const fx = (i - (fingers - 1) / 2) * (kind === "alien" ? 34 : 28);
          const len = (kind === "alien" ? 120 : 78) * (1 - grip * 0.55) - (i === 0 || i === fingers - 1 ? 12 : 0);
          return (
            <g key={i}>
              <path d={`M ${fx} -30 L ${fx * 1.15} ${-30 - len}`} stroke={INK} strokeWidth={kind === "alien" ? 30 : 38} strokeLinecap="round" />
              <path d={`M ${fx} -30 L ${fx * 1.15} ${-30 - len}`} stroke={A.skin} strokeWidth={kind === "alien" ? 18 : 26} strokeLinecap="round" />
            </g>
          );
        })}
        <path d={`M ${side * -50} 0 L ${side * -96} -52`} stroke={INK} strokeWidth={40} strokeLinecap="round" />
        <path d={`M ${side * -50} 0 L ${side * -96} -52`} stroke={A.skin} strokeWidth={28} strokeLinecap="round" />
        <ellipse cx={0} cy={0} rx={68} ry={62} fill={A.skin} {...O} />
        {children}
      </g>
    </g>
  );
};

// ───────────── sets ─────────────

/** Washroom: tiles, mirror (chip bottom-right normally, bottom-left in the other world), sink. Mirror centre (960, 400). */
export const Washroom: React.FC<{ chip?: "right" | "left" | "none"; reflection?: React.ReactNode; steam?: number; tint?: number }> = ({ chip = "right", reflection, steam = 0, tint = 0 }) => {
  const f = useT();
  const mx = 960, my = 400, mw = 760, mh = 560;
  return (
    <g>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#d9e7ea" />
      {Array.from({ length: 28 }).map((_, i) => (
        <line key={`v${i}`} x1={-400 + i * 100} y1={-400} x2={-400 + i * 100} y2={1480} stroke="#b9cdd2" strokeWidth={4} />
      ))}
      {Array.from({ length: 20 }).map((_, i) => (
        <line key={`h${i}`} x1={-400} y1={-400 + i * 100} x2={2320} y2={-400 + i * 100} stroke="#b9cdd2" strokeWidth={4} />
      ))}
      <rect x={-400} y={760} width={2720} height={40} fill="#5f8f96" />
      {/* towel */}
      <g transform="translate(240 380)">
        <rect x={-120} y={-10} width={240} height={16} rx={8} fill="#9aa3ad" {...O} />
        <path d="M -100 0 H 100 V 300 Q 0 320 -100 300 Z" fill="#e5533d" {...O} />
        <path d="M -100 250 H 100" stroke="#fff" strokeWidth={14} />
      </g>
      {/* mirror */}
      <defs>
        <clipPath id="mirror-clip">
          <rect x={mx - mw / 2} y={my - mh / 2} width={mw} height={mh} rx={16} />
        </clipPath>
        <linearGradient id="mirror-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.35} />
          <stop offset="40%" stopColor="#ffffff" stopOpacity={0} />
          <stop offset="60%" stopColor="#ffffff" stopOpacity={0.12} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={mx - mw / 2 - 26} y={my - mh / 2 - 26} width={mw + 52} height={mh + 52} rx={30} fill="#c9a86a" {...O} />
      <rect x={mx - mw / 2} y={my - mh / 2} width={mw} height={mh} rx={16} fill="#a9c8d6" />
      <g clipPath="url(#mirror-clip)">
        <rect x={mx - mw / 2} y={my - mh / 2} width={mw} height={mh} fill="#bcd6e0" />
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={i} x1={mx - mw / 2 + i * 100} y1={my - mh / 2} x2={mx - mw / 2 + i * 100} y2={my + mh / 2} stroke="#a3c0cb" strokeWidth={3} />
        ))}
        {reflection}
        <rect x={mx - mw / 2} y={my - mh / 2} width={mw} height={mh} fill="url(#mirror-sheen)" />
        {steam > 0 && <rect x={mx - mw / 2} y={my - mh / 2} width={mw} height={mh} fill="#fff" opacity={0.45 * steam} />}
        {tint > 0 && <rect x={mx - mw / 2} y={my - mh / 2} width={mw} height={mh} fill="#3a1a5a" opacity={0.35 * tint} />}
      </g>
      <rect x={mx - mw / 2} y={my - mh / 2} width={mw} height={mh} rx={16} fill="none" {...O} />
      {chip !== "none" && <Chip x={chip === "right" ? mx + mw / 2 - 18 : mx - mw / 2 + 18} y={my + mh / 2 - 18} flip={chip === "left"} s={1} />}
      {/* sink */}
      <rect x={560} y={760} width={800} height={60} rx={14} fill="#f4f6f8" {...O} />
      <path d="M 640 820 Q 960 1000 1280 820 Z" fill="#e6ebef" {...O} />
      <path d="M 930 760 V 700 Q 930 670 960 670 H 1010 V 700 H 970 V 760 Z" fill="#c4ccd4" {...O} />
      <circle cx={890} cy={740} r={20} fill="#c4ccd4" {...O} />
      <circle cx={1060} cy={740} r={20} fill="#c4ccd4" {...O} />
      {/* toothbrush cup */}
      <g transform="translate(1260 740)">
        <rect x={-34} y={-70} width={68} height={74} rx={10} fill="#7fd0f0" {...O} />
        <path d="M -10 -70 L -24 -170" stroke="#e5533d" strokeWidth={12} strokeLinecap="round" />
        <path d="M 12 -70 L 28 -160" stroke="#2f8f6f" strokeWidth={12} strokeLinecap="round" />
      </g>
      {/* soft light */}
      <ellipse cx={960} cy={-60} rx={700} ry={220} fill="#fffbe8" opacity={0.25 + 0.02 * Math.sin(f / 20)} />
    </g>
  );
};

/** The tiny chip in the mirror's corner (a small triangle of missing glass with crack lines). */
export const Chip: React.FC<{ x: number; y: number; s?: number; flip?: boolean; ring?: number }> = ({ x, y, s = 1, flip = false, ring = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M 0 0 L -34 0 L 0 -30 Z" fill="#6a7a80" stroke={INK} strokeWidth={3} />
    <path d="M -34 0 L -52 -8 M 0 -30 L -6 -50 M -16 -14 L -40 -30" stroke="#ffffff" strokeWidth={3} opacity={0.9} />
    {ring > 0 && <circle cx={-14} cy={-12} r={60 + 10 * (1 - ring)} fill="none" stroke={RED} strokeWidth={10} opacity={ring} strokeDasharray={`${ring * 400} 400`} />}
  </g>
);

/** Storm clouds rolling in from the top. cover 0..1. */
export const Clouds: React.FC<{ cover: number; y?: number; w?: number; dark?: number }> = ({ cover, y = -60, w = 2400, dark = 1 }) => {
  const f = useT();
  if (cover <= 0) return null;
  return (
    <g opacity={Math.min(1, cover * 1.4)}>
      {Array.from({ length: 16 }).map((_, i) => {
        const x = -300 + (i / 15) * w + Math.sin(f / 60 + i) * 30 + (1 - cover) * (i % 2 ? 900 : -900);
        const r = 170 + rnd(i) * 140;
        const shade = Math.round(70 - dark * 30 + rnd(i + 3) * 25);
        return <circle key={i} cx={x} cy={y + rnd(i + 7) * 160 - (1 - cover) * 300} r={r} fill={`rgb(${shade},${shade + 4},${shade + 18})`} />;
      })}
    </g>
  );
};

/** Lightning bolt from the sky to a ground point. visible during [at, at+d). */
export const Bolt: React.FC<{ x: number; y: number; at: number; d?: number; top?: number; seed?: number }> = ({ x, y, at, d = 9, top = -300, seed = 1 }) => {
  const f = useT();
  if (f < at || f >= at + d) return null;
  const o = 1 - (f - at) / d;
  const pts: [number, number][] = [];
  const n = 9;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push([x + (i === 0 || i === n ? 0 : (rnd(seed * 31 + i + Math.floor(f / 2)) - 0.5) * 150), top + (y - top) * t]);
  }
  const d1 = pts.map((p, i) => `${i ? "L" : "M"} ${p[0]} ${p[1]}`).join(" ");
  return (
    <g opacity={o}>
      <path d={d1} stroke="#b9a8ff" strokeWidth={46} fill="none" opacity={0.35} strokeLinejoin="round" />
      <path d={d1} stroke="#ffffff" strokeWidth={14} fill="none" strokeLinejoin="round" />
      <circle cx={x} cy={y} r={120} fill="#fff" opacity={0.5} />
    </g>
  );
};

/** A house on the street. Origin = bottom centre. */
export const House: React.FC<{ x: number; y: number; s?: number; wall?: string; roof?: string; lit?: number; flip?: boolean }> = ({ x, y, s = 1, wall = "#e9c8a0", roof = "#8a3b2e", lit = 0, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <rect x={-230} y={-300} width={460} height={300} fill={wall} {...O} />
    <path d="M -270 -290 L 0 -500 L 270 -290 Z" fill={roof} {...O} />
    <rect x={120} y={-470} width={50} height={110} fill="#7a5a4a" {...O} />
    <rect x={-40} y={-170} width={90} height={170} rx={6} fill="#6b4226" {...O} />
    <circle cx={30} cy={-85} r={7} fill={YEL} />
    {[-160, 110].map((wx) => (
      <g key={wx}>
        <rect x={wx} y={-230} width={90} height={80} rx={4} fill={lit > 0 ? `rgba(255,220,140,${0.5 + 0.5 * lit})` : "#bfe4f2"} {...O} strokeWidth={5} />
        <path d={`M ${wx + 45} -230 V -150 M ${wx} -190 H ${wx + 90}`} stroke={INK} strokeWidth={4} />
      </g>
    ))}
    <rect x={-60} y={-4} width={130} height={10} fill="#9a8a7a" />
  </g>
);

export const Tree: React.FC<{ x: number; y: number; s?: number; sway?: number }> = ({ x, y, s = 1, sway = 1 }) => {
  const f = useT();
  const r = Math.sin(f / 25 + x) * 2 * sway;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}>
      <rect x={-18} y={-200} width={36} height={200} fill="#7a5032" {...O} />
      <circle cx={0} cy={-260} r={110} fill="#4f9a4a" {...O} />
      <circle cx={-70} cy={-210} r={70} fill="#5aa852" {...O} />
      <circle cx={70} cy={-215} r={74} fill="#468a42" {...O} />
    </g>
  );
};

/** Suburban street (2019): sky, houses, lawns, sidewalk, road. Road y 820–1000. dark 0..1 = storm. */
export const Suburb: React.FC<{ dark?: number; night?: number; houses?: boolean; crater?: boolean; children?: React.ReactNode; sway?: number }> = ({ dark = 0, night = 0, houses = true, crater = false, children, sway = 1 }) => {
  const day = ["#8fd0f0", "#dff3fb"];
  const storm = ["#2c3346", "#5a6274"];
  const nite = ["#0b1030", "#2a3560"];
  const mixc = (a: string, b: string, t: number) => {
    const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
    const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
    return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(",")})`;
  };
  const top = night > 0 ? mixc(day[0], nite[0], night) : mixc(day[0], storm[0], dark);
  const bot = night > 0 ? mixc(day[1], nite[1], night) : mixc(day[1], storm[1], dark);
  return (
    <g>
      <defs>
        <linearGradient id="sub-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={top} />
          <stop offset="100%" stopColor={bot} />
        </linearGradient>
      </defs>
      <rect x={-1200} y={-700} width={4400} height={1700} fill="url(#sub-sky)" />
      <Clouds cover={dark} />
      <path d="M -1200 560 Q -600 470 0 540 Q 700 610 1400 520 Q 2200 440 3200 540 V 700 H -1200 Z" fill={mixc("#9cc78f", "#3e4f44", Math.max(dark, night))} />
      {houses && (
        <g>
          <House x={-500} y={690} s={0.9} wall="#cfe0f0" roof="#3f5a7a" lit={night} />
          <Tree x={-160} y={690} s={0.9} sway={sway} />
          <House x={240} y={690} wall="#f0d0a0" roof="#8a3b2e" lit={night} />
          <House x={860} y={690} s={0.95} wall="#d8c8e8" roof="#5a3a6a" lit={night} />
          <Tree x={1220} y={690} s={1.05} sway={sway} />
          <House x={1560} y={690} wall="#e8e0c0" roof="#3a6a4a" lit={night} />
          <Tree x={1960} y={690} s={0.85} sway={sway} />
          <House x={2320} y={690} s={0.9} wall="#f0c0b0" roof="#6a4a3a" lit={night} />
        </g>
      )}
      <rect x={-1200} y={690} width={4400} height={130} fill={mixc("#7fbf6a", "#3a5240", Math.max(dark, night))} />
      <rect x={-1200} y={790} width={4400} height={36} fill={mixc("#d8d2c6", "#5d5e62", Math.max(dark, night))} {...O} strokeWidth={4} />
      <rect x={-1200} y={826} width={4400} height={200} fill={mixc("#55585f", "#2a2c31", Math.max(dark, night))} />
      {Array.from({ length: 24 }).map((_, i) => (
        <rect key={i} x={-1150 + i * 190} y={916} width={100} height={12} rx={6} fill="#e8e2d0" opacity={0.85} />
      ))}
      <rect x={-1200} y={1026} width={4400} height={300} fill={mixc("#d8d2c6", "#5d5e62", Math.max(dark, night))} />
      {crater && <Crater x={960} y={930} />}
      {children}
    </g>
  );
};

export const Crater: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={170} ry={46} fill="#1c1a1e" />
    <ellipse cx={0} cy={-6} rx={120} ry={28} fill="#0c0b0e" />
    {Array.from({ length: 10 }).map((_, i) => {
      const a = (i / 10) * Math.PI * 2;
      return <path key={i} d={`M ${Math.cos(a) * 150} ${Math.sin(a) * 40} L ${Math.cos(a) * (230 + rnd(i) * 80)} ${Math.sin(a) * (60 + rnd(i) * 20)}`} stroke="#1c1a1e" strokeWidth={6} />;
    })}
  </g>
);

/** The black rock. glow 0..1 (purple light from the cracks), smoke 0..1. */
export const Rock: React.FC<{ x: number; y: number; s?: number; glow?: number; smoke?: number; rot?: number }> = ({ x, y, s = 1, glow = 0, smoke = 0, rot = 0 }) => {
  const f = useT();
  const pulse = glow * (0.75 + 0.25 * Math.sin(f / 6));
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
      {glow > 0 && <circle r={150} fill={ROCK_GLOW} opacity={0.28 * pulse} />}
      {glow > 0 && <circle r={95} fill={ROCK_GLOW} opacity={0.3 * pulse} />}
      <path d="M -70 20 L -58 -38 L -12 -66 L 44 -52 L 74 -6 L 58 44 L 6 64 L -48 52 Z" fill="#1d1b22" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -58 -38 L -10 -20 L 44 -52 M -10 -20 L 6 64 M -10 -20 L -70 20 M -10 -20 L 74 -6" stroke="#38343f" strokeWidth={4} fill="none" />
      <path d="M -40 -40 L -16 -56 L 10 -48" stroke="#5a5566" strokeWidth={6} strokeLinecap="round" fill="none" />
      {glow > 0 && <path d="M -30 10 L -8 -6 L 14 12 L 30 2 M -8 -6 L -2 30" stroke="#d9b8ff" strokeWidth={5} fill="none" opacity={pulse} strokeLinecap="round" />}
      {smoke > 0 &&
        Array.from({ length: 6 }).map((_, i) => {
          const t = ((f + i * 14) % 80) / 80;
          return <circle key={i} cx={Math.sin(t * 6 + i) * 30} cy={-70 - t * 220} r={20 + t * 50} fill="#c8c8d0" opacity={smoke * 0.35 * (1 - t)} />;
        })}
    </g>
  );
};

/** News van with a dish. Origin = bottom centre. */
export const NewsVan: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip = false }) => {
  const f = useT();
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M -320 -60 V -330 Q -320 -350 -300 -350 H 200 L 300 -230 V -60 Z" fill="#f4f1ea" {...O} />
      <path d="M 210 -330 L 285 -235 H 210 Z" fill="#bfe4f2" {...O} strokeWidth={5} />
      <rect x={-290} y={-250} width={440} height={80} fill="#2f5fb3" />
      <text x={-70} y={-196} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={54} fill="#fff">
        NEWS 7
      </text>
      <g transform="translate(-120 -350)">
        <path d="M 0 0 V -60" stroke={INK} strokeWidth={10} />
        <g transform={`rotate(${-20 + Math.sin(f / 30) * 6} 0 -60)`}>
          <path d="M -70 -60 Q 0 -150 70 -60 Z" fill="#dde2ea" {...O} />
        </g>
      </g>
      {[-200, 180].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy={-50} r={52} fill="#2b2d36" {...O} />
          <circle cx={wx} cy={-50} r={20} fill="#aeb7c2" {...O} />
        </g>
      ))}
    </g>
  );
};

/** Police car with flashing light bar. Origin = bottom centre. */
export const PoliceCar: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip = false }) => {
  const f = useT();
  const on = Math.floor(f / 6) % 2 === 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {on ? <circle cx={-30} cy={-260} r={140} fill="#ff3b3b" opacity={0.18} /> : <circle cx={30} cy={-260} r={140} fill="#3b7bff" opacity={0.18} />}
      <path d="M -330 -60 V -150 Q -330 -170 -300 -175 L -180 -180 L -110 -250 H 140 L 220 -180 L 320 -170 Q 340 -165 340 -140 V -60 Z" fill="#f4f6fa" {...O} />
      <path d="M -90 -240 H 120 L 180 -182 H -150 Z" fill="#bfe4f2" {...O} strokeWidth={5} />
      <rect x={-330} y={-140} width={670} height={40} fill="#1d2a48" />
      <rect x={-60} y={-272} width={50} height={24} rx={6} fill={on ? "#ff3b3b" : "#7a2020"} {...O} strokeWidth={4} />
      <rect x={10} y={-272} width={50} height={24} rx={6} fill={on ? "#20307a" : "#3b7bff"} {...O} strokeWidth={4} />
      {[-200, 200].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy={-50} r={50} fill="#2b2d36" {...O} />
          <circle cx={wx} cy={-50} r={18} fill="#aeb7c2" {...O} />
        </g>
      ))}
    </g>
  );
};

/** 2026 sedan (generic, no badge) with a "2026" plate. Origin = bottom centre. */
export const Sedan: React.FC<{ x: number; y: number; s?: number; color?: string; flip?: boolean; plate?: string; dist?: number }> = ({ x, y, s = 1, color = "#3a4a5c", flip = false, plate = "2026", dist = 0 }) => {
  const wheel = (dist / (2 * Math.PI * 50)) * 360;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={0} rx={380} ry={18} fill="rgba(0,0,0,0.3)" />
      <path d="M -370 -60 V -120 Q -370 -150 -330 -158 L -210 -170 Q -140 -250 -40 -258 H 110 Q 200 -250 260 -175 L 340 -160 Q 380 -150 380 -110 V -60 Z" fill={color} {...O} />
      <path d="M -180 -172 Q -120 -236 -40 -240 H 30 V -172 Z" fill="#bfe4f2" {...O} strokeWidth={5} />
      <path d="M 50 -240 H 110 Q 180 -232 230 -172 H 50 Z" fill="#bfe4f2" {...O} strokeWidth={5} />
      <path d="M -360 -110 H 370" stroke="rgba(255,255,255,0.25)" strokeWidth={6} />
      <path d="M 300 -150 H 372" stroke="#fff6c8" strokeWidth={16} strokeLinecap="round" />
      <path d="M -364 -140 H -330" stroke="#ff4f4f" strokeWidth={14} strokeLinecap="round" />
      <rect x={-372} y={-108} width={70} height={36} rx={5} fill="#f4f1ea" {...O} strokeWidth={3} />
      <text x={-337} y={-81} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={22} fill={INK}>
        {plate}
      </text>
      {[-230, 230].map((wx) => (
        <g key={wx} transform={`translate(${wx} -50) rotate(${wheel})`}>
          <circle r={52} fill="#1e2026" {...O} />
          <circle r={26} fill="#c4ccd4" {...O} strokeWidth={4} />
          <path d="M -22 0 H 22 M 0 -22 V 22" stroke={INK} strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};

/** Flying saucer, exterior. tractor 0..1 = beam. */
export const Saucer: React.FC<{ x: number; y: number; s?: number; tractor?: number; rot?: number }> = ({ x, y, s = 1, tractor = 0, rot = 0 }) => {
  const f = useT();
  return (
    <g transform={`translate(${x} ${y + Math.sin(f / 14) * 8}) scale(${s}) rotate(${rot + Math.sin(f / 22) * 3})`}>
      {tractor > 0 && <path d="M -90 30 L -300 700 H 300 L 90 30 Z" fill="#b9fff0" opacity={0.25 * tractor} />}
      <ellipse cx={0} cy={-40} rx={110} ry={90} fill="#9fe8ff" opacity={0.85} {...O} />
      <ellipse cx={0} cy={10} rx={300} ry={70} fill="#8a94a6" {...O} />
      <ellipse cx={0} cy={0} rx={300} ry={30} fill="#b9c2d0" />
      {Array.from({ length: 7 }).map((_, i) => (
        <circle key={i} cx={-240 + i * 80} cy={26} r={14} fill={Math.floor(f / 5 + i) % 3 === 0 ? "#ffef7a" : "#7fffd0"} {...O} strokeWidth={4} />
      ))}
    </g>
  );
};

/** Spaceship interior: dark metal, ribbed walls, a round porthole (content clipped), consoles with blinking lights. */
export const ShipInterior: React.FC<{ view?: React.ReactNode; alarm?: number }> = ({ view, alarm = 0 }) => {
  const f = useT();
  return (
    <g>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#1b1730" />
      {Array.from({ length: 14 }).map((_, i) => (
        <path key={i} d={`M ${-200 + i * 180} -400 Q ${-140 + i * 180} 540 ${-200 + i * 180} 1480`} stroke="#2c2648" strokeWidth={40} fill="none" />
      ))}
      <defs>
        <clipPath id="porthole">
          <circle cx={960} cy={430} r={360} />
        </clipPath>
        <radialGradient id="port-glass" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.22} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={960} cy={430} r={400} fill="#3a3456" {...O} strokeWidth={8} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <circle key={i} cx={960 + Math.cos(a) * 382} cy={430 + Math.sin(a) * 382} r={10} fill="#8a84a8" />;
      })}
      <g clipPath="url(#porthole)">
        <rect x={500} y={0} width={920} height={900} fill="#050818" />
        {view}
        <circle cx={960} cy={430} r={360} fill="url(#port-glass)" />
      </g>
      <circle cx={960} cy={430} r={360} fill="none" {...O} strokeWidth={8} />
      {/* consoles */}
      <path d="M -400 860 Q 960 760 2320 860 V 1480 H -400 Z" fill="#2a2444" {...O} />
      {Array.from({ length: 30 }).map((_, i) => {
        const on = Math.floor(f / (4 + (i % 5)) + i) % 3 !== 0;
        const col = [CYAN, "#ff7ad9", "#7fffd0", YEL][i % 4];
        return <rect key={i} x={-200 + i * 85} y={880 + (i % 3) * 34 - Math.abs(i - 15) * -1} width={40} height={18} rx={6} fill={on ? col : "#3a3456"} opacity={0.9} />;
      })}
      {alarm > 0 && <rect x={-400} y={-400} width={2720} height={1880} fill="#ff2a5a" opacity={alarm * (0.12 + 0.1 * Math.sin(f / 4))} />}
    </g>
  );
};

/** Space backdrop with stars (deterministic). */
export const Space: React.FC<{ w?: number; h?: number; x0?: number; y0?: number; speed?: number }> = ({ w = 2400, h = 1400, x0 = -240, y0 = -160, speed = 0 }) => {
  const f = useT();
  return (
    <g>
      <rect x={x0} y={y0} width={w} height={h} fill="#050818" />
      {Array.from({ length: 160 }).map((_, i) => {
        const x = x0 + ((rnd(i) * w + f * speed * (0.5 + rnd(i + 3))) % w);
        return <circle key={i} cx={x} cy={y0 + rnd(i + 99) * h} r={1 + rnd(i + 7) * 3} fill="#fff" opacity={0.3 + 0.7 * Math.abs(Math.sin(f / 20 + i))} />;
      })}
    </g>
  );
};

/** Planet (Earth-like) with clouds. */
export const Planet: React.FC<{ x: number; y: number; r: number; tint?: string; spin?: number }> = ({ x, y, r, tint = "#3a7bd5", spin = 0 }) => {
  const id = `pl-${Math.round(x)}-${Math.round(y)}`;
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <circle cx={x} cy={y} r={r} />
        </clipPath>
        <radialGradient id={`${id}-sh`} cx="0.35" cy="0.3" r="0.9">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.25} />
          <stop offset="60%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.55} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r * 1.08} fill={tint} opacity={0.25} />
      <circle cx={x} cy={y} r={r} fill={tint} />
      <g clipPath={`url(#${id})`}>
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse key={i} cx={x - r + ((i * r * 0.7 + spin * r) % (r * 3)) - r * 0.3} cy={y + (rnd(i) - 0.5) * r * 1.2} rx={r * 0.35} ry={r * 0.22} fill="#4fae5a" />
        ))}
        {[0, 1, 2].map((i) => (
          <ellipse key={`c${i}`} cx={x - r + ((i * r * 0.9 + spin * r * 1.4) % (r * 3)) - r * 0.4} cy={y + (rnd(i + 9) - 0.5) * r} rx={r * 0.5} ry={r * 0.08} fill="#fff" opacity={0.7} />
        ))}
        <circle cx={x} cy={y} r={r} fill={`url(#${id}-sh)`} />
      </g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth={5} />
    </g>
  );
};

// ───────────── props ─────────────

/** Big flip calendar (month / year). flip 0..1 = page turning over. */
export const FlipCal: React.FC<{ x: number; y: number; s?: number; month: string; year: string; day?: string; flip?: number; red?: boolean }> = ({ x, y, s = 1, month, year, day, flip = 0, red = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-300} width={520} height={600} rx={26} fill="#f4f1ea" {...O} strokeWidth={8} />
    <rect x={-260} y={-300} width={520} height={150} rx={26} fill={red ? RED : "#2f5fb3"} {...O} strokeWidth={8} />
    {[-150, 0, 150].map((rx) => (
      <rect key={rx} x={rx - 14} y={-330} width={28} height={70} rx={12} fill="#9aa3ad" {...O} strokeWidth={4} />
    ))}
    <text x={0} y={-195} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={84} fill="#fff">
      {month}
    </text>
    <text x={0} y={day ? 30 : 110} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={day ? 150 : 190} fill={INK}>
      {day ?? year}
    </text>
    {day && (
      <text x={0} y={190} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={110} fill={INK}>
        {year}
      </text>
    )}
    {flip > 0 && flip < 1 && (
      <path d={`M -260 -150 H 260 V ${-150 + 450 * (1 - flip * 2)} H -260 Z`} fill="#e2ddd2" {...O} opacity={flip < 0.5 ? 1 : 0} />
    )}
  </g>
);

/** Phone (2019, with a cracked case) — screen content is passed as children in a 360×700 box centred at 0,0. */
export const OldPhone: React.FC<{ x: number; y: number; s?: number; rot?: number; cracked?: boolean; buzz?: number; children?: React.ReactNode; screen?: string }> = ({ x, y, s = 1, rot = 0, cracked = true, buzz = 0, children, screen = "#16204a" }) => {
  const f = useT();
  const bz = buzz > 0 ? Math.sin(f * 3) * 6 * buzz : 0;
  return (
    <g transform={`translate(${x + bz} ${y}) rotate(${rot + bz * 0.4}) scale(${s})`}>
      <rect x={-210} y={-400} width={420} height={800} rx={56} fill="#2f8f6f" {...O} strokeWidth={8} />
      <rect x={-190} y={-380} width={380} height={760} rx={44} fill="#111" />
      <rect x={-180} y={-350} width={360} height={700} rx={20} fill={screen} />
      <svg x={-180} y={-350} width={360} height={700} viewBox="-180 -350 360 700" overflow="hidden">
        {children}
      </svg>
      <rect x={-50} y={-372} width={100} height={12} rx={6} fill="#333" />
      {cracked && (
        <g stroke="#e8f4f0" strokeWidth={4} fill="none" opacity={0.75}>
          <path d="M 210 -260 L 150 -220 L 170 -170 L 120 -140" />
          <path d="M 150 -220 L 100 -240" />
          <path d="M -210 300 L -160 330 L -170 380" />
        </g>
      )}
    </g>
  );
};

/** Chat bubble on a phone screen (local coords of OldPhone's screen). */
export const ChatBubble: React.FC<{ y: number; text: string; me?: boolean; at: number; f: number; size?: number }> = ({ y, text, me = false, at, f, size = 30 }) => {
  if (f < at) return null;
  const p = interpolate(f, [at, at + 8], [0.3, 1], { ...C, easing: BACK });
  const lines = text.split("\n");
  size = Math.min(size, 290 / Math.max(...lines.map((l) => l.length)) / 0.56);
  const w = Math.max(...lines.map((l) => l.length)) * size * 0.56 + 40;
  const h = lines.length * size * 1.25 + 26;
  const x = me ? 160 - w : -160;
  return (
    <g transform={`translate(${me ? 160 : -160} ${y}) scale(${p}) translate(${me ? -160 : 160} ${-y})`}>
      <rect x={x} y={y - h / 2} width={w} height={h} rx={22} fill={me ? "#3a8bff" : "#e9e9ee"} />
      {lines.map((ln, i) => (
        <text key={i} x={x + 20} y={y - h / 2 + 13 + size * 0.95 + i * size * 1.25} fontFamily="Inter" fontWeight={600} fontSize={size} fill={me ? "#fff" : "#111"}>
          {ln}
        </text>
      ))}
    </g>
  );
};

/** Stopwatch. */
export const Stopwatch: React.FC<{ x: number; y: number; s?: number; t: number; label?: string }> = ({ x, y, s = 1, t, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-30} y={-250} width={60} height={50} rx={10} fill="#c4ccd4" {...O} />
    <circle r={210} fill="#f4f1ea" {...O} strokeWidth={10} />
    {Array.from({ length: 60 }).map((_, i) => (
      <path key={i} d={`M 0 -190 V ${i % 5 ? -178 : -160}`} stroke={INK} strokeWidth={i % 5 ? 3 : 8} transform={`rotate(${i * 6})`} />
    ))}
    <path d="M 0 0 V -170" stroke={RED} strokeWidth={10} strokeLinecap="round" transform={`rotate(${t * 6})`} />
    <circle r={16} fill={INK} />
    {label && (
      <text x={0} y={90} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={56} fill={INK}>
        {label}
      </text>
    )}
  </g>
);

/** Spatula. Origin = handle end. */
export const Spatula: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-12} y={-200} width={24} height={200} rx={10} fill="#3a2a20" {...O} />
    <path d="M -50 -200 H 50 L 40 -320 H -40 Z" fill="#c4ccd4" {...O} />
    <path d="M -20 -230 V -300 M 0 -230 V -300 M 20 -230 V -300" stroke={INK} strokeWidth={6} />
  </g>
);

/** Slushie cup with a straw and a price tag. */
export const Slushie: React.FC<{ x: number; y: number; s?: number; color?: string; price?: string }> = ({ x, y, s = 1, color = "#e5336d", price = "$2" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -90 -230 L -70 0 H 70 L 90 -230 Z" fill="#f4f1ea" {...O} />
    <path d="M -86 -200 L -74 -40 H 74 L 86 -200 Z" fill={color} opacity={0.85} />
    <ellipse cx={0} cy={-240} rx={100} ry={40} fill={color} {...O} />
    <path d="M 20 -250 L 60 -380" stroke="#ffd23f" strokeWidth={16} strokeLinecap="round" />
    <g transform="translate(110 -120) rotate(12)">
      <rect x={-50} y={-34} width={100} height={68} rx={10} fill={YEL} {...O} />
      <text x={0} y={18} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={44} fill={INK}>
        {price}
      </text>
    </g>
  </g>
);

/** Christmas tree with twinkling lights. Origin = bottom centre. */
export const XmasTree: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useT();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-30} y={-80} width={60} height={80} fill="#7a5032" {...O} />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${-220 + i * 50} ${-80 - i * 150} L 0 ${-300 - i * 150} L ${220 - i * 50} ${-80 - i * 150} Z`} fill={["#2f7a4a", "#358a52", "#3c9a5a"][i]} {...O} />
      ))}
      {Array.from({ length: 16 }).map((_, i) => {
        const lvl = i % 3;
        const xx = (rnd(i) - 0.5) * (360 - lvl * 110);
        const yy = -110 - lvl * 150 - rnd(i + 5) * 100;
        const on = Math.floor(f / 8 + i) % 3 !== 0;
        return <circle key={i} cx={xx} cy={yy} r={13} fill={on ? ["#ffd23f", "#ff4f4f", CYAN, "#ff9fe0"][i % 4] : "#555"} {...O} strokeWidth={3} />;
      })}
      <path d="M 0 -640 L 16 -600 L 58 -600 L 24 -576 L 36 -536 L 0 -560 L -36 -536 L -24 -576 L -58 -600 L -16 -600 Z" fill={YEL} {...O} strokeWidth={4} />
    </g>
  );
};

/** String lights across the top of a room. */
export const StringLights: React.FC<{ y?: number; x0?: number; x1?: number }> = ({ y = 60, x0 = -200, x1 = 2120 }) => {
  const f = useT();
  const n = 26;
  return (
    <g>
      <path d={`M ${x0} ${y} Q ${(x0 + x1) / 2} ${y + 90} ${x1} ${y}`} stroke="#2b2d36" strokeWidth={5} fill="none" />
      {Array.from({ length: n }).map((_, i) => {
        const t = i / (n - 1);
        const xx = x0 + (x1 - x0) * t;
        const yy = y + 90 * 4 * t * (1 - t) * 0.5 + 14;
        const on = Math.floor(f / 10 + i) % 2 === 0;
        const col = ["#ffd23f", "#ff6b6b", CYAN, "#9fff9f"][i % 4];
        return (
          <g key={i}>
            {on && <circle cx={xx} cy={yy} r={26} fill={col} opacity={0.25} />}
            <ellipse cx={xx} cy={yy} rx={9} ry={13} fill={on ? col : "#666"} {...O} strokeWidth={3} />
          </g>
        );
      })}
    </g>
  );
};

/** Office desk with laptop (the 2026 corporate job). Origin = desk top centre. */
export const OfficeDesk: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useT();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-420} y={0} width={840} height={36} rx={8} fill="#d8d2c6" {...O} />
      <path d="M -380 36 V 320 M 380 36 V 320" stroke={INK} strokeWidth={14} />
      <rect x={-170} y={-240} width={340} height={220} rx={14} fill="#2b2d36" {...O} />
      <rect x={-152} y={-222} width={304} height={184} rx={6} fill="#e9eef7" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={-130} y={-200 + i * 40} width={120 + ((i * 53) % 130)} height={18} rx={6} fill={["#3a6bd8", "#9aa3b5", "#9aa3b5", "#2f8f6f"][i]} />
      ))}
      <rect x={60} y={-120} width={70} height={60} fill="#ffcf5a" />
      <path d="M -210 -20 H 210 L 240 0 H -240 Z" fill="#8a93a3" {...O} />
      <g transform="translate(300 -10)">
        <rect x={-36} y={-80} width={72} height={80} rx={10} fill="#f4f1ea" {...O} />
        <path d="M 36 -60 Q 70 -50 36 -20" fill="none" stroke={INK} strokeWidth={6} />
        {[0, 1].map((i) => (
          <path key={i} d={`M ${-10 + i * 20} -96 q 10 -20 0 -40`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.5 + 0.3 * Math.sin(f / 9 + i)} strokeLinecap="round" />
        ))}
      </g>
    </g>
  );
};

/** Brain with a film strip of memories flowing out. */
export const MemoryBrain: React.FC<{ x: number; y: number; s?: number; p?: number }> = ({ x, y, s = 1, p = 1 }) => {
  const f = useT();
  const frames = ["2020", "2021", "2022", "2023", "2024", "2025", "2026"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -170 40 Q -230 -60 -150 -130 Q -120 -220 -20 -200 Q 60 -250 140 -180 Q 230 -150 200 -50 Q 240 40 160 90 Q 100 150 0 120 Q -110 150 -170 40 Z" fill="#ff9fb8" {...O} strokeWidth={8} />
      <path d="M -120 -40 Q -60 -100 0 -60 Q 60 -20 120 -80 M -100 40 Q -20 0 40 50 Q 100 80 150 20 M 0 -190 Q -20 -120 20 -80" stroke="#d96a8a" strokeWidth={8} fill="none" strokeLinecap="round" />
      <g transform={`translate(200 0)`}>
        {frames.map((yr, i) => {
          const xx = 80 + i * 190 - ((f * 3) % 190);
          const vis = interpolate(xx, [40, 120], [0, 1], C) * p;
          return (
            <g key={yr} transform={`translate(${xx} ${Math.sin(i + f / 20) * 10})`} opacity={vis}>
              <rect x={-80} y={-70} width={170} height={140} fill="#1d1b22" {...O} />
              <rect x={-60} y={-50} width={130} height={100} fill="#3a6bd8" />
              <text x={5} y={14} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={38} fill="#fff">
                {yr}
              </text>
              {[-60, -20, 20, 60].map((hx) => (
                <rect key={hx} x={hx - 8} y={-66} width={16} height={10} fill="#fff" />
              ))}
            </g>
          );
        })}
      </g>
    </g>
  );
};

/** A big outlined card with a label (for side-by-side comparisons). */
export const CompareCard: React.FC<{ x: number; y: number; w?: number; h?: number; label: string; color?: string; p: number; children?: React.ReactNode }> = ({ x, y, w = 640, h = 640, label, color = "#2f5fb3", p, children }) => {
  if (p <= 0) return null;
  const s = interpolate(p, [0, 1], [0.6, 1]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, p * 1.5)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill="#f4f1ea" {...O} strokeWidth={8} />
      <rect x={-w / 2} y={-h / 2} width={w} height={110} rx={34} fill={color} {...O} strokeWidth={8} />
      <text x={0} y={-h / 2 + 76} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={60} fill="#fff">
        {label}
      </text>
      {children}
    </g>
  );
};

/** Big X / tick marks. */
export const Mark: React.FC<{ x: number; y: number; ok: boolean; p: number; s?: number }> = ({ x, y, ok, p, s = 1 }) => {
  if (p <= 0) return null;
  const sc = interpolate(p, [0, 1], [0.3, 1], { ...C, easing: BACK }) * s;
  return (
    <g transform={`translate(${x} ${y}) scale(${sc})`}>
      <circle r={70} fill={ok ? "#2fae5f" : RED} {...O} strokeWidth={8} />
      {ok ? <path d="M -32 0 L -8 26 L 36 -24" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M -26 -26 L 26 26 M 26 -26 L -26 26" stroke="#fff" strokeWidth={18} strokeLinecap="round" />}
    </g>
  );
};

/** Pillow (for the final POV). */
export const Pillow: React.FC<{ x: number; y: number; s?: number; lift?: number }> = ({ x, y, s = 1, lift = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -520 60 Q -560 -120 -480 -200 Q 0 ${-260 - lift * 80} 480 -200 Q 560 -120 520 60 Q 0 120 -520 60 Z`} fill="#f4f1ea" {...O} strokeWidth={8} />
    <path d="M -380 -120 Q 0 -170 380 -120" stroke="#ddd6c8" strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);

/** Ear diagram for Biscuit's ears: shows which side stands. */
export const EarArrow: React.FC<{ x: number; y: number; p: number; text: string; dir?: -1 | 1 }> = ({ x, y, p, text, dir = 1 }) => {
  if (p <= 0) return null;
  return (
    <g opacity={Math.min(1, p * 1.5)} transform={`translate(${x} ${y})`}>
      <path d={`M ${dir * 160} -60 Q ${dir * 60} -80 ${dir * 10} -10`} stroke={YEL} strokeWidth={12} fill="none" strokeLinecap="round" strokeDasharray={`${p * 300} 300`} />
      <path d="M 0 0 l -10 -34 l 34 12 z" fill={YEL} transform={`rotate(${dir === 1 ? 20 : -60})`} />
      <text x={dir * 170} y={-70} textAnchor={dir === 1 ? "start" : "end"} fontFamily="Inter Display" fontWeight={900} fontSize={40} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">
        {text}
      </text>
    </g>
  );
};

export const ease = { OUT, BACK, EASE, kf };

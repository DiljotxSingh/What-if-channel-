import { AbsoluteFill, interpolate, useVideoConfig } from "remotion";
import { INK } from "../demo/Kid";
import { useT } from "../full/time";
import { BACK, C, EASE, OUT, kf, sp } from "../ep05/motion";
import { O, RED, YEL } from "../ep05/kit5";
import { CUE, type CueName } from "./cues";

// Episode 6 kit: "What If You Didn't Sleep for 30 Days?"
// The awake HUD, the bedroom set (day/night), sleep-deprivation effects (wiggle, microsleep freeze,
// tunnel vision) and props. All timing is in 30 fps units (useT), so it renders smoothly at 60 fps.

export { O, RED, YEL };
export const PURPLE = "#6b4a7a";
export const NIGHT = "#141a33";

export const useScene6 = (start: CueName) => {
  const f = useT();
  const c = (k: CueName) => CUE[k] - CUE[start];
  return { f, c };
};

/** Deterministic pseudo-random 0..1. */
export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Day from hours awake: 16 h = day 1, 456 h = day 19, 720 h = day 30. */
export const dayOf = (h: number) => Math.max(1, Math.ceil(h / 24 - 1e-6));

/**
 * Awake HUD (top left): moon/sun icon, DAY n and HOURS AWAKE, rolling between keys.
 * keys: [[frame, hours], ...]
 */
export const AwakeHud: React.FC<{ keys: [number, number][]; danger?: number; hide?: number }> = ({ keys, danger = 0, hide }) => {
  const f = useT();
  let v = keys[0][1];
  let last = 0;
  for (let i = 1; i < keys.length; i++) {
    const [f1, v1] = keys[i];
    const [f0, v0] = keys[i - 1];
    if (f >= f1) {
      v = v1;
      last = f1;
    } else if (f >= f0) {
      v = interpolate(f, [f0, f1], [v0, v1], { ...C, easing: EASE });
      break;
    }
  }
  const h = Math.round(v);
  const day = dayOf(h);
  const pop = 1 + 0.22 * Math.exp(-(f - last) / 6) * (last > 0 && f >= last ? 1 : 0);
  const inK = interpolate(f, [0, 10], [0, 1], { ...C, easing: OUT });
  const outK = hide !== undefined ? interpolate(f, [hide, hide + 10], [1, 0], C) : 1;
  const hourOfDay = h % 24;
  const isNight = hourOfDay >= 20 || hourOfDay < 6;
  const col = danger > 0 ? `rgb(255,${Math.round(210 - 140 * danger)},${Math.round(63 - 30 * danger)})` : YEL;
  const throb = danger > 0 ? 1 + Math.sin(f / 4) * 0.03 * danger : 1;
  return (
    <div
      style={{
        position: "absolute",
        left: 48,
        top: 36,
        opacity: inK * outK,
        transform: `translateY(${(1 - inK) * -30}px) scale(${throb})`,
        transformOrigin: "left top",
        display: "flex",
        alignItems: "center",
        gap: 16,
        background: "rgba(14,12,26,0.78)",
        border: `5px solid ${INK}`,
        borderRadius: 26,
        padding: "8px 24px 8px 14px",
        boxShadow: "0 6px 0 rgba(0,0,0,0.35)",
      }}
    >
      <svg width={72} height={72} viewBox="-40 -40 80 80">
        {isNight ? (
          <g transform={`rotate(${Math.sin(f / 20) * 8})`}>
            <path d="M 10 -30 A 30 30 0 1 0 28 14 A 24 24 0 1 1 10 -30 Z" fill="#ffe9a8" stroke={INK} strokeWidth={4} />
          </g>
        ) : (
          <g transform={`rotate(${f * 1.5})`}>
            {Array.from({ length: 8 }).map((_, i) => (
              <path key={i} d="M 0 -34 V -24" stroke="#ffb82e" strokeWidth={6} strokeLinecap="round" transform={`rotate(${i * 45})`} />
            ))}
            <circle r={18} fill="#ffd23f" stroke={INK} strokeWidth={4} />
          </g>
        )}
      </svg>
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
        <div style={{ fontFamily: "Inter Display", fontWeight: 900, fontSize: 26, color: "#fff", letterSpacing: 2 }}>DAY</div>
        <div style={{ fontFamily: "Inter Display", fontWeight: 900, fontSize: 58, color: "#fff", WebkitTextStroke: `3px ${INK}`, paintOrder: "stroke fill" }}>{day}</div>
      </div>
      <div style={{ width: 4, alignSelf: "stretch", background: "rgba(255,255,255,0.25)", margin: "6px 4px" }} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
        <div style={{ fontFamily: "Inter Display", fontWeight: 900, fontSize: 26, color: "#fff", letterSpacing: 2 }}>HOURS AWAKE</div>
        <div style={{ fontFamily: "Inter Display", fontWeight: 900, fontSize: 58, color: col, transform: `scale(${pop})`, transformOrigin: "left center", WebkitTextStroke: `3px ${INK}`, paintOrder: "stroke fill" }}>{h}</div>
      </div>
    </div>
  );
};

/** Floating "Z z z" letters rising from a point. */
export const Zzz: React.FC<{ x: number; y: number; s?: number; on?: boolean; color?: string }> = ({ x, y, s = 1, on = true, color = "#bfe3ff" }) => {
  const f = useT();
  if (!on) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 1, 2].map((i) => {
        const t = ((f + i * 22) % 66) / 66;
        return (
          <text
            key={i}
            x={t * 70 + Math.sin(t * 6 + i) * 12}
            y={-t * 150}
            fontFamily="Inter Display"
            fontWeight={900}
            fontSize={34 + i * 12}
            fill={color}
            stroke={INK}
            strokeWidth={6}
            paintOrder="stroke"
            opacity={Math.sin(t * Math.PI)}
          >
            Z
          </text>
        );
      })}
    </g>
  );
};

/** Night/day bedroom: wall, floor, window with moon or sun, bed, desk, lamp, posters. */
export const Bedroom: React.FC<{
  night?: number; // 0 = day, 1 = deep night
  sun?: number; // 0..1 sun rising in the window
  lamp?: boolean;
  bed?: boolean;
  desk?: boolean;
  wall?: string;
  children?: React.ReactNode;
}> = ({ night = 1, sun = 0, lamp = true, bed = true, desk = true, wall = "#7c8fb8", children }) => {
  const f = useT();
  const skyNight = "#16204a";
  const sky = sun > 0 ? `rgb(${Math.round(22 + 230 * sun)},${Math.round(32 + 150 * sun)},${Math.round(74 + 90 * sun)})` : night > 0.5 ? skyNight : "#9fd6f0";
  return (
    <g>
      <rect x={-400} y={-400} width={2720} height={1240} fill={wall} />
      {/* wallpaper stripes */}
      {Array.from({ length: 22 }).map((_, i) => (
        <rect key={i} x={-400 + i * 130} y={-400} width={40} height={1220} fill="rgba(255,255,255,0.06)" />
      ))}
      <rect x={-400} y={790} width={2720} height={40} fill="#6b4226" {...O} />
      <rect x={-400} y={826} width={2720} height={600} fill="#a77b52" />
      {[880, 960, 1060].map((y) => (
        <line key={y} x1={-400} y1={y} x2={2320} y2={y} stroke="rgba(0,0,0,0.12)" strokeWidth={5} />
      ))}
      {/* window */}
      <g>
        <rect x={1180} y={120} width={420} height={360} fill={sky} />
        {night > 0.5 && sun === 0 && (
          <g>
            {Array.from({ length: 14 }).map((_, i) => (
              <circle key={i} cx={1200 + rnd(i) * 380} cy={140 + rnd(i + 40) * 320} r={2 + rnd(i + 9) * 3} fill="#fff" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 15 + i))} />
            ))}
            <path d="M 1500 170 A 50 50 0 1 0 1530 250 A 40 40 0 1 1 1500 170 Z" fill="#ffe9a8" stroke={INK} strokeWidth={4} />
          </g>
        )}
        {sun > 0 && (
          <g transform={`translate(1390 ${520 - 300 * sun})`}>
            <circle r={110} fill="#ffd23f" opacity={0.35} />
            <circle r={70} fill="#ffd23f" stroke={INK} strokeWidth={5} />
          </g>
        )}
        <rect x={1180} y={120} width={420} height={360} fill="none" stroke="#f4f1ea" strokeWidth={22} />
        <path d="M 1390 120 V 480 M 1180 300 H 1600" stroke="#f4f1ea" strokeWidth={12} />
        <rect x={1169} y={109} width={442} height={382} fill="none" stroke={INK} strokeWidth={5} />
        {/* curtains */}
        <path d={`M 1150 90 H 1230 Q 1220 300 ${1240 + Math.sin(f / 30) * 6} 520 H 1150 Z`} fill="#c9584a" {...O} />
        <path d={`M 1630 90 H 1550 Q 1560 300 ${1540 + Math.sin(f / 33) * 6} 520 H 1630 Z`} fill="#c9584a" {...O} />
        <rect x={1120} y={78} width={540} height={20} rx={10} fill="#6b4226" {...O} />
      </g>
      {/* posters */}
      <g transform="translate(260 180) rotate(-3)">
        <rect x={-110} y={-80} width={220} height={160} fill="#ffd23f" {...O} />
        <circle cx={0} cy={0} r={46} fill="#e5533d" {...O} />
        <path d="M -20 -10 L 25 0 L -20 12 Z" fill="#fff" />
      </g>
      <g transform="translate(640 210) rotate(4)">
        <rect x={-90} y={-110} width={180} height={220} fill="#9fe0b8" {...O} />
        <path d="M -50 60 L 0 -50 L 50 60 Z" fill="#3a7a5a" {...O} strokeWidth={5} />
      </g>
      {desk && (
        <g>
          <rect x={120} y={520} width={560} height={34} rx={8} fill="#c99a6a" {...O} />
          <path d="M 150 554 V 820 M 650 554 V 820" stroke={INK} strokeWidth={14} />
          {/* monitor */}
          <rect x={280} y={330} width={280} height={180} rx={14} fill="#2b2d36" {...O} />
          <rect x={296} y={346} width={248} height={148} rx={6} fill={night > 0.5 ? "#3a6bd8" : "#1c2433"} />
          <rect x={400} y={510} width={40} height={14} fill="#2b2d36" {...O} strokeWidth={4} />
        </g>
      )}
      {lamp && (
        <g transform="translate(610 520)">
          {night > 0.5 && <path d="M -10 -150 L -170 0 L 150 0 L 10 -150 Z" fill="#ffe9a8" opacity={0.25} />}
          <path d="M 0 0 V -120 L 30 -150" stroke="#2b2d36" strokeWidth={10} fill="none" strokeLinecap="round" />
          <path d="M 0 -170 L 70 -150 L 40 -120 Z" fill="#2b2d36" {...O} strokeWidth={4} />
          <ellipse cx={0} cy={0} rx={40} ry={10} fill="#2b2d36" {...O} strokeWidth={4} />
        </g>
      )}
      {bed && (
        <g transform="translate(1440 830)">
          <rect x={-420} y={-300} width={56} height={300} rx={10} fill="#8a5a3a" {...O} />
          <rect x={380} y={-200} width={56} height={200} rx={10} fill="#8a5a3a" {...O} />
          <rect x={-390} y={-180} width={790} height={100} rx={22} fill="#f4f1ea" {...O} />
          <rect x={-360} y={-236} width={190} height={74} rx={32} fill="#fff" {...O} />
          <path d="M -150 -190 H 390 Q 414 -190 414 -166 V -84 H -150 Z" fill="#4f7fbf" {...O} />
          <path d="M -150 -150 H 410" stroke="rgba(255,255,255,0.25)" strokeWidth={10} />
          <rect x={-390} y={-80} width={826} height={44} rx={8} fill="#6b4226" {...O} />
        </g>
      )}
      {children}
      {/* night tint */}
      {night > 0 && <rect x={-400} y={-400} width={2720} height={1440} fill="#0b1030" opacity={0.42 * night} style={{ mixBlendMode: "multiply" }} />}
    </g>
  );
};

/** Warm pool of lamp light over a dark room (drawn on top of the set). */
export const LampGlow: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 520, o = 0.55 }) => {
  const id = `lg-${Math.round(x)}-${Math.round(y)}`;
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor="#ffd98a" stopOpacity={o} />
          <stop offset="100%" stopColor="#ffd98a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
    </g>
  );
};

/** Open notebook; `pages` flips pages (fractional = page mid-turn). Each page says "still awake". */
export const Notebook: React.FC<{ x: number; y: number; s?: number; pages?: number; lines?: number; scrawl?: number }> = ({ x, y, s = 1, pages = 0, lines = 6, scrawl = 1 }) => {
  const turn = pages - Math.floor(pages);
  const ang = turn * 180;
  const Words: React.FC<{ side: number; n: number }> = ({ side, n }) => (
    <g>
      {Array.from({ length: n }).map((_, i) => (
        <text
          key={i}
          x={side * 150}
          y={-150 + i * 62}
          textAnchor="middle"
          fontFamily="Inter Display"
          fontWeight={800}
          fontStyle="italic"
          fontSize={42}
          fill="#2a3a8a"
          transform={`rotate(${-4 + rnd(i * 3 + side) * 8} ${side * 150} ${-150 + i * 62})`}
          opacity={0.9}
        >
          still awake
        </text>
      ))}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-330} y={-250} width={660} height={460} rx={18} fill="#3b2a6a" {...O} />
      <rect x={-310} y={-236} width={300} height={430} fill="#fbf7ea" {...O} strokeWidth={4} />
      <rect x={10} y={-236} width={300} height={430} fill="#fbf7ea" {...O} strokeWidth={4} />
      {Array.from({ length: 7 }).map((_, i) => (
        <path key={i} d={`M -290 ${-180 + i * 62} H -30 M 30 ${-180 + i * 62} H 290`} stroke="#bcd4f0" strokeWidth={3} />
      ))}
      <Words side={-1} n={Math.min(lines, 6)} />
      <Words side={1} n={Math.max(0, Math.min(6, Math.round(lines * scrawl)))} />
      {/* the turning page */}
      {turn > 0.02 && (
        <g transform={`scale(${Math.cos((ang * Math.PI) / 180)} 1)`}>
          <rect x={0} y={-236} width={300} height={430} fill={ang < 90 ? "#fbf7ea" : "#efe8d2"} {...O} strokeWidth={4} />
          {ang < 90 && <Words side={1} n={6} />}
        </g>
      )}
      <path d="M 0 -240 V 200" stroke={INK} strokeWidth={6} />
    </g>
  );
};

/** Pen held in a hand position. */
export const Pen: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-8} y={-110} width={16} height={110} rx={6} fill="#2a3a8a" {...O} strokeWidth={4} />
    <path d="M -8 0 L 0 22 L 8 0 Z" fill="#f4f1ea" {...O} strokeWidth={3} />
  </g>
);

/** Ten-dollar bill. */
export const Bill: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-110} y={-52} width={220} height={104} rx={10} fill="#9ed39a" {...O} strokeWidth={5} />
    <rect x={-92} y={-36} width={184} height={72} rx={6} fill="none" stroke="#3a7a4a" strokeWidth={4} />
    <circle r={26} fill="#cdebc8" stroke="#3a7a4a" strokeWidth={4} />
    <text x={0} y={11} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={30} fill="#2e6a3a">$</text>
    <text x={-72} y={-12} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={24} fill="#2e6a3a">10</text>
    <text x={72} y={30} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={24} fill="#2e6a3a">10</text>
  </g>
);

/** 30-day calendar; days <= crossed get a red X drawn on. */
export const Calendar: React.FC<{ x: number; y: number; s?: number; crossed?: number; title?: string }> = ({ x, y, s = 1, crossed = 0, title = "30 DAYS" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-260} width={600} height={520} rx={22} fill="#fff8ea" {...O} strokeWidth={8} />
    <rect x={-300} y={-260} width={600} height={100} rx={22} fill={RED} {...O} strokeWidth={8} />
    <text x={0} y={-190} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={56} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">
      {title}
    </text>
    {Array.from({ length: 30 }).map((_, i) => {
      const cx = -250 + (i % 6) * 100;
      const cy = -130 + Math.floor(i / 6) * 78;
      const k = Math.max(0, Math.min(1, crossed - i));
      return (
        <g key={i}>
          <rect x={cx - 40} y={cy - 30} width={80} height={64} rx={10} fill="#fff" stroke="#c9b99a" strokeWidth={3} />
          <text x={cx} y={cy + 14} textAnchor="middle" fontFamily="Inter Display" fontWeight={800} fontSize={34} fill={INK} opacity={0.75}>
            {i + 1}
          </text>
          {k > 0 && (
            <path d={`M ${cx - 30} ${cy - 22} L ${cx - 30 + 60 * Math.min(1, k * 2)} ${cy - 22 + 48 * Math.min(1, k * 2)} ${k > 0.5 ? `M ${cx + 30} ${cy - 22} L ${cx + 30 - 60 * (k - 0.5) * 2} ${cy - 22 + 48 * (k - 0.5) * 2}` : ""}`} stroke={RED} strokeWidth={9} strokeLinecap="round" />
          )}
        </g>
      );
    })}
  </g>
);

/** A toaster with eyes that follow you. */
export const Toaster: React.FC<{ x: number; y: number; s?: number; eyes?: number; look?: number }> = ({ x, y, s = 1, eyes = 0, look = 0 }) => {
  const f = useT();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -150 0 V -170 Q -150 -230 -90 -230 H 90 Q 150 -230 150 -170 V 0 Z" fill="#cfd6de" {...O} strokeWidth={7} />
      <path d="M -150 -40 H 150" stroke="#9aa5b1" strokeWidth={6} />
      <rect x={-90} y={-246} width={60} height={22} rx={8} fill="#4a4f5a" {...O} strokeWidth={4} />
      <rect x={30} y={-246} width={60} height={22} rx={8} fill="#4a4f5a" {...O} strokeWidth={4} />
      <rect x={150} y={-150} width={34} height={60} rx={8} fill="#4a4f5a" {...O} strokeWidth={4} />
      {eyes > 0 && (
        <g transform={`scale(1 ${eyes})`} transform-origin="0 -120">
          {[-55, 55].map((ex) => (
            <g key={ex}>
              <ellipse cx={ex} cy={-120} rx={36} ry={30} fill="#fff" {...O} strokeWidth={5} />
              <circle cx={ex + look * 14 + Math.sin(f / 9) * 2} cy={-118} r={14} fill={INK} />
              <path d={`M ${ex - 40} ${-162} L ${ex + 34} ${ex < 0 ? -150 : -166}`} stroke={INK} strokeWidth={9} strokeLinecap="round" transform={ex > 0 ? `scale(-1 1) translate(${-2 * ex} 0)` : undefined} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};

/** A sock. */
export const Sock: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -24 -90 H 24 V 10 Q 24 40 60 40 Q 80 40 80 60 Q 80 80 50 80 H -10 Q -24 80 -24 50 Z" fill="#f4f1ea" {...O} strokeWidth={5} />
    <path d="M -24 -70 H 24 M -24 -55 H 24" stroke={RED} strokeWidth={6} />
  </g>
);

/** Toothbrush. */
export const Toothbrush: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-6} y={-120} width={12} height={130} rx={6} fill="#4fb3e8" {...O} strokeWidth={4} />
    <rect x={-10} y={-150} width={20} height={34} rx={4} fill="#fff" {...O} strokeWidth={4} />
  </g>
);

/** Playing-card hand (fan). */
export const CardFan: React.FC<{ x: number; y: number; s?: number; rot?: number; n?: number; back?: boolean }> = ({ x, y, s = 1, rot = 0, n = 5, back = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {Array.from({ length: n }).map((_, i) => {
      const a = (i - (n - 1) / 2) * 12;
      return (
        <g key={i} transform={`rotate(${a} 0 60)`}>
          <rect x={-34} y={-50} width={68} height={96} rx={8} fill={back ? "#c9584a" : "#fff"} {...O} strokeWidth={4} />
          {back ? (
            <rect x={-24} y={-40} width={48} height={76} rx={4} fill="none" stroke="#fff" strokeWidth={3} />
          ) : (
            <text x={-20} y={-20} fontFamily="Inter Display" fontWeight={900} fontSize={22} fill={i % 2 ? RED : INK}>
              {["A", "7", "K", "3", "Q"][i % 5]}
            </text>
          )}
        </g>
      );
    })}
  </g>
);

/** Germ blob with a face. */
export const Germ: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = "#7ccf5a" }) => {
  const f = useT();
  const w = Math.sin(f / 5 + x) * 0.08;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + w)} ${s * (1 - w)})`}>
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 45 + f * 2})`}>
          <path d="M 0 -48 V -66" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <circle cy={-70} r={8} fill={color} stroke={INK} strokeWidth={4} />
        </g>
      ))}
      <circle r={50} fill={color} {...O} />
      <circle cx={-16} cy={-8} r={9} fill="#fff" stroke={INK} strokeWidth={3} />
      <circle cx={16} cy={-8} r={9} fill="#fff" stroke={INK} strokeWidth={3} />
      <circle cx={-14} cy={-6} r={4} fill={INK} />
      <circle cx={18} cy={-6} r={4} fill={INK} />
      <path d="M -18 16 Q 0 28 18 16" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M -28 -24 L -6 -18 M 28 -24 L 6 -18" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

/** A shield (immune system) that can crack. */
export const Shield: React.FC<{ x: number; y: number; s?: number; crack?: number }> = ({ x, y, s = 1, crack = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -140 L 120 -100 Q 120 60 0 140 Q -120 60 -120 -100 Z" fill="#5aa0e8" {...O} strokeWidth={8} />
    <path d="M 0 -110 L 90 -80 Q 90 40 0 106 Q -90 40 -90 -80 Z" fill="#8cc4ff" />
    <path d="M -30 0 L 0 30 L 50 -40" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={1 - crack} />
    {crack > 0 && (
      <path
        d={`M 0 -140 L -16 -80 L 20 -30 L -24 20 L 10 70 L -6 140`}
        stroke={INK}
        strokeWidth={8}
        fill="none"
        strokeDasharray={400}
        strokeDashoffset={400 * (1 - crack)}
        strokeLinejoin="round"
      />
    )}
  </g>
);

/** Laptop (side-on, open) with a screen slot for children (screen space 0..440 × 0..270). */
export const Laptop: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-250} y={-320} width={500} height={320} rx={18} fill="#2b2d36" {...O} />
    <svg x={-220} y={-292} width={440} height={270} viewBox="0 0 440 270" overflow="hidden">
      <rect width={440} height={270} fill="#0d1220" />
      {children}
    </svg>
    <path d="M -300 0 H 300 L 280 28 H -280 Z" fill="#aeb7c2" {...O} />
  </g>
);

/** Rat (lab). */
export const Rat: React.FC<{ x: number; y: number; s?: number; sleepy?: boolean; flip?: boolean }> = ({ x, y, s = 1, sleepy = false, flip = false }) => {
  const f = useT();
  const tail = Math.sin(f / 6) * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d={`M -80 -20 Q -150 ${-30 + tail} -190 ${10 - tail}`} stroke="#e8a0a8" strokeWidth={9} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={-40} rx={90} ry={55} fill="#f4f1ea" {...O} />
      <ellipse cx={86} cy={-58} rx={52} ry={40} fill="#f4f1ea" {...O} />
      <circle cx={70} cy={-104} r={24} fill="#f9c9cf" {...O} strokeWidth={5} />
      <circle cx={138} cy={-52} r={9} fill="#e8a0a8" stroke={INK} strokeWidth={3} />
      {sleepy ? <path d="M 92 -70 q 12 8 24 0" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" /> : <circle cx={104} cy={-68} r={8} fill={RED} stroke={INK} strokeWidth={3} />}
      <path d="M 130 -48 L 170 -56 M 130 -44 L 172 -40" stroke={INK} strokeWidth={3} />
      <path d="M -40 10 V 14 M 40 10 V 14" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    </g>
  );
};

/** Record book (generic, no logos). */
export const RecordBook: React.FC<{ x: number; y: number; s?: number; open?: number; stamp?: number }> = ({ x, y, s = 1, open = 1, stamp = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-320} y={-220} width={640} height={440} rx={20} fill="#c99a3a" {...O} strokeWidth={8} />
    <g transform={`scale(${open} 1)`}>
      <rect x={-300} y={-204} width={290} height={408} fill="#fbf7ea" {...O} strokeWidth={4} />
      <rect x={10} y={-204} width={290} height={408} fill="#fbf7ea" {...O} strokeWidth={4} />
      <text x={-155} y={-140} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={34} fill={INK}>
        LONGEST
      </text>
      <text x={-155} y={-100} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={34} fill={INK}>
        AWAKE
      </text>
      <text x={-155} y={0} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={64} fill={RED}>
        18d 21h
      </text>
      <text x={-155} y={60} textAnchor="middle" fontFamily="Inter Display" fontWeight={700} fontSize={28} fill={INK} opacity={0.7}>
        last record · 1986
      </text>
      {[-120, -70, -20, 30, 80].map((ly) => (
        <path key={ly} d={`M 40 ${ly} H 270`} stroke="#cfc4a8" strokeWidth={8} strokeLinecap="round" />
      ))}
    </g>
    {stamp > 0 && (
      <g transform={`translate(150 40) rotate(-14) scale(${1.6 - 0.6 * stamp})`} opacity={stamp}>
        <rect x={-190} y={-60} width={380} height={120} rx={14} fill="none" stroke={RED} strokeWidth={12} />
        <text x={0} y={-6} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={46} fill={RED}>
          NO LONGER
        </text>
        <text x={0} y={42} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={46} fill={RED}>
          COUNTED
        </text>
      </g>
    )}
  </g>
);

/** Warning sign (triangle). */
export const Warn: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 -170 L 180 140 H -180 Z" fill={YEL} {...O} strokeWidth={12} strokeLinejoin="round" />
    <rect x={-16} y={-70} width={32} height={120} rx={14} fill={INK} />
    <circle cy={92} r={20} fill={INK} />
  </g>
);

/** Chips bag. */
export const Chips: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -70 -110 L 70 -110 L 80 90 L -80 90 Z" fill="#e5533d" {...O} />
    <path d="M -70 -110 l 14 -14 l 14 14 l 14 -14 l 14 14 l 14 -14 l 14 14 l 14 -14 l 14 14 l 14 -14 l 14 14" fill="none" stroke={INK} strokeWidth={5} />
    <circle cy={-10} r={40} fill={YEL} stroke={INK} strokeWidth={5} />
    <text y={4} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={30} fill={INK}>
      CHIPS
    </text>
  </g>
);

/** Game controller held in both hands. */
export const Pad: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -110 -30 Q -110 -60 -70 -60 H 70 Q 110 -60 110 -30 L 130 50 Q 136 80 104 80 Q 84 80 70 50 H -70 Q -84 80 -104 80 Q -136 80 -130 50 Z" fill="#3a3f4a" {...O} />
    <circle cx={-60} cy={-14} r={16} fill="#555" stroke={INK} strokeWidth={4} />
    <circle cx={60} cy={-24} r={9} fill={RED} />
    <circle cx={84} cy={-6} r={9} fill={YEL} />
  </g>
);

/** Pancake (with syrup), for the "Pancake." moment. */
export const Pancake: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {[30, 0, -30].map((dy, i) => (
      <ellipse key={i} cx={0} cy={dy} rx={120} ry={36} fill="#e8b46a" {...O} />
    ))}
    <path d="M -80 -50 Q 0 -80 80 -50 Q 70 -20 50 -30 Q 40 10 26 -20 Q 0 0 -20 -30 Q -50 0 -60 -30 Z" fill="#a0521e" opacity={0.9} />
    <rect x={-20} y={-80} width={40} height={24} rx={4} fill="#ffe680" {...O} strokeWidth={4} />
  </g>
);

/** Spoon (for the shower scene). */
export const Spoon: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-7} y={0} width={14} height={120} rx={7} fill="#cfd6de" {...O} strokeWidth={4} />
    <ellipse cx={0} cy={-20} rx={28} ry={38} fill="#cfd6de" {...O} strokeWidth={4} />
  </g>
);

/** Water glass that can tip over (tip 0..1). */
export const Glass: React.FC<{ x: number; y: number; s?: number; tip?: number; spill?: number }> = ({ x, y, s = 1, tip = 0, spill = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {spill > 0 && <ellipse cx={90 * spill} cy={4} rx={40 + 120 * spill} ry={10 + 8 * spill} fill="#8fd0f5" opacity={0.85} stroke={INK} strokeWidth={3} />}
    <g transform={`rotate(${tip * 95} 30 0)`}>
      <path d="M -36 -120 L 36 -120 L 28 0 H -28 Z" fill="rgba(200,235,255,0.55)" {...O} strokeWidth={5} />
      <path d={`M -32 -80 L 32 -80 L 28 -4 H -28 Z`} fill="#8fd0f5" opacity={1 - spill} />
    </g>
  </g>
);

/** Brain cross-section cells with washing fluid between them (wash 0..1 = flow intensity, dirt 0..1). */
export const BrainCells: React.FC<{ x: number; y: number; s?: number; wash?: number; dirt?: number; gap?: number }> = ({ x, y, s = 1, wash = 0, dirt = 0, gap = 0 }) => {
  const f = useT();
  const cells: [number, number][] = [];
  for (let r = 0; r < 4; r++) for (let q = 0; q < 6; q++) cells.push([-375 + q * 150 + (r % 2) * 75, -195 + r * 130]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-470} y={-290} width={940} height={580} rx={40} fill="#3a2040" {...O} strokeWidth={8} />
      <clipPath id="bc-clip">
        <rect x={-462} y={-282} width={924} height={564} rx={34} />
      </clipPath>
      <g clipPath="url(#bc-clip)">
        {wash > 0 &&
          Array.from({ length: 14 }).map((_, i) => {
            const yy = -280 + i * 42;
            const off = ((f * 9 * wash + i * 60) % 1000) - 500;
            return <path key={i} d={`M -500 ${yy} q 60 -18 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0`} transform={`translate(${off} 0)`} stroke="#7fd8ff" strokeWidth={10} fill="none" opacity={0.55 * wash} strokeLinecap="round" />;
          })}
        {cells.map(([cx, cy], i) => {
          const r = 62 - gap * 16 + Math.sin(f / 12 + i) * 2;
          return (
            <g key={i}>
              <circle cx={cx} cy={cy} r={r} fill="#f2a6b8" {...O} strokeWidth={5} />
              <circle cx={cx - 10} cy={cy - 8} r={r * 0.32} fill="#c9768a" />
            </g>
          );
        })}
        {dirt > 0 &&
          Array.from({ length: 40 }).map((_, i) => {
            const px = -440 + rnd(i) * 880 + (wash > 0 ? ((f * 10 * wash + i * 37) % 1000) : 0);
            const py = -260 + rnd(i + 99) * 520;
            return <circle key={i} cx={((px + 460) % 920) - 460} cy={py} r={8 + rnd(i + 5) * 10} fill="#6a5a2a" stroke={INK} strokeWidth={3} opacity={dirt} />;
          })}
      </g>
    </g>
  );
};

/** Whole-frame wiggle (hallucination): wraps HTML children in an animated SVG displacement filter. */
export const Wiggle: React.FC<{ k: number; children: React.ReactNode; id?: string }> = ({ k, children, id = "wig" }) => {
  const f = useT();
  if (k <= 0.001) return <AbsoluteFill>{children}</AbsoluteFill>;
  return (
    <AbsoluteFill>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency={`${0.004 + 0.002 * Math.sin(f / 20)} 0.008`} numOctaves={2} seed={Math.floor(f / 3) % 50} />
          <feDisplacementMap in="SourceGraphic" scale={k * 38} />
        </filter>
      </svg>
      <AbsoluteFill style={{ filter: `url(#${id})` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Tired-eyes vignette that closes in (k 0..1) with slow "heavy blink" pulses. */
export const TiredVignette: React.FC<{ k: number; blinkAt?: number[] }> = ({ k, blinkAt = [] }) => {
  const f = useT();
  const blink = blinkAt.reduce((a, t) => Math.max(a, interpolate(f, [t, t + 6, t + 14, t + 26], [0, 1, 1, 0], C)), 0);
  const r = 78 - 30 * k;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {k > 0 && <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, transparent ${r}%, rgba(6,4,14,${0.75 * k}) ${r + 22}%)` }} />}
      {blink > 0 && (
        <>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: `${blink * 52}%`, background: "#05030a", borderBottomLeftRadius: "50% 30%", borderBottomRightRadius: "50% 30%" }} />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${blink * 52}%`, background: "#05030a", borderTopLeftRadius: "50% 30%", borderTopRightRadius: "50% 30%" }} />
        </>
      )}
    </AbsoluteFill>
  );
};

/** Microsleep: the world freezes grey with a timecode skip. spans: [[start, end], ...] */
export const MicroFreeze: React.FC<{ spans: [number, number][]; children: React.ReactNode }> = ({ spans, children }) => {
  const f = useT();
  const span = spans.find(([a, b]) => f >= a && f <= b + 6);
  const k = span ? Math.min(interpolate(f, [span[0], span[0] + 3], [0, 1], C), interpolate(f, [span[1], span[1] + 6], [1, 0], C)) : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ filter: k > 0 ? `grayscale(${k}) contrast(${1 + 0.2 * k}) brightness(${1 - 0.25 * k})` : undefined }}>{children}</AbsoluteFill>
      {k > 0 && (
        <AbsoluteFill style={{ pointerEvents: "none" }}>
          <AbsoluteFill style={{ opacity: 0.35 * k, background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.5) 0px, rgba(0,0,0,0.5) 2px, transparent 2px, transparent 6px)" }} />
          <div style={{ position: "absolute", right: 70, bottom: 60, opacity: k, fontFamily: "JetBrains Mono", fontWeight: 800, fontSize: 52, color: "#fff", textShadow: "4px 4px 0 #000" }}>❚❚ MICROSLEEP</div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** Big chapter card: "DAY 5" slamming in with a stamp feel (inside an svg). */
export const DayStamp: React.FC<{ text: string; x?: number; y?: number; at: number; out?: number; color?: string; size?: number }> = ({ text, x = 960, y = 150, at, out, color = "#fff", size = 110 }) => {
  const f = useT();
  if (f < at - 1 || (out !== undefined && f > out + 10)) return null;
  const p = sp(f, at, 9, 170);
  const pOut = out !== undefined ? interpolate(f, [out, out + 10], [1, 0], C) : 1;
  const sc = (2.2 - 1.2 * p) * pOut;
  return (
    <g transform={`translate(${x} ${y}) rotate(${-4 + Math.sin(f / 21) * 1.5}) scale(${sc})`} opacity={Math.min(1, p * 1.6) * pOut}>
      <text x={0} y={size * 0.35} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={size} fill={color} stroke={INK} strokeWidth={size * 0.17} paintOrder="stroke" strokeLinejoin="round">
        {text}
      </text>
    </g>
  );
};

/** Particle burst (confetti / sparks) from a point starting at `at`. */
export const Burst: React.FC<{ x: number; y: number; at: number; n?: number; colors?: string[]; spread?: number; life?: number }> = ({ x, y, at, n = 26, colors = [YEL, RED, "#7fd8ff", "#9ed39a", "#fff"], spread = 520, life = 60 }) => {
  const f = useT() - at;
  if (f < 0 || f > life) return null;
  const t = f / life;
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const a = rnd(i) * Math.PI * 2;
        const v = 0.4 + rnd(i + 7) * 0.6;
        const px = x + Math.cos(a) * spread * v * kf(f, [[0, 0], [life, 1]], OUT);
        const py = y + Math.sin(a) * spread * v * kf(f, [[0, 0], [life, 1]], OUT) * 0.7 + 400 * t * t;
        return <rect key={i} x={px - 9} y={py - 5} width={18} height={10} rx={3} fill={colors[i % colors.length]} stroke={INK} strokeWidth={2} transform={`rotate(${f * 12 + i * 40} ${px} ${py})`} opacity={1 - t * t} />;
      })}
    </g>
  );
};

/** Clock that spins fast (time passing). */
export const SpinClock: React.FC<{ x: number; y: number; s?: number; speed?: number; color?: string }> = ({ x, y, s = 1, speed = 1, color = "#fff8ea" }) => {
  const f = useT();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={120} fill={color} {...O} strokeWidth={10} />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={-5} y={-108} width={10} height={i % 3 === 0 ? 22 : 12} fill={INK} transform={`rotate(${i * 30})`} />
      ))}
      <path d="M 0 0 V -60" stroke={INK} strokeWidth={12} strokeLinecap="round" transform={`rotate(${f * 1.5 * speed})`} />
      <path d="M 0 0 V -90" stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${f * 18 * speed})`} />
      <circle r={10} fill={RED} stroke={INK} strokeWidth={3} />
    </g>
  );
};

/** Pulsing headache lines around a head point. */
export const Throb: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => {
  const f = useT();
  if (k <= 0) return null;
  const p = (Math.sin(f / 3.2) + 1) / 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${1 + 0.1 * p})`} opacity={k}>
      {[-150, -110, -70, 70, 110, 150].map((a, i) => (
        <path key={i} d="M 0 -200 L 0 -250" stroke={RED} strokeWidth={12} strokeLinecap="round" transform={`rotate(${a * 0.5 + (i < 3 ? -20 : 20)})`} />
      ))}
      <path d="M -40 -230 l 16 -24 l 10 18 l 16 -24" stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(-130 40)" />
      <path d="M -40 -230 l 16 -24 l 10 18 l 16 -24" stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(150 40)" />
    </g>
  );
};

/** Ants crawling in a stream along a path across the floor. */
export const Ants: React.FC<{ y: number; k: number; n?: number }> = ({ y, k, n = 30 }) => {
  const f = useT();
  if (k <= 0) return null;
  return (
    <g opacity={k}>
      {Array.from({ length: n }).map((_, i) => {
        const x = ((f * (4 + rnd(i) * 3) + i * 97) % 2400) - 240;
        const yy = y + rnd(i + 3) * 200 + Math.sin(x / 60 + i) * 10;
        return (
          <g key={i} transform={`translate(${x} ${yy})`}>
            <ellipse cx={-10} cy={0} rx={9} ry={6} fill={INK} />
            <ellipse cx={6} cy={0} rx={7} ry={5} fill={INK} />
            <path d={`M -6 0 l -6 ${6 + Math.sin(f + i) * 3} M 2 0 l 4 ${7 - Math.sin(f + i) * 3} M -2 0 l 0 -8`} stroke={INK} strokeWidth={2} />
          </g>
        );
      })}
    </g>
  );
};

/** Wrap content in a soft tilt that drifts (the drunk/tired camera). */
export const useDrunk = (k: number) => {
  const f = useT();
  return {
    rot: Math.sin(f / 37) * 3 * k,
    dx: Math.sin(f / 29) * 30 * k,
    dy: Math.cos(f / 31) * 16 * k,
  };
};

/** Text pop helper for HTML overlays. */
export const popIn = (f: number, at: number) => interpolate(f, [at, at + 9], [0, 1], { ...C, easing: BACK });

/** Converts 30 fps frames to real frames (for Sequences). */
export const useK = () => useVideoConfig().fps / 30;

import { useCurrentFrame } from "remotion";
import { INK } from "../demo/Kid";
import { YELLOW } from "../full/kit";

// Episode 3 props. Same rules as the rest of the show: flat colours, thick INK outlines.
const O = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const };

/** Lemon cake on a plate. `candles` lit candles; `flat` 0..1 squashes it (posted cakes). */
export const LemonCake: React.FC<{ x: number; y: number; s?: number; candles?: number; lit?: boolean; label?: string; flat?: number }> = ({ x, y, s = 1, candles = 0, lit = true, label, flat = 0 }) => {
  const f = useCurrentFrame();
  const h = 120 * (1 - flat * 0.6);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={190} ry={30} fill="#f4f1ea" {...O} />
      <rect x={-150} y={-h} width={300} height={h} rx={18} fill="#ffe27a" {...O} />
      <path d={`M -150 ${-h + 22} Q -110 ${-h + 52} -70 ${-h + 22} Q -30 ${-h + 52} 10 ${-h + 22} Q 50 ${-h + 52} 90 ${-h + 22} Q 120 ${-h + 46} 150 ${-h + 22} V ${-h + 10} H -150 Z`} fill="#fff8d6" />
      <ellipse cx={0} cy={-h} rx={150} ry={26} fill="#fff8d6" {...O} />
      {[-90, -30, 30, 90].map((lx) => (
        <ellipse key={lx} cx={lx} cy={-h - 2} rx={16} ry={7} fill="#f2c14e" stroke={INK} strokeWidth={3} />
      ))}
      {Array.from({ length: candles }).map((_, i) => {
        const cx = -110 + (220 / Math.max(1, candles - 1)) * i;
        const flick = Math.sin(f / 3 + i) * 3;
        return (
          <g key={i}>
            <rect x={cx - 7} y={-h - 70} width={14} height={60} rx={4} fill={i % 2 ? "#7fc4ec" : "#ff8a65"} stroke={INK} strokeWidth={3} />
            {lit && <path d={`M ${cx} ${-h - 104 + flick} Q ${cx + 12} ${-h - 84} ${cx} ${-h - 72} Q ${cx - 12} ${-h - 84} ${cx} ${-h - 104 + flick} Z`} fill={YELLOW} stroke="#e5533d" strokeWidth={3} />}
            {!lit && <path d={`M ${cx} ${-h - 74} q 8 -16 0 -30 q -8 -14 4 -28`} stroke="#bbb" strokeWidth={4} fill="none" opacity={0.7} />}
          </g>
        );
      })}
      {label && (
        <text x={0} y={-h / 2 + 14} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={54} fill="#b5562e">
          {label}
        </text>
      )}
    </g>
  );
};

/** Biscuit's tiny wooden ramp up to the bed. */
export const Ramp: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -160 0 L 160 -150 L 160 0 Z" fill="#c98a4a" {...O} />
    {[-100, -40, 20, 80, 130].map((rx, i) => (
      <path key={i} d={`M ${rx} ${-((rx + 160) / 320) * 150} l 10 ${0}`} stroke="#8a5a2a" strokeWidth={10} strokeLinecap="round" />
    ))}
  </g>
);

/** A small blood vial with a label. */
export const Vial: React.FC<{ x: number; y: number; s?: number; r?: number; label?: string }> = ({ x, y, s = 1, r = 0, label = "J.D. – AGE 40" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-34} y={-150} width={68} height={190} rx={30} fill="#f4f8fb" {...O} />
    <rect x={-28} y={-60} width={56} height={94} rx={24} fill="#c2273a" />
    <rect x={-42} y={-180} width={84} height={44} rx={10} fill="#3f8fd8" {...O} />
    <rect x={-30} y={-120} width={60} height={46} fill="#fff" stroke={INK} strokeWidth={3} />
    <text x={0} y={-92} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={11} fill={INK}>
      {label}
    </text>
  </g>
);

/** Turritopsis: a jellyfish that shrinks back (t=1) into a little polyp. */
export const Jellyfish: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 10) * 10;
  const k = 1 - t * 0.65;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <g transform={`scale(${k})`} opacity={1 - t * 0.2}>
        <path d="M -110 0 Q -110 -120 0 -120 Q 110 -120 110 0 Q 55 22 0 6 Q -55 22 -110 0 Z" fill="#ffb3c7" fillOpacity={0.85} {...O} />
        <circle cx={0} cy={-52} r={28} fill="#e5533d" opacity={0.75} />
        {[-80, -40, 0, 40, 80].map((tx, i) => (
          <path key={i} d={`M ${tx} 6 q ${12 * Math.sin(f / 8 + i)} 60 0 120 q ${-12 * Math.sin(f / 8 + i)} 50 0 100`} stroke="#ff8aa8" strokeWidth={8} fill="none" strokeLinecap="round" />
        ))}
      </g>
      {t > 0.2 && (
        <g opacity={Math.min(1, (t - 0.2) * 2)} transform="translate(0 280)">
          <rect x={-90} y={0} width={180} height={18} rx={9} fill="#7a5a3a" />
          {[-50, 0, 50].map((px) => (
            <g key={px}>
              <path d={`M ${px} 0 V -70`} stroke="#ffb3c7" strokeWidth={12} strokeLinecap="round" />
              <circle cx={px} cy={-78} r={16} fill="#ffb3c7" stroke={INK} strokeWidth={4} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};

/** A slow, ancient Greenland shark. */
export const Shark: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 14) * 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M -300 0 Q -200 -90 60 -70 Q 220 -60 300 0 Q 220 60 60 60 Q -200 70 -300 0 Z`} fill="#6b7a86" {...O} />
      <path d="M -300 0 Q -200 30 60 40 Q 220 40 300 0 Q 220 60 60 60 Q -200 70 -300 0 Z" fill="#9aa7b1" />
      <path d={`M -290 0 L -400 ${-80 + sw} L -370 0 L -400 ${80 + sw} Z`} fill="#6b7a86" {...O} />
      <path d="M -40 -68 L 0 -140 L 40 -66 Z" fill="#6b7a86" {...O} />
      <path d="M 20 40 L -30 110 L 70 50 Z" fill="#6b7a86" {...O} />
      <circle cx={220} cy={-10} r={11} fill="#cfe8ff" stroke={INK} strokeWidth={4} />
      <path d="M 250 25 Q 270 30 285 18" stroke={INK} strokeWidth={5} fill="none" />
      {[120, 140, 160].map((gx) => (
        <path key={gx} d={`M ${gx} -20 q -8 20 0 40`} stroke={INK} strokeWidth={4} fill="none" />
      ))}
    </g>
  );
};

/** Old photo print. Children are drawn through a sepia/greyscale filter. */
export const OldPhoto: React.FC<{ id: string; x: number; y: number; w?: number; h?: number; r?: number; year: string; children?: React.ReactNode }> = ({ id, x, y, w = 520, h = 400, r = 0, year, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <defs>
      <filter id={`sep-${id}`}>
        <feColorMatrix type="matrix" values="0.39 0.77 0.19 0 0  0.35 0.69 0.17 0 0  0.27 0.53 0.13 0 0  0 0 0 1 0" />
      </filter>
      <clipPath id={`clip-${id}`}>
        <rect x={-w / 2 + 24} y={-h / 2 + 24} width={w - 48} height={h - 90} />
      </clipPath>
    </defs>
    <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} fill="rgba(0,0,0,0.3)" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#f6efe0" {...O} />
    <g clipPath={`url(#clip-${id})`} filter={`url(#sep-${id})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#c9b79a" />
      {children}
    </g>
    <rect x={-w / 2 + 24} y={-h / 2 + 24} width={w - 48} height={h - 90} fill="none" stroke={INK} strokeWidth={3} />
    <text x={0} y={h / 2 - 22} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={34} fill="#5a4a3a">
      {year}
    </text>
  </g>
);

/** Flower shop front (drawn at origin = bottom-centre of the facade). */
export const FlowerShop: React.FC<{ x: number; y: number; s?: number; name?: string }> = ({ x, y, s = 1, name = "ELENA'S FLOWERS" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-460} y={-640} width={920} height={640} fill="#e8d6b8" {...O} />
    <rect x={-480} y={-700} width={960} height={90} fill="#2f6f4f" {...O} />
    <text x={0} y={-640} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={54} fill="#fff8ea">
      {name}
    </text>
    {Array.from({ length: 8 }).map((_, i) => (
      <path key={i} d={`M ${-480 + i * 120} -610 h 120 v 50 q -60 34 -120 0 Z`} fill={i % 2 ? "#fff8ea" : "#d9534f"} stroke={INK} strokeWidth={4} />
    ))}
    <rect x={-400} y={-500} width={420} height={330} fill="#bfe4f2" {...O} />
    <rect x={120} y={-500} width={220} height={500} fill="#6b4226" {...O} />
    <circle cx={310} cy={-250} r={10} fill={YELLOW} stroke={INK} strokeWidth={3} />
    {[-360, -260, -160, -60].map((bx, i) => (
      <g key={bx}>
        <rect x={bx - 36} y={-120} width={72} height={100} rx={8} fill="#8a5a3a" {...O} />
        {[-22, 0, 22].map((fx) => (
          <g key={fx}>
            <path d={`M ${bx + fx} -120 V -170`} stroke="#3a7f4a" strokeWidth={6} />
            <circle cx={bx + fx} cy={-180} r={16} fill={["#ff6b8a", YELLOW, "#ff8a65", "#c58cff"][(i + fx / 22 + 4) % 4]} stroke={INK} strokeWidth={3} />
          </g>
        ))}
      </g>
    ))}
  </g>
);

/** Upright piano. */
export const Piano: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-420} width={520} height={420} rx={14} fill="#2b2d36" {...O} />
    <rect x={-240} y={-230} width={480} height={60} fill="#f4f1ea" {...O} />
    {Array.from({ length: 13 }).map((_, i) => (
      <path key={i} d={`M ${-240 + i * 37} -230 V -170`} stroke={INK} strokeWidth={3} />
    ))}
    {[0, 1, 3, 4, 5, 7, 8, 10, 11].map((i) => (
      <rect key={i} x={-240 + i * 37 + 26} y={-230} width={20} height={36} fill={INK} />
    ))}
    <rect x={-120} y={-360} width={240} height={90} fill="#f4f1ea" {...O} />
    <path d="M -100 -330 h 40 m 20 0 h 60 m 20 0 h 40 M -100 -300 h 80 m 20 0 h 80" stroke={INK} strokeWidth={4} />
  </g>
);

/** Big age counter badge used across the montage. */
export const AgeBadge: React.FC<{ x: number; y: number; age: number; s?: number; real?: boolean }> = ({ x, y, age, s = 1, real = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-70} width={340} height={140} rx={30} fill="#fff8ea" {...O} />
    <text x={0} y={-12} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={34} fill="#8a7a6a">
      {real ? "REAL AGE" : "LOOKS"}
    </text>
    <text x={0} y={52} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={72} fill={INK}>
      {age}
    </text>
  </g>
);

/** Driver's licence card. */
export const License: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-170} y={-105} width={340} height={210} rx={18} fill="#dff0ff" {...O} />
    <rect x={-170} y={-105} width={340} height={46} rx={18} fill="#3f8fd8" />
    <text x={-150} y={-72} fontFamily="Inter Display" fontWeight={900} fontSize={24} fill="#fff">
      DRIVER LICENCE
    </text>
    <rect x={-150} y={-40} width={110} height={130} rx={8} fill="#f2b33d" stroke={INK} strokeWidth={4} />
    <circle cx={-95} cy={0} r={30} fill="#c98d62" stroke={INK} strokeWidth={4} />
    <path d="M -125 -20 Q -95 -48 -65 -20" fill="#3a2414" />
    {[-20, 10, 40, 70].map((ly) => (
      <rect key={ly} x={-20} y={ly} width={150 - (ly % 3) * 10} height={12} rx={6} fill="#9fb7cf" />
    ))}
  </g>
);

/** TV with a news broadcast; children are drawn inside the screen (screen box -260..260 x -150..150). */
export const NewsTV: React.FC<{ x: number; y: number; s?: number; headline: string; children?: React.ReactNode }> = ({ x, y, s = 1, headline, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <clipPath id="newsclip">
        <rect x={-260} y={-150} width={520} height={300} />
      </clipPath>
    </defs>
    <rect x={-290} y={-180} width={580} height={360} rx={24} fill="#2b2d36" {...O} />
    <g clipPath="url(#newsclip)">
      <rect x={-260} y={-150} width={520} height={300} fill="#1e4a7a" />
      {children}
      <rect x={-260} y={70} width={520} height={80} fill="#c2273a" />
      <text x={-245} y={102} fontFamily="Inter Display" fontWeight={900} fontSize={22} fill="#fff">
        BREAKING
      </text>
      <text x={-245} y={134} fontFamily="Inter Display" fontWeight={800} fontSize={24} fill="#fff">
        {headline}
      </text>
    </g>
    <path d="M -60 180 L -90 230 M 60 180 L 90 230" stroke={INK} strokeWidth={10} strokeLinecap="round" />
  </g>
);

/** Moving van with boxes. */
export const Van: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-300} width={420} height={250} rx={16} fill="#f4f1ea" {...O} />
    <path d="M 120 -220 H 230 L 300 -140 V -50 H 120 Z" fill="#ff8a65" {...O} />
    <rect x={150} y={-200} width={70} height={60} fill="#bfe4f2" stroke={INK} strokeWidth={4} />
    <text x={-90} y={-160} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={44} fill="#ff8a65">
      MOVING
    </text>
    {[-200, 180].map((wx) => (
      <g key={wx}>
        <circle cx={wx} cy={-40} r={46} fill="#2b2d36" {...O} />
        <circle cx={wx} cy={-40} r={16} fill="#aeb7c2" />
      </g>
    ))}
  </g>
);

export const Box: React.FC<{ x: number; y: number; s?: number; label?: string }> = ({ x, y, s = 1, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-130} width={180} height={130} fill="#c98a4a" {...O} />
    <path d="M -90 -130 L 0 -100 L 90 -130" stroke={INK} strokeWidth={4} fill="none" />
    {label && (
      <text x={0} y={-50} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={26} fill="#5a3a1a">
        {label}
      </text>
    )}
  </g>
);

/** Letter envelope. */
export const Envelope: React.FC<{ x: number; y: number; s?: number; r?: number; open?: number }> = ({ x, y, s = 1, r = 0, open = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-150} y={-95} width={300} height={190} rx={10} fill="#f2e6c9" {...O} />
    <path d={`M -150 -95 L 0 ${-95 + 110 * (1 - open * 2)} L 150 -95`} fill="#e6d6b0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -150 95 L -20 0 M 150 95 L 20 0" stroke={INK} strokeWidth={4} />
  </g>
);

/** Armchair (front view). */
export const Armchair: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = "#7a8fb0" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-210} y={-520} width={420} height={360} rx={60} fill={color} {...O} />
    <rect x={-260} y={-300} width={110} height={300} rx={40} fill={color} {...O} />
    <rect x={150} y={-300} width={110} height={300} rx={40} fill={color} {...O} />
    <rect x={-160} y={-200} width={320} height={120} rx={20} fill={color} {...O} />
  </g>
);

/** Bar counter with bottles behind it. */
export const BarCounter: React.FC<{ y?: number }> = ({ y = 720 }) => (
  <g>
    <rect x={-300} y={y - 420} width={2600} height={30} fill="#6b4226" {...O} />
    {Array.from({ length: 16 }).map((_, i) => (
      <g key={i} transform={`translate(${60 + i * 120} ${y - 420})`}>
        <rect x={-18} y={-110} width={36} height={110} rx={10} fill={["#3f8f5f", "#b5562e", "#3f6fbf", "#c9a24a"][i % 4]} {...O} />
        <rect x={-8} y={-140} width={16} height={34} fill={["#3f8f5f", "#b5562e", "#3f6fbf", "#c9a24a"][i % 4]} stroke={INK} strokeWidth={4} />
      </g>
    ))}
    <rect x={-300} y={y} width={2600} height={60} fill="#8a5a3a" {...O} />
    <rect x={-300} y={y + 60} width={2600} height={400} fill="#5e3a22" {...O} />
  </g>
);

/** Finish-line banner. */
export const FinishBanner: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -520 0 V 560 M 520 0 V 560" stroke="#5a6370" strokeWidth={18} />
    <rect x={-520} y={0} width={1040} height={120} fill="#e5533d" {...O} />
    <text x={0} y={84} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={72} fill="#fff">
      FINISH
    </text>
  </g>
);

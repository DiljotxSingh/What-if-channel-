import { useCurrentFrame } from "remotion";
import { INK } from "../demo/Kid";
import { YELLOW } from "../full/kit";

// Episode 4 props. Each drawn around its own origin (usually bottom-centre).
const O = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const };

/** Wall clock showing a given time; `tick` makes the second hand move. */
export const WallClock: React.FC<{ x: number; y: number; s?: number; h: number; m: number; red?: boolean; tick?: boolean }> = ({ x, y, s = 1, h, m, red = false, tick = true }) => {
  const f = useCurrentFrame();
  const sec = tick ? (f / 30) * 6 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={130} fill={red ? "#3a0f14" : "#fff8ea"} {...O} strokeWidth={10} />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={-5} y={-118} width={10} height={i % 3 === 0 ? 24 : 12} fill={red ? "#ff8a8a" : INK} transform={`rotate(${i * 30})`} />
      ))}
      <path d="M 0 0 L 0 -62" stroke={red ? "#ff8a8a" : INK} strokeWidth={14} strokeLinecap="round" transform={`rotate(${(h % 12) * 30 + m * 0.5})`} />
      <path d="M 0 0 L 0 -96" stroke={red ? "#ff8a8a" : INK} strokeWidth={9} strokeLinecap="round" transform={`rotate(${m * 6})`} />
      <path d="M 0 16 L 0 -104" stroke="#e5533d" strokeWidth={4} strokeLinecap="round" transform={`rotate(${sec})`} />
      <circle r={12} fill="#e5533d" stroke={INK} strokeWidth={4} />
    </g>
  );
};

/** Big digital clock panel, e.g. "11:58 PM". */
export const Digital: React.FC<{ x: number; y: number; s?: number; text: string; red?: boolean }> = ({ x, y, s = 1, text, red = true }) => {
  const f = useCurrentFrame();
  const blink = Math.floor(f / 15) % 2 === 0;
  const [hh, rest] = text.split(":");
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-330} y={-110} width={660} height={220} rx={30} fill="#120c18" {...O} strokeWidth={10} />
      <text x={0} y={52} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={150} fill={red ? "#ff4f4f" : YELLOW} style={{ filter: `drop-shadow(0 0 18px ${red ? "#ff3b3b" : YELLOW})` }}>
        {hh}
        <tspan opacity={blink ? 1 : 0.15}>:</tspan>
        {rest}
      </text>
    </g>
  );
};

export const Table: React.FC<{ x: number; y: number; w?: number; color?: string }> = ({ x, y, w = 760, color = "#a0683f" }) => (
  <g>
    <rect x={x - w / 2} y={y} width={w} height={34} rx={10} fill={color} {...O} />
    <path d={`M ${x - w / 2 + 50} ${y + 34} V ${y + 260} M ${x + w / 2 - 50} ${y + 34} V ${y + 260}`} stroke={INK} strokeWidth={18} />
  </g>
);

export const CerealBowl: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-40, -10, 20, 45, -25, 5, 32].map((cx, i) => (
      <circle key={i} cx={cx} cy={-62 - (i % 3) * 8} r={13} fill="#e8a43a" stroke={INK} strokeWidth={3} />
    ))}
    <path d="M -90 -60 H 90 Q 85 0 0 0 Q -85 0 -90 -60 Z" fill="#7fc4ec" {...O} />
    <path d="M 40 -70 L 120 -150" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <path d="M 40 -70 L 120 -150" stroke="#d9dde2" strokeWidth={7} strokeLinecap="round" />
  </g>
);

/** Bus interior backdrop: windows with a moving city outside, rails, seats. */
export const BusInside: React.FC<{ speed?: number; dark?: boolean }> = ({ speed = 6, dark = false }) => {
  const f = useCurrentFrame();
  const off = (f * speed) % 600;
  return (
    <g>
      <rect x={-300} y={-300} width={2520} height={1700} fill={dark ? "#3b4252" : "#cfd6dd"} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={-120 + i * 560} y={140} width={460} height={300} rx={20} fill="#8fc7e8" {...O} />
          <g clipPath={`url(#busw${i})`}>
            <defs>
              <clipPath id={`busw${i}`}>
                <rect x={-120 + i * 560} y={140} width={460} height={300} rx={20} />
              </clipPath>
            </defs>
            {Array.from({ length: 10 }).map((_, k) => (
              <rect key={k} x={-120 + i * 560 + ((k * 170 - off + 3000) % 1200) - 300} y={260 - (k % 3) * 50} width={130} height={300} fill={["#7a8fb0", "#9aa7c4", "#5f7090"][k % 3]} stroke={INK} strokeWidth={4} />
            ))}
          </g>
        </g>
      ))}
      <rect x={-300} y={90} width={2520} height={18} fill="#aeb7c2" {...O} />
      {Array.from({ length: 9 }).map((_, i) => (
        <g key={i}>
          <path d={`M ${-100 + i * 260} 108 V 170`} stroke={INK} strokeWidth={6} />
          <path d={`M ${-120 + i * 260} 170 h 40 v 40 h -40 z`} fill="none" stroke={YELLOW} strokeWidth={8} />
        </g>
      ))}
      <rect x={-300} y={820} width={2520} height={600} fill={dark ? "#2b2d36" : "#5f6670"} {...O} />
    </g>
  );
};

export const BusSeat: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-420} width={60} height={300} rx={20} fill="#3f6fbf" {...O} />
    <rect x={-150} y={-160} width={300} height={70} rx={20} fill="#3f6fbf" {...O} />
    <path d="M -100 -90 V 0 M 100 -90 V 0" stroke={INK} strokeWidth={14} />
  </g>
);

/** Café counter with espresso machine. */
export const CafeCounter: React.FC<{ y?: number }> = ({ y = 700 }) => (
  <g>
    <rect x={-300} y={-300} width={2520} height={y + 300} fill="#e9c9a0" />
    <rect x={-300} y={150} width={2520} height={40} fill="#6b4226" {...O} />
    {["LATTE 4", "MOCHA 5", "CHAI 4"].map((t, i) => (
      <g key={t} transform={`translate(${520 + i * 380} 70)`}>
        <rect x={-160} y={-60} width={320} height={100} rx={12} fill="#2b2d36" {...O} />
        <text x={0} y={8} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={44} fill="#fff8ea">{t}</text>
      </g>
    ))}
    <g transform={`translate(1500 ${y})`}>
      <rect x={-160} y={-300} width={320} height={300} rx={20} fill="#aeb7c2" {...O} />
      <rect x={-120} y={-260} width={240} height={70} rx={10} fill="#2b2d36" {...O} />
      <path d="M -50 -190 V -120 M 50 -190 V -120" stroke={INK} strokeWidth={16} />
    </g>
    <rect x={-300} y={y} width={2520} height={60} fill="#8a5a3a" {...O} />
    <rect x={-300} y={y + 60} width={2520} height={500} fill="#5e3a22" {...O} />
  </g>
);

export const Cup: React.FC<{ x: number; y: number; s?: number; star?: boolean }> = ({ x, y, s = 1, star = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 1].map((k) => (
        <path key={k} d={`M ${-14 + k * 28} -150 q 14 -24 0 -48 q -14 -24 0 -48`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6 + Math.sin(f / 6 + k) * 0.3} />
      ))}
      <path d="M -60 -130 H 60 L 48 0 H -48 Z" fill="#f4f1ea" {...O} />
      <rect x={-64} y={-150} width={128} height={26} rx={8} fill="#2a7f7a" {...O} />
      <rect x={-54} y={-90} width={108} height={46} fill="#c9a27a" {...O} strokeWidth={4} />
      {star && <text x={0} y={-56} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={38} fill={INK}>x2</text>}
    </g>
  );
};

/** School desk with a test paper. */
export const Desk: React.FC<{ x: number; y: number; s?: number; paper?: boolean; mark?: string }> = ({ x, y, s = 1, paper = true, mark }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-210} y={-330} width={420} height={36} rx={8} fill="#c99a6a" {...O} />
    <path d="M -180 -294 V 0 M 180 -294 V 0" stroke={INK} strokeWidth={14} />
    {paper && (
      <g transform="translate(0 -340) rotate(-4)">
        <rect x={-110} y={-30} width={220} height={40} fill="#fff" {...O} strokeWidth={4} />
        {mark && <text x={60} y={0} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={30} fill="#e5533d">{mark}</text>}
      </g>
    )}
  </g>
);

/** A test paper close-up with question 4 and options. */
export const TestPaper: React.FC<{ x: number; y: number; s?: number; circled?: "A" | "B" | "C" | null; pen?: number }> = ({ x, y, s = 1, circled = null, pen = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(-3)`}>
    <rect x={-360} y={-260} width={720} height={520} rx={12} fill="#fffdf6" {...O} />
    <text x={-310} y={-170} fontFamily="Inter Display" fontWeight={900} fontSize={54} fill={INK}>4. Which is true?</text>
    {(["A", "B", "C"] as const).map((k, i) => (
      <g key={k}>
        <circle cx={-270} cy={-60 + i * 110} r={36} fill="none" stroke={INK} strokeWidth={5} />
        <text x={-270} y={-44 + i * 110} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={44} fill={INK}>{k}</text>
        <rect x={-200} y={-74 + i * 110} width={[380, 300, 420][i]} height={26} rx={10} fill="#d9d2c3" />
        {circled === k && <ellipse cx={-270} cy={-60 + i * 110} rx={52} ry={46} fill="none" stroke="#3f6fbf" strokeWidth={9} />}
      </g>
    ))}
    {pen > 0 && (
      <g transform={`translate(${-150 + pen * 60} ${120 - pen * 40}) rotate(35)`}>
        <rect x={-14} y={-200} width={28} height={200} rx={8} fill="#3f6fbf" {...O} />
        <path d="M -14 0 L 0 30 L 14 0 Z" fill="#f4f1ea" {...O} />
      </g>
    )}
  </g>
);

/** Row of school lockers. */
export const Lockers: React.FC<{ y?: number; color?: string }> = ({ y = 820, color = "#4f9abf" }) => (
  <g>
    <rect x={-300} y={-300} width={2520} height={y + 300} fill="#efe6d2" />
    {Array.from({ length: 16 }).map((_, i) => (
      <g key={i} transform={`translate(${-200 + i * 150} ${y - 560})`}>
        <rect x={0} y={0} width={140} height={540} fill={color} {...O} />
        {[30, 50, 70].map((dy) => (
          <path key={dy} d={`M 30 ${dy} h 80`} stroke={INK} strokeWidth={4} />
        ))}
        <rect x={110} y={250} width={14} height={50} rx={6} fill="#d9dde2" stroke={INK} strokeWidth={3} />
      </g>
    ))}
    <rect x={-300} y={y - 20} width={2520} height={34} fill="#6b4226" {...O} />
    <rect x={-300} y={y + 14} width={2520} height={700} fill="#b9c4cc" />
  </g>
);

/** Fedora on its own (for the hat tip). */
export const Fedora: React.FC<{ x: number; y: number; s?: number; r?: number; color?: string }> = ({ x, y, s = 1, r = 0, color = "#5c5f66" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -96 0 Q -100 -120 0 -126 Q 100 -120 96 0 Z" fill={color} {...O} />
    <rect x={-98} y={-34} width={196} height={30} fill="#2b2d36" />
    <ellipse cx={0} cy={0} rx={178} ry={30} fill={color} {...O} />
  </g>
);

/** Street lamp. */
export const Lamp: React.FC<{ x: number; y: number; s?: number; on?: boolean }> = ({ x, y, s = 1, on = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on && <path d="M -30 -640 L -260 0 L 260 0 L 30 -640 Z" fill="#ffe9a8" opacity={0.18} />}
    <rect x={-14} y={-660} width={28} height={660} fill="#2b2d36" {...O} />
    <path d="M -60 -660 H 60 L 40 -720 H -40 Z" fill="#2b2d36" {...O} />
    <ellipse cx={0} cy={-655} rx={46} ry={14} fill={on ? "#fff3c4" : "#777"} {...O} strokeWidth={4} />
  </g>
);

/** Brain with an implant chip and a glowing word stream. */
export const Brain: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -200 40 C -260 -40 -220 -160 -120 -170 C -100 -240 40 -250 70 -190 C 170 -220 260 -120 210 -40 C 260 40 180 130 90 110 C 40 160 -80 160 -110 110 C -200 130 -250 90 -200 40 Z" fill="#f2a6b8" {...O} strokeWidth={8} />
    <path d="M -150 -60 Q -90 -100 -40 -50 Q 0 -100 60 -60 Q 110 -100 160 -50 M -130 40 Q -70 0 -20 40 Q 40 0 100 40" fill="none" stroke="#c9768a" strokeWidth={8} strokeLinecap="round" />
    <rect x={-60} y={-200} width={70} height={46} rx={8} fill="#aeb7c2" {...O} />
    <circle cx={-25} cy={-177} r={10} fill={glow > 0 ? "#7fe0ff" : "#555"} style={{ filter: glow > 0 ? "drop-shadow(0 0 12px #7fe0ff)" : undefined }} />
  </g>
);

/** Shop fronts for the mall. */
export const Mall: React.FC<{ y?: number }> = ({ y = 820 }) => (
  <g>
    <rect x={-300} y={-300} width={2520} height={y + 300} fill="#f4e6f2" />
    <rect x={-300} y={-300} width={2520} height={200} fill="#e0cde8" />
    {["SHOES", "TOYS", "SALE 50%", "GIFTS", "BOOKS"].map((n, i) => (
      <g key={n} transform={`translate(${60 + i * 420} 0)`}>
        <rect x={0} y={120} width={380} height={y - 120} fill={["#ffd6c8", "#d6ecff", "#fff1b8", "#d8f5dc", "#eadcff"][i]} {...O} />
        <rect x={20} y={130} width={340} height={70} rx={10} fill={["#e5533d", "#3f6fbf", "#c9a24a", "#3f8f5f", "#7a5ca8"][i]} {...O} />
        <text x={190} y={180} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={44} fill="#fff">{n}</text>
        <rect x={40} y={260} width={300} height={y - 300} fill="#bfe3f4" opacity={0.7} {...O} />
      </g>
    ))}
    <rect x={-300} y={y} width={2520} height={600} fill="#d9cfc4" {...O} />
  </g>
);

/** Changing-room booth with a curtain. */
export const Booth: React.FC<{ x?: number }> = ({ x = 0 }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-300} y={-300} width={2520} height={1700} fill="#efe3d0" />
    <rect x={-300} y={60} width={2520} height={22} fill="#aeb7c2" {...O} />
    {Array.from({ length: 22 }).map((_, i) => (
      <path key={i} d={`M ${-260 + i * 110} 82 q 30 400 0 900`} stroke="#b04a5a" strokeWidth={110} fill="none" opacity={i === 8 || i === 9 || i === 10 ? 0 : 1} />
    ))}
    <rect x={720} y={140} width={480} height={640} rx={20} fill="#cfe7f4" {...O} />
    <rect x={-300} y={860} width={2520} height={600} fill="#a8907a" {...O} />
  </g>
);

export const FoodTruck: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-380} y={-440} width={760} height={360} rx={30} fill="#ffd23f" {...O} />
    <rect x={-300} y={-380} width={400} height={170} rx={10} fill="#2b2d36" {...O} />
    <text x={-100} y={-280} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={56} fill="#ffd23f">TACOS</text>
    <rect x={170} y={-380} width={170} height={200} rx={14} fill="#8fc7e8" {...O} />
    <circle cx={-220} cy={-60} r={70} fill="#2b2d36" {...O} />
    <circle cx={240} cy={-60} r={70} fill="#2b2d36" {...O} />
  </g>
);

export const Tree: React.FC<{ x: number; y: number; s?: number; night?: boolean }> = ({ x, y, s = 1, night = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-26} y={-260} width={52} height={260} fill="#6b4226" {...O} />
    <circle cx={0} cy={-340} r={150} fill={night ? "#2f4a3a" : "#5fa86a"} {...O} />
    <circle cx={-100} cy={-270} r={90} fill={night ? "#2f4a3a" : "#5fa86a"} {...O} />
    <circle cx={100} cy={-270} r={90} fill={night ? "#2f4a3a" : "#5fa86a"} {...O} />
  </g>
);

export const Door: React.FC<{ x: number; y: number; s?: number; open?: number; glow?: boolean; num?: string }> = ({ x, y, s = 1, open = 0, glow = false, num = "4B" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-190} y={-620} width={380} height={620} fill={glow ? "#ffe9a8" : "#1b1426"} {...O} />
    <g transform={`translate(-180 0) scale(${1 - open * 0.85} 1) translate(180 0)`}>
      <rect x={-180} y={-610} width={360} height={610} fill="#8a5a3a" {...O} />
      <rect x={-130} y={-560} width={260} height={220} rx={10} fill="none" stroke={INK} strokeWidth={5} />
      <rect x={-130} y={-300} width={260} height={240} rx={10} fill="none" stroke={INK} strokeWidth={5} />
      <circle cx={130} cy={-300} r={16} fill={YELLOW} {...O} strokeWidth={4} />
      <text x={0} y={-430} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={60} fill={YELLOW}>{num}</text>
    </g>
  </g>
);

export const Balloon: React.FC<{ x: number; y: number; color: string; s?: number }> = ({ x, y, color, s = 1 }) => {
  const f = useCurrentFrame();
  const b = Math.sin(f / 15 + x) * 8;
  return (
    <g transform={`translate(${x} ${y + b}) scale(${s})`}>
      <path d="M 0 60 q 20 80 -10 180" stroke={INK} strokeWidth={3} fill="none" />
      <ellipse cx={0} cy={0} rx={50} ry={62} fill={color} {...O} />
      <ellipse cx={-16} cy={-22} rx={10} ry={16} fill="#fff" opacity={0.5} />
    </g>
  );
};

export const Banner: React.FC<{ x: number; y: number; text: string; s?: number }> = ({ x, y, text, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -460 0 Q 0 60 460 0" stroke={INK} strokeWidth={4} fill="none" />
    {text.split("").map((ch, i, a) => {
      const px = -440 + (i * 880) / Math.max(1, a.length - 1);
      const py = 6 + Math.sin((i / Math.max(1, a.length - 1)) * Math.PI) * 26;
      return ch === " " ? null : (
        <g key={i}>
          <path d={`M ${px - 34} ${py} L ${px + 34} ${py} L ${px} ${py + 86} Z`} fill={["#ff8a65", YELLOW, "#7fc4ec", "#b79cff"][i % 4]} stroke={INK} strokeWidth={4} />
          <text x={px} y={py + 44} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={36} fill={INK}>{ch}</text>
        </g>
      );
    })}
  </g>
);

/** Hospital/care bed-side window, used in Grandpa's room. */
export const Bath: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2, 3].map((k) => (
      <circle key={k} cx={-160 + k * 100} cy={-230 - (k % 2) * 20} r={40} fill="#fff" stroke="#9fd6f0" strokeWidth={4} />
    ))}
    <path d="M -300 -220 H 300 Q 300 0 0 0 Q -300 0 -300 -220 Z" fill="#f4f1ea" {...O} />
    <path d="M -240 0 L -260 50 M 240 0 L 260 50" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <path d="M 240 -220 V -320 Q 240 -360 200 -360 H 160" stroke="#aeb7c2" strokeWidth={18} fill="none" strokeLinecap="round" />
  </g>
);

export const Leash: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 q 60 120 0 220 q -40 60 10 120" stroke="#e5533d" strokeWidth={14} fill="none" strokeLinecap="round" />
    <circle cx={0} cy={0} r={26} fill="none" stroke="#e5533d" strokeWidth={12} />
    <rect x={-6} y={330} width={30} height={40} rx={6} fill="#aeb7c2" {...O} strokeWidth={4} />
  </g>
);

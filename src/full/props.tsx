import { useCurrentFrame } from "remotion";
import { INK } from "./kit";

// Outlined cartoon props. Each is drawn around its own origin (usually bottom-centre).
const O = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const };

export const AlarmClock: React.FC<{ x: number; y: number; s?: number; ringing?: boolean; dim?: boolean }> = ({ x, y, s = 1, ringing = false, dim = false }) => {
  const f = useCurrentFrame();
  const r = ringing ? (Math.floor(f / 2) % 2 ? -8 : 8) : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r} 0 -110)`}>
      <path d="M -70 -20 L -95 10 M 70 -20 L 95 10" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <circle cx={-62} cy={-205} r={42} fill="#f2c14e" {...O} />
      <circle cx={62} cy={-205} r={42} fill="#f2c14e" {...O} />
      <circle cx={0} cy={-110} r={115} fill="#e5533d" {...O} />
      <circle cx={0} cy={-110} r={88} fill={dim ? "#d9d2c3" : "#fff8ea"} {...O} />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={-4} y={-190} width={8} height={i % 3 === 0 ? 18 : 10} fill={INK} transform={`rotate(${i * 30} 0 -110)`} />
      ))}
      <path d="M 0 -110 V -170" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d="M 0 -110 L -26 -65" stroke={INK} strokeWidth={11} strokeLinecap="round" />
      <circle cx={0} cy={-110} r={10} fill={INK} />
      {ringing && Math.floor(f / 3) % 2 === 0 && (
        <g stroke={INK} strokeWidth={7} strokeLinecap="round" fill="none">
          <path d="M -150 -230 l -30 -25 M -165 -170 l -40 -5 M 150 -230 l 30 -25 M 165 -170 l 40 -5" />
        </g>
      )}
    </g>
  );
};

export const PhoneProp: React.FC<{ x: number; y: number; s?: number; r?: number; screen?: React.ReactNode; light?: boolean }> = ({ x, y, s = 1, r = 0, screen, light = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {light && <path d="M -40 -150 L -520 -900 L 520 -900 L 40 -150 Z" fill="#fff6c8" opacity={0.18} />}
    <rect x={-80} y={-150} width={160} height={300} rx={26} fill="#2b2d36" {...O} />
    <rect x={-66} y={-128} width={132} height={250} rx={12} fill={screen ? "#1b2b3a" : "#14161c"} />
    <rect x={-22} y={-142} width={44} height={8} rx={4} fill="#555" />
    {screen}
    {light && <circle cx={-46} cy={-130} r={9} fill="#fffbe0" style={{ filter: "drop-shadow(0 0 12px #fff6c8)" }} />}
  </g>
);

export const Bed: React.FC<{ x: number; y: number; s?: number; color?: string; luxury?: boolean }> = ({ x, y, s = 1, color = "#4f7fbf", luxury = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-360} y={-260} width={50} height={260} rx={10} fill={luxury ? "#e8c56a" : "#8a5a3a"} {...O} />
    <rect x={310} y={-170} width={50} height={170} rx={10} fill={luxury ? "#e8c56a" : "#8a5a3a"} {...O} />
    <rect x={-330} y={-150} width={660} height={90} rx={20} fill="#f4f1ea" {...O} />
    <rect x={-300} y={-200} width={170} height={70} rx={30} fill="#fff" {...O} />
    <path d="M -120 -160 H 320 Q 340 -160 340 -140 V -70 H -120 Z" fill={color} {...O} />
    <rect x={-330} y={-60} width={690} height={40} rx={8} fill={luxury ? "#c99a3a" : "#6b4226"} {...O} />
  </g>
);

export const Mug: React.FC<{ x: number; y: number; s?: number; steam?: boolean }> = ({ x, y, s = 1, steam = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M 55 -90 Q 105 -90 105 -55 Q 105 -20 55 -20" fill="none" stroke={INK} strokeWidth={24} />
      <path d="M 55 -90 Q 105 -90 105 -55 Q 105 -20 55 -20" fill="none" stroke="#f4f1ea" strokeWidth={12} />
      <path d="M -60 -120 H 60 V -15 Q 60 0 45 0 H -45 Q -60 0 -60 -15 Z" fill="#f4f1ea" {...O} />
      <rect x={-60} y={-80} width={120} height={26} fill="#2a7f7a" />
      <ellipse cx={0} cy={-120} rx={60} ry={12} fill="#5a3a22" {...O} />
      {steam &&
        [-25, 15].map((sx, i) => (
          <path key={sx} d={`M ${sx} -140 q 18 -25 0 -50 q -18 -25 0 -50`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.75} transform={`translate(0 ${-((f * 1.5 + i * 20) % 30)})`} />
        ))}
    </g>
  );
};

export const Bus: React.FC<{ x: number; y: number; s?: number; doorsOpen?: number }> = ({ x, y, s = 1, doorsOpen = 0 }) => {
  const f = useCurrentFrame();
  const idle = Math.sin(f * 1.3) * 2;
  return (
    <g transform={`translate(${x} ${y + idle}) scale(${s})`}>
      <rect x={-470} y={-330} width={940} height={300} rx={40} fill="#f2b33d" {...O} />
      <rect x={-470} y={-110} width={940} height={36} fill="#e5533d" stroke={INK} strokeWidth={5} />
      {[-420, -290, -160, -30, 100].map((wx) => (
        <rect key={wx} x={wx} y={-290} width={110} height={120} rx={14} fill="#bfe4f2" {...O} />
      ))}
      <rect x={240} y={-290} width={170} height={250} rx={10} fill="#2b2d36" {...O} />
      <rect x={244} y={-286} width={81 * (1 - doorsOpen) + 2} height={242} fill="#bfe4f2" {...O} />
      <rect x={406 - 81 * (1 - doorsOpen) - 2} y={-286} width={81 * (1 - doorsOpen) + 2} height={242} fill="#bfe4f2" {...O} />
      <rect x={420} y={-200} width={40} height={30} rx={8} fill="#fff6c8" {...O} />
      {[-290, 300].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy={-30} r={62} fill="#2b2d36" {...O} />
          <circle cx={wx} cy={-30} r={24} fill="#aeb7c2" {...O} />
        </g>
      ))}
      {[0, 1, 2].map((i) => {
        const t = (f * 2 + i * 22) % 66;
        return <circle key={i} cx={-500 - t * 2} cy={-60 - t * 1.2} r={14 + t * 0.4} fill="#cfd6dd" opacity={1 - t / 66} />;
      })}
    </g>
  );
};

export const Cart: React.FC<{ x: number; y: number; s?: number; full?: boolean }> = ({ x, y, s = 1, full = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {full &&
        ["#e5533d", "#2a7f7a", "#f2b33d", "#e5533d", "#4f7fbf", "#2a7f7a", "#f2b33d"].map((c, i) => (
          <g key={i} transform={`translate(${-150 + i * 48} ${-250 - (i % 2) * 40})`}>
            <rect x={-22} y={-40} width={44} height={70} rx={6} fill="#d9dde2" {...O} strokeWidth={4} />
            <rect x={-22} y={-22} width={44} height={36} fill={c} />
          </g>
        ))}
      <path d="M -200 -260 H 200 L 160 -110 H -170 Z" fill="none" stroke={INK} strokeWidth={14} strokeLinejoin="round" />
      <path d="M -200 -260 H 200 L 160 -110 H -170 Z" fill="none" stroke="#aeb7c2" strokeWidth={6} strokeLinejoin="round" />
      {[-130, -60, 10, 80, 150].map((gx) => (
        <path key={gx} d={`M ${gx} -255 V -115`} stroke="#aeb7c2" strokeWidth={5} />
      ))}
      <path d="M 200 -260 L 250 -320 H 300" stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M -170 -110 L -150 -40 H 150 L 160 -110" stroke={INK} strokeWidth={10} fill="none" />
      {[-140, 130].map((wx) => (
        <circle key={wx} cx={wx} cy={-22} r={22} fill="#2b2d36" {...O} transform={`rotate(${f * 12} ${wx} -22)`} />
      ))}
    </g>
  );
};

export const TVSet: React.FC<{ x: number; y: number; s?: number; on?: boolean }> = ({ x, y, s = 1, on = true }) => {
  const f = useCurrentFrame();
  const hue = (f * 7) % 360;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-240} y={-300} width={480} height={290} rx={18} fill="#2b2d36" {...O} />
      <rect x={-220} y={-280} width={440} height={250} rx={8} fill={on ? `hsl(${hue} 70% 55%)` : "#14161c"} />
      {on && (
        <>
          <circle cx={-60} cy={-160} r={60} fill="#fff" opacity={0.25} />
          <rect x={20} y={-230} width={140} height={110} rx={10} fill="#fff" opacity={0.2} />
        </>
      )}
      <path d="M -60 -10 L -90 30 M 60 -10 L 90 30" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    </g>
  );
};

export const EggPlate: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={130} ry={34} fill="#f4f1ea" {...O} />
      <path d="M -70 -8 Q -80 -40 -30 -36 Q 0 -50 10 -20 Q 20 6 -30 8 Q -70 10 -70 -8 Z" fill="#fff" {...O} strokeWidth={4} />
      <circle cx={-30} cy={-16} r={16} fill="#f2b33d" {...O} strokeWidth={4} />
      <path d="M 20 -6 Q 30 -40 80 -30 Q 110 -14 80 4 Q 40 14 20 -6 Z" fill="#fff" {...O} strokeWidth={4} />
      <circle cx={64} cy={-14} r={15} fill="#f2b33d" {...O} strokeWidth={4} />
      {[-40, 30].map((sx, i) => (
        <path key={sx} d={`M ${sx} -60 q 14 -20 0 -40 q -14 -20 0 -40`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} transform={`translate(0 ${-((f * 1.4 + i * 15) % 26)})`} />
      ))}
    </g>
  );
};

export const Jacket: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={200} ry={20} fill="rgba(0,0,0,0.25)" />
    <path d="M -180 0 Q -170 -60 -110 -80 L -40 -100 L 0 -70 L 40 -100 L 110 -80 Q 170 -60 180 0 Z" fill="#4f7fbf" {...O} />
    <path d="M -40 -100 L 0 -10 L 40 -100" fill="none" stroke={INK} strokeWidth={5} />
    <path d="M -180 0 L -250 10 M 180 0 L 250 -6" stroke={INK} strokeWidth={34} strokeLinecap="round" />
    <path d="M -180 0 L -250 10 M 180 0 L 250 -6" stroke="#4f7fbf" strokeWidth={22} strokeLinecap="round" />
  </g>
);

/** Planet earth, centre origin. `night` darkens it with an optional city light. */
export const Globe: React.FC<{ x: number; y: number; r: number; spin?: number; night?: boolean; lights?: number }> = ({ x, y, r, spin = 0, night = false, lights = 0 }) => {
  const id = `globe-clip-${Math.round(x)}-${Math.round(y)}-${Math.round(r)}`;
  const lands = [
    "M -0.6 -0.3 Q -0.3 -0.6 0.0 -0.45 Q 0.2 -0.2 -0.1 0.0 Q -0.4 0.15 -0.6 -0.3 Z",
    "M 0.2 0.15 Q 0.5 0.05 0.65 0.35 Q 0.5 0.7 0.25 0.55 Q 0.1 0.35 0.2 0.15 Z",
    "M -0.75 0.25 Q -0.55 0.2 -0.45 0.45 Q -0.55 0.7 -0.75 0.55 Z",
    "M 0.35 -0.55 Q 0.6 -0.6 0.7 -0.35 Q 0.55 -0.2 0.35 -0.3 Z",
  ];
  const sp = ((spin % 2) + 2) % 2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <clipPath id={id}>
          <circle r={r} />
        </clipPath>
      </defs>
      <circle r={r + 30} fill={night ? "#1b2a5a" : "#7fd3ff"} opacity={0.35} />
      <circle r={r} fill={night ? "#0f1d3d" : "#3f8fd8"} />
      <g clipPath={`url(#${id})`}>
        {[sp - 2, sp].map((o) => (
          <g key={o} transform={`translate(${o * r} 0) scale(${r})`}>
            {lands.map((d) => (
              <path key={d} d={d} fill={night ? "#16264a" : "#5fbf6a"} stroke={INK} strokeWidth={4 / r} />
            ))}
          </g>
        ))}
        {night && <rect x={-r} y={-r} width={2 * r} height={2 * r} fill="#000" opacity={0.25} />}
      </g>
      <circle r={r} fill="none" stroke={INK} strokeWidth={6} />
      {!night && <path d={`M ${-r * 0.55} ${-r * 0.55} A ${r * 0.8} ${r * 0.8} 0 0 1 ${r * 0.1} ${-r * 0.78}`} stroke="#fff" strokeWidth={10} opacity={0.4} fill="none" strokeLinecap="round" />}
      {lights > 0 && <circle cx={r * 0.35} cy={r * 0.05} r={10} fill="#fff6c8" opacity={lights} style={{ filter: "drop-shadow(0 0 14px #ffe08a) drop-shadow(0 0 30px #ffd27a)" }} />}
    </g>
  );
};

export const Gear: React.FC<{ x: number; y: number; r?: number; spin?: number; color?: string }> = ({ x, y, r = 60, spin = 0, color = "#aeb7c2" }) => (
  <g transform={`translate(${x} ${y}) rotate(${spin})`}>
    {Array.from({ length: 8 }).map((_, i) => (
      <rect key={i} x={-r * 0.18} y={-r * 1.18} width={r * 0.36} height={r * 0.4} rx={4} fill={color} {...O} transform={`rotate(${i * 45})`} />
    ))}
    <circle r={r} fill={color} {...O} />
    <circle r={r * 0.35} fill="#2b2d36" {...O} />
  </g>
);

export const Bulb: React.FC<{ x: number; y: number; s?: number; on?: boolean }> = ({ x, y, s = 1, on = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on && <circle cx={0} cy={-80} r={120} fill="#ffe680" opacity={0.35} />}
    <circle cx={0} cy={-80} r={62} fill={on ? "#ffe680" : "#d9d2c3"} {...O} />
    <rect x={-30} y={-28} width={60} height={44} rx={6} fill="#aeb7c2" {...O} />
    <path d="M -18 -70 Q 0 -50 18 -70" stroke={INK} strokeWidth={5} fill="none" />
  </g>
);

export const SportsCar: React.FC<{ x: number; y: number; s?: number; driver?: React.ReactNode; color?: string }> = ({ x, y, s = 1, driver, color = "#e5533d" }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <clipPath id={`drv-${Math.round(x)}-${Math.round(y)}`}>
          <rect x={-400} y={-700} width={800} height={545} />
        </clipPath>
      </defs>
      {driver && <g clipPath={`url(#drv-${Math.round(x)}-${Math.round(y)})`}>{driver}</g>}
      <path d="M -330 -60 Q -320 -130 -200 -140 L -110 -150 L -40 -210 Q 60 -230 150 -190 L 230 -140 Q 330 -130 340 -70 L 340 -40 H -330 Z" fill={color} {...O} />
      <path d="M -60 -150 L -20 -195 Q 40 -210 110 -185 L 160 -150 Z" fill="#bfe4f2" opacity={0.55} {...O} strokeWidth={5} />
      <rect x={300} y={-110} width={36} height={24} rx={8} fill="#fff6c8" {...O} strokeWidth={4} />
      <rect x={-330} y={-110} width={26} height={22} rx={6} fill="#ff4f4f" {...O} strokeWidth={4} />
      {[-200, 200].map((wx) => (
        <g key={wx} transform={`rotate(${f * 25} ${wx} -40)`}>
          <circle cx={wx} cy={-40} r={58} fill="#2b2d36" {...O} />
          <circle cx={wx} cy={-40} r={28} fill="#d9dde2" {...O} />
          <path d={`M ${wx - 26} -40 H ${wx + 26}`} stroke={INK} strokeWidth={5} />
        </g>
      ))}
    </g>
  );
};

export const TrafficLight: React.FC<{ x: number; y: number; s?: number; red?: boolean }> = ({ x, y, s = 1, red = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-10} y={-560} width={20} height={560} fill="#2b2d36" {...O} />
    <rect x={-60} y={-760} width={120} height={300} rx={20} fill="#2b2d36" {...O} />
    <circle cx={0} cy={-700} r={36} fill={red ? "#ff3b3b" : "#5a1f1f"} {...O} style={red ? { filter: "drop-shadow(0 0 20px #ff3b3b)" } : undefined} />
    <circle cx={0} cy={-610} r={36} fill="#5a4a1f" {...O} />
    <circle cx={0} cy={-520} r={36} fill="#1f4a2a" {...O} />
  </g>
);

export const Pizza: React.FC<{ x: number; y: number; s?: number; burnt?: boolean; crown?: boolean }> = ({ x, y, s = 1, burnt = false, crown = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={180} ry={60} fill={burnt ? "#5a3a22" : "#e8b45a"} {...O} />
    <ellipse cx={0} cy={-6} rx={150} ry={46} fill={burnt ? "#3a2418" : "#e5533d"} />
    {[[-60, -10], [40, -20], [80, 10], [-20, 18], [-100, 6]].map(([px, py], i) => (
      <ellipse key={i} cx={px} cy={py} rx={22} ry={9} fill={burnt ? "#22160f" : "#b83a2a"} {...O} strokeWidth={3} />
    ))}
    {burnt && [-40, 20, 70].map((sx, i) => <path key={i} d={`M ${sx} -50 q 16 -24 0 -48 q -16 -24 0 -48`} stroke="#555" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.6} />)}
    {crown && <path d="M -60 -70 L -70 -150 L -30 -110 L 0 -170 L 30 -110 L 70 -150 L 60 -70 Z" fill="#ffd23f" {...O} />}
  </g>
);

export const Fridge: React.FC<{ x: number; y: number; s?: number; open?: number; dark?: boolean }> = ({ x, y, s = 1, open = 0, dark = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-700} width={340} height={700} rx={24} fill="#dfe5ec" {...O} />
    <rect x={-150} y={-680} width={300} height={660} fill={dark ? "#2b2d36" : "#fdfbe8"} {...O} strokeWidth={4} />
    {[-480, -300].map((sy) => (
      <rect key={sy} x={-150} y={sy} width={300} height={10} fill="#8a96a3" />
    ))}
    <rect x={-120} y={-460} width={70} height={60} rx={8} fill="#7cbf6a" {...O} strokeWidth={4} />
    <rect x={20} y={-470} width={50} height={70} rx={6} fill="#f4f1ea" {...O} strokeWidth={4} />
    <rect x={-100} y={-280} width={160} height={50} rx={10} fill="#e5533d" {...O} strokeWidth={4} />
    <rect x={-170} y={-700} width={340 * (1 - open)} height={700} rx={24} fill="#eef2f6" {...O} />
    {open < 0.5 && <rect x={120 - 280 * open} y={-560} width={16} height={160} rx={8} fill="#aeb7c2" {...O} strokeWidth={4} />}
  </g>
);

export const CanShelf: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const colors = ["#e5533d", "#2a7f7a", "#f2b33d", "#4f7fbf", "#7cbf6a"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-500} y={-760} width={1000} height={760} fill="#c9a27a" {...O} />
      {[0, 1, 2].map((row) => (
        <g key={row}>
          <rect x={-500} y={-250 - row * 250} width={1000} height={24} fill="#8a5a3a" {...O} strokeWidth={4} />
          {Array.from({ length: 11 }).map((_, i) => (
            <g key={i} transform={`translate(${-440 + i * 88} ${-250 - row * 250})`}>
              <rect x={-34} y={-130} width={68} height={130} rx={8} fill="#d9dde2" {...O} strokeWidth={4} />
              <rect x={-34} y={-100} width={68} height={70} fill={colors[(i + row * 2) % 5]} />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
};

export const GasPump: React.FC<{ x: number; y: number; s?: number; gauge?: number }> = ({ x, y, s = 1, gauge = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-130} y={-560} width={260} height={560} rx={24} fill="#e5533d" {...O} />
    <rect x={-95} y={-500} width={190} height={130} rx={12} fill="#1b2b3a" {...O} />
    <path d="M -60 -400 A 70 70 0 0 1 60 -400" stroke="#ffd23f" strokeWidth={8} fill="none" />
    <path d={`M 0 -395 L ${Math.cos(Math.PI * (1 - gauge)) * -55} ${-395 - Math.sin(Math.PI * (1 - gauge)) * 55}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    <path d="M 130 -380 Q 230 -380 230 -250 V -150" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
    <rect x={205} y={-170} width={50} height={90} rx={10} fill="#2b2d36" {...O} />
  </g>
);

export const Lion: React.FC<{ x: number; y: number; s?: number; roar?: number }> = ({ x, y, s = 1, roar = 0 }) => {
  const f = useCurrentFrame();
  const tail = Math.sin(f / 8) * 12;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={220} ry={18} fill="rgba(0,0,0,0.25)" />
      <path d="M 170 -150 Q 260 -200 270 -110" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" transform={`rotate(${tail} 170 -150)`} />
      <path d="M 170 -150 Q 260 -200 270 -110" stroke="#e0a14a" strokeWidth={12} fill="none" strokeLinecap="round" transform={`rotate(${tail} 170 -150)`} />
      <ellipse cx={60} cy={-120} rx={160} ry={90} fill="#e0a14a" {...O} />
      {[-40, 10, 120, 160].map((lx) => (
        <rect key={lx} x={lx - 20} y={-90} width={40} height={90} rx={16} fill="#e0a14a" {...O} />
      ))}
      <circle cx={-120} cy={-200} r={120} fill="#a0521f" {...O} />
      <circle cx={-120} cy={-195} r={78} fill="#e9b05a" {...O} />
      <circle cx={-150} cy={-215} r={11} fill={INK} />
      <circle cx={-90} cy={-215} r={11} fill={INK} />
      <path d="M -135 -180 L -105 -180 L -120 -165 Z" fill={INK} />
      <ellipse cx={-120} cy={-140 + roar * 5} rx={26 + roar * 6} ry={6 + roar * 26} fill="#5a1f1a" {...O} strokeWidth={5} />
    </g>
  );
};

export const Giraffe: React.FC<{ x: number; y: number; s?: number; neck?: number; chew?: boolean }> = ({ x, y, s = 1, neck = 0, chew = false }) => {
  const f = useCurrentFrame();
  const jaw = chew ? Math.abs(Math.sin(f * 0.6)) * 8 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-80, -30, 50, 100].map((lx) => (
        <rect key={lx} x={lx - 14} y={-260} width={28} height={260} rx={10} fill="#f2c14e" {...O} />
      ))}
      <ellipse cx={10} cy={-300} rx={150} ry={80} fill="#f2c14e" {...O} />
      {[[-60, -310], [20, -290], [70, -320], [-10, -330]].map(([sx, sy], i) => (
        <ellipse key={i} cx={sx} cy={sy} rx={22} ry={16} fill="#b8722a" />
      ))}
      <g transform={`rotate(${neck} -90 -330)`}>
        <path d="M -110 -330 L -150 -720 L -90 -730 L -60 -330 Z" fill="#f2c14e" {...O} />
        {[-420, -520, -620].map((ny) => (
          <ellipse key={ny} cx={-118} cy={ny} rx={16} ry={12} fill="#b8722a" />
        ))}
        <g transform="translate(-130 -760)">
          <path d="M -10 -60 V -95 M 30 -60 V -95" stroke={INK} strokeWidth={10} strokeLinecap="round" />
          <circle cx={-10} cy={-98} r={10} fill="#b8722a" {...O} strokeWidth={4} />
          <circle cx={30} cy={-98} r={10} fill="#b8722a" {...O} strokeWidth={4} />
          <ellipse cx={0} cy={0} rx={70} ry={58} fill="#f2c14e" {...O} />
          <ellipse cx={-60} cy={20 + jaw} rx={44} ry={30} fill="#e9d29a" {...O} />
          <circle cx={10} cy={-14} r={11} fill={INK} />
          <circle cx={6} cy={-18} r={4} fill="#fff" />
          <path d="M -80 20 h 12" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
};

/** Space station, centre origin. */
export const ISS: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-260} y={-8} width={520} height={16} fill="#aeb7c2" {...O} strokeWidth={4} />
    {[-230, -150, 150, 230].map((px) => (
      <g key={px}>
        <rect x={px - 30} y={-120} width={60} height={105} fill="#2f4f8f" {...O} strokeWidth={4} />
        <rect x={px - 30} y={15} width={60} height={105} fill="#2f4f8f" {...O} strokeWidth={4} />
        <path d={`M ${px - 30} -68 H ${px + 30} M ${px - 30} 68 H ${px + 30}`} stroke="#7fa6e0" strokeWidth={3} />
      </g>
    ))}
    <rect x={-90} y={-30} width={180} height={60} rx={18} fill="#e8ecf0" {...O} />
    <rect x={-30} y={-70} width={60} height={140} rx={16} fill="#e8ecf0" {...O} />
    <circle cx={0} cy={0} r={14} fill="#7fd3ff" {...O} strokeWidth={4} />
  </g>
);

export const Radio: React.FC<{ x: number; y: number; s?: number; display?: string; waves?: number; glow?: boolean }> = ({ x, y, s = 1, display = "", waves = 0, glow = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={30} y={-420} width={22} height={170} rx={10} fill="#2b2d36" {...O} />
      <rect x={-90} y={-260} width={180} height={300} rx={26} fill="#3a3f4b" {...O} />
      <rect x={-68} y={-230} width={136} height={70} rx={8} fill={glow ? "#b6ff8a" : "#7cbf6a"} {...O} strokeWidth={4} style={glow ? { filter: "drop-shadow(0 0 12px #b6ff8a)" } : undefined} />
      <text x={0} y={-182} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={30} fill="#14311a">
        {display}
      </text>
      {Array.from({ length: 4 }).map((_, row) =>
        Array.from({ length: 5 }).map((__, c) => <circle key={`${row}-${c}`} cx={-52 + c * 26} cy={-120 + row * 26} r={6} fill="#22252d" />),
      )}
      <rect x={-110} y={-200} width={22} height={80} rx={8} fill="#e5533d" {...O} strokeWidth={4} />
      {waves > 0 &&
        [0, 1, 2].map((i) => {
          const t = ((f * 1.5 + i * 15) % 45) / 45;
          return <path key={i} d={`M ${70 + t * 120} -430 a ${40 + t * 120} ${40 + t * 120} 0 0 1 0 ${80 + t * 240}`} transform={`translate(0 ${-t * 120})`} stroke="#ffd23f" strokeWidth={8} fill="none" opacity={(1 - t) * waves} strokeLinecap="round" />;
        })}
    </g>
  );
};

export const Astronaut: React.FC<{ x: number; y: number; s?: number; r?: number; wave?: boolean; visor?: string }> = ({ x, y, s = 1, r = 0, wave = false, visor = "#2b3f5f" }) => {
  const f = useCurrentFrame();
  const arm = wave ? Math.sin(f * 0.35) * 25 : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <rect x={-70} y={-120} width={140} height={150} rx={40} fill="#e8ecf0" {...O} />
      <rect x={-90} y={-110} width={40} height={120} rx={18} fill="#cfd6dd" {...O} />
      <path d="M 60 -90 L 120 -150" stroke={INK} strokeWidth={46} strokeLinecap="round" transform={`rotate(${arm} 60 -90)`} />
      <path d="M 60 -90 L 120 -150" stroke="#e8ecf0" strokeWidth={34} strokeLinecap="round" transform={`rotate(${arm} 60 -90)`} />
      <path d="M -60 -90 L -110 -40" stroke={INK} strokeWidth={46} strokeLinecap="round" />
      <path d="M -60 -90 L -110 -40" stroke="#e8ecf0" strokeWidth={34} strokeLinecap="round" />
      <path d="M -35 20 V 90 M 35 20 V 90" stroke={INK} strokeWidth={50} strokeLinecap="round" />
      <path d="M -35 20 V 90 M 35 20 V 90" stroke="#e8ecf0" strokeWidth={38} strokeLinecap="round" />
      <circle cx={0} cy={-190} r={80} fill="#e8ecf0" {...O} />
      <ellipse cx={0} cy={-185} rx={58} ry={46} fill={visor} {...O} strokeWidth={5} />
      <ellipse cx={-20} cy={-200} rx={16} ry={9} fill="#fff" opacity={0.5} />
      <rect x={-30} y={-80} width={60} height={34} rx={6} fill="#e5533d" {...O} strokeWidth={4} />
    </g>
  );
};

export const Capsule: React.FC<{ x: number; y: number; s?: number; chute?: number }> = ({ x, y, s = 1, chute = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {chute > 0 && (
      <g opacity={chute}>
        <path d="M -60 -130 L -150 -330 M 60 -130 L 150 -330 M 0 -150 L 0 -360" stroke={INK} strokeWidth={4} />
        <path d="M -220 -330 Q 0 -520 220 -330 Q 110 -360 0 -340 Q -110 -360 -220 -330 Z" fill="#e5533d" {...O} />
        <path d="M -70 -350 Q 0 -500 70 -350" fill="#fff" opacity={0.85} />
      </g>
    )}
    <path d="M -110 0 L -70 -150 H 70 L 110 0 Z" fill="#e8ecf0" {...O} />
    <rect x={-120} y={-10} width={240} height={30} rx={10} fill="#2b2d36" {...O} />
    <circle cx={0} cy={-80} r={22} fill="#7fd3ff" {...O} strokeWidth={4} />
  </g>
);

export const Boat: React.FC<{ x: number; y: number; s?: number; crossed?: boolean }> = ({ x, y, s = 1, crossed = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 -40 H 110 L 80 20 H -80 Z" fill="#e8ecf0" {...O} />
    <rect x={-50} y={-100} width={90} height={60} rx={8} fill="#e5533d" {...O} />
    {crossed && <path d="M -120 -120 L 120 40 M 120 -120 L -120 40" stroke="#ff3b3b" strokeWidth={18} strokeLinecap="round" />}
  </g>
);

export const Helicopter: React.FC<{ x: number; y: number; s?: number; crossed?: boolean }> = ({ x, y, s = 1, crossed = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M ${-120 + (f % 4) * 10} -110 H ${120 - (f % 4) * 10}`} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <rect x={-6} y={-110} width={12} height={30} fill={INK} />
      <ellipse cx={-10} cy={-40} rx={80} ry={45} fill="#f2b33d" {...O} />
      <path d="M 60 -40 H 150 V -70" stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" />
      <ellipse cx={-40} cy={-50} rx={30} ry={22} fill="#bfe4f2" {...O} strokeWidth={4} />
      <path d="M -70 20 H 60 M -50 0 V 20 M 30 0 V 20" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      {crossed && <path d="M -120 -140 L 120 40 M 120 -140 L -120 40" stroke="#ff3b3b" strokeWidth={18} strokeLinecap="round" />}
    </g>
  );
};

export const Doctor: React.FC<{ x: number; y: number; s?: number; crossed?: boolean }> = ({ x, y, s = 1, crossed = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-130} width={120} height={130} rx={30} fill="#f4f1ea" {...O} />
    <path d="M -10 -100 h 20 v 20 h 20 v 20 h -20 v 20 h -20 v -20 h -20 v -20 h 20 Z" fill="#e5533d" />
    <circle cx={0} cy={-185} r={55} fill="#e0b08a" {...O} />
    <circle cx={-18} cy={-190} r={7} fill={INK} />
    <circle cx={18} cy={-190} r={7} fill={INK} />
    <path d="M -16 -160 Q 0 -150 16 -160" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M -55 -200 Q 0 -260 55 -200 Z" fill="#7cbf6a" stroke={INK} strokeWidth={5} />
    {crossed && <path d="M -110 -250 L 110 20 M 110 -250 L -110 20" stroke="#ff3b3b" strokeWidth={18} strokeLinecap="round" />}
  </g>
);

/** Night sky with stars and an optional Milky Way band. */
export const StarSky: React.FC<{ milky?: number; twinkle?: boolean; w?: number; h?: number }> = ({ milky = 0, twinkle = true, w = 1920, h = 1080 }) => {
  const f = useCurrentFrame();
  const stars = Array.from({ length: 180 }, (_, i) => {
    const a = Math.sin(i * 12.9898) * 43758.5453;
    const b = Math.sin(i * 78.233) * 12345.6789;
    return [(a - Math.floor(a)) * w, (b - Math.floor(b)) * h * 0.75, 1 + ((i * 7) % 4)];
  });
  return (
    <g>
      <defs>
        <linearGradient id="nightsky-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070b1f" />
          <stop offset="100%" stopColor="#1b2350" />
        </linearGradient>
        <linearGradient id="milky-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#b9a6ff" stopOpacity={0} />
          <stop offset="50%" stopColor="#f1e6ff" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#b9a6ff" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={-200} y={-200} width={w + 400} height={h + 400} fill="url(#nightsky-grad)" />
      {milky > 0 && <path d={`M -200 ${h * 0.75} Q ${w * 0.5} ${h * 0.05} ${w + 200} ${h * 0.15} L ${w + 200} ${h * 0.4} Q ${w * 0.5} ${h * 0.3} -200 ${h} Z`} fill="url(#milky-grad)" opacity={milky} style={{ filter: "blur(18px)" }} />}
      {stars.map(([sx, sy, sz], i) => (
        <circle key={i} cx={sx} cy={sy} r={sz} fill="#fff" opacity={twinkle ? 0.6 + 0.4 * Math.sin(f / 10 + i) : 0.9} />
      ))}
    </g>
  );
};

/** Simple city skyline silhouette, windows lit or dark. */
export const Skyline: React.FC<{ y: number; lit?: number; color?: string; w?: number }> = ({ y, lit = 0, color = "#14263a", w = 1920 }) => {
  const blds = [
    [0, 260, 180], [170, 380, 150], [310, 300, 200], [500, 460, 160], [650, 340, 220], [860, 520, 170], [1020, 300, 190], [1200, 420, 210], [1400, 350, 160], [1550, 480, 190], [1730, 320, 200],
  ];
  const sx = w / 1920;
  return (
    <g transform={`scale(${sx} 1)`}>
      {blds.map(([bx, bh, bw], i) => (
        <g key={i}>
          <rect x={bx} y={y - bh} width={bw} height={bh + 400} fill={color} stroke={INK} strokeWidth={4} />
          {lit > 0 &&
            Array.from({ length: Math.floor(bh / 70) }).map((_, r) =>
              [0, 1, 2].map((c) => ((i + r + c) % 3 !== 0 ? <rect key={`${r}-${c}`} x={bx + 25 + c * (bw / 3.4)} y={y - bh + 30 + r * 70} width={22} height={30} fill="#ffd27a" opacity={lit} /> : null)),
            )}
        </g>
      ))}
    </g>
  );
};

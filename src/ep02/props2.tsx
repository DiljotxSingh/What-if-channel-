import { useCurrentFrame } from "remotion";
import { INK } from "../full/kit";

// Episode 2 props, same outlined cartoon style as src/full/props.tsx.
const O = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const };

/** The loading spinner. */
export const Spinner: React.FC<{ x: number; y: number; r?: number; color?: string }> = ({ x, y, r = 60, color = "#fff" }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) rotate(${f * 9})`}>
      {Array.from({ length: 10 }).map((_, i) => (
        <circle key={i} cx={0} cy={-r} r={r * 0.14} fill={color} opacity={0.15 + (i / 10) * 0.85} transform={`rotate(${i * 36})`} />
      ))}
    </g>
  );
};

/** Big phone held in front of the face, screen content as children (screen is 300x560 centred). */
export const BigPhone: React.FC<{ x: number; y: number; s?: number; r?: number; dark?: boolean; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, dark = false, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-170} y={-320} width={340} height={640} rx={46} fill="#2b2d36" {...O} />
    <rect x={-150} y={-290} width={300} height={580} rx={26} fill={dark ? "#0b0d12" : "#1b2b3a"} />
    <rect x={-40} y={-306} width={80} height={10} rx={5} fill="#555" />
    {children}
  </g>
);

export const CardMachine: React.FC<{ x: number; y: number; s?: number; failed?: boolean }> = ({ x, y, s = 1, failed = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-200} width={180} height={200} rx={24} fill="#2b2d36" {...O} />
    <rect x={-70} y={-180} width={140} height={70} rx={8} fill={failed ? "#ff6b6b" : "#7cbf6a"} {...O} strokeWidth={4} />
    <text x={0} y={-152} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={15} fill="#fff">
      {failed ? "CONNECTION" : "APPROVED"}
    </text>
    <text x={0} y={-128} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={15} fill="#fff">
      {failed ? "FAILED" : ""}
    </text>
    {Array.from({ length: 3 }).map((_, r) =>
      Array.from({ length: 3 }).map((__, c) => <rect key={`${r}${c}`} x={-60 + c * 44} y={-92 + r * 28} width={32} height={20} rx={5} fill="#555c6b" />),
    )}
  </g>
);

export const ATM: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-560} width={300} height={560} rx={20} fill="#4f7fbf" {...O} />
    <rect x={-120} y={-520} width={240} height={60} rx={10} fill="#2b2d36" {...O} />
    <text x={0} y={-478} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={40} fill="#fff">
      ATM
    </text>
    <rect x={-110} y={-430} width={220} height={150} rx={10} fill="#1b2b3a" {...O} />
    <text x={0} y={-365} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={24} fill="#ff6b6b">
      OUT OF
    </text>
    <text x={0} y={-332} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={24} fill="#ff6b6b">
      ORDER
    </text>
    <rect x={-80} y={-250} width={160} height={14} rx={6} fill="#22252d" />
    <rect x={-100} y={-210} width={200} height={110} rx={10} fill="#3a5f9a" {...O} strokeWidth={4} />
  </g>
);

export const Wallet: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-100} width={340} height={200} rx={24} fill="#8a5a3a" {...O} />
    <g transform={`translate(0 ${-60 * open})`}>
      <rect x={-130} y={-80} width={180} height={90} rx={8} fill="#8fd16a" {...O} strokeWidth={4} />
      <text x={-40} y={-22} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={44} fill="#2f6a2a">
        $12
      </text>
      <circle cx={100} cy={-40} r={28} fill="#e5533d" {...O} strokeWidth={4} />
      {[-10, 10].map((dx) => [-10, 10].map((dy) => <circle key={`${dx}${dy}`} cx={100 + dx * 0.6} cy={-40 + dy * 0.6} r={4} fill={INK} />))}
    </g>
    <rect x={-170} y={-20} width={340} height={120} rx={20} fill="#a0683f" {...O} />
  </g>
);

export const ShoeBox: React.FC<{ x: number; y: number; s?: number; lid?: number }> = ({ x, y, s = 1, lid = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {lid > 0 &&
      [0, 1, 2, 3].map((i) => (
        <rect key={i} x={-140 + i * 70} y={-150 - (i % 2) * 20} width={110} height={56} rx={6} fill="#8fd16a" {...O} strokeWidth={4} transform={`rotate(${-10 + i * 7} ${-85 + i * 70} -120)`} />
      ))}
    <rect x={-180} y={-120} width={360} height={140} rx={10} fill="#e5533d" {...O} />
    <rect x={-190} y={-150 - lid * 120} width={380} height={40} rx={8} fill="#c9432f" {...O} transform={`rotate(${-lid * 18} -190 -130)`} />
  </g>
);

/** Phone map: blue dot on a grey void. */
export const MapScreen: React.FC<{ loaded?: boolean }> = ({ loaded = false }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-150} y={-290} width={300} height={580} rx={26} fill="#c9ced6" />
      {loaded &&
        [-200, -100, 0, 100, 200].map((yy) => <path key={yy} d={`M -150 ${yy} H 150`} stroke="#fff" strokeWidth={10} />)}
      <circle cx={0} cy={0} r={34 + Math.sin(f / 6) * 6} fill="#4f9df0" opacity={0.3} />
      <circle cx={0} cy={0} r={18} fill="#2f7fe0" stroke="#fff" strokeWidth={6} />
    </g>
  );
};

export const DepartureBoard: React.FC<{ x: number; y: number; s?: number; cancelled?: number }> = ({ x, y, s = 1, cancelled = 1 }) => {
  const rows = ["LONDON", "TOKYO", "NEW YORK", "DUBAI", "SYDNEY", "PARIS"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-460} y={-330} width={920} height={560} rx={20} fill="#14161c" {...O} />
      <text x={-420} y={-270} fontFamily="JetBrains Mono" fontWeight={800} fontSize={40} fill="#ffd23f">
        DEPARTURES
      </text>
      {rows.map((r, i) => (
        <g key={r}>
          <text x={-420} y={-190 + i * 70} fontFamily="JetBrains Mono" fontWeight={800} fontSize={38} fill="#e8f1ff">
            {r}
          </text>
          <text x={420} y={-190 + i * 70} textAnchor="end" fontFamily="JetBrains Mono" fontWeight={800} fontSize={38} fill={i / rows.length < cancelled ? "#ff4f4f" : "#8fd16a"}>
            {i / rows.length < cancelled ? "CANCELLED" : "ON TIME"}
          </text>
        </g>
      ))}
    </g>
  );
};

/** Family hatchback (Mr. Patel's car), side view, origin bottom centre. */
export const Hatchback: React.FC<{ x: number; y: number; s?: number; color?: string; radioGlow?: boolean }> = ({ x, y, s = 1, color = "#e9e2c9", radioGlow = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {radioGlow && <ellipse cx={40} cy={-150} rx={260} ry={150} fill="#ffcf7a" opacity={0.3} />}
    <path d="M -320 -50 Q -320 -140 -240 -150 L -150 -160 L -80 -260 Q -40 -290 60 -290 H 170 Q 230 -290 250 -230 L 280 -150 Q 330 -140 330 -60 V -40 H -320 Z" fill={color} {...O} />
    <path d="M -60 -165 L -10 -250 Q 10 -268 60 -268 H 120 V -165 Z" fill="#bfe4f2" {...O} strokeWidth={5} />
    <path d="M 140 -165 V -268 H 170 Q 210 -268 225 -230 L 250 -165 Z" fill="#bfe4f2" {...O} strokeWidth={5} />
    {radioGlow && <rect x={40} y={-200} width={70} height={26} rx={6} fill="#ffe2a6" style={{ filter: "drop-shadow(0 0 10px #ffcf7a)" }} />}
    {[-200, 200].map((wx) => (
      <g key={wx}>
        <circle cx={wx} cy={-40} r={56} fill="#2b2d36" {...O} />
        <circle cx={wx} cy={-40} r={24} fill="#aeb7c2" {...O} />
      </g>
    ))}
  </g>
);

export const Guitar: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-14} y={-330} width={28} height={230} fill="#6b4226" {...O} />
    <rect x={-24} y={-370} width={48} height={50} rx={8} fill="#3a2418" {...O} />
    <path d="M 0 -110 C -90 -110, -100 -30, -60 0 C -110 40, -90 130, 0 130 C 90 130, 110 40, 60 0 C 100 -30, 90 -110, 0 -110 Z" fill="#e0a14a" {...O} />
    <circle cx={0} cy={0} r={26} fill="#3a2418" {...O} strokeWidth={4} />
  </g>
);

export const SoupPot: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-30, 20].map((sx, i) => (
        <path key={sx} d={`M ${sx} -130 q 16 -24 0 -48 q -16 -24 0 -48`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.75} transform={`translate(0 ${-((f * 1.4 + i * 15) % 26)})`} />
      ))}
      <path d="M -110 -120 H 110 V -20 Q 110 0 90 0 H -90 Q -110 0 -110 -20 Z" fill="#e5533d" {...O} />
      <ellipse cx={0} cy={-120} rx={110} ry={20} fill="#f2b33d" {...O} />
      <path d="M -110 -90 h -30 M 110 -90 h 30" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    </g>
  );
};

/** Building front door with a smart-lock keypad; `brick` props it open. */
export const SmartDoor: React.FC<{ x: number; y: number; s?: number; open?: number; denied?: boolean; brick?: boolean }> = ({ x, y, s = 1, open = 0, denied = false, brick = false }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-260} y={-760} width={520} height={760} fill="#2b2d36" {...O} />
      <rect x={-240} y={-740} width={480} height={740} fill="#ffcf7a" opacity={0.85} />
      <g transform={`translate(-240 0) scale(${1 - open * 0.75} 1) translate(240 0)`}>
        <rect x={-240} y={-740} width={480} height={740} fill="#3f6f8f" {...O} />
        <rect x={-190} y={-690} width={380} height={300} rx={10} fill="#bfe4f2" opacity={0.7} {...O} strokeWidth={4} />
        <rect x={150} y={-420} width={60} height={110} rx={10} fill="#14161c" {...O} strokeWidth={4} />
        <circle cx={180} cy={-390} r={12} fill={denied ? (Math.floor(f / 6) % 2 ? "#ff4f4f" : "#5a1f1f") : "#4bff7a"} style={denied ? { filter: "drop-shadow(0 0 8px #ff4f4f)" } : undefined} />
        {[0, 1, 2].map((r) => (
          <rect key={r} x={162} y={-366 + r * 16} width={36} height={10} rx={3} fill="#555c6b" />
        ))}
      </g>
      {brick && (
        <g transform="translate(-60 0)">
          <rect x={-90} y={-70} width={180} height={70} rx={6} fill="#c4462d" {...O} />
          <path d="M -90 -35 H 90 M -30 -70 V -35 M 30 -35 V 0" stroke="#8a2f1f" strokeWidth={5} />
        </g>
      )}
    </g>
  );
};

/** Supermarket shelf unit with stock level 0..1 and an optional lonely kale bag. */
export const MarketShelf: React.FC<{ x: number; y: number; s?: number; stock?: number; kale?: boolean }> = ({ x, y, s = 1, stock = 1, kale = false }) => {
  const colors = ["#e5533d", "#2a7f7a", "#f2b33d", "#4f7fbf", "#c9a24a", "#9c4a5e"];
  const items = 10;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-520} y={-780} width={1040} height={780} fill="#dfe5ec" {...O} />
      {[0, 1, 2].map((row) => (
        <g key={row}>
          <rect x={-520} y={-250 - row * 250} width={1040} height={22} fill="#aeb7c2" {...O} strokeWidth={4} />
          {Array.from({ length: items }).map((_, i) => {
            const seed = ((i * 7 + row * 13) % items) / items;
            if (seed >= stock) return null;
            return (
              <g key={i} transform={`translate(${-460 + i * 102} ${-250 - row * 250})`}>
                <rect x={-40} y={-150} width={80} height={150} rx={10} fill={colors[(i + row) % colors.length]} {...O} strokeWidth={4} />
                <rect x={-30} y={-110} width={60} height={50} rx={6} fill="#fff" opacity={0.6} />
              </g>
            );
          })}
        </g>
      ))}
      {kale && (
        <g transform="translate(0 -250)">
          <path d="M -60 0 Q -80 -100 -40 -150 L 40 -150 Q 80 -100 60 0 Z" fill="#bfe4f2" opacity={0.7} {...O} strokeWidth={4} />
          {[-30, 0, 30].map((kx, i) => (
            <path key={kx} d={`M ${kx} -20 Q ${kx - 30} -90 ${kx} -140 Q ${kx + 30} -90 ${kx} -20 Z`} fill={["#3f8f3f", "#2f7a3a", "#4fa04f"][i]} stroke={INK} strokeWidth={3} />
          ))}
        </g>
      )}
    </g>
  );
};

export const Truck: React.FC<{ x: number; y: number; s?: number; confused?: boolean }> = ({ x, y, s = 1, confused = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-380} y={-330} width={520} height={290} rx={14} fill="#f4f1ea" {...O} />
    <path d="M 140 -260 H 260 L 330 -170 V -40 H 140 Z" fill="#e5533d" {...O} />
    <path d="M 170 -240 H 250 L 300 -170 H 170 Z" fill="#bfe4f2" {...O} strokeWidth={4} />
    {[-280, -120, 240].map((wx) => (
      <g key={wx}>
        <circle cx={wx} cy={-40} r={52} fill="#2b2d36" {...O} />
        <circle cx={wx} cy={-40} r={22} fill="#aeb7c2" {...O} />
      </g>
    ))}
    {confused && (
      <text x={-120} y={-150} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={140} fill="#ffd23f" stroke={INK} strokeWidth={12} paintOrder="stroke">
        ?
      </text>
    )}
  </g>
);

/** Seabed cross-section with cables; `broken` index cracks one with sparks. */
export const SeabedCables: React.FC<{ glow?: number; broken?: number }> = ({ glow = 1, broken = -1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs>
        <linearGradient id="sea-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1f6fa8" />
          <stop offset="100%" stopColor="#0a2240" />
        </linearGradient>
      </defs>
      <rect x={-300} y={-300} width={2520} height={1700} fill="url(#sea-grad)" />
      {Array.from({ length: 14 }).map((_, i) => (
        <circle key={i} cx={(i * 157 + f * 0.6) % 1920} cy={1000 - ((i * 97 + f * 2) % 1000)} r={4 + (i % 3) * 3} fill="#bfe4ff" opacity={0.35} />
      ))}
      <path d="M -300 860 Q 300 820 700 870 T 1500 850 T 2300 880 V 1400 H -300 Z" fill="#c9a87a" stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((i) => {
        const yy = 880 + i * 40;
        const isBroken = i === broken;
        return (
          <g key={i}>
            <path d={`M -300 ${yy} Q 400 ${yy - 30} 900 ${yy} T 2300 ${yy}`} stroke={INK} strokeWidth={24} fill="none" />
            <path d={`M -300 ${yy} Q 400 ${yy - 30} 900 ${yy} T 2300 ${yy}`} stroke={["#e5533d", "#f2b33d", "#2a7f7a"][i]} strokeWidth={14} fill="none" />
            {glow > 0 && !isBroken &&
              [0, 1, 2].map((k) => {
                const t = ((f * 6 + k * 220 + i * 90) % 2600) - 300;
                return <circle key={k} cx={t} cy={yy - 6 + Math.sin(t / 300) * 6} r={9} fill="#fff6c8" opacity={glow} style={{ filter: "drop-shadow(0 0 8px #fff6c8)" }} />;
              })}
            {isBroken && (
              <g>
                <rect x={930} y={yy - 20} width={36} height={40} fill="#0a2240" />
                {[0, 1, 2, 3].map((k) => (
                  <path key={k} d={`M 948 ${yy} l ${Math.cos(k * 1.6 + f / 2) * 40} ${Math.sin(k * 1.6 + f / 2) * 40}`} stroke="#ffd23f" strokeWidth={5} strokeLinecap="round" />
                ))}
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

export const Anchor: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round">
    <path d="M 0 -1000 V -170" stroke="#8d969f" strokeWidth={10} strokeDasharray="22 10" />
    <circle cx={0} cy={-150} r={26} stroke={INK} strokeWidth={22} />
    <circle cx={0} cy={-150} r={26} stroke="#5a6370" strokeWidth={12} />
    <path d="M 0 -124 V 40 M -110 -20 Q -100 60 0 60 Q 100 60 110 -20 M -60 -80 H 60" stroke={INK} strokeWidth={34} />
    <path d="M 0 -124 V 40 M -110 -20 Q -100 60 0 60 Q 100 60 110 -20 M -60 -80 H 60" stroke="#5a6370" strokeWidth={22} />
  </g>
);

export const CableShip: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -420 -60 H 420 L 360 60 H -380 Z" fill="#e5533d" {...O} />
    <rect x={-420} y={-110} width={840} height={60} fill="#f4f1ea" {...O} />
    <rect x={120} y={-260} width={220} height={150} rx={10} fill="#f4f1ea" {...O} />
    {[150, 210, 270].map((wx) => (
      <rect key={wx} x={wx} y={-230} width={40} height={34} rx={6} fill="#bfe4f2" {...O} strokeWidth={4} />
    ))}
    <path d="M -300 -110 L -200 -330 L -120 -110" fill="none" stroke={INK} strokeWidth={14} />
    <circle cx={-360} cy={-150} r={50} fill="#f2b33d" {...O} />
  </g>
);

export const Satellite: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-170} y={-30} width={110} height={60} fill="#2f4f8f" {...O} strokeWidth={4} />
    <rect x={60} y={-30} width={110} height={60} fill="#2f4f8f" {...O} strokeWidth={4} />
    <rect x={-60} y={-50} width={120} height={100} rx={14} fill="#d9c08a" {...O} />
    <path d="M 0 50 L 0 90 M -30 110 Q 0 70 30 110" stroke={INK} strokeWidth={8} fill="none" />
  </g>
);

export const SmartSpeaker: React.FC<{ x: number; y: number; s?: number; error?: boolean }> = ({ x, y, s = 1, error = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-70} y={-200} width={140} height={200} rx={50} fill="#3a3f4b" {...O} />
      <ellipse cx={0} cy={-196} rx={62} ry={14} fill={error ? (Math.floor(f / 8) % 2 ? "#ff9a2e" : "#7a4a1a") : "#4fd8ff"} stroke={INK} strokeWidth={4} />
      {Array.from({ length: 5 }).map((_, r) => (
        <path key={r} d={`M -50 ${-150 + r * 25} H 50`} stroke="#2b2d36" strokeWidth={6} strokeDasharray="6 6" />
      ))}
    </g>
  );
};

/** Morse telegraph key with an optional pressed state. */
export const MorseKey: React.FC<{ x: number; y: number; s?: number; down?: boolean }> = ({ x, y, s = 1, down = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-160} y={-40} width={320} height={40} rx={10} fill="#6b4226" {...O} />
    <path d={`M -120 -60 L 120 ${down ? -50 : -90}`} stroke="#c9a24a" strokeWidth={18} strokeLinecap="round" />
    <circle cx={120} cy={down ? -56 : -96} r={26} fill="#2b2d36" {...O} />
    <circle cx={-120} cy={-60} r={14} fill="#c9a24a" {...O} strokeWidth={4} />
  </g>
);

/** Index card with handwritten-ish text. */
export const IndexCard: React.FC<{ x: number; y: number; s?: number; r?: number; text: string }> = ({ x, y, s = 1, r = 0, text }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-170} y={-100} width={340} height={200} rx={8} fill="#fffdf4" {...O} strokeWidth={5} />
    {[-50, -10, 30, 70].map((ly) => (
      <path key={ly} d={`M -150 ${ly} H 150`} stroke="#9fc7ef" strokeWidth={3} />
    ))}
    <path d="M -150 -70 H 150" stroke="#ff8a8a" strokeWidth={3} />
    <text x={0} y={-12} textAnchor="middle" fontFamily="Inter" fontStyle="italic" fontWeight={700} fontSize={30} fill="#2a3a7a">
      {text}
    </text>
  </g>
);

/** Cat-shaped tea cozy over a teapot. */
export const CatTeaCozy: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 90 -60 q 50 -10 60 -50" stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M -110 0 Q -120 -150 0 -160 Q 120 -150 110 0 Z" fill="#f2b33d" {...O} />
    <path d="M -80 -130 L -60 -200 L -20 -150 Z M 80 -130 L 60 -200 L 20 -150 Z" fill="#f2b33d" {...O} />
    <circle cx={-34} cy={-90} r={9} fill={INK} />
    <circle cx={34} cy={-90} r={9} fill={INK} />
    <path d="M -8 -70 L 0 -62 L 8 -70" stroke={INK} strokeWidth={5} fill="none" />
    <path d="M -60 -66 h -40 M 60 -66 h 40" stroke={INK} strokeWidth={3} />
  </g>
);

/** Generic app tile (no real logos): coloured rounded square with a letter + grey-out + X. */
export const AppTile: React.FC<{ x: number; y: number; s?: number; color: string; letter: string; dead?: number }> = ({ x, y, s = 1, color, letter, dead = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-90} width={180} height={180} rx={44} fill={color} {...O} />
    <text x={0} y={34} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={100} fill="#fff">
      {letter}
    </text>
    {dead > 0 && <rect x={-90} y={-90} width={180} height={180} rx={44} fill="#555" opacity={0.7 * dead} />}
  </g>
);

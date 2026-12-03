import { AbsoluteFill } from "remotion";
import { Dog } from "../demo/Dog";
import { Kid } from "../demo/Kid";
import { Globe, StarSky, Bus, Cart } from "./props";
import { Outdoors } from "./scene-kit";
import { INK, Stage, YELLOW } from "./kit";

// Three thumbnail concepts, authored at 1920x1080 and rendered at 1280x720.

export const ThumbText: React.FC<{ text: string; x: number; y: number; size: number; color?: string; rot?: number }> = ({ text, x, y, size, color = YELLOW, rot = 0 }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      translate: "-50% -50%",
      rotate: `${rot}deg`,
      fontFamily: "Inter Display",
      fontWeight: 900,
      fontSize: size,
      lineHeight: 0.95,
      letterSpacing: -4,
      color,
      WebkitTextStroke: `${Math.round(size * 0.12)}px ${INK}`,
      paintOrder: "stroke fill",
      textShadow: `0 ${Math.round(size * 0.06)}px 0 ${INK}, 0 0 40px rgba(0,0,0,0.45)`,
      whiteSpace: "nowrap",
      textAlign: "center",
    }}
  >
    {text}
  </div>
);

/** Glowing mystery dot with a red circle around it. */
const MysteryDot: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 95 }) => (
  <g>
    <circle cx={x} cy={y} r={60} fill="#fff" opacity={0.25} style={{ filter: "blur(18px)" }} />
    <circle cx={x} cy={y} r={14} fill="#fff" style={{ filter: "drop-shadow(0 0 14px #fff) drop-shadow(0 0 34px #cfe8ff)" }} />
    <circle cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth={22} />
    <circle cx={x} cy={y} r={r} fill="none" stroke="#ff2d2d" strokeWidth={12} />
  </g>
);

export const RedArrow: React.FC<{ d: string; head: [number, number, number] }> = ({ d, head }) => (
  <g strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d={d} stroke={INK} strokeWidth={42} />
    <path d={d} stroke="#ff2d2d" strokeWidth={26} />
    <g transform={`translate(${head[0]} ${head[1]}) rotate(${head[2]})`}>
      <path d="M -50 -40 L 10 0 L -50 40 Z" fill="#ff2d2d" stroke={INK} strokeWidth={10} />
    </g>
  </g>
);

export const ThumbAlone: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#7fc4ec" }}>
    <Stage>
      <Outdoors top="#5fb0e8" bottom="#d9f1ff" ground="#7d8a96" groundY={780} skyline="#a9b9cc" />
      <rect x={-300} y={780} width={2520} height={50} fill="#aeb7c2" stroke={INK} strokeWidth={5} />
      <Bus x={1400} y={960} s={0.75} doorsOpen={1} />
      <Cart x={1850} y={1010} s={0.6} />
      <MysteryDot x={1580} y={200} />
      <RedArrow d="M 1150 520 Q 1250 300 1450 240" head={[1460, 236, -15]} />
      <Kid x={560} y={1620} s={2.1} expr="surprised" look={[1, -1]} turn={0.55} />
    </Stage>
    <ThumbText text="ALONE?" x={1240} y={640} size={250} rot={-4} />
  </AbsoluteFill>
);

export const ThumbBillion: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#070b1f" }}>
    <Stage>
      <StarSky twinkle={false} />
      <Globe x={1350} y={700} r={390} spin={0.15} />
      {Array.from({ length: 60 }, (_, i) => {
        const a = i * 2.39996;
        const rr = Math.sqrt((i + 0.5) / 60) * 340;
        return <circle key={i} cx={1350 + Math.cos(a) * rr} cy={700 + Math.sin(a) * rr} r={8} fill="#ffd27a" opacity={0.12} stroke={INK} strokeWidth={2} />;
      })}
      <circle cx={1420} cy={650} r={70} fill={YELLOW} opacity={0.3} style={{ filter: "blur(16px)" }} />
      <circle cx={1420} cy={650} r={20} fill={YELLOW} stroke={INK} strokeWidth={5} style={{ filter: "drop-shadow(0 0 16px #ffd23f)" }} />
      <circle cx={1420} cy={650} r={80} fill="none" stroke={INK} strokeWidth={22} />
      <circle cx={1420} cy={650} r={80} fill="none" stroke="#ff2d2d" strokeWidth={12} />
      <Kid x={430} y={1700} s={2.15} expr="surprised" look={[1, -0.6]} turn={0.5} />
    </Stage>
    <ThumbText text="8 BILLION" x={700} y={160} size={180} color="#fff" rot={-3} />
    <ThumbText text="→ 1" x={1560} y={160} size={200} rot={3} />
  </AbsoluteFill>
);

export const ThumbNotAlone: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#070b1f" }}>
    <Stage>
      <StarSky milky={1} twinkle={false} />
      <rect x={-300} y={860} width={2520} height={600} fill="#1c2238" stroke={INK} strokeWidth={6} />
      <MysteryDot x={1540} y={230} />
      <RedArrow d="M 1380 560 Q 1420 420 1470 320" head={[1476, 312, -62]} />
      <Kid x={520} y={1640} s={1.75} expr="surprised" look={[1, -1]} turn={0.5} />
      <Dog x={1180} y={1130} s={1.35} expr="excited" look={[1, -1]} wag={0} />
    </Stage>
    <ThumbText text="NOT ALONE?" x={720} y={170} size={190} rot={-3} />
  </AbsoluteFill>
);

/** v2 of the winner: tighter crop, crowded-vs-one contrast. */
export const ThumbBillion2: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#070b1f" }}>
    <Stage>
      <StarSky twinkle={false} />
      <circle cx={1360} cy={640} r={560} fill="#3f8fd8" opacity={0.18} style={{ filter: "blur(30px)" }} />
      <Globe x={1360} y={650} r={490} spin={0.15} />
      {Array.from({ length: 140 }, (_, i) => {
        const a = i * 2.39996;
        const rr = Math.sqrt((i + 0.5) / 140) * 450;
        const px = 1360 + Math.cos(a) * rr;
        return <circle key={i} cx={px} cy={650 + Math.sin(a) * rr} r={9} fill="#ffd27a" opacity={px < 1360 ? 0.95 : 0.08} stroke={INK} strokeWidth={2} />;
      })}
      <circle cx={1560} cy={600} r={90} fill={YELLOW} opacity={0.35} style={{ filter: "blur(18px)" }} />
      <circle cx={1560} cy={600} r={26} fill={YELLOW} stroke={INK} strokeWidth={6} style={{ filter: "drop-shadow(0 0 18px #ffd23f)" }} />
      <circle cx={1560} cy={600} r={95} fill="none" stroke={INK} strokeWidth={24} />
      <circle cx={1560} cy={600} r={95} fill="none" stroke="#ff2d2d" strokeWidth={13} />
      <Kid x={400} y={1880} s={2.6} expr="surprised" look={[1, -0.5]} turn={0.55} />
    </Stage>
    <ThumbText text="8 BILLION" x={640} y={150} size={200} color="#fff" rot={-3} />
    <ThumbText text="→ 1" x={1640} y={150} size={230} rot={3} />
  </AbsoluteFill>
);

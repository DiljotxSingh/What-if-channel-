import { useT } from "../full/time";

import { INK, Limb, type Pt } from "./Kid";

// Biscuit — small scruffy caramel mutt. Left ear (viewer-right) stands up, right ear flops.
// Origin = between the front paws on the floor.

const FUR = "#c7843f";
const FUR_SHADE = "#a96a2e";
const CREAM = "#f3dcb5";
const COLLAR = "#d8352a";
const GOLD = "#f2c14e";

export type DogExpression = "neutral" | "sad" | "happy" | "excited" | "meh";

export const Dog: React.FC<{
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  expr?: DogExpression;
  look?: Pt;
  headTilt?: number;
  /** extra rotation of the floppy ear (degrees), for bounce animations */
  earFlop?: number;
  /** wags per second; 0 = still */
  wag?: number;
  /** 0 = sitting upright, 1 = head down to eat/nudge */
  headDown?: number;
  tagText?: string;
  tagScale?: number;
  tagSwing?: number;
  blinkSeed?: number;
  /** eyes shut, asleep (Ep 6). Default false. */
  asleep?: boolean;
  /** 0..1 grey muzzle and brows for an old dog (Ep 3). Default 0 = Biscuit's normal look. */
  grey?: number;
}> = ({
  x,
  y,
  s = 1,
  flip = false,
  expr = "neutral",
  look = [0, 0],
  headTilt = 0,
  earFlop = 0,
  wag = 1.5,
  headDown = 0,
  tagText,
  tagScale = 1,
  tagSwing = 0,
  blinkSeed = 0,
  asleep = false,
  grey = 0,
}) => {
  const f = useT();
  const tailA = wag > 0 ? Math.sin((f / 30) * Math.PI * 2 * wag) * 28 : 0;
  const breathe = Math.sin(f / 15) * 2;
  const blinkCycle = (f + blinkSeed) % 83;
  const blink = asleep || (blinkCycle >= 80 && expr !== "happy");
  const headDx = headDown * 70;
  const headDy = headDown * 120;
  const headRot = headTilt + headDown * 25;
  const hc: Pt = [headDx, -300 + headDy + breathe];

  const eyes = [-38, 38].map((ex) => {
    const cx = hc[0] + ex + look[0] * 6;
    const cy = hc[1] - 18 + look[1] * 6;
    if (blink || expr === "happy") {
      return <path key={ex} d={`M ${cx - 16} ${cy + 4} Q ${cx} ${cy - 14} ${cx + 16} ${cy + 4}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />;
    }
    const r = expr === "excited" ? 27 : 21;
    return (
      <g key={ex}>
        <circle cx={cx} cy={cy} r={r} fill={INK} />
        <circle cx={cx - 7 + look[0] * 3} cy={cy - 8} r={expr === "excited" ? 9 : 7} fill="#fff" />
        {expr === "excited" && <circle cx={cx + 8} cy={cy + 8} r={4.5} fill="#fff" />}
        {expr === "meh" && <rect x={cx - 24} y={cy - 26} width={48} height={22} fill={FUR} />}
        {expr === "meh" && <path d={`M ${cx - 22} ${cy - 4} H ${cx + 22}`} stroke={INK} strokeWidth={5} />}
      </g>
    );
  });

  const brows =
    expr === "sad" ? (
      <g stroke={INK} strokeWidth={6} strokeLinecap="round">
        <path d={`M ${hc[0] - 56} ${hc[1] - 52} L ${hc[0] - 24} ${hc[1] - 64}`} />
        <path d={`M ${hc[0] + 56} ${hc[1] - 52} L ${hc[0] + 24} ${hc[1] - 64}`} />
      </g>
    ) : null;

  const mouth =
    expr === "excited" || expr === "happy" ? (
      <g>
        <path d={`M ${hc[0] - 26} ${hc[1] + 38} Q ${hc[0]} ${hc[1] + 78} ${hc[0] + 26} ${hc[1] + 38} Z`} fill="#5a1f1a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M ${hc[0] - 12} ${hc[1] + 56} Q ${hc[0]} ${hc[1] + 96} ${hc[0] + 14} ${hc[1] + 56} Z`} fill="#ee6f7c" stroke={INK} strokeWidth={4} />
        {expr === "excited" && <path d={`M ${hc[0] + 22} ${hc[1] + 50} q 4 26 -2 40`} stroke="#bfe7ff" strokeWidth={7} strokeLinecap="round" fill="none" />}
      </g>
    ) : (
      <path d={`M ${hc[0] - 22} ${hc[1] + 40} Q ${hc[0] - 10} ${hc[1] + 52} ${hc[0]} ${hc[1] + 38} Q ${hc[0] + 10} ${hc[1] + 52} ${hc[0] + 22} ${hc[1] + 40}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
    );

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={10} cy={6} rx={130} ry={16} fill="rgba(0,0,0,0.28)" />
      {/* tail */}
      <g transform={`rotate(${tailA} 70 -60)`}>
        <Limb pts={[[70, -60], [150, -90], [150, -170]]} w={30} color={FUR} />
      </g>
      {/* haunch + body */}
      <ellipse cx={10} cy={-75} rx={105} ry={80} fill={FUR_SHADE} stroke={INK} strokeWidth={6} />
      <path d="M -70 -20 Q -95 -150 -40 -225 Q 0 -255 40 -225 Q 95 -150 70 -20 Z" fill={FUR} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -36 -40 Q -52 -140 0 -205 Q 52 -140 36 -40 Z" fill={CREAM} />
      {/* front legs */}
      {[-34, 34].map((lx) => (
        <g key={lx}>
          <rect x={lx - 22} y={-125} width={44} height={120} rx={20} fill={FUR} stroke={INK} strokeWidth={6} />
          <ellipse cx={lx} cy={-6} rx={30} ry={17} fill={CREAM} stroke={INK} strokeWidth={6} />
        </g>
      ))}
      {/* collar + tag */}
      <path d="M -52 -222 Q 0 -196 52 -222" stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d="M -52 -222 Q 0 -196 52 -222" stroke={COLLAR} strokeWidth={16} fill="none" strokeLinecap="round" />
      <g transform={`translate(0 -208) rotate(${tagSwing}) scale(${tagScale}) translate(0 208)`}>
        <circle cx={0} cy={-186} r={17} fill={GOLD} stroke={INK} strokeWidth={5} />
        {tagText && (
          <text x={0} y={-182} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={6.4} fill="#7a4e12" letterSpacing={0.3}>
            {tagText}
          </text>
        )}
      </g>
      {/* head */}
      <g transform={`rotate(${headRot} ${hc[0]} ${hc[1] + 70})`}>
        {/* upright ear (viewer-right) */}
        <path d={`M ${hc[0] + 38} ${hc[1] - 60} L ${hc[0] + 92} ${hc[1] - 150} Q ${hc[0] + 108} ${hc[1] - 90} ${hc[0] + 88} ${hc[1] - 36} Z`} fill={FUR_SHADE} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M ${hc[0] + 56} ${hc[1] - 64} L ${hc[0] + 88} ${hc[1] - 122} Q ${hc[0] + 96} ${hc[1] - 84} ${hc[0] + 82} ${hc[1] - 50} Z`} fill="#e9a8a0" />
        <ellipse cx={hc[0]} cy={hc[1]} rx={96} ry={82} fill={FUR} stroke={INK} strokeWidth={6} />
        <path d={`M ${hc[0] - 60} ${hc[1] - 70} Q ${hc[0] - 40} ${hc[1] - 92} ${hc[0] - 18} ${hc[1] - 74} Q ${hc[0] - 6} ${hc[1] - 96} ${hc[0] + 14} ${hc[1] - 76}`} stroke={INK} strokeWidth={5} fill={FUR} />
        <ellipse cx={hc[0]} cy={hc[1] + 28} rx={56} ry={42} fill={CREAM} stroke={INK} strokeWidth={5} />
        {grey > 0 && (
          <g opacity={grey} fill="#d8d4cf">
            <ellipse cx={hc[0]} cy={hc[1] + 30} rx={50} ry={36} />
            <ellipse cx={hc[0] - 38} cy={hc[1] - 44} rx={22} ry={9} />
            <ellipse cx={hc[0] + 38} cy={hc[1] - 44} rx={22} ry={9} />
          </g>
        )}
        {eyes}
        {brows}
        <path d={`M ${hc[0] - 15} ${hc[1] + 8} Q ${hc[0]} ${hc[1]} ${hc[0] + 15} ${hc[1] + 8} Q ${hc[0] + 12} ${hc[1] + 26} ${hc[0]} ${hc[1] + 28} Q ${hc[0] - 12} ${hc[1] + 26} ${hc[0] - 15} ${hc[1] + 8} Z`} fill={INK} />
        {mouth}
        {/* floppy ear (viewer-left), hinged at the top of the head */}
        <g transform={`rotate(${(expr === "sad" ? 14 : 0) + earFlop} ${hc[0] - 52} ${hc[1] - 62})`}>
          <path d={`M ${hc[0] - 30} ${hc[1] - 74} Q ${hc[0] - 90} ${hc[1] - 92} ${hc[0] - 118} ${hc[1] - 30} Q ${hc[0] - 126} ${hc[1] + 10} ${hc[0] - 98} ${hc[1] + 18} Q ${hc[0] - 80} ${hc[1] - 30} ${hc[0] - 46} ${hc[1] - 44} Z`} fill={FUR_SHADE} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        </g>
      </g>
    </g>
  );
};

/** Metal dog bowl, centre-bottom origin. */
export const Bowl: React.FC<{ x: number; y: number; s?: number; food?: boolean }> = ({ x, y, s = 1, food = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={110} ry={14} fill="rgba(0,0,0,0.25)" />
    <path d="M -100 -60 L -80 0 H 80 L 100 -60 Z" fill="#aeb7c2" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <ellipse cx={0} cy={-60} rx={100} ry={22} fill="#dfe5ec" stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={-58} rx={70} ry={13} fill={food ? "#a3561f" : "#c6ced8"} />
    {!food && <path d="M -40 -62 Q -10 -70 20 -64" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />}
    <path d="M -70 -40 Q -60 -20 -50 -10" stroke="#fff" strokeWidth={5} fill="none" opacity={0.7} strokeLinecap="round" />
  </g>
);

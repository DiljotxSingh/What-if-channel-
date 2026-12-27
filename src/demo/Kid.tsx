import { useT } from "../full/time";


// "You" — the viewer character. Original design: big round head, messy dark hair,
// mustard hoodie, grey sweatpants, socks. Drawn as an SVG puppet, origin = between the feet.

export const INK = "#22160f";
const SKIN = "#c98d62";
const SKIN_SHADE = "#b07450";
const HAIR = "#3a2418";
const HOODIE = "#f2b33d";
const HOODIE_SHADE = "#d38f22";
const PANTS = "#6d7487";
const PANTS_SHADE = "#5a6073";
const SOCK = "#f4f1ea";

export type KidExpression = "neutral" | "surprised" | "curious" | "sad" | "happy" | "soft" | "squeeze";
export type Pt = readonly [number, number];

/** A thick outlined limb (sleeve or leg) through 2-3 points. */
export const Limb: React.FC<{ pts: Pt[]; w: number; color: string; outline?: number }> = ({
  pts,
  w,
  color,
  outline = 6,
}) => {
  const d =
    pts.length === 3
      ? `M ${pts[0][0]} ${pts[0][1]} Q ${pts[1][0]} ${pts[1][1]} ${pts[2][0]} ${pts[2][1]}`
      : `M ${pts[0][0]} ${pts[0][1]} L ${pts[1][0]} ${pts[1][1]}`;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={INK} strokeWidth={w + outline * 2} />
      <path d={d} stroke={color} strokeWidth={w} />
    </g>
  );
};

const Hand: React.FC<{ at: Pt }> = ({ at }) => (
  <circle cx={at[0]} cy={at[1]} r={25} fill={SKIN} stroke={INK} strokeWidth={6} />
);

/** Elbow point: halfway along the arm, pushed outward and down a little. */
const elbow = (shoulder: Pt, hand: Pt, side: -1 | 1): Pt => [
  (shoulder[0] + hand[0]) / 2 + side * 28,
  (shoulder[1] + hand[1]) / 2 + 22,
];

const useBlink = (seed: number) => {
  const f = useT() + seed;
  const cycle = f % 97;
  return cycle >= 94 && cycle <= 96;
};

const Eye: React.FC<{
  cx: number;
  cy: number;
  expr: KidExpression;
  look: Pt;
  blink: boolean;
  tired?: number;
}> = ({ cx, cy, expr, look, blink, tired = 0 }) => {
  if (expr === "squeeze") {
    // eyes squeezed shut hard: chevrons pointing at the nose
    const d = cx < 0 ? `M ${cx - 26} ${cy - 16} L ${cx + 18} ${cy} L ${cx - 26} ${cy + 16}` : `M ${cx + 26} ${cy - 16} L ${cx - 18} ${cy} L ${cx + 26} ${cy + 16}`;
    return <path d={d} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
  }
  if (blink || expr === "happy") {
    // closed: a curved line (happy = upward arc)
    const d = expr === "happy" ? `M ${cx - 26} ${cy + 6} Q ${cx} ${cy - 22} ${cx + 26} ${cy + 6}` : `M ${cx - 26} ${cy} Q ${cx} ${cy + 10} ${cx + 26} ${cy}`;
    return <path d={d} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />;
  }
  const ry = expr === "surprised" ? 46 : 38;
  const pr = expr === "surprised" ? 12 : 17;
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={30} ry={ry} fill="#fff" stroke={INK} strokeWidth={6} />
      <circle cx={cx + look[0] * 11} cy={cy + look[1] * 12} r={pr} fill={INK} />
      <circle cx={cx + look[0] * 11 - 6} cy={cy + look[1] * 12 - 7} r={5.5} fill="#fff" />
      {expr === "sad" && <path d={`M ${cx - 34} ${cy - 38} L ${cx + 34} ${cy - 22} L ${cx + 34} ${cy - 44} L ${cx - 34} ${cy - 44} Z`} fill={SKIN} />}
      {tired > 0 && (
        // sleep-deprived: heavy upper lid (skin cap) closing over the eye + dark bags underneath
        <g>
          <path d={`M ${cx - 36} ${cy - ry - 6} H ${cx + 36} V ${cy - ry + 2 * ry * 0.62 * tired} Q ${cx} ${cy - ry + 2 * ry * 0.62 * tired + 8} ${cx - 36} ${cy - ry + 2 * ry * 0.62 * tired} Z`} fill={SKIN} />
          <path d={`M ${cx - 31} ${cy - ry + 2 * ry * 0.62 * tired} Q ${cx} ${cy - ry + 2 * ry * 0.62 * tired + 8} ${cx + 31} ${cy - ry + 2 * ry * 0.62 * tired}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d={`M ${cx - 24} ${cy + ry + 8} Q ${cx} ${cy + ry + 20} ${cx + 24} ${cy + ry + 8}`} stroke="#6b4a7a" strokeWidth={7} fill="none" strokeLinecap="round" opacity={Math.min(1, tired * 1.4)} />
          <path d={`M ${cx - 16} ${cy + ry + 20} Q ${cx} ${cy + ry + 28} ${cx + 16} ${cy + ry + 20}`} stroke="#6b4a7a" strokeWidth={5} fill="none" strokeLinecap="round" opacity={Math.max(0, tired * 1.4 - 0.5)} />
        </g>
      )}
    </g>
  );
};

const Brow: React.FC<{ cx: number; cy: number; side: -1 | 1; expr: KidExpression }> = ({ cx, cy, side, expr }) => {
  // side: -1 = viewer-left eye, 1 = viewer-right eye. Inner end is toward the face centre.
  const lift = { neutral: 0, surprised: -26, curious: side === 1 ? -22 : 0, sad: 0, happy: -6, soft: -4, squeeze: 6 }[expr];
  const innerTilt = { neutral: 0, surprised: 0, curious: 0, sad: -16, happy: 0, soft: -4, squeeze: 14 }[expr];
  const y = cy - 58 + lift;
  const inner: Pt = [cx - side * 26, y + innerTilt];
  const outer: Pt = [cx + side * 26, y + (expr === "sad" ? 8 : 0)];
  return <path d={`M ${inner[0]} ${inner[1]} L ${outer[0]} ${outer[1]}`} stroke={HAIR} strokeWidth={11} strokeLinecap="round" />;
};

const Mouth: React.FC<{ x: number; y: number; expr: KidExpression }> = ({ x, y, expr }) => {
  switch (expr) {
    case "surprised":
      return (
        <g>
          <ellipse cx={x} cy={y + 6} rx={17} ry={23} fill="#5a1f1a" stroke={INK} strokeWidth={6} />
          <ellipse cx={x} cy={y + 18} rx={10} ry={6} fill="#e0736a" />
        </g>
      );
    case "happy":
      return (
        <g>
          <path d={`M ${x - 40} ${y - 6} Q ${x} ${y - 2} ${x + 40} ${y - 6} Q ${x + 34} ${y + 40} ${x} ${y + 42} Q ${x - 34} ${y + 40} ${x - 40} ${y - 6} Z`} fill="#5a1f1a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M ${x - 18} ${y + 30} Q ${x} ${y + 18} ${x + 18} ${y + 30} Q ${x} ${y + 42} ${x - 18} ${y + 30} Z`} fill="#e0736a" />
        </g>
      );
    case "sad":
      return <path d={`M ${x - 22} ${y + 12} Q ${x} ${y - 6} ${x + 22} ${y + 12}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />;
    case "curious":
      return <path d={`M ${x - 18} ${y + 4} Q ${x + 4} ${y + 10} ${x + 20} ${y - 2}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />;
    case "soft":
      return <path d={`M ${x - 26} ${y} Q ${x} ${y + 20} ${x + 26} ${y}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />;
    case "squeeze":
      // lips pressed, cheeks puffed (holding breath)
      return <path d={`M ${x - 18} ${y + 6} L ${x + 18} ${y + 6}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />;
    default:
      return <path d={`M ${x - 20} ${y + 2} Q ${x} ${y + 12} ${x + 20} ${y + 2}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />;
  }
};

export const Kid: React.FC<{
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  pose?: "stand" | "walk" | "sit";
  expr?: KidExpression;
  /** where the eyes look, each -1..1 */
  look?: Pt;
  /** head turn -1..1 shifts the face sideways */
  turn?: number;
  headTilt?: number;
  leftHand?: Pt;
  rightHand?: Pt;
  /** items drawn on top of the hands (can, spoon…) */
  holding?: React.ReactNode;
  blinkSeed?: number;
  /** animate the mouth as if speaking */
  talk?: boolean;
  /** 0..1 red blush over the cheeks */
  blush?: number;
  /** 0..1 sleep deprivation: heavy eyelids and dark circles (Ep 6). Default 0 = normal look. */
  tired?: number;
  /** force the eyes shut (true) or open (false) instead of the automatic blink (Ep 6 Short). Default: automatic. */
  eyesShut?: boolean;
  /** Ep 8: "kid" = younger (shorter legs, bigger head), "adult" = mid-twenties (taller, smaller head, stubble). Default "teen" = normal look. */
  age?: "kid" | "teen" | "adult";
  /** Ep 8 outfits. Default "hoodie" = the normal mustard hoodie + grey sweatpants. */
  outfit?: "hoodie" | "sunshine" | "office";
}> = ({
  x,
  y,
  s = 1,
  flip = false,
  pose = "stand",
  expr = "neutral",
  look = [0, 0],
  turn = 0,
  headTilt = 0,
  leftHand,
  rightHand,
  holding,
  blinkSeed = 0,
  talk = false,
  blush = 0,
  tired = 0,
  eyesShut,
  age = "teen",
  outfit = "hoodie",
}) => {
  const f = useT();
  const autoBlink = useBlink(blinkSeed);
  const blink = eyesShut ?? autoBlink;
  const walkPhase = pose === "walk" ? Math.sin(f * 0.45) : 0;
  const bob = pose === "walk" ? -Math.abs(Math.sin(f * 0.45)) * 12 : Math.sin(f / 18) * 2.5; // breathing when idle
  const legLen = age === "kid" ? 150 : age === "adult" ? 245 : 200;
  const lift = pose === "sit" ? 0 : legLen - 200;
  const headK = age === "kid" ? 1.1 : age === "adult" ? 0.9 : 1;
  const torsoK = age === "kid" ? 0.9 : age === "adult" ? 1.06 : 1;
  const sitDrop = pose === "sit" ? 175 : 0;
  const dy = bob + sitDrop;

  const shoulderL: Pt = [-108, -392 + dy];
  const shoulderR: Pt = [108, -392 + dy];
  const lh: Pt = leftHand ? [leftHand[0], leftHand[1] + dy] : [-128 - walkPhase * 30, -232 + dy];
  const rh: Pt = rightHand ? [rightHand[0], rightHand[1] + dy] : [128 + walkPhase * 30, -232 + dy];

  const legs =
    pose === "sit" ? (
      <g>
        <Limb pts={[[-55, -40], [40, -10], [120, -40]]} w={58} color={PANTS_SHADE} />
        <Limb pts={[[55, -40], [-40, -10], [-120, -40]]} w={58} color={PANTS} />
        <ellipse cx={128} cy={-44} rx={30} ry={24} fill={SOCK} stroke={INK} strokeWidth={6} />
        <ellipse cx={-128} cy={-44} rx={30} ry={24} fill={SOCK} stroke={INK} strokeWidth={6} />
      </g>
    ) : (
      <g>
        {[-1, 1].map((side) => {
          const a = (pose === "walk" ? walkPhase * side * 0.42 : 0) as number;
          const hip: Pt = [side * 40, -222 + dy - lift];
          const foot: Pt = [hip[0] + Math.sin(a) * legLen, hip[1] + Math.cos(a) * legLen];
          const knee: Pt = [hip[0] + Math.sin(a) * legLen * 0.42, hip[1] + Math.cos(a) * legLen * 0.42];
          const pc = outfit === "office" ? (side === -1 ? "#2e3342" : "#3a4052") : outfit === "sunshine" ? (side === -1 ? "#2c8fa0" : "#35a5b8") : side === -1 ? PANTS_SHADE : PANTS;
          return (
            <g key={side}>
              {outfit === "sunshine" ? (
                <g>
                  <Limb pts={[hip, foot]} w={46} color={side === -1 ? SKIN_SHADE : SKIN} />
                  <Limb pts={[hip, knee]} w={64} color={pc} />
                </g>
              ) : (
                <Limb pts={[hip, foot]} w={58} color={pc} />
              )}
              <ellipse cx={foot[0] + side * 6} cy={foot[1] + 4} rx={38} ry={22} fill={outfit === "office" ? "#2a1d16" : outfit === "sunshine" ? SKIN : SOCK} stroke={INK} strokeWidth={6} />
            </g>
          );
        })}
      </g>
    );

  const faceX = turn * 26;
  const headCy = -575 + dy;

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={6} rx={pose === "sit" ? 190 : 120} ry={18} fill="rgba(0,0,0,0.28)" />
      {legs}
      <g transform={`translate(0 ${-lift}) translate(0 ${-222 + dy}) scale(${torsoK}) translate(0 ${222 - dy})`}>
      {/* torso: hoodie */}
      <g transform={`translate(0 ${dy})`} display={outfit === "hoodie" ? undefined : "none"}>
        <path d="M -112 -412 Q 0 -446 112 -412 L 132 -232 Q 134 -204 106 -204 L -106 -204 Q -134 -204 -132 -232 Z" fill={HOODIE} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M -128 -250 L 128 -250 L 130 -232 Q 132 -206 106 -206 L -106 -206 Q -132 -206 -130 -232 Z" fill={HOODIE_SHADE} />
        <path d="M -70 -330 H 70 L 82 -262 H -82 Z" fill={HOODIE_SHADE} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M -78 -425 Q 0 -360 78 -425 Q 60 -400 0 -392 Q -60 -400 -78 -425 Z" fill={HOODIE_SHADE} stroke={INK} strokeWidth={5} />
        <path d="M -24 -395 V -340 M 24 -395 V -340" stroke={SOCK} strokeWidth={6} strokeLinecap="round" />
      </g>
      {outfit === "sunshine" && (
        <g transform={`translate(0 ${dy})`}>
          <path d="M -112 -412 Q 0 -440 112 -412 L 128 -222 Q 128 -204 106 -204 L -106 -204 Q -128 -204 -128 -222 Z" fill="#7fd0f0" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d="M -40 -418 Q 0 -384 40 -418" fill="none" stroke={INK} strokeWidth={5} />
          <g transform="translate(-10 -305)">
            {Array.from({ length: 10 }).map((_, i) => (
              <path key={i} d="M 0 -48 V -66" stroke="#ff9f1c" strokeWidth={8} strokeLinecap="round" transform={`rotate(${i * 36})`} />
            ))}
            <circle r={38} fill="#ffd23f" stroke={INK} strokeWidth={5} />
            <path d="M -14 -6 h 0.1 M 14 -6 h 0.1" stroke={INK} strokeWidth={9} strokeLinecap="round" />
            <path d="M -14 10 Q 0 22 14 10" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
          <circle cx={78} cy={-250} r={10} fill="#ffd23f" />
          <circle cx={-80} cy={-370} r={8} fill="#ffd23f" />
        </g>
      )}
      {outfit === "office" && (
        <g transform={`translate(0 ${dy})`}>
          <path d="M -112 -412 Q 0 -440 112 -412 L 128 -222 Q 128 -204 106 -204 L -106 -204 Q -128 -204 -128 -222 Z" fill="#f4f6fa" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d="M -46 -422 L 0 -380 L 46 -422 L 30 -400 L 0 -392 L -30 -400 Z" fill="#dfe4ee" stroke={INK} strokeWidth={4} />
          <path d="M 0 -388 L -16 -366 L -10 -250 L 0 -232 L 10 -250 L 16 -366 Z" fill="#2f5fb3" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <circle cx={0} cy={-330} r={0.1} />
          {[-300, -270, -240].map((by) => <circle key={by} cx={-28} cy={by} r={4} fill="#9aa3b5" />)}
          <path d="M 70 -340 H 100" stroke="#3a6bd8" strokeWidth={8} strokeLinecap="round" />
        </g>
      )}
      {/* arms */}
      {outfit === "sunshine" ? (
        <g>
          <Limb pts={[shoulderL, elbow(shoulderL, lh, -1), lh]} w={40} color={SKIN} />
          <Limb pts={[shoulderR, elbow(shoulderR, rh, 1), rh]} w={40} color={SKIN} />
          <Limb pts={[shoulderL, [shoulderL[0] + (elbow(shoulderL, lh, -1)[0] - shoulderL[0]) * 0.45, shoulderL[1] + (elbow(shoulderL, lh, -1)[1] - shoulderL[1]) * 0.45]]} w={54} color="#7fd0f0" />
          <Limb pts={[shoulderR, [shoulderR[0] + (elbow(shoulderR, rh, 1)[0] - shoulderR[0]) * 0.45, shoulderR[1] + (elbow(shoulderR, rh, 1)[1] - shoulderR[1]) * 0.45]]} w={54} color="#7fd0f0" />
        </g>
      ) : (
        <g>
          <Limb pts={[shoulderL, elbow(shoulderL, lh, -1), lh]} w={46} color={outfit === "office" ? "#f4f6fa" : HOODIE} />
          <Limb pts={[shoulderR, elbow(shoulderR, rh, 1), rh]} w={46} color={outfit === "office" ? "#f4f6fa" : HOODIE} />
        </g>
      )}
      {/* head */}
      <g transform={`translate(0 ${headCy + 125}) scale(${headK / torsoK}) translate(0 ${-headCy - 125})`}>
      <g transform={`rotate(${headTilt} 0 ${headCy + 100})`}>
        <circle cx={-122 + faceX * 0.3} cy={headCy + 15} r={26} fill={SKIN_SHADE} stroke={INK} strokeWidth={6} />
        <circle cx={122 + faceX * 0.3} cy={headCy + 15} r={26} fill={SKIN_SHADE} stroke={INK} strokeWidth={6} />
        <circle cx={0} cy={headCy} r={125} fill={SKIN} stroke={INK} strokeWidth={6} />
        <path
          transform={`translate(${faceX * 0.4} 0)`}
          d={`M -126 ${headCy - 5} C -150 ${headCy - 170}, 150 ${headCy - 175}, 126 ${headCy - 5} L 110 ${headCy - 40} L 92 ${headCy - 75} L 68 ${headCy - 48} L 46 ${headCy - 96} L 18 ${headCy - 56} L -8 ${headCy - 104} L -32 ${headCy - 58} L -58 ${headCy - 92} L -80 ${headCy - 50} L -104 ${headCy - 78} L -112 ${headCy - 36} Z`}
          fill={HAIR}
          stroke={INK}
          strokeWidth={6}
          strokeLinejoin="round"
        />
        <g transform={`translate(${faceX} 0)`}>
          <Eye cx={-46} cy={headCy + 8} expr={expr} look={look} blink={blink} tired={tired} />
          <Eye cx={46} cy={headCy + 8} expr={expr} look={look} blink={blink} tired={tired} />
          <Brow cx={-46} cy={headCy + 8} side={-1} expr={expr} />
          <Brow cx={46} cy={headCy + 8} side={1} expr={expr} />
          <ellipse cx={-80} cy={headCy + 62} rx={20} ry={11} fill="#e07a6a" opacity={0.45} />
          <ellipse cx={80} cy={headCy + 62} rx={20} ry={11} fill="#e07a6a" opacity={0.45} />
          <path d={`M -4 ${headCy + 40} Q 8 ${headCy + 52} -4 ${headCy + 58}`} stroke={SKIN_SHADE} strokeWidth={6} fill="none" strokeLinecap="round" />
          {expr === "squeeze" && (
            <g fill={SKIN_SHADE} opacity={0.5}>
              <ellipse cx={-70} cy={headCy + 58} rx={30} ry={20} />
              <ellipse cx={70} cy={headCy + 58} rx={30} ry={20} />
            </g>
          )}
          {blush > 0 && (
            <g fill="#ff4f4f" opacity={0.55 * blush}>
              <ellipse cx={-78} cy={headCy + 60} rx={38} ry={22} />
              <ellipse cx={78} cy={headCy + 60} rx={38} ry={22} />
            </g>
          )}
          {age === "adult" && (
            <g>
              <path d={`M -112 ${headCy + 30} Q -100 ${headCy + 118} 0 ${headCy + 124} Q 100 ${headCy + 118} 112 ${headCy + 30} Q 90 ${headCy + 98} 0 ${headCy + 104} Q -90 ${headCy + 98} -112 ${headCy + 30} Z`} fill="#3a2418" opacity={0.22} />
              <path d={`M -30 ${headCy + 70} Q 0 ${headCy + 62} 30 ${headCy + 70}`} stroke="#3a2418" strokeWidth={6} opacity={0.35} fill="none" strokeLinecap="round" />
            </g>
          )}
          {talk && (f >> 2) % 2 === 0 ? (
            <ellipse cx={0} cy={headCy + 88} rx={17 + ((f >> 3) % 2) * 5} ry={11 + ((f >> 2) % 3) * 5} fill="#5a1f1a" stroke={INK} strokeWidth={6} />
          ) : (
            <Mouth x={0} y={headCy + 80} expr={expr} />
          )}
        </g>
      </g>
      </g>
      {/* held items go between arms and hands */}
      {holding && <g transform={`translate(0 ${dy})`}>{holding}</g>}
      <Hand at={lh} />
      <Hand at={rh} />
      </g>
    </g>
  );
};

/** Open can of beans, drawn around its own centre. */
export const BeanCan: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-48} y={-62} width={96} height={124} rx={10} fill="#d9dde2" stroke={INK} strokeWidth={6} />
    <rect x={-48} y={-36} width={96} height={70} fill="#d9472b" stroke={INK} strokeWidth={5} />
    <ellipse cx={-14} cy={-2} rx={11} ry={8} fill="#7a3b1c" />
    <ellipse cx={10} cy={8} rx={11} ry={8} fill="#7a3b1c" />
    <ellipse cx={4} cy={-14} rx={10} ry={7} fill="#7a3b1c" />
    <ellipse cx={0} cy={-62} rx={48} ry={14} fill="#a3561f" stroke={INK} strokeWidth={6} />
    {[-24, -6, 12, 28].map((bx, i) => (
      <ellipse key={bx} cx={bx} cy={-63 + (i % 2) * 4} rx={9} ry={6} fill="#c06a2c" stroke="#7a3b1c" strokeWidth={2} />
    ))}
  </g>
);

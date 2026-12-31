import { useT } from "../full/time";

import { INK, Limb, type KidExpression, type Pt } from "../demo/Kid";

// Supporting cast puppet, drawn in exactly the same style as Kid ("you"): same proportions,
// outline, eyes, brows, mouths, poses and hand system. Looks come from a `look` preset.
// Origin = between the feet. Head centre at y = -575 (standing), like Kid.

export type HairStyle = "bun" | "short" | "ponytail" | "pigtails" | "side";

export type PersonLook = {
  skin: string;
  skinShade: string;
  hair: HairStyle;
  hairColor: string;
  hairStreak?: string; // e.g. grey temples
  top: string;
  topShade: string;
  bottom: string;
  bottomShade: string;
  feet: string;
  cardigan?: string; // open cardigan over the top
  apron?: string;
  glasses?: boolean;
  mustache?: boolean;
  wrinkles?: boolean;
  skirt?: boolean;
  scale?: number; // children are smaller
  hat?: string; // fedora colour (Ep 4 grey-coat man)
  coat?: string; // long coat over the outfit (Ep 4)
  headphones?: string; // over-ear headphones colour (Ep 5 Nora)
  beanie?: string; // knit beanie colour (Ep 5)
};

export const LOOKS = {
  rosa: {
    skin: "#e8b896",
    skinShade: "#cf9a78",
    hair: "bun",
    hairColor: "#d9d6d2",
    top: "#f4ead5",
    topShade: "#e2d4b8",
    bottom: "#7a6a8f",
    bottomShade: "#665878",
    feet: "#c96b8a",
    cardigan: "#a98ccf",
    glasses: true,
    wrinkles: true,
    skirt: true,
  },
  patel: {
    skin: "#a86f4a",
    skinShade: "#8f5b3a",
    hair: "short",
    hairColor: "#1f1a18",
    hairStreak: "#9a9a9a",
    top: "#3f7f5f",
    topShade: "#336a4f",
    bottom: "#4a4f5e",
    bottomShade: "#3c404d",
    feet: "#3a2a20",
    mustache: true,
  },
  barista: {
    skin: "#f0c9a6",
    skinShade: "#d9ad88",
    hair: "ponytail",
    hairColor: "#b5562e",
    top: "#f4f1ea",
    topShade: "#dedad0",
    bottom: "#2b2d36",
    bottomShade: "#22242b",
    feet: "#2b2d36",
    apron: "#2a7f7a",
  },
  nurse: {
    skin: "#6f4a33",
    skinShade: "#5a3a27",
    hair: "side",
    hairColor: "#1c1412",
    top: "#3fb6b0",
    topShade: "#33a09a",
    bottom: "#3fb6b0",
    bottomShade: "#33a09a",
    feet: "#f4f1ea",
  },
  traveller: {
    skin: "#dcae8a",
    skinShade: "#c4946f",
    hair: "short",
    hairColor: "#5a3a22",
    top: "#4f7fbf",
    topShade: "#426ca3",
    bottom: "#8a6a4a",
    bottomShade: "#73573c",
    feet: "#3a2a20",
    glasses: true,
  },
  girl: {
    skin: "#c98d62",
    skinShade: "#b07450",
    hair: "pigtails",
    hairColor: "#2a1a12",
    top: "#e5533d",
    topShade: "#c9432f",
    bottom: "#4f7fbf",
    bottomShade: "#426ca3",
    feet: "#f4f1ea",
    skirt: true,
    scale: 0.72,
  },
  // Episode 3
  maya: {
    skin: "#d9a07a",
    skinShade: "#c0865f",
    hair: "ponytail",
    hairColor: "#3a2418",
    top: "#ff8a65",
    topShade: "#e8724f",
    bottom: "#4f6fa8",
    bottomShade: "#425d8f",
    feet: "#f4f1ea",
  },
  maya40: {
    skin: "#d9a07a",
    skinShade: "#c0865f",
    hair: "ponytail",
    hairColor: "#3a2418",
    hairStreak: "#b9b4ad",
    top: "#ff8a65",
    topShade: "#e8724f",
    bottom: "#4f6fa8",
    bottomShade: "#425d8f",
    feet: "#f4f1ea",
  },
  mayaOld: {
    skin: "#d4a07e",
    skinShade: "#bb8763",
    hair: "short",
    hairColor: "#e4e1dc",
    top: "#f4ead5",
    topShade: "#e2d4b8",
    bottom: "#4f6fa8",
    bottomShade: "#425d8f",
    feet: "#f4f1ea",
    cardigan: "#ff8a65",
    glasses: true,
    wrinkles: true,
  },
  elena: {
    skin: "#f2d2b6",
    skinShade: "#dbb698",
    hair: "bun",
    hairColor: "#8a3a1e",
    top: "#5f9a6a",
    topShade: "#4f8459",
    bottom: "#5f9a6a",
    bottomShade: "#4f8459",
    feet: "#6b4226",
    skirt: true,
  },
  doctor: {
    skin: "#c98d62",
    skinShade: "#b07450",
    hair: "ponytail",
    hairColor: "#1c1412",
    top: "#6fa8dc",
    topShade: "#5a92c4",
    bottom: "#2b2d36",
    bottomShade: "#22242b",
    feet: "#2b2d36",
    cardigan: "#f7f7f7",
    glasses: true,
  },
  doctorOld: {
    skin: "#c98d62",
    skinShade: "#b07450",
    hair: "ponytail",
    hairColor: "#cfcac4",
    top: "#6fa8dc",
    topShade: "#5a92c4",
    bottom: "#2b2d36",
    bottomShade: "#22242b",
    feet: "#2b2d36",
    cardigan: "#f7f7f7",
    glasses: true,
    wrinkles: true,
  },
  bartender: {
    skin: "#8a5a3c",
    skinShade: "#734a30",
    hair: "short",
    hairColor: "#1c1412",
    top: "#2b2d36",
    topShade: "#22242b",
    bottom: "#2b2d36",
    bottomShade: "#22242b",
    feet: "#1c1412",
    mustache: true,
  },
  // Episode 4
  greyCoat: {
    skin: "#e6c3a4",
    skinShade: "#cfa888",
    hair: "short",
    hairColor: "#6d6a66",
    hairStreak: "#b9b4ad",
    top: "#3a3d45",
    topShade: "#2f3239",
    bottom: "#3a3d45",
    bottomShade: "#2f3239",
    feet: "#1c1412",
    hat: "#5c5f66",
    coat: "#8a8d93",
    wrinkles: true,
  },
  grandpa: {
    skin: "#e2b590",
    skinShade: "#c99a75",
    hair: "short",
    hairColor: "#ecebe8",
    top: "#f4ead5",
    topShade: "#e2d4b8",
    bottom: "#6b5a48",
    bottomShade: "#58493a",
    feet: "#3a2a20",
    cardigan: "#7a9a6a",
    glasses: true,
    wrinkles: true,
    mustache: true,
  },
  mom: {
    skin: "#e8b896",
    skinShade: "#cf9a78",
    hair: "bun",
    hairColor: "#5a3a22",
    top: "#8f6fbf",
    topShade: "#7a5ca8",
    bottom: "#3f4a66",
    bottomShade: "#343d55",
    feet: "#3a2a20",
  },
  crush: {
    skin: "#b57a52",
    skinShade: "#9a6440",
    hair: "side",
    hairColor: "#2a1a12",
    top: "#4fbf8f",
    topShade: "#41a67b",
    bottom: "#2b3f5f",
    bottomShade: "#22324c",
    feet: "#f4f1ea",
  },
  // Ep 5
  nora: {
    skin: "#e6b28f",
    skinShade: "#cc9673",
    hair: "side",
    hairColor: "#1f1a2e",
    top: "#5b6cc9",
    topShade: "#4a59ad",
    bottom: "#2b2d36",
    bottomShade: "#22242c",
    feet: "#f4f1ea",
    headphones: "#ffd23f",
  },
  noraBare: {
    skin: "#e6b28f",
    skinShade: "#cc9673",
    hair: "side",
    hairColor: "#1f1a2e",
    top: "#5b6cc9",
    topShade: "#4a59ad",
    bottom: "#2b2d36",
    bottomShade: "#22242c",
    feet: "#f4f1ea",
  },
  noraBrother: {
    skin: "#e6b28f",
    skinShade: "#cc9673",
    hair: "short",
    hairColor: "#1f1a2e",
    top: "#6b7a8f",
    topShade: "#5a687b",
    bottom: "#2b2d36",
    bottomShade: "#22242c",
    feet: "#f4f1ea",
    headphones: "#ffd23f",
  },
  dad: {
    skin: "#c98d62",
    skinShade: "#b07450",
    hair: "short",
    hairColor: "#2a1a12",
    hairStreak: "#7a6a60",
    top: "#3f6f9f",
    topShade: "#335d86",
    bottom: "#5a5048",
    bottomShade: "#4a423b",
    feet: "#2a1d16",
    glasses: true,
    mustache: true,
  },
  officer: {
    skin: "#e0a884",
    skinShade: "#c48e6c",
    hair: "short",
    hairColor: "#3a2a1c",
    top: "#26365c",
    topShade: "#1d2a48",
    bottom: "#1d2440",
    bottomShade: "#161c33",
    feet: "#111",
    hat: "#1d2a48",
  },
  // S1 "The Last Guard": Ray, the old night guard (navy uniform, grey hair + moustache, guard cap)
  // Ep 10: Gary, the nephew (plaid work jacket, jeans, muddy boots) and Ruthie, Mrs. Hale's sister
  gary: {
    skin: "#e2ab86",
    skinShade: "#c6906c",
    hair: "short",
    hairColor: "#6a4a2a",
    top: "#8a5a2e",
    topShade: "#704822",
    bottom: "#3b5a86",
    bottomShade: "#2f4a70",
    feet: "#4a3a22",
  },
  ruthie: {
    skin: "#efc6a8",
    skinShade: "#d6a888",
    hair: "short",
    hairColor: "#dcd8d2",
    top: "#f2ece0",
    topShade: "#ddd4c2",
    bottom: "#4a3a5a",
    bottomShade: "#3a2e48",
    feet: "#6b3a2a",
    cardigan: "#7a4f8a",
    glasses: true,
    wrinkles: true,
    skirt: true,
  },
  hale: {
    skin: "#efc6a8",
    skinShade: "#d6a888",
    hair: "bun",
    hairColor: "#e8e6e2",
    top: "#f2ece0",
    topShade: "#ddd4c2",
    bottom: "#5a4a3a",
    bottomShade: "#463a2e",
    feet: "#6b3a2a",
    cardigan: "#3f6b4f",
    glasses: true,
    wrinkles: true,
    skirt: true,
  },
  ray: {
    skin: "#d9a27e",
    skinShade: "#bf8866",
    hair: "short",
    hairColor: "#b9b4ac",
    top: "#2d3b5e",
    topShade: "#23304d",
    bottom: "#232a40",
    bottomShade: "#1b2133",
    feet: "#111",
    mustache: true,
    wrinkles: true,
  },
  reporter: {
    skin: "#a86f4a",
    skinShade: "#8f5b3a",
    hair: "ponytail",
    hairColor: "#1f1a18",
    top: "#c0392b",
    topShade: "#a03024",
    bottom: "#2f3440",
    bottomShade: "#262a34",
    feet: "#2a1d16",
  },
  leo: {
    skin: "#8a5a3c",
    skinShade: "#734a30",
    hair: "short",
    hairColor: "#1a120c",
    top: "#e5533d",
    topShade: "#c44330",
    bottom: "#3b4a6b",
    bottomShade: "#2f3c57",
    feet: "#f4f1ea",
    beanie: "#2f8f6f",
  },
  okafor: {
    skin: "#6b4430",
    skinShade: "#573626",
    hair: "short",
    hairColor: "#1a120c",
    hairStreak: "#8a8580",
    top: "#f4f1ea",
    topShade: "#dcd8cf",
    bottom: "#3a3f4b",
    bottomShade: "#2e323c",
    feet: "#3a2418",
    cardigan: "#8a5a9c",
    glasses: true,
  },
  oldMan: {
    skin: "#e0b48f",
    skinShade: "#c8987a",
    hair: "short",
    hairColor: "#d9d6d2",
    top: "#7a6a52",
    topShade: "#665842",
    bottom: "#4a4f5c",
    bottomShade: "#3c404b",
    feet: "#3a2418",
    glasses: true,
    mustache: true,
    wrinkles: true,
  },
  catLady: {
    skin: "#c98d62",
    skinShade: "#b07450",
    hair: "bun",
    hairColor: "#8a4a2a",
    top: "#e07aa0",
    topShade: "#c86a8c",
    bottom: "#4a3f6b",
    bottomShade: "#3c3357",
    feet: "#3a2418",
  },
  // Episode 9 (1985)
  waitress: {
    skin: "#f0c8a8",
    skinShade: "#d8ac8a",
    hair: "ponytail",
    hairColor: "#c0662a",
    top: "#e889a8",
    topShade: "#cf7090",
    bottom: "#e889a8",
    bottomShade: "#cf7090",
    feet: "#f4f1ea",
    apron: "#fbf7ee",
    skirt: true,
  },
  trucker: {
    skin: "#d9a27a",
    skinShade: "#bf8860",
    hair: "short",
    hairColor: "#4a3020",
    top: "#b8332a",
    topShade: "#9a2a22",
    bottom: "#3b5a86",
    bottomShade: "#2f4a70",
    feet: "#5a3a22",
    mustache: true,
    beanie: "#2a5a9a",
  },
  boomboxMan: {
    skin: "#7a4a32",
    skinShade: "#633a26",
    hair: "short",
    hairColor: "#1a120c",
    top: "#f4d03f",
    topShade: "#d9b52e",
    bottom: "#6a3a9a",
    bottomShade: "#552c80",
    feet: "#f4f1ea",
    headphones: "#e5533d",
  },
  cashier: {
    skin: "#c98d62",
    skinShade: "#b07450",
    hair: "side",
    hairColor: "#2a1a12",
    top: "#5fb3a8",
    topShade: "#4c9a90",
    bottom: "#3a3f4b",
    bottomShade: "#2e323c",
    feet: "#2a1d16",
    glasses: true,
  },
  grandma85: {
    skin: "#c98d62",
    skinShade: "#b07450",
    hair: "bun",
    hairColor: "#5a3424",
    hairStreak: "#9a8a80",
    top: "#f2a65a",
    topShade: "#d98e44",
    bottom: "#7a5a9a",
    bottomShade: "#644a80",
    feet: "#5a3a22",
    cardigan: "#fbe3b8",
    skirt: true,
  },
  agent: {
    skin: "#e6c3a4",
    skinShade: "#cfa888",
    hair: "short",
    hairColor: "#2a2420",
    top: "#4a4d55",
    topShade: "#3c3f46",
    bottom: "#4a4d55",
    bottomShade: "#3c3f46",
    feet: "#111",
    hat: "#3a3d45",
    coat: "#6a6d73",
    glasses: true,
  },
  agent2: {
    skin: "#8a5a3c",
    skinShade: "#734a30",
    hair: "short",
    hairColor: "#1a120c",
    top: "#4a4d55",
    topShade: "#3c3f46",
    bottom: "#4a4d55",
    bottomShade: "#3c3f46",
    feet: "#111",
    hat: "#3a3d45",
    coat: "#6a6d73",
  },
  host: {
    skin: "#e0b48f",
    skinShade: "#c8987a",
    hair: "side",
    hairColor: "#c9a04a",
    top: "#4fb0d8",
    topShade: "#3f98bf",
    bottom: "#2b2d36",
    bottomShade: "#22242b",
    feet: "#2a1d16",
    headphones: "#2b2d36",
    mustache: true,
  },
} satisfies Record<string, PersonLook>;

export type PersonName = keyof typeof LOOKS;

const Eye: React.FC<{ cx: number; cy: number; expr: KidExpression; look: Pt; blink: boolean }> = ({ cx, cy, expr, look, blink }) => {
  if (blink || expr === "happy") {
    const d = expr === "happy" ? `M ${cx - 24} ${cy + 6} Q ${cx} ${cy - 20} ${cx + 24} ${cy + 6}` : `M ${cx - 24} ${cy} Q ${cx} ${cy + 10} ${cx + 24} ${cy}`;
    return <path d={d} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />;
  }
  const ry = expr === "surprised" ? 42 : 34;
  const pr = expr === "surprised" ? 11 : 15;
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={27} ry={ry} fill="#fff" stroke={INK} strokeWidth={6} />
      <circle cx={cx + look[0] * 10} cy={cy + look[1] * 11} r={pr} fill={INK} />
      <circle cx={cx + look[0] * 10 - 5} cy={cy + look[1] * 11 - 6} r={5} fill="#fff" />
    </g>
  );
};

const Mouth: React.FC<{ x: number; y: number; expr: KidExpression }> = ({ x, y, expr }) => {
  switch (expr) {
    case "surprised":
      return <ellipse cx={x} cy={y + 6} rx={15} ry={20} fill="#5a1f1a" stroke={INK} strokeWidth={6} />;
    case "happy":
      return (
        <g>
          <path d={`M ${x - 36} ${y - 4} Q ${x} ${y} ${x + 36} ${y - 4} Q ${x + 30} ${y + 36} ${x} ${y + 38} Q ${x - 30} ${y + 36} ${x - 36} ${y - 4} Z`} fill="#5a1f1a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M ${x - 16} ${y + 27} Q ${x} ${y + 17} ${x + 16} ${y + 27} Q ${x} ${y + 37} ${x - 16} ${y + 27} Z`} fill="#e0736a" />
        </g>
      );
    case "sad":
      return <path d={`M ${x - 20} ${y + 12} Q ${x} ${y - 4} ${x + 20} ${y + 12}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />;
    case "curious":
      return <path d={`M ${x - 16} ${y + 4} Q ${x + 4} ${y + 10} ${x + 18} ${y - 2}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />;
    case "soft":
      return <path d={`M ${x - 24} ${y} Q ${x} ${y + 18} ${x + 24} ${y}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />;
    default:
      return <path d={`M ${x - 18} ${y + 2} Q ${x} ${y + 11} ${x + 18} ${y + 2}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />;
  }
};

const Hair: React.FC<{ style: HairStyle; color: string; streak?: string; cy: number; back: boolean }> = ({ style, color, streak, cy, back }) => {
  const O = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const };
  if (back) {
    // pieces drawn behind the head
    if (style === "bun") return <circle cx={0} cy={cy - 120} r={52} fill={color} {...O} />;
    if (style === "ponytail") return <path d={`M 90 ${cy - 60} Q 190 ${cy - 20} 150 ${cy + 110} Q 120 ${cy + 40} 80 ${cy + 10} Z`} fill={color} {...O} />;
    if (style === "pigtails")
      return (
        <g>
          <ellipse cx={-145} cy={cy + 20} rx={40} ry={70} fill={color} {...O} />
          <ellipse cx={145} cy={cy + 20} rx={40} ry={70} fill={color} {...O} />
        </g>
      );
    if (style === "side") return <path d={`M -125 ${cy} Q -150 ${cy + 120} -100 ${cy + 150} L 100 ${cy + 150} Q 150 ${cy + 120} 125 ${cy} Z`} fill={color} {...O} />;
    return null;
  }
  switch (style) {
    case "bun":
      return <path d={`M -124 ${cy + 10} C -135 ${cy - 150}, 135 ${cy - 150}, 124 ${cy + 10} C 100 ${cy - 60}, 30 ${cy - 80}, 0 ${cy - 60} C -30 ${cy - 80}, -100 ${cy - 60}, -124 ${cy + 10} Z`} fill={color} {...O} />;
    case "short":
      return (
        <g>
          <path d={`M -126 ${cy} C -140 ${cy - 165}, 140 ${cy - 165}, 126 ${cy} L 112 ${cy - 46} Q 0 ${cy - 100} -112 ${cy - 46} Z`} fill={color} {...O} />
          {streak && (
            <g>
              <path d={`M -124 ${cy - 4} L -112 ${cy - 46} L -100 ${cy - 40} L -110 ${cy + 4} Z`} fill={streak} />
              <path d={`M 124 ${cy - 4} L 112 ${cy - 46} L 100 ${cy - 40} L 110 ${cy + 4} Z`} fill={streak} />
            </g>
          )}
        </g>
      );
    case "ponytail":
      return <path d={`M -126 ${cy + 10} C -140 ${cy - 165}, 140 ${cy - 165}, 126 ${cy + 10} Q 60 ${cy - 90} -40 ${cy - 60} Q -90 ${cy - 40} -126 ${cy + 10} Z`} fill={color} {...O} />;
    case "pigtails":
      return <path d={`M -126 ${cy + 10} C -140 ${cy - 165}, 140 ${cy - 165}, 126 ${cy + 10} Q 0 ${cy - 70} -126 ${cy + 10} Z`} fill={color} {...O} />;
    case "side":
      return <path d={`M -128 ${cy + 40} C -145 ${cy - 165}, 140 ${cy - 165}, 128 ${cy + 20} Q 60 ${cy - 100} -60 ${cy - 50} Q -110 ${cy - 20} -128 ${cy + 40} Z`} fill={color} {...O} />;
  }
};

export const Person: React.FC<{
  who: PersonName;
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  pose?: "stand" | "walk" | "sit";
  expr?: KidExpression;
  look?: Pt;
  turn?: number;
  headTilt?: number;
  leftHand?: Pt;
  rightHand?: Pt;
  holding?: React.ReactNode;
  blinkSeed?: number;
  /** animate the mouth as if speaking */
  talk?: boolean;
}> = ({ who, x, y, s = 1, flip = false, pose = "stand", expr = "neutral", look = [0, 0], turn = 0, headTilt = 0, leftHand, rightHand, holding, blinkSeed = 7, talk = false }) => {
  const L: PersonLook = LOOKS[who];
  const f = useT();
  const blink = (f + blinkSeed) % 103 >= 100;
  const walkPhase = pose === "walk" ? Math.sin(f * 0.45) : 0;
  const bob = pose === "walk" ? -Math.abs(Math.sin(f * 0.45)) * 12 : Math.sin((f + blinkSeed) / 18) * 2.5;
  const dy = bob + (pose === "sit" ? 175 : 0);
  const sc = s * (L.scale ?? 1);
  const O = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const };

  const shoulderL: Pt = [-108, -392 + dy];
  const shoulderR: Pt = [108, -392 + dy];
  const lh: Pt = leftHand ? [leftHand[0], leftHand[1] + dy] : [-128 - walkPhase * 30, -232 + dy];
  const rh: Pt = rightHand ? [rightHand[0], rightHand[1] + dy] : [128 + walkPhase * 30, -232 + dy];
  const elbow = (sh: Pt, h: Pt, side: number): Pt => [(sh[0] + h[0]) / 2 + side * 28, (sh[1] + h[1]) / 2 + 22];
  const sleeve = L.coat ?? L.cardigan ?? L.top;
  const headCy = -575 + dy;
  const faceX = turn * 24;

  const legs =
    pose === "sit" ? (
      <g>
        <Limb pts={[[-55, -40], [40, -10], [120, -40]]} w={56} color={L.bottomShade} />
        <Limb pts={[[55, -40], [-40, -10], [-120, -40]]} w={56} color={L.bottom} />
        <ellipse cx={128} cy={-44} rx={30} ry={22} fill={L.feet} {...O} />
        <ellipse cx={-128} cy={-44} rx={30} ry={22} fill={L.feet} {...O} />
      </g>
    ) : (
      <g>
        {[-1, 1].map((side) => {
          const a = pose === "walk" ? walkPhase * side * 0.42 : 0;
          const hip: Pt = [side * 40, -222 + dy];
          const foot: Pt = [hip[0] + Math.sin(a) * 200, hip[1] + Math.cos(a) * 200];
          return (
            <g key={side}>
              <Limb pts={[hip, foot]} w={L.skirt ? 34 : 56} color={L.skirt ? L.skin : side === -1 ? L.bottomShade : L.bottom} />
              <ellipse cx={foot[0] + side * 6} cy={foot[1] + 4} rx={38} ry={21} fill={L.feet} {...O} />
            </g>
          );
        })}
      </g>
    );

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -sc : sc} ${sc})`}>
      <ellipse cx={0} cy={6} rx={pose === "sit" ? 190 : 120} ry={18} fill="rgba(0,0,0,0.28)" />
      {legs}
      <g transform={`translate(0 ${dy})`}>
        {L.skirt && <path d="M -120 -260 L 120 -260 L 150 -120 Q 0 -100 -150 -120 Z" fill={L.bottom} {...O} />}
        <path d="M -112 -412 Q 0 -446 112 -412 L 128 -232 Q 130 -206 104 -206 L -104 -206 Q -130 -206 -128 -232 Z" fill={L.top} {...O} />
        <path d="M -126 -250 L 126 -250 L 128 -232 Q 130 -208 104 -208 L -104 -208 Q -130 -208 -128 -232 Z" fill={L.topShade} />
        {L.cardigan && (
          <g>
            <path d="M -112 -412 Q -60 -425 -30 -420 L -40 -206 L -104 -206 Q -130 -206 -128 -232 Z" fill={L.cardigan} {...O} />
            <path d="M 112 -412 Q 60 -425 30 -420 L 40 -206 L 104 -206 Q 130 -206 128 -232 Z" fill={L.cardigan} {...O} />
            {[-360, -310, -260].map((by) => (
              <circle key={by} cx={44} cy={by} r={8} fill="#f4f1ea" stroke={INK} strokeWidth={3} />
            ))}
          </g>
        )}
        {L.coat && (
          <g>
            <path d="M -116 -414 Q 0 -446 116 -414 L 150 -110 Q 0 -92 -150 -110 Z" fill={L.coat} {...O} />
            <path d="M -30 -420 L 0 -330 L 30 -420" fill="none" stroke={INK} strokeWidth={5} />
            <path d="M 0 -330 V -100" stroke={INK} strokeWidth={4} />
            {[-300, -240, -180].map((by) => (
              <circle key={by} cx={16} cy={by} r={7} fill="#3a3d45" stroke={INK} strokeWidth={3} />
            ))}
          </g>
        )}
        {L.apron && <path d="M -80 -370 H 80 V -200 Q 0 -190 -80 -200 Z" fill={L.apron} {...O} />}
        {!L.cardigan && !L.apron && !L.coat && <path d="M -40 -425 Q 0 -390 40 -425" fill="none" stroke={INK} strokeWidth={5} />}
      </g>
      <Limb pts={[shoulderL, elbow(shoulderL, lh, -1), lh]} w={44} color={sleeve} />
      <Limb pts={[shoulderR, elbow(shoulderR, rh, 1), rh]} w={44} color={sleeve} />
      <g transform={`rotate(${headTilt} 0 ${headCy + 100})`}>
        <Hair style={L.hair} color={L.hairColor} cy={headCy} back />
        <circle cx={-120 + faceX * 0.3} cy={headCy + 15} r={24} fill={L.skinShade} {...O} />
        <circle cx={120 + faceX * 0.3} cy={headCy + 15} r={24} fill={L.skinShade} {...O} />
        <circle cx={0} cy={headCy} r={122} fill={L.skin} {...O} />
        <g transform={`translate(${faceX * 0.4} 0)`}>
          <Hair style={L.hair} color={L.hairColor} streak={L.hairStreak} cy={headCy} back={false} />
        </g>
        {L.hat && (
          <g>
            <path d={`M -96 ${headCy - 70} Q -100 ${headCy - 190} 0 ${headCy - 196} Q 100 ${headCy - 190} 96 ${headCy - 70} Z`} fill={L.hat} {...O} />
            <path d={`M -40 ${headCy - 186} Q 0 ${headCy - 160} 40 ${headCy - 186}`} fill="none" stroke={INK} strokeWidth={5} />
            <rect x={-98} y={headCy - 104} width={196} height={30} fill="#2b2d36" />
            <ellipse cx={0} cy={headCy - 72} rx={178} ry={30} fill={L.hat} {...O} />
          </g>
        )}
        <g transform={`translate(${faceX} 0)`}>
          <Eye cx={-44} cy={headCy + 10} expr={expr} look={look} blink={blink} />
          <Eye cx={44} cy={headCy + 10} expr={expr} look={look} blink={blink} />
          {L.glasses && (
            <g fill="none" stroke={INK} strokeWidth={6}>
              <circle cx={-44} cy={headCy + 10} r={42} />
              <circle cx={44} cy={headCy + 10} r={42} />
              <path d={`M -2 ${headCy + 6} Q 0 ${headCy - 2} 2 ${headCy + 6}`} />
            </g>
          )}
          {[-1, 1].map((side) => {
            const lift = expr === "surprised" ? -24 : expr === "happy" ? -6 : 0;
            const inner = expr === "sad" ? -14 : 0;
            const yb = headCy - 52 + lift - (L.glasses ? 6 : 0);
            return <path key={side} d={`M ${side * 44 - side * 24} ${yb + inner} L ${side * 44 + side * 24} ${yb + (expr === "sad" ? 6 : 0)}`} stroke={L.hairColor === "#d9d6d2" ? "#9a958e" : L.hairColor} strokeWidth={10} strokeLinecap="round" />;
          })}
          {L.wrinkles && (
            <g stroke={L.skinShade} strokeWidth={5} fill="none" strokeLinecap="round">
              <path d={`M -96 ${headCy + 4} q -8 10 -4 20 M 96 ${headCy + 4} q 8 10 4 20`} />
              <path d={`M -36 ${headCy + 100} q 36 14 72 0`} />
            </g>
          )}
          <ellipse cx={-78} cy={headCy + 62} rx={18} ry={10} fill="#e07a6a" opacity={0.4} />
          <ellipse cx={78} cy={headCy + 62} rx={18} ry={10} fill="#e07a6a" opacity={0.4} />
          <path d={`M -4 ${headCy + 40} Q 8 ${headCy + 52} -4 ${headCy + 58}`} stroke={L.skinShade} strokeWidth={6} fill="none" strokeLinecap="round" />
          {L.mustache && <path d={`M -44 ${headCy + 74} Q -20 ${headCy + 56} 0 ${headCy + 68} Q 20 ${headCy + 56} 44 ${headCy + 74} Q 20 ${headCy + 80} 0 ${headCy + 74} Q -20 ${headCy + 80} -44 ${headCy + 74} Z`} fill={L.hairColor} stroke={INK} strokeWidth={4} />}
          {talk && (f >> 2) % 2 === 0 ? (
            <ellipse cx={0} cy={headCy + 90} rx={16 + ((f >> 3) % 2) * 4} ry={10 + ((f >> 2) % 3) * 5} fill="#5a1f1a" stroke={INK} strokeWidth={6} />
          ) : (
            <Mouth x={0} y={headCy + 84} expr={expr} />
          )}
        </g>
        {L.beanie && (
          <g>
            <path d={`M -122 ${headCy - 50} Q -130 ${headCy - 175} 0 ${headCy - 180} Q 130 ${headCy - 175} 122 ${headCy - 50} Z`} fill={L.beanie} {...O} />
            <rect x={-128} y={headCy - 74} width={256} height={40} rx={14} fill={L.beanie} {...O} />
            <circle cx={0} cy={headCy - 190} r={22} fill={L.beanie} {...O} />
          </g>
        )}
        {L.headphones && (
          <g>
            <path d={`M -128 ${headCy - 10} Q -136 ${headCy - 175} 0 ${headCy - 178} Q 136 ${headCy - 175} 128 ${headCy - 10}`} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
            <path d={`M -128 ${headCy - 10} Q -136 ${headCy - 175} 0 ${headCy - 178} Q 136 ${headCy - 175} 128 ${headCy - 10}`} fill="none" stroke={L.headphones} strokeWidth={18} strokeLinecap="round" />
            <rect x={-156} y={headCy - 30} width={50} height={84} rx={22} fill={L.headphones} {...O} />
            <rect x={106} y={headCy - 30} width={50} height={84} rx={22} fill={L.headphones} {...O} />
            {/* the unplugged cable, dangling */}
            <path d={`M 131 ${headCy + 54} q 10 60 -8 110 q -12 30 6 46`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <rect x={122} y={headCy + 200} width={14} height={24} rx={3} fill="#d9dde2" stroke={INK} strokeWidth={3} />
          </g>
        )}
      </g>
      {holding && <g transform={`translate(0 ${dy})`}>{holding}</g>}
      <circle cx={lh[0]} cy={lh[1]} r={24} fill={L.skin} {...O} />
      <circle cx={rh[0]} cy={rh[1]} r={24} fill={L.skin} {...O} />
    </g>
  );
};

/** Gerald: Rosa's big vintage ham radio. Origin = bottom centre. */
export const Gerald: React.FC<{ x: number; y: number; s?: number; on?: boolean; signal?: number }> = ({ x, y, s = 1, on = true, signal = 0 }) => {
  const f = useT();
  const O = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const };
  const needle = -40 + 80 * (0.5 + 0.5 * Math.sin(f / 23)) * (on ? 1 : 0);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {on && <ellipse cx={0} cy={-150} rx={260} ry={150} fill="#ffcf7a" opacity={0.16 + signal * 0.2} />}
      <rect x={-210} y={-300} width={420} height={300} rx={26} fill="#7a4a2a" {...O} />
      <rect x={-190} y={-280} width={380} height={260} rx={16} fill="#5e3a22" />
      <rect x={-170} y={-260} width={200} height={110} rx={10} fill={on ? "#ffe2a6" : "#cfc4ad"} {...O} style={on ? { filter: "drop-shadow(0 0 12px #ffcf7a)" } : undefined} />
      {[-150, -120, -90, -60, -30, 0].map((tx) => (
        <path key={tx} d={`M ${tx} -255 V -238`} stroke="#7a4a2a" strokeWidth={3} />
      ))}
      <path d={`M -70 -160 L ${-70 + Math.sin((needle * Math.PI) / 180) * 80} ${-160 - Math.cos((needle * Math.PI) / 180) * 80}`} stroke="#e5533d" strokeWidth={5} strokeLinecap="round" />
      <circle cx={110} cy={-200} r={46} fill="#2b2d36" {...O} />
      <circle cx={110} cy={-200} r={30} fill="#3a3f4b" />
      <path d={`M 110 -200 L ${110 + Math.cos(f / 40) * 26} ${-200 + Math.sin(f / 40) * 26}`} stroke="#d9dde2" strokeWidth={6} strokeLinecap="round" />
      {[-130, -70, -10].map((kx) => (
        <circle key={kx} cx={kx} cy={-90} r={22} fill="#d9c08a" {...O} />
      ))}
      <circle cx={70} cy={-90} r={10} fill={on ? (Math.floor(f / 8) % 2 ? "#ff4f4f" : "#7a1f1f") : "#5a1f1f"} {...O} strokeWidth={3} />
      <rect x={120} y={-120} width={70} height={60} rx={8} fill="#3a3f4b" {...O} />
      {Array.from({ length: 3 }).map((_, i) => (
        <path key={i} d={`M 128 ${-108 + i * 16} H 182`} stroke="#22252d" strokeWidth={5} />
      ))}
      <path d="M 170 -300 L 220 -520" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <circle cx={220} cy={-524} r={12} fill="#d9dde2" {...O} />
      {signal > 0 &&
        [0, 1, 2].map((i) => {
          const t = ((f * 1.4 + i * 16) % 48) / 48;
          return <path key={i} d={`M ${240 + t * 60} ${-560 - t * 40} a ${30 + t * 90} ${30 + t * 90} 0 0 1 0 ${60 + t * 180}`} stroke="#ffd23f" strokeWidth={7} fill="none" opacity={(1 - t) * signal} strokeLinecap="round" />;
        })}
    </g>
  );
};

/** Rosa's tea cup on a saucer. */
export const TeaCup: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={70} ry={14} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
    <path d="M -46 -60 H 46 Q 44 -6 0 -6 Q -44 -6 -46 -60 Z" fill="#e9a8c0" stroke={INK} strokeWidth={5} />
    <path d="M 46 -48 q 26 0 22 20 q -4 16 -24 10" fill="none" stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={-60} rx={46} ry={9} fill="#b5713a" stroke={INK} strokeWidth={4} />
  </g>
);

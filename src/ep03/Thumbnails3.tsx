import { AbsoluteFill } from "remotion";
import { Kid } from "../demo/Kid";
import { Person } from "../characters/Person";
import { INK, Stage } from "../full/kit";
import { RedArrow, ThumbText } from "../full/Thumbnails";
import { OldPhoto } from "./props3";

// Episode 3 thumbnail — channel formula: big shocked kid left, one mystery right, 2–3 words.
// Two old photos, 54 years apart, the same young woman (Elena) circled in red.

const Photo: React.FC<{ id: string; x: number; y: number; r: number; year: string }> = ({ id, x, y, r, year }) => (
  <OldPhoto id={id} x={x} y={y} w={500} h={560} r={r} year={year}>
    <Person who="elena" x={0} y={520} s={0.95} expr="soft" />
  </OldPhoto>
);

export const ThumbSameFace: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#2a1d16" }}>
    <Stage>
      <circle cx={1350} cy={620} r={560} fill="#ffcf7a" opacity={0.18} style={{ filter: "blur(40px)" }} />
      <Photo id="t1" x={1110} y={640} r={-7} year="1921" />
      <Photo id="t2" x={1600} y={610} r={6} year="1975" />
      {[[1095, 630], [1595, 600]].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={140} fill="none" stroke={INK} strokeWidth={24} />
          <circle cx={cx} cy={cy} r={140} fill="none" stroke="#ff2d2d" strokeWidth={13} />
        </g>
      ))}
      <RedArrow d="M 1240 900 Q 1350 980 1470 680" head={[1475, 668, -70]} />
      <Kid x={400} y={1680} s={2.0} expr="surprised" look={[1, -0.3]} turn={0.5} />
    </Stage>
    <ThumbText text="SAME FACE?" x={960} y={140} size={190} rot={-2} />
  </AbsoluteFill>
);

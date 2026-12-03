import { AbsoluteFill } from "remotion";
import { Dog } from "../demo/Dog";
import { Kid } from "../demo/Kid";
import { Globe, StarSky } from "../full/props";
import { INK, Stage } from "../full/kit";
import { RedArrow, ThumbText } from "../full/Thumbnails";
import { BigPhone } from "./props2";

// Episode 2 thumbnails — same formula as Ep 1's "NOT ALONE?": big shocked kid left, one mystery object right, 2–3 words.

/** Night Earth: lit half (left) vs. a dead half (right), with a giant power switch flipped OFF. */
export const ThumbSwitchedOff: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#070b1f" }}>
    <Stage>
      <StarSky twinkle={false} />
      <circle cx={1300} cy={680} r={520} fill="#3f8fd8" opacity={0.15} style={{ filter: "blur(30px)" }} />
      <Globe x={1300} y={690} r={460} spin={0.15} night />
      {Array.from({ length: 160 }, (_, i) => {
        const a = i * 2.39996;
        const rr = Math.sqrt((i + 0.5) / 160) * 430;
        const px = 1300 + Math.cos(a) * rr;
        return <circle key={i} cx={px} cy={690 + Math.sin(a) * rr} r={7} fill="#ffd27a" opacity={px < 1240 ? 0.95 : 0.06} style={px < 1240 ? { filter: "drop-shadow(0 0 6px #ffd27a)" } : undefined} />;
      })}
      {/* the switch */}
      <g transform="translate(1600 560)">
        <rect x={-120} y={-170} width={240} height={340} rx={30} fill="#e9eef3" stroke={INK} strokeWidth={12} />
        <rect x={-60} y={-110} width={120} height={220} rx={20} fill="#2b2d36" stroke={INK} strokeWidth={8} />
        <rect x={-50} y={10} width={100} height={90} rx={14} fill="#ff2d2d" stroke={INK} strokeWidth={8} />
        <text x={0} y={-130} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={34} fill={INK}>ON</text>
        <text x={0} y={155} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={34} fill="#ff2d2d">OFF</text>
        <circle r={230} fill="none" stroke={INK} strokeWidth={24} />
        <circle r={230} fill="none" stroke="#ff2d2d" strokeWidth={13} />
      </g>
      <RedArrow d="M 980 900 Q 1150 960 1330 760" head={[1338, 750, -55]} />
      <Kid x={430} y={1680} s={2.0} expr="surprised" look={[1, -0.4]} turn={0.5} />
      <Dog x={950} y={1150} s={1.1} expr="excited" look={[1, -0.8]} wag={0} />
    </Stage>
    <ThumbText text="SWITCHED OFF?" x={960} y={140} size={180} rot={-2} />
  </AbsoluteFill>
);

/** The one phone on Earth that still gets a message. */
export const ThumbDidYouHear: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05060c" }}>
    <Stage>
      <StarSky twinkle={false} />
      <circle cx={1400} cy={600} r={420} fill="#4fd8ff" opacity={0.22} style={{ filter: "blur(40px)" }} />
      <BigPhone x={1400} y={620} s={1.3} r={8} dark>
        <text x={-125} y={-250} fontFamily="Inter Display" fontWeight={800} fontSize={24} fill="#fff">▂ 1 bar</text>
        <rect x={-135} y={-200} width={270} height={170} rx={22} fill="#e9eef3" stroke={INK} strokeWidth={5} />
        <text x={0} y={-155} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={22} fill="#6b7280">Unknown number</text>
        <text x={0} y={-90} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={36} fill={INK}>Did you hear it?</text>
        <text x={0} y={120} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={30} fill="#ff6b6b">NO INTERNET</text>
      </BigPhone>
      <ellipse cx={1410} cy={470} rx={250} ry={140} fill="none" stroke={INK} strokeWidth={22} transform="rotate(8 1410 470)" />
      <ellipse cx={1410} cy={470} rx={250} ry={140} fill="none" stroke="#ff2d2d" strokeWidth={12} transform="rotate(8 1410 470)" />
      <Kid x={440} y={1680} s={2.0} expr="surprised" look={[1, -0.3]} turn={0.5} />
    </Stage>
    <ThumbText text="ONLY MY PHONE?" x={960} y={140} size={170} rot={-2} />
  </AbsoluteFill>
);

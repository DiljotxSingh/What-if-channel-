import { AbsoluteFill } from "remotion";
import { Dog } from "../demo/Dog";
import { Kid } from "../demo/Kid";
import { Gerald, Person } from "../characters/Person";
import { INK } from "../full/kit";

const Label: React.FC<{ x: number; text: string }> = ({ x, text }) => (
  <text x={x} y={1040} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={40} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">
    {text}
  </text>
);

export const CastLineup: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(#3d5c6e, #2a4252)" }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <rect x={0} y={960} width={1920} height={120} fill="#6d4a30" />
      <Kid x={150} y={960} s={0.75} expr="happy" />
      <Dog x={370} y={960} s={0.75} expr="happy" wag={2} />
      <Person who="rosa" x={590} y={960} s={0.75} expr="soft" />
      <Gerald x={830} y={960} s={0.5} signal={1} />
      <Person who="patel" x={1060} y={960} s={0.75} expr="curious" />
      <Person who="barista" x={1280} y={960} s={0.75} expr="neutral" />
      <Person who="nurse" x={1490} y={960} s={0.75} expr="sad" />
      <Person who="traveller" x={1690} y={960} s={0.75} expr="surprised" />
      <Person who="girl" x={1850} y={960} s={0.75} expr="happy" />
      <Label x={150} text="YOU" />
      <Label x={370} text="BISCUIT" />
      <Label x={590} text="ROSA" />
      <Label x={830} text="GERALD" />
      <Label x={1060} text="MR. PATEL" />
      <Label x={1280} text="BARISTA" />
      <Label x={1490} text="NURSE" />
      <Label x={1690} text="MAN" />
      <Label x={1850} text="GIRL" />
    </svg>
  </AbsoluteFill>
);

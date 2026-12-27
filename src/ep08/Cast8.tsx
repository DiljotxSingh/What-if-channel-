import { AbsoluteFill } from "remotion";
import { Kid } from "../demo/Kid";
import { Dog } from "../demo/Dog";
import { Person } from "../characters/Person";

/** QA sheet: the three ages/outfits of "you" for Ep 8, plus the new cast looks. */
export const Cast8: React.FC = () => (
  <AbsoluteFill style={{ background: "#9fd6f0" }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <Kid x={200} y={980} s={0.75} age="kid" outfit="sunshine" expr="surprised" />
      <Kid x={480} y={980} s={0.75} />
      <Kid x={760} y={980} s={0.75} age="adult" />
      <Kid x={1040} y={980} s={0.75} age="adult" outfit="office" expr="happy" />
      <Person who="dad" x={1290} y={980} s={0.75} />
      <Person who="officer" x={1520} y={980} s={0.75} />
      <Person who="reporter" x={1750} y={980} s={0.75} />
      <Dog x={1000} y={1060} s={0.35} />
      <Dog x={1150} y={1060} s={0.35} flip />
    </svg>
  </AbsoluteFill>
);

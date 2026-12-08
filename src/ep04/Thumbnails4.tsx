import { AbsoluteFill } from "remotion";
import { Kid } from "../demo/Kid";
import { Person } from "../characters/Person";
import { Stage } from "../full/kit";
import { ThumbText } from "../full/Thumbnails";
import { NightStreet } from "./actA";
import { Thought } from "./kit4";
import { Digital } from "./props4";

// Episode 4 thumbnail — channel formula: big shocked kid left, one mystery right, 2–3 words.
// The grey-coat stranger smiles; his red thought cloud says the opposite. Clock at 11:58.
export const ThumbHeardThat: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0b0a1e" }}>
    <Stage>
      <NightStreet />
      <rect x={-400} y={-400} width={2800} height={1900} fill="#ff1e1e" opacity={0.1} />
      <Person who="greyCoat" x={1450} y={1500} s={1.45} flip expr="happy" look={[-1, 0]} turn={-0.3} rightHand={[270, -360]} />
      <Thought x={1420} y={300} w={760} h={250} text={"GIVE IT\nBACK."} start={-100} tone="red" from={[1450, 560]} size={92} type={false} />
      <Digital x={1580} y={960} s={0.62} text="11:58" />
      <Kid x={420} y={1700} s={2.0} expr="surprised" look={[1, -0.3]} turn={0.5} />
    </Stage>
    <ThumbText text="I HEARD THAT." x={700} y={130} size={150} rot={-2} />
  </AbsoluteFill>
);

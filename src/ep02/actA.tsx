import { AbsoluteFill } from "remotion";
import { Dog } from "../demo/Dog";
import { Kid } from "../demo/Kid";
import { Person } from "../characters/Person";
import { BigText, Bubble, Glow, INK, Stage, Vignette, YELLOW, inOut, lerp, pop } from "../full/kit";
import { Globe, Mug, PhoneProp, TVSet } from "../full/props";
import { Card, Cross, Outdoors, Room, Sfx, Window } from "../full/scene-kit";
import { useScene2 } from "./kit2";
import { ATM, AppTile, BigPhone, CardMachine, DepartureBoard, Guitar, Hatchback, MapScreen, Satellite, ShoeBox, SmartDoor, SmartSpeaker, SoupPot, Spinner, Wallet } from "./props2";

// EPISODE 2 — ACT A: the blackout begins, the first hours, the first night.

const Couch: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-420} y={-260} width={840} height={180} rx={50} fill="#4f7fbf" stroke={INK} strokeWidth={6} />
    <rect x={-460} y={-120} width={920} height={120} rx={40} fill="#426ca3" stroke={INK} strokeWidth={6} />
  </g>
);

export const E01Freeze = () => {
  const { f, c } = useScene2("vidFreeze");
  const closeUp = f < c("restart");
  return (
    <AbsoluteFill style={{ backgroundColor: "#3d5c6e" }}>
      {closeUp ? (
        <Stage s={lerp(f, [0, c("restart")], [1, 1.08], inOut)}>
          <Room wall="#4a6f96" floor="#8a5a3a" />
          <Kid x={560} y={1500} s={1.6} expr={f >= c("spinning") ? "curious" : "happy"} look={[1, -0.1]} turn={0.4} rightHand={[300, -470]} />
          <BigPhone x={1250} y={540} s={1.25} r={4}>
            <rect x={-150} y={-200} width={300} height={170} fill="#2a7f7a" />
            <circle cx={-40} cy={-130} r={36} fill="#f2b33d" />
            <path d="M -150 -30 L -60 -110 L 20 -60 L 90 -120 L 150 -60 V -30 Z" fill="#3f8f3f" />
            <rect x={-150} y={-30} width={300} height={8} fill="#555" />
            <rect x={-150} y={-30} width={170} height={8} fill="#ff4f4f" />
            <rect x={-150} y={-200} width={300} height={170} fill="#000" opacity={f >= 6 ? 0.45 : 0} />
            {f >= 6 && <Spinner x={0} y={-115} r={34} />}
            {[0, 1, 2].map((i) => (
              <rect key={i} x={-130} y={20 + i * 70} width={260} height={50} rx={10} fill="#2b3f52" />
            ))}
          </BigPhone>
        </Stage>
      ) : (
        <Stage>
          <Room wall="#4a6f96" floor="#8a5a3a" />
          <rect x={1300} y={200} width={300} height={200} rx={20} fill="#f4f1ea" stroke={INK} strokeWidth={6} />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={1360 + i * 90} cy={360} r={12} fill={f >= c("restart") + 10 && Math.floor(f / 8) % 2 ? "#ff9a2e" : "#5a4a1f"} />
          ))}
          <text x={1450} y={300} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={44} fill={INK}>
            ROUTER
          </text>
          <Couch x={760} y={900} />
          <Kid x={760} y={880} s={0.95} pose="sit" expr={f >= c("doesnt") ? "sad" : "curious"} look={[0.5, -0.4]} turn={0.3} rightHand={[220, -420]} holding={<PhoneProp x={240} y={-440} s={0.4} r={10} />} />
        </Stage>
      )}
      <Vignette strength={0.35} />
      {f >= 6 && f < c("restart") && <BigText text="BUFFERING…" x={560} y={170} appear={8} size={110} color={YELLOW} rot={-3} />}
      <BigText text="RESTART WI-FI" x={1300} y={170} appear={c("restart")} exit={c("mobileData")} size={90} rot={3} />
      <BigText text="MOBILE DATA" x={1300} y={170} appear={c("mobileData")} exit={c("offOn")} size={90} rot={-3} />
      <BigText text="OFF… AND ON." x={1300} y={170} appear={c("offOn")} exit={c("doesnt")} size={90} rot={3} />
      <BigText text="NOTHING." x={1300} y={170} appear={c("doesnt")} size={130} color="#ff6b6b" rot={-3} />
      <Sfx name="empty-tick" at={6} vol={0.5} />
      <Sfx name="radio-click" at={c("restart") + 4} vol={0.5} />
      <Sfx name="radio-click" at={c("mobileData") + 4} vol={0.5} />
      <Sfx name="power-down" at={c("offOn") + 6} vol={0.4} />
      <Sfx name="empty-tick" at={c("doesnt")} vol={0.6} />
    </AbsoluteFill>
  );
};

export const E02Window = () => {
  const { f, c } = useScene2("lookOut");
  return (
    <AbsoluteFill style={{ backgroundColor: "#9fd6f0" }}>
      <Stage s={lerp(f, [0, c("sixBillion")], [1, 1.12], inOut)} cx={1050} cy={560}>
        <Outdoors top="#7fc4ec" bottom="#d9f1ff" ground="#8d969f" groundY={860} skyline="#b9c7d6" />
        <rect x={-300} y={860} width={2520} height={40} fill="#aeb7c2" stroke={INK} strokeWidth={5} />
        <Person who="patel" x={1060} y={1020} s={1.0} expr="curious" look={[0.2, -1]} rightHand={[60, -720 + Math.sin(f / 5) * 20]} holding={<PhoneProp x={60} y={-770 + Math.sin(f / 5) * 20} s={0.32} />} />
        <g transform="translate(1300 330)">
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${i * 24} 0 q 20 -20 0 -40`} stroke="#9fb7cf" strokeWidth={6} fill="none" opacity={(Math.floor(f / 6) + i) % 3 === 0 ? 0.2 : 0.9} />
          ))}
        </g>
      </Stage>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <path fillRule="evenodd" d="M 0 0 H 1920 V 1080 H 0 Z M 160 90 V 990 H 1760 V 90 Z" fill="#5a7fa8" stroke={INK} strokeWidth={6} />
        <path d="M 960 90 V 990 M 160 540 H 1760" stroke="#f4f1ea" strokeWidth={16} />
        <rect x={160} y={90} width={1600} height={900} fill="none" stroke="#f4f1ea" strokeWidth={24} />
      </svg>
      <Vignette strength={0.3} />
      <BigText text="CATCHING SIGNAL…" x={960} y={170} appear={c("neighborPhone") + 10} size={100} color={YELLOW} rot={-2} />
      <Sfx name="city-wind" at={0} vol={0.3} />
    </AbsoluteFill>
  );
};

export const E03World = () => {
  const { f, c } = useScene2("sixBillion");
  const titleOn = f >= c("title");
  return (
    <AbsoluteFill style={{ backgroundColor: "#070b1f" }}>
      <Stage s={titleOn ? lerp(f, [c("title"), c("howWorks")], [1, 1.25], inOut) : 1}>
        {Array.from({ length: 80 }).map((_, i) => (
          <circle key={i} cx={(i * 211) % 1920} cy={(i * 137) % 1080} r={1 + (i % 3)} fill="#fff" opacity={0.6} />
        ))}
        <Globe x={960} y={600} r={330} spin={f / 400} night={titleOn} />
        {Array.from({ length: 18 }, (_, i) => {
          const a = i * 2.39996;
          const r = Math.sqrt((i + 0.5) / 18) * 280;
          return <Spinner key={i} x={960 + Math.cos(a) * r} y={600 + Math.sin(a) * r} r={16} color={titleOn ? "#ff6b6b" : "#fff"} />;
        })}
      </Stage>
      <Vignette strength={0.5} color="0,0,0" />
      <BigText text="≈ 6 BILLION ONLINE" x={960} y={150} appear={2} exit={c("title")} size={110} color={YELLOW} />
      <BigText text="ALL… LOADING." x={960} y={960} appear={c("staring") + 6} exit={c("title")} size={100} />
      <BigText text="WHAT IF THE INTERNET WENT DARK…" x={960} y={150} appear={c("title")} size={92} />
      <BigText text="EVERYWHERE?" x={960} y={950} appear={c("title") + 40} size={150} color={YELLOW} rot={-3} />
      <Sfx name="riser" at={c("title") - 20} vol={0.4} />
      <Sfx name="power-down" at={c("title") + 6} vol={0.5} />
      <Sfx name="low-boom" at={c("title") + 40} vol={0.6} />
    </AbsoluteFill>
  );
};

export const E04Rules = () => {
  const { f, c } = useScene2("howWorks");
  const items: [string, number, boolean][] = [
    ["POWER", c("powerOn"), true],
    ["PHONE", c("powerOn") + 12, true],
    ["TV", c("powerOn") + 24, true],
    ["RADIO", c("powerOn") + 36, true],
    ["INTERNET", c("internetGone"), false],
  ];
  const mystery = f >= c("catch");
  return (
    <AbsoluteFill style={{ backgroundColor: "#1f4a4a" }}>
      <Stage>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#1f4a4a" />
        {!mystery &&
          items.map(([label, at, ok], i) => (
            <Card key={label} x={260 + i * 350} y={560} w={300} h={340} label={label} p={pop(f, at)} color={ok ? "#eaf7e6" : "#ffe3e3"}>
              <text x={0} y={10} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={110} fill={ok ? "#3f8f3f" : "#e5533d"}>
                {ok ? "ON" : "OFF"}
              </text>
              {!ok && <Cross x={0} y={-20} r={80} p={pop(f, at + 8)} />}
            </Card>
          ))}
        {mystery && (
          <g>
            <Kid x={960} y={1060} s={1.05} expr="curious" headTilt={-10} look={[0, -0.8]} />
            <text x={960} y={330} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={260} fill={YELLOW} stroke={INK} strokeWidth={22} paintOrder="stroke" transform={`rotate(${Math.sin(f / 8) * 4} 960 280)`}>
              ?
            </text>
          </g>
        )}
      </Stage>
      <BigText text="EVERY CONTINENT. SAME SECOND." x={960} y={150} appear={c("everyContinent")} exit={c("catch")} size={86} color={YELLOW} />
      <BigText text="NOBODY CAN TELL YOU WHY." x={960} y={150} appear={c("catch") + 6} size={92} />
      {items.map(([label, at]) => (
        <Sfx key={label} name="text-pop" at={at} vol={0.5} />
      ))}
      <Sfx name="low-boom" at={c("internetGone")} vol={0.5} />
    </AbsoluteFill>
  );
};

export const E05Hour1 = () => {
  const { f, c } = useScene2("hour1");
  const dogPart = f >= c("biscuitBest") - 4;
  return (
    <AbsoluteFill style={{ backgroundColor: "#9fd6f0" }}>
      <Stage s={dogPart ? lerp(f, [c("biscuitBest") - 4, c("hour2")], [1.25, 1.35], inOut) : 1} cx={dogPart ? 820 : 960} cy={dogPart ? 700 : 540}>
        <Outdoors top="#7fc4ec" bottom="#d9f1ff" ground="#aeb7c2" groundY={860} skyline="#b9c7d6" />
        <Person who="patel" x={300} y={1040} s={0.8} expr="curious" look={[0, -1]} rightHand={[60, -720 + Math.sin(f / 5) * 20]} holding={<PhoneProp x={60} y={-770 + Math.sin(f / 5) * 20} s={0.32} />} />
        <Person who="barista" x={1250} y={1040} s={0.8} expr="sad" look={[0, -1]} leftHand={[-60, -720 + Math.cos(f / 6) * 20]} holding={<PhoneProp x={-60} y={-770 + Math.cos(f / 6) * 20} s={0.32} />} />
        <Person who="nurse" x={1550} y={1040} s={0.8} expr="curious" look={[0.2, -1]} rightHand={[60, -720 + Math.sin(f / 4) * 20]} holding={<PhoneProp x={60} y={-770 + Math.sin(f / 4) * 20} s={0.32} />} />
        <Kid x={620} y={1040} s={0.85} expr={dogPart ? "happy" : "curious"} look={dogPart ? [1, 0.6] : [0, -1]} rightHand={dogPart ? undefined : [60, -720 + Math.sin(f / 6) * 20]} holding={dogPart ? undefined : <PhoneProp x={60} y={-770 + Math.sin(f / 6) * 20} s={0.32} />} />
        <Dog x={900} y={1040} s={0.8} expr={dogPart ? "excited" : "happy"} wag={dogPart ? 4.5 : 2} look={[-0.6, -0.4]} />
        {dogPart && <path d="M 850 830 Q 760 760 700 700" stroke="#d8352a" strokeWidth={10} fill="none" strokeLinecap="round" />}
      </Stage>
      <Vignette strength={0.25} />
      <BigText text="HOUR 1" x={300} y={160} appear={2} exit={c("groupChat")} size={140} rot={-4} />
      <BigText text="GROUP CHAT: SILENT." x={960} y={160} appear={c("groupChat")} exit={c("biscuitBest") - 4} size={100} color={YELLOW} />
      <BigText text="BEST. DAY. EVER." x={1250} y={180} appear={c("biscuitBest") + 6} size={120} color={YELLOW} rot={3} />
      <Sfx name="city-wind" at={0} vol={0.3} />
      <Sfx name="tail-thump" at={c("biscuitBest") + 8} vol={0.6} />
      <Sfx name="tail-thump" at={c("biscuitBest") + 16} vol={0.6} />
      <Sfx name="bark" at={c("biscuitBest") + 30} vol={0.5} />
    </AbsoluteFill>
  );
};

export const E06Hour2 = () => {
  const { f, c } = useScene2("hour2");
  const snow = f >= c("snowDay");
  return (
    <AbsoluteFill style={{ backgroundColor: snow ? "#cfe6f5" : "#5a7fa8" }}>
      <Stage>
        <Room wall={snow ? "#d9ecf8" : "#6a8fb8"} floor="#8a5a3a" />
        <rect x={300} y={560} width={560} height={30} rx={8} fill="#a0683f" stroke={INK} strokeWidth={6} />
        <path d="M 340 590 V 820 M 820 590 V 820" stroke={INK} strokeWidth={14} />
        <g transform="translate(580 560)">
          <rect x={-170} y={-230} width={340} height={210} rx={14} fill="#2b2d36" stroke={INK} strokeWidth={6} />
          <rect x={-150} y={-210} width={300} height={170} fill="#f4f1ea" />
          <text x={0} y={-140} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={30} fill="#e5533d">
            EMAIL NOT SENT
          </text>
          <Spinner x={0} y={-90} r={22} color={INK} />
          <path d="M -200 -20 H 200 L 230 10 H -230 Z" fill="#aeb7c2" stroke={INK} strokeWidth={6} />
        </g>
        <SmartSpeaker x={1100} y={590} s={0.9} />
        <Bubble x={1300} y={330} w={560} h={130} text="Trouble connecting…" start={c("speaker")} tail="left" size={44} />
        <Kid x={1500} y={1040} s={0.95} expr={snow ? "happy" : "neutral"} look={[-1, 0]} turn={-0.3} leftHand={snow ? [-220, -620] : undefined} rightHand={snow ? [220, -620] : undefined} />
        {snow &&
          Array.from({ length: 40 }, (_, i) => {
            const x = (i * 173) % 1920;
            const y = ((i * 97 + (f - c("snowDay")) * (3 + (i % 3))) % 1200) - 100;
            return <circle key={i} cx={x + Math.sin(f / 10 + i) * 10} cy={y} r={6 + (i % 3) * 3} fill="#fff" stroke="#bcd6ea" strokeWidth={2} />;
          })}
      </Stage>
      <Vignette strength={0.25} />
      <BigText text="HOUR 2" x={300} y={160} appear={2} exit={c("snowDay")} size={140} rot={-4} />
      <BigText text="A SNOW DAY… FOR EARTH." x={960} y={160} appear={c("snowDay") + 8} size={100} color={YELLOW} rot={-2} />
      <Sfx name="empty-tick" at={c("boss") + 4} vol={0.5} />
      <Sfx name="notify-pop" at={c("speaker")} vol={0.4} />
      <Sfx name="sparkle" at={c("snowDay") + 8} vol={0.5} />
    </AbsoluteFill>
  );
};

export const E07Outages = () => {
  const { f, c } = useScene2("outages");
  const all = f >= c("everything");
  const tiles: [string, string][] = [["#3b5998", "f"], ["#d6249f", "◎"], ["#25d366", "✆"]];
  const more: [string, string][] = [["#ff0000", "▶"], ["#1da1f2", "✉"], ["#f2b33d", "★"], ["#7a4fbf", "♪"], ["#2a7f7a", "⌂"], ["#e5533d", "▣"]];
  return (
    <AbsoluteFill style={{ backgroundColor: "#1b2350" }}>
      <Stage>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#1b2350" />
        {!all
          ? tiles.map(([col, l], i) => <AppTile key={l} x={600 + i * 360} y={560} s={pop(f, 4 + i * 8)} color={col} letter={l} dead={lerp(f, [c("fb2021") + 20, c("fb2021") + 40], [0, 1])} />)
          : [...tiles, ...more].map(([col, l], i) => <AppTile key={l} x={320 + (i % 5) * 320} y={380 + Math.floor(i / 5) * 320} s={pop(f, c("everything") + i * 2) * 0.85} color={col} letter={l} dead={1} />)}
      </Stage>
      <Vignette strength={0.45} color="0,0,0" />
      <BigText text="2021: DOWN ~6 HOURS" x={960} y={170} appear={c("fb2021")} exit={c("everything")} size={96} color={YELLOW} />
      <BigText text="3 APPS." x={960} y={900} appear={c("sixHours") + 30} exit={c("everything")} size={120} />
      <BigText text="THIS IS EVERYTHING." x={960} y={950} appear={c("everything") + 4} size={120} color="#ff6b6b" />
      <Sfx name="power-down" at={c("fb2021") + 20} vol={0.5} />
      <Sfx name="low-boom" at={c("everything")} vol={0.7} />
    </AbsoluteFill>
  );
};

export const E08Coffee = () => {
  const { f, c } = useScene2("hour3");
  const atmPart = f >= c("atm") - 4;
  return (
    <AbsoluteFill style={{ backgroundColor: "#c9824a" }}>
      {!atmPart ? (
        <Stage>
          <Room wall="#d99a64" floor="#7d4f30" wainscot="#b8784a" />
          <Window x={1250} y={160} w={480} h={340}>
            <Outdoors top="#7fc4ec" bottom="#d9f1ff" ground="#aeb7c2" groundY={460} />
          </Window>
          {f >= c("cashOnly") && (
            <g transform={`translate(1490 330) rotate(-4) scale(${pop(f, c("cashOnly"))})`}>
              <rect x={-170} y={-70} width={340} height={140} fill="#fffdf4" stroke={INK} strokeWidth={6} />
              <rect x={-60} y={-90} width={120} height={30} fill="#f2d39c" opacity={0.8} />
              <text x={0} y={22} textAnchor="middle" fontFamily="Inter" fontStyle="italic" fontWeight={900} fontSize={64} fill="#e5533d">
                CASH ONLY
              </text>
            </g>
          )}
          <rect x={-100} y={640} width={1300} height={60} fill="#6b4226" stroke={INK} strokeWidth={6} />
          <rect x={-100} y={700} width={1300} height={400} fill="#8a5a3a" stroke={INK} strokeWidth={6} />
          <Person who="barista" x={380} y={680} s={0.95} expr="sad" look={[1, 0.3]} turn={0.3} />
          <CardMachine x={720} y={640} s={1.1} />
          <Mug x={900} y={640} s={0.6} />
          {f >= c("wallet") ? (
            <Wallet x={1050} y={860} s={1.3} open={lerp(f, [c("wallet"), c("wallet") + 12], [0, 1])} />
          ) : (
            <Kid x={1050} y={1200} s={1.0} expr="sad" look={[-1, 0]} turn={-0.4} />
          )}
        </Stage>
      ) : (
        <Stage>
          <Outdoors top="#7fc4ec" bottom="#d9f1ff" ground="#aeb7c2" groundY={880} skyline="#b9c7d6" />
          <rect x={360} y={200} width={760} height={680} fill="#e9eef3" stroke={INK} strokeWidth={6} />
          <text x={740} y={290} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={70} fill="#4f7fbf">
            BANK
          </text>
          <ATM x={740} y={880} s={1.0} />
          {f >= c("shoebox") && <ShoeBox x={1500} y={900} s={1.25} lid={lerp(f, [c("shoebox") + 6, c("shoebox") + 18], [0, 1])} />}
          {f >= c("shoebox") && <Person who="patel" x={1700} y={1060} s={0.75} expr="happy" look={[-1, 0.4]} turn={-0.4} />}
        </Stage>
      )}
      <Vignette strength={0.3} />
      <BigText text="HOUR 3" x={300} y={160} appear={2} exit={c("cardMachine")} size={140} rot={-4} />
      <BigText text="$12 AND A BUTTON." x={1300} y={170} appear={c("twelve") + 6} exit={c("atm") - 4} size={96} color={YELLOW} rot={3} />
      <BigText text="ATM: OUT OF ORDER." x={1300} y={160} appear={c("atm") + 4} exit={c("shoebox")} size={96} />
      <BigText text="CASH = KING." x={1250} y={160} appear={c("shoebox") + 10} size={120} color={YELLOW} rot={-3} />
      <Sfx name="empty-tick" at={c("cardMachine") + 6} vol={0.6} />
      <Sfx name="paper-slide" at={c("cashOnly")} vol={0.5} />
      <Sfx name="jingle" at={c("wallet") + 6} vol={0.4} />
      <Sfx name="empty-tick" at={c("atm") + 4} vol={0.6} />
      <Sfx name="sparkle" at={c("shoebox") + 10} vol={0.45} />
    </AbsoluteFill>
  );
};

export const E09GPS = () => {
  const { f, c } = useScene2("hour5");
  const phone = f >= c("badNews") - 2;
  return (
    <AbsoluteFill style={{ backgroundColor: "#070b1f" }}>
      {!phone ? (
        <Stage>
          <Outdoors top="#7fc4ec" bottom="#d9f1ff" ground="#6d7883" groundY={760} skyline="#b9c7d6" />
          <Satellite x={lerp(f, [0, c("badNews")], [300, 1500], (t) => t)} y={150} s={0.8} r={-10} />
          {f >= c("satellites") &&
            [0, 1, 2].map((i) => {
              const t = ((f * 1.4 + i * 15) % 45) / 45;
              return <path key={i} d={`M ${lerp(f, [0, c("badNews")], [300, 1500], (tt) => tt)} ${200 + t * 600} q 80 -30 160 0`} stroke={YELLOW} strokeWidth={6} fill="none" opacity={1 - t} transform={`translate(${-80 - t * 40} 0)`} />;
            })}
          <Hatchback x={960} y={960} s={1.0} color="#4f7fbf" />
          <Kid x={1010} y={890} s={0.42} expr="happy" turn={0.5} />
          <rect x={700} y={690} width={620} height={100} fill="#4f7fbf" />
        </Stage>
      ) : (
        <Stage s={lerp(f, [c("blueDot"), c("blueDot") + 40], [1, 1.25], inOut)}>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#2a2f3a" />
          <BigPhone x={960} y={560} s={1.4}>
            <MapScreen />
          </BigPhone>
        </Stage>
      )}
      <Vignette strength={0.35} color="0,0,0" />
      <BigText text="HOUR 5" x={300} y={160} appear={2} exit={c("gpsWorks")} size={140} rot={-4} />
      <BigText text="GPS: STILL WORKS ✓" x={960} y={160} appear={c("gpsWorks")} exit={c("badNews") - 2} size={100} color={YELLOW} />
      <BigText text="MAP: NOT DOWNLOADED." x={960} y={150} appear={c("badNews") + 6} size={96} color="#ff6b6b" />
      <BigText text="…YOU ARE HERE?" x={1500} y={900} appear={c("blueDot") + 20} size={90} rot={-4} />
      <Sfx name="engine-rev" at={4} vol={0.4} />
      <Sfx name="sparkle" at={c("gpsWorks")} vol={0.4} />
      <Sfx name="empty-tick" at={c("badNews") + 6} vol={0.6} />
    </AbsoluteFill>
  );
};

export const E10Airport = () => {
  const { f, c } = useScene2("hour8");
  return (
    <AbsoluteFill style={{ backgroundColor: "#dfe8f0" }}>
      <Stage s={lerp(f, [c("allAirlines"), c("planesFine")], [1, 1.1], inOut)}>
        <Room wall="#e9eef3" floor="#b9c3cc" floorY={900} />
        <Window x={1250} y={120} w={600} h={420}>
          <Outdoors top="#7fc4ec" bottom="#d9f1ff" ground="#8d969f" groundY={460} />
          <g transform="translate(1550 420)">
            <path d="M -220 0 H 200 Q 240 0 240 -30 Q 200 -60 -200 -60 Z" fill="#f4f1ea" stroke={INK} strokeWidth={5} />
            <path d="M -40 -40 L 40 -140 H 80 L 40 -40 Z M -200 -50 L -230 -110 H -190 L -150 -50 Z" fill="#4f7fbf" stroke={INK} strokeWidth={5} />
          </g>
        </Window>
        <DepartureBoard x={620} y={420} s={0.85} cancelled={lerp(f, [c("cancelled"), c("allAirlines") + 20], [0, 1.1], (t) => t)} />
        <Person who="traveller" x={420} y={1060} s={0.85} expr="sad" look={[0, -0.6]} />
        <Person who="nurse" x={720} y={1060} s={0.8} expr="surprised" look={[0, -0.6]} />
        <Kid x={1050} y={1060} s={0.85} expr="surprised" look={[-0.6, -0.6]} turn={-0.3} />
        <Person who="girl" x={1300} y={1060} s={0.85} expr="sad" look={[-0.5, -0.6]} />
      </Stage>
      <Vignette strength={0.25} />
      <BigText text="HOUR 8" x={300} y={160} appear={2} exit={c("in2024")} size={140} rot={-4} />
      <BigText text="2024: 8.5 MILLION PCs DOWN" x={960} y={160} appear={c("in2024") + 10} exit={c("allAirlines")} size={84} color={YELLOW} />
      <BigText text="ONE MISTAKE." x={960} y={950} appear={c("oneCompany") + 20} exit={c("allAirlines")} size={110} />
      <BigText text="EVERY AIRLINE. AT ONCE." x={960} y={160} appear={c("allAirlines") + 6} exit={c("nobodyGetOn")} size={96} color="#ff6b6b" />
      <BigText text="NOBODY BOARDS." x={960} y={160} appear={c("nobodyGetOn")} size={120} color="#ff6b6b" />
      <Sfx name="whoosh" at={c("cancelled")} vol={0.4} />
      {[0, 1, 2, 3].map((i) => (
        <Sfx key={i} name="radio-click" at={c("allAirlines") + i * 6} vol={0.4} />
      ))}
      <Sfx name="low-boom" at={c("nobodyGetOn")} vol={0.5} />
    </AbsoluteFill>
  );
};

export const E11CarRadio = () => {
  const { f, c } = useScene2("thatNight");
  const party = f >= c("guitar") - 4;
  return (
    <AbsoluteFill style={{ backgroundColor: "#141a33" }}>
      <Stage s={lerp(f, [0, c("smartLock")], [1.1, 1], inOut)}>
        <Outdoors top="#0d1430" bottom="#2a2f6a" ground="#1c2238" groundY={860} skyline="#141a33" />
        <Glow id="e11lamp" x={1700} y={300} r={420} color="#ffd27a" opacity={0.35} />
        <path d="M 1700 860 V 300" stroke={INK} strokeWidth={14} />
        <Hatchback x={900} y={980} s={1.1} radioGlow />
        <Person who="patel" x={420} y={1060} s={0.85} expr={party ? "happy" : "curious"} look={[1, -0.2]} turn={0.4} />
        <Kid x={1350} y={1060} s={0.85} expr={party ? "happy" : "soft"} look={[-1, -0.2]} turn={-0.4} />
        <Dog x={1560} y={1060} s={0.7} expr="happy" wag={2} />
        {party && <Person who="barista" x={180} y={1060} s={0.8} expr="happy" leftHand={[-60, -320]} rightHand={[80, -300]} holding={<Guitar x={10} y={-330} s={0.6} r={-60} />} />}
        {f >= c("soup") && (
          <g>
            <Person who="rosa" x={1780} y={1060} s={0.8} expr="happy" look={[-1, 0]} turn={-0.4} leftHand={[-120, -340]} rightHand={[120, -340]} holding={<SoupPot x={0} y={-300} s={0.75} />} />
          </g>
        )}
        {[0, 1, 2].map((i) => {
          const t = ((f * 1.2 + i * 18) % 54) / 54;
          return <path key={i} d={`M ${960 + t * 40} ${780 - t * 140} q 30 -20 0 -40`} stroke={YELLOW} strokeWidth={6} fill="none" opacity={1 - t} />;
        })}
      </Stage>
      <Vignette strength={0.45} color="0,0,0" />
      <BigText text="RADIO ON." x={420} y={160} appear={c("radioOn")} exit={c("realPerson")} size={120} color={YELLOW} rot={-3} />
      <BigText text="NO COMMENTS SECTION." x={960} y={160} appear={c("realPerson") + 30} exit={c("guitar")} size={96} />
      <BigText text="NOBODY FILMS IT." x={960} y={160} appear={c("nowhere") - 30} size={110} color={YELLOW} />
      <Sfx name="static" at={c("radioOn")} vol={0.25} dur={40} />
      <Sfx name="city-wind" at={0} vol={0.25} />
      <Sfx name="sparkle" at={c("guitar")} vol={0.35} />
    </AbsoluteFill>
  );
};

export const E12SmartLock = () => {
  const { f, c } = useScene2("smartLock");
  const bricked = f >= c("brick");
  return (
    <AbsoluteFill style={{ backgroundColor: "#141a33" }}>
      <Stage s={bricked ? lerp(f, [c("brick"), c("brick") + 20], [1, 1.35], inOut) : 1} cx={bricked ? 900 : 960} cy={bricked ? 860 : 540}>
        <Outdoors top="#0d1430" bottom="#2a2f6a" ground="#1c2238" groundY={900} />
        <rect x={500} y={60} width={920} height={840} fill="#8a5a3a" stroke={INK} strokeWidth={6} />
        <SmartDoor x={960} y={900} s={1.0} denied={!bricked} open={bricked ? 0.6 : 0} brick={bricked} />
        {!bricked && <PhoneProp x={1500} y={480} s={1.0} r={6} screen={<g><text x={0} y={-30} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={22} fill="#ff6b6b">NO CONNECTION</text><Spinner x={0} y={30} r={20} /></g>} />}
        <Kid x={1500} y={1080} s={0.9} expr={bricked ? "happy" : "sad"} look={[-1, 0]} turn={-0.4} />
      </Stage>
      <Vignette strength={0.4} color="0,0,0" />
      <BigText text="ACCESS DENIED." x={600} y={160} appear={6} exit={c("brick")} size={110} color="#ff6b6b" rot={-3} />
      <BigText text="THE BRICK." x={1350} y={180} appear={c("brick") + 6} exit={c("brickWorks")} size={140} color={YELLOW} rot={3} />
      <BigText text="NO UPDATES NEEDED." x={960} y={170} appear={c("brickWorks") + 20} size={110} color={YELLOW} rot={-2} />
      <Sfx name="empty-tick" at={8} vol={0.6} />
      <Sfx name="empty-tick" at={24} vol={0.6} />
      <Sfx name="knock" at={c("brick")} vol={0.6} />
      <Sfx name="sparkle" at={c("brickWorks") + 20} vol={0.4} />
    </AbsoluteFill>
  );
};

export const _actAUnused = { TVSet };

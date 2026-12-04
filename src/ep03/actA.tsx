import { AbsoluteFill, interpolate } from "remotion";
import { Gerald, Person } from "../characters/Person";
import { Dog } from "../demo/Dog";
import { INK, Kid } from "../demo/Kid";
import { BigText, Bubble, Glow, Heart, Stage, Vignette, YELLOW, clamp, inOut, lerp, pop } from "../full/kit";
import { Bed, PhoneProp } from "../full/props";
import { Card, Room, Sfx, Window } from "../full/scene-kit";
import { useScene3 } from "./kit3";
import { AgeBadge, BarCounter, LemonCake, License, OldPhoto, Ramp } from "./props3";

// EPISODE 3 — ACT A: the birthday, the rules, Biscuit, Maya, the price.

const fadeIn = (f: number, at: number, d = 12) => interpolate(f, [at, at + d], [0, 1], clamp);

/** Warm living room used for birthdays. */
const Home: React.FC<{ night?: boolean }> = ({ night = false }) => (
  <g>
    <Room wall={night ? "#3b3358" : "#f2c48a"} floor={night ? "#3a2a2a" : "#9a6a44"} wainscot={night ? "#2e2846" : "#e0ad72"} />
    <Window x={1500} y={160} w={360} h={300} sky={night ? "#1b2350" : "#9fd6f0"} />
    <Glow id={night ? "home-n" : "home-d"} x={700} y={420} r={600} color="#ffd27a" opacity={night ? 0.35 : 0.45} />
    {/* bunting */}
    <path d="M -100 120 Q 500 200 1100 120" stroke={INK} strokeWidth={4} fill="none" />
    {Array.from({ length: 9 }).map((_, i) => {
      const x = -40 + i * 130;
      const y = 120 + Math.sin((i / 8) * Math.PI) * 70;
      return <path key={i} d={`M ${x - 30} ${y} L ${x + 30} ${y} L ${x} ${y + 60} Z`} fill={["#ff8a65", YELLOW, "#7fc4ec"][i % 3]} stroke={INK} strokeWidth={4} />;
    })}
  </g>
);

const TableTop: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 760 }) => (
  <g>
    <rect x={x - w / 2} y={y} width={w} height={34} rx={10} fill="#a0683f" stroke={INK} strokeWidth={6} />
    <path d={`M ${x - w / 2 + 50} ${y + 34} V ${y + 260} M ${x + w / 2 - 50} ${y + 34} V ${y + 260}`} stroke={INK} strokeWidth={18} />
  </g>
);

export const F01Hook = () => {
  const { f, c } = useScene3("hook");
  const flash = f >= c("exceptOne") - 75 && f < c("exceptOne");
  const ft = interpolate(f, [c("exceptOne") - 75, c("exceptOne") - 10], [0, 1], clamp);
  const titleOn = f >= c("title");
  return (
    <AbsoluteFill style={{ backgroundColor: "#1b1630" }}>
      {!flash && !titleOn && (
        <Stage s={lerp(f, [0, c("exceptOne")], [1.25, 1.4], inOut)} cx={960} cy={560}>
          <Home night />
          <TableTop x={960} y={820} />
          <LemonCake x={960} y={820} s={1.1} candles={9} lit label="25" />
          <Kid x={960} y={1060} s={1.05} expr="surprised" look={[0, 0.4]} />
          <Glow id="f01c" x={960} y={640} r={300} color="#ffd23f" opacity={0.5} />
        </Stage>
      )}
      {flash && (
        <Stage>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#2a2440" />
          <Glow id="f01f" x={960} y={560} r={700} color="#7fc4ec" opacity={0.2} />
          {/* you never change; everyone else does */}
          <Kid x={960} y={1060} s={0.95} expr="sad" look={[0, 0]} />
          <g opacity={1 - ft}>
            <Person who="maya" x={480} y={1060} s={0.9} expr="happy" look={[1, 0]} turn={0.3} />
            <Dog x={1450} y={1060} s={0.55} expr="excited" look={[-1, -0.3]} wag={3} />
          </g>
          <g opacity={ft}>
            <Person who="mayaOld" x={480} y={1060} s={0.9} expr="soft" look={[1, 0]} turn={0.3} />
            <Dog x={1450} y={1060} s={0.8} expr="sad" grey={1} wag={0} look={[-1, 0]} />
          </g>
          <text x={480} y={330} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={80} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">
            {Math.round(25 + ft * 60)}
          </text>
          <text x={960} y={330} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={80} fill={YELLOW} stroke={INK} strokeWidth={10} paintOrder="stroke">
            25
          </text>
          <text x={1450} y={330} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={80} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">
            {Math.round(1 + ft * 13)}
          </text>
        </Stage>
      )}
      {!titleOn && f >= c("exceptOne") && (
        <Stage>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#120e20" />
          <OldPhoto id="hook" x={960} y={540} w={640} h={500} r={-4} year="19??">
            <rect x={-300} y={-260} width={600} height={500} fill="#b9a789" />
            <Person who="elena" x={0} y={300} s={0.55} expr="neutral" />
            <rect x={-80} y={-150} width={160} height={150} fill="#2a2018" opacity={0.92} />
            <text x={0} y={-50} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={110} fill="#f6efe0">?</text>
          </OldPhoto>
        </Stage>
      )}
      {titleOn && (
        <Stage s={lerp(f, [c("title"), c("title") + 120], [1, 1.12], inOut)}>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#1b1630" />
          <Glow id="f01t" x={960} y={620} r={520} color="#ffd23f" opacity={0.3} />
          <LemonCake x={960} y={900} s={1.3} candles={9} lit={false} label="25" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={960 + Math.cos(i + f / 40) * 520} cy={600 + Math.sin(i + f / 40) * 260} r={8} fill="#fff" opacity={0.5} />
          ))}
        </Stage>
      )}
      <Vignette strength={0.45} />
      <BigText text="25. FOREVER." x={960} y={170} appear={4} exit={c("exceptOne") - 75} size={160} color={YELLOW} rot={-3} />
      <BigText text="EVERYONE ELSE…" x={960} y={170} appear={c("exceptOne") - 70} exit={c("exceptOne")} size={120} />
      <BigText text="EXCEPT ONE." x={960} y={960} appear={c("exceptOne") + 4} exit={c("title")} size={150} color={YELLOW} rot={-2} />
      <BigText text="WHAT IF YOU STOPPED AGING AT 25…" x={960} y={170} appear={c("title")} size={88} />
      <BigText text="FOREVER?" x={960} y={420} appear={c("title") + 40} size={190} color={YELLOW} rot={-3} />
      <Sfx name="sparkle" at={4} vol={0.4} />
      <Sfx name="tick-tock" at={c("exceptOne") - 75} vol={0.4} dur={70} />
      <Sfx name="low-boom" at={c("exceptOne") + 4} vol={0.6} />
      <Sfx name="riser" at={c("title") - 20} vol={0.35} />
      <Sfx name="low-boom" at={c("title") + 40} vol={0.6} />
    </AbsoluteFill>
  );
};

export const F02Birthday = () => {
  const { f, c } = useScene3("birthday");
  const mirror = f >= c("nothingHurts");
  const lit = f < c("blowOut") + 14;
  const day = f < c("mornings") ? 1 : f < c("mornings") + 50 ? 2 : 3;
  return (
    <AbsoluteFill style={{ backgroundColor: "#3b3358" }}>
      {!mirror ? (
        <Stage s={lerp(f, [0, c("clicks")], [1, 1.2], inOut)} cx={960} cy={620}>
          <Home night />
          <TableTop x={960} y={800} />
          <LemonCake x={960} y={800} s={1} candles={9} lit={lit} label="25" />
          <Kid x={1260} y={1080} s={0.95} expr={f >= c("clicks") ? "surprised" : f >= c("blowOut") ? "happy" : "soft"} look={[-1, 0.2]} turn={-0.4} />
          <Dog x={560} y={1080} s={0.5} expr="excited" wag={3} look={[1, -0.4]} />
          {f >= c("blowOut") && f < c("blowOut") + 18 && <path d="M 1150 520 q -80 10 -140 60" stroke="#cfe8ff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.8} />}
          {f >= c("clicks") && [0, 1, 2].map((k) => {
            const t = Math.min(1, (f - c("clicks") - k * 6) / 24);
            return t > 0 ? <circle key={k} cx={1260} cy={720} r={60 + t * 300} fill="none" stroke={YELLOW} strokeWidth={10} opacity={1 - t} /> : null;
          })}
        </Stage>
      ) : (
        <Stage>
          <Room wall={["#ffe2b8", "#ffd9a8", "#ffd09a"][day - 1]} floor="#9a6a44" />
          <Window x={1480} y={160} w={360} h={320} sky="#ffcf8a">
            <circle cx={180} cy={300 - (f % 50) * 3} r={50} fill={YELLOW} stroke={INK} strokeWidth={5} />
          </Window>
          {/* mirror */}
          <rect x={560} y={180} width={460} height={620} rx={40} fill="#cfe8f2" stroke={INK} strokeWidth={8} />
          <g opacity={0.8}>
            <Kid x={790} y={1180} s={0.7} expr="curious" look={[0.3, 0]} />
          </g>
          <rect x={560} y={180} width={460} height={620} rx={40} fill="none" stroke="#8a5a3a" strokeWidth={22} />
          <Kid x={1180} y={1080} s={1.0} expr="curious" look={[-1, -0.1]} turn={-0.5} />
          <text x={790} y={260} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={64} fill={INK}>
            DAY {day}
          </text>
        </Stage>
      )}
      <Vignette strength={0.35} />
      <BigText text="ONE WISH." x={600} y={170} appear={c("blowOut") - 30} exit={c("clicks")} size={110} color={YELLOW} rot={-3} />
      <BigText text="*CLICK*" x={1350} y={260} appear={c("clicks") + 2} exit={c("nothingHurts")} size={140} rot={6} shake />
      <BigText text="EXACTLY THE SAME." x={960} y={950} appear={c("nothingHurts") + 40} size={110} color={YELLOW} />
      <Sfx name="whoosh" at={c("blowOut") + 4} vol={0.5} />
      <Sfx name="snooze-click" at={c("clicks")} vol={0.8} />
      <Sfx name="sparkle" at={c("clicks") + 2} vol={0.4} />
      <Sfx name="alarm-digital" at={c("nothingHurts") + 30} vol={0.3} dur={30} />
      <Sfx name="alarm-digital" at={c("mornings") + 4} vol={0.3} dur={30} />
      <Sfx name="alarm-digital" at={c("mornings") + 54} vol={0.3} dur={30} />
    </AbsoluteFill>
  );
};

export const F03Rules = () => {
  const { f, c } = useScene3("howWorks");
  return (
    <AbsoluteFill style={{ backgroundColor: "#2a7f7a" }}>
      <Stage>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#2a7f7a" />
        <Card x={420} y={480} w={420} h={480} label="STAYS 25" p={pop(f, 14)}>
          <text x={0} y={20} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={150} fill="#2a7f7a">25</text>
        </Card>
        <Card x={960} y={480} w={420} h={480} label="CAN GET HURT" p={pop(f, c("notInvincible"))}>
          <g transform="translate(0 -30)">
            <rect x={-110} y={-40} width={220} height={80} rx={30} fill="#f4e2c8" stroke={INK} strokeWidth={6} transform="rotate(-30)" />
            <path d="M -40 -60 L 40 60 M 40 -60 L -40 60" stroke="#e5533d" strokeWidth={10} strokeLinecap="round" opacity={f >= c("cold") ? 1 : 0} />
          </g>
        </Card>
        <Card x={1500} y={480} w={420} h={480} label="NEVER OLDER" p={pop(f, c("neverOlder"))}>
          <g transform="translate(0 -30)">
            <circle r={110} fill="#fff" stroke={INK} strokeWidth={8} />
            <path d={`M 0 0 L 0 -80 M 0 0 L ${Math.cos(-1.2) * 60} ${Math.sin(-1.2) * 60}`} stroke={INK} strokeWidth={10} strokeLinecap="round" />
            <path d="M -90 -90 L 90 90" stroke="#e5533d" strokeWidth={14} strokeLinecap="round" />
          </g>
        </Card>
        <Kid x={960} y={1075} s={0.42} expr={f >= c("cold") && f < c("neverOlder") ? "sad" : "happy"} look={[0, -0.5]} />
      </Stage>
      <BigText text="THE RULES" x={960} y={140} appear={2} size={110} color={YELLOW} rot={-2} />
      <Sfx name="text-pop" at={14} />
      <Sfx name="text-pop" at={c("notInvincible")} />
      <Sfx name="glass-smash" at={c("breakLeg") + 6} vol={0.25} />
      <Sfx name="boing" at={c("cold") + 8} vol={0.4} />
      <Sfx name="text-pop" at={c("neverOlder")} />
    </AbsoluteFill>
  );
};

export const F04Numbers = () => {
  const { f, c } = useScene3("avg73");
  const bar = (at: number, to: number) => lerp(f, [at, at + 30], [0, to], inOut);
  const bars: [string, number, number, string][] = [
    ["AVERAGE PERSON: ≈ 73", bar(10, 730), 330, "#7fc4ec"],
    ["RECORD: 122 (JEANNE CALMENT)", bar(c("calment"), 1220), 560, "#ff8a65"],
    ["YOU: ∞", bar(c("finish"), 2400), 790, YELLOW],
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: "#1f2a4a" }}>
      <Stage>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#1f2a4a" />
        {bars.map(([label, w, y, col]) =>
          w > 0 ? (
            <g key={label}>
              <rect x={260} y={y - 70} width={w} height={140} rx={20} fill={col} stroke={INK} strokeWidth={8} />
              <text x={290} y={y - 92} fontFamily="Inter Display" fontWeight={900} fontSize={54} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">
                {label}
              </text>
            </g>
          ) : null,
        )}
        <Kid x={150} y={1150} s={0.55} expr={f >= c("finish") ? "happy" : "curious"} look={[1, -0.6]} />
      </Stage>
      <BigText text="NO FINISH LINE." x={1250} y={990} appear={c("finish") + 20} size={110} color={YELLOW} rot={-2} />
      <Sfx name="whoosh" at={10} vol={0.4} />
      <Sfx name="whoosh" at={c("calment")} vol={0.4} />
      <Sfx name="riser" at={c("finish") - 10} vol={0.4} />
      <Sfx name="sparkle" at={c("finish") + 20} vol={0.4} />
    </AbsoluteFill>
  );
};

export const F05Puppy = () => {
  const { f, c } = useScene3("puppy");
  const chew = f >= c("eats") && f < c("perfect");
  return (
    <AbsoluteFill style={{ backgroundColor: "#f2c48a" }}>
      <Stage s={f >= c("dogYears") ? lerp(f, [c("dogYears"), c("dogYears") + 30], [1, 1.25], inOut) : 1} cx={900} cy={700}>
        <Home />
        {/* couch */}
        <rect x={1180} y={600} width={640} height={260} rx={50} fill="#4f7fbf" stroke={INK} strokeWidth={6} />
        <rect x={1180} y={520} width={640} height={130} rx={50} fill="#5a8fd0" stroke={INK} strokeWidth={6} />
        {f >= c("eats") && <path d="M 1300 600 q 30 -40 60 0 q 30 -40 60 0" fill="#fff" stroke={INK} strokeWidth={4} />}
        {/* chewed shoe */}
        {f >= c("eats") && (
          <g transform="translate(700 1040)">
            <path d="M -90 0 Q -90 -60 -30 -60 L 30 -40 Q 90 -30 90 0 Z" fill="#e5533d" stroke={INK} strokeWidth={5} />
            <path d="M 40 -40 l 10 10 l 10 -10 l 10 10" stroke={INK} strokeWidth={4} fill="none" />
          </g>
        )}
        {f >= c("bankLetter") && (
          <g transform={`translate(1050 1000) rotate(-12) scale(${pop(f, c("bankLetter"))})`}>
            <rect x={-110} y={-70} width={220} height={140} fill="#fff" stroke={INK} strokeWidth={5} />
            <text x={0} y={-20} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={34} fill="#3f6fbf">BANK</text>
            <path d="M 60 -70 l 20 30 l -20 20 l 30 20 l -10 70" stroke={INK} strokeWidth={4} fill="#f2c48a" />
          </g>
        )}
        <Kid x={420} y={1080} s={0.95} expr={f >= c("perfect") ? "happy" : chew ? "surprised" : "happy"} look={[1, 0.3]} turn={0.4} />
        <Dog x={900 + (chew ? Math.sin(f / 3) * 10 : 0)} y={1080} s={0.5} expr={chew ? "excited" : "happy"} wag={4} headDown={chew ? 0.6 : 0} earFlop={Math.sin(f / 4) * 8} tagText="BISCUIT" look={[-1, -0.3]} />
        {f >= c("nameBiscuit") && f < c("eats") && <Heart x={900} y={600} start={c("nameBiscuit")} />}
      </Stage>
      <Vignette strength={0.25} />
      <BigText text="HUGE PAWS." x={1300} y={180} appear={c("paws")} exit={c("nameBiscuit")} size={110} />
      <BigText text="BISCUIT!" x={900} y={180} appear={c("nameBiscuit") + 10} exit={c("eats")} size={150} color={YELLOW} rot={-3} />
      <BigText text="PERFECT." x={900} y={180} appear={c("perfect") + 4} exit={c("dogYears")} size={130} color={YELLOW} />
      <BigText text="MOST DOGS: 10–13 YEARS" x={960} y={180} appear={c("dogYears") + 10} size={100} />
      <Sfx name="bark" at={c("puppy") + 30} vol={0.4} />
      <Sfx name="jingle" at={c("nameBiscuit")} vol={0.5} />
      <Sfx name="chomp" at={c("eats") + 6} vol={0.5} />
      <Sfx name="chomp" at={c("eats") + 30} vol={0.5} />
      <Sfx name="paper-slide" at={c("bankLetter")} vol={0.5} />
      <Sfx name="tail-thump" at={c("perfect")} vol={0.5} />
      <Sfx name="tick-tock" at={c("dogYears") + 10} vol={0.3} />
    </AbsoluteFill>
  );
};

export const F06Maya = () => {
  const { f, c } = useScene3("age30");
  return (
    <AbsoluteFill style={{ backgroundColor: "#f2c48a" }}>
      <Stage s={f >= c("squints") ? 1.15 : 1} cx={960} cy={580}>
        <Home />
        <TableTop x={960} y={800} w={700} />
        <LemonCake x={960} y={800} s={0.9} candles={5} lit={f < c("laugh") + 20} />
        <Person who="maya" x={560} y={1080} s={0.95} expr={f >= c("laugh") ? "happy" : f >= c("squints") ? "curious" : "happy"} look={[1, -0.1]} turn={0.4} headTilt={f >= c("squints") && f < c("laugh") ? -8 : 0} />
        <Kid x={1360} y={1080} s={0.95} expr={f >= c("laugh") ? "happy" : f >= c("moisturizer") ? "surprised" : "happy"} look={[-1, 0]} turn={-0.4} />
        <Dog x={1640} y={1080} s={0.62} expr="happy" wag={2} look={[-1, -0.3]} />
        {f >= c("moisturizer") && f < c("laugh") + 40 && <Bubble x={760} y={300} w={720} h={150} text="What moisturizer are you using?" start={c("moisturizer")} tail="left" size={44} />}
      </Stage>
      <Vignette strength={0.25} />
      <AbsoluteFill>
        <svg width={1920} height={1080}>
          <AgeBadge x={220} y={120} age={30} s={pop(f, 4)} />
        </svg>
      </AbsoluteFill>
      <BigText text="MAYA" x={560} y={300} appear={c("maya")} exit={c("moisturizer")} size={130} color={YELLOW} rot={-3} />
      <BigText text="LEMON CAKE SINCE AGE 9" x={1100} y={160} appear={c("bestFriend") + 30} exit={c("moisturizer")} size={80} />
      <Sfx name="text-pop" at={4} />
      <Sfx name="sparkle" at={c("maya")} vol={0.4} />
      <Sfx name="notify-pop" at={c("moisturizer")} vol={0.5} />
    </AbsoluteFill>
  );
};

export const F07Bar = () => {
  const { f, c } = useScene3("age35");
  return (
    <AbsoluteFill style={{ backgroundColor: "#2e2240" }}>
      <Stage s={f >= c("faceFake") ? 1.2 : 1} cx={1100} cy={560}>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#3a2a4a" />
        <Glow id="f07" x={960} y={200} r={700} color="#ff8a65" opacity={0.3} />
        <BarCounter y={760} />
        <Person who="bartender" x={700} y={1000} s={0.95} expr={f >= c("fake") ? "curious" : "neutral"} look={[1, 0]} turn={0.3} rightHand={[200, -440]} holding={<License x={240} y={-470} s={0.55} r={-6} />} />
        <Kid x={1350} y={1100} s={1.0} expr={f >= c("faceFake") ? "soft" : "neutral"} look={[-1, 0]} turn={-0.4} />
      </Stage>
      <AbsoluteFill>
        <svg width={1920} height={1080}>
          <AgeBadge x={220} y={120} age={35} s={pop(f, 4)} />
        </svg>
      </AbsoluteFill>
      <BigText text="FAKE?" x={700} y={260} appear={c("fake") + 6} exit={c("faceFake")} size={150} color="#ff6b6b" rot={-8} />
      <BigText text="THE FACE IS THE FAKE PART." x={960} y={980} appear={c("faceFake") + 6} size={86} color={YELLOW} />
      <Sfx name="text-pop" at={4} />
      <Sfx name="neon-hum" at={0} vol={0.15} dur={220} />
      <Sfx name="low-boom" at={c("fake") + 6} vol={0.4} />
    </AbsoluteFill>
  );
};

export const F08OldDog = () => {
  const { f, c } = useScene3("age37");
  const split = f >= c("still25");
  return (
    <AbsoluteFill style={{ backgroundColor: "#f2c48a" }}>
      <Stage s={split ? lerp(f, [c("still25"), c("price")], [1, 1.12], inOut) : 1} cx={960} cy={600}>
        <Room wall="#e8c08a" floor="#9a6a44" wainscot="#d9a674" />
        <Window x={300} y={150} w={380} h={330} sky="#ffe2a6" />
        {/* sunbeam */}
        <path d="M 300 480 L 680 480 L 1100 1100 L 500 1100 Z" fill="#fff3c4" opacity={0.45} />
        <Bed x={1450} y={900} s={0.95} color="#7fa6d6" />
        {f >= c("ramp") && <g transform={`translate(0 ${(1 - pop(f, c("ramp"))) * 60})`}><Ramp x={1040} y={900} s={1.1} /></g>}
        <Dog x={720} y={1060} s={0.85} expr="happy" grey={1} wag={0.5} headDown={0.55} />
        {f < c("ramp") + 20 && <text x={800} y={700 - ((f % 40) / 40) * 40} fontFamily="Inter Display" fontWeight={900} fontSize={60} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={1 - (f % 40) / 40}>z</text>}
        <Kid x={1200} y={1080} s={0.95} expr={split ? "sad" : "soft"} look={[-1, 0.4]} turn={-0.4} rightHand={f >= c("ramp") - 30 && f < c("ramp") + 10 ? [80, -300] : undefined} />
        {split && (
          <g>
            <AgeBadge x={1200} y={300} age={25} real={false} s={pop(f, c("still25"))} />
            <AgeBadge x={720} y={560} age={12} real={false} s={pop(f, c("oldMan"))} />
            {f >= c("oldMan") && <text x={720} y={660} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={36} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">(≈ 70 IN PEOPLE YEARS)</text>}
          </g>
        )}
      </Stage>
      <Vignette strength={0.25} />
      <AbsoluteFill>
        <svg width={1920} height={1080}>
          <AgeBadge x={220} y={120} age={37} s={pop(f, 4)} />
        </svg>
      </AbsoluteFill>
      <BigText text="A TINY RAMP." x={1250} y={170} appear={c("ramp") + 6} exit={c("still25")} size={110} color={YELLOW} />
      <Sfx name="text-pop" at={4} />
      <Sfx name="tail-thump" at={20} vol={0.35} />
      <Sfx name="knock" at={c("ramp") - 20} vol={0.35} />
      <Sfx name="knock" at={c("ramp") - 8} vol={0.35} />
      <Sfx name="spring" at={c("ramp")} vol={0.3} />
    </AbsoluteFill>
  );
};

export const F09Price = () => {
  const { f, c } = useScene3("price");
  return (
    <AbsoluteFill style={{ backgroundColor: "#141a33" }}>
      <Stage s={lerp(f, [0, c("fourteen")], [1, 1.35], inOut)} cx={960} cy={600}>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#141a33" />
        <Glow id="f09" x={960} y={560} r={420} color="#7fc4ec" opacity={0.25} />
        <Kid x={960} y={1060} s={1.0} expr="sad" look={[0, 0.3]} />
        {f >= c("everyone") &&
          [300, 560, 1360, 1620].map((x, i) => (
            <g key={x} opacity={fadeIn(f, c("everyone") + i * 6) * 0.55}>
              <Person who={(["mayaOld", "patel", "rosa", "traveller"] as const)[i]} x={x} y={1060} s={0.75} expr="soft" look={[x < 960 ? 1 : -1, 0]} />
            </g>
          ))}
      </Stage>
      <Vignette strength={0.6} color="0,0,0" />
      <BigText text="THE PRICE." x={960} y={170} appear={10} exit={c("everyone")} size={140} color={YELLOW} />
      <BigText text="PAID BY EVERYONE ELSE." x={960} y={170} appear={c("everyone") + 4} size={100} />
      <Sfx name="low-boom" at={10} vol={0.4} />
    </AbsoluteFill>
  );
};

export const F10LastNight = () => {
  const { f, c } = useScene3("fourteen");
  const empty = f >= c("tiny") + 40;
  return (
    <AbsoluteFill style={{ backgroundColor: "#2a2440" }}>
      <Stage s={lerp(f, [0, c("age40")], [1, 1.12], inOut)} cx={900} cy={640}>
        <Room wall="#3b3358" floor="#3a2a2a" wainscot="#2e2846" />
        <Glow id="f10" x={500} y={520} r={600} color="#ffb347" opacity={0.45} />
        <rect x={420} y={480} width={40} height={340} fill="#6b4226" stroke={INK} strokeWidth={5} />
        <path d="M 340 480 L 540 480 L 500 380 L 380 380 Z" fill="#ffe2a6" stroke={INK} strokeWidth={5} />
        <Bed x={1450} y={900} s={0.95} color="#5a6f96" />
        <Ramp x={1040} y={900} s={1.1} />
        {!empty && (
          <g opacity={1 - fadeIn(f, c("tiny") + 20, 20)}>
            <Kid x={820} y={1080} s={0.95} pose="sit" expr="soft" look={[0.5, 0.6]} turn={0.2} />
            <Dog x={1040} y={1090} s={0.8} expr="happy" grey={1} wag={0} headDown={0.9} />
          </g>
        )}
        {f >= c("lastNight") && f < c("tiny") + 30 && <Heart x={930} y={700} start={c("lastNight") + 20} s={0.8} />}
      </Stage>
      <Vignette strength={0.5} />
      <BigText text="14 YEARS." x={960} y={170} appear={4} exit={c("lastNight")} size={140} color={YELLOW} />
      <BigText text="14 GOOD ONES." x={960} y={170} appear={c("fourteen") + 40} exit={c("lastNight")} size={100} />
      <Sfx name="tail-thump" at={c("lastNight") + 10} vol={0.3} />
    </AbsoluteFill>
  );
};

export const F11Age40 = () => {
  const { f, c } = useScene3("age40");
  const check = f >= c("checkYours");
  return (
    <AbsoluteFill style={{ backgroundColor: "#cfe8f2" }}>
      <Stage s={check ? 1.15 : 1} cx={check ? 1200 : 760} cy={560}>
        <Room wall="#cfe8f2" floor="#9fb0c2" wainscot="#b5d5e2" />
        <rect x={500} y={200} width={500} height={420} rx={30} fill="#eaf6fb" stroke={INK} strokeWidth={8} />
        <rect x={1100} y={200} width={500} height={420} rx={30} fill="#eaf6fb" stroke={INK} strokeWidth={8} />
        <Person who="maya40" x={750} y={1060} s={0.95} expr={f >= c("scream") ? "surprised" : "curious"} look={[0, -0.6]} rightHand={[60, -720]} />
        <Kid x={1350} y={1060} s={0.95} expr={f >= c("guilty") ? "sad" : check ? "curious" : "neutral"} look={check ? [0, -0.6] : [-1, 0]} rightHand={check ? [40, -720] : undefined} />
        {f >= c("scream") && f < c("checkYours") && (
          <g stroke={INK} strokeWidth={6} strokeLinecap="round">
            <path d="M 600 340 l -50 -30 M 600 380 l -60 0 M 600 420 l -50 30" />
          </g>
        )}
      </Stage>
      <AbsoluteFill>
        <svg width={1920} height={1080}>
          <AgeBadge x={220} y={120} age={40} s={pop(f, 4)} />
        </svg>
      </AbsoluteFill>
      <BigText text="1 GREY HAIR!!" x={760} y={170} appear={c("scream")} exit={c("checkYours")} size={120} color="#ff6b6b" rot={-4} shake />
      <BigText text="…NOTHING." x={1350} y={170} appear={c("checkYours") + 20} exit={c("guilty")} size={110} />
      <BigText text="GUILTY." x={1350} y={170} appear={c("guilty") + 4} size={120} color={YELLOW} />
      <Sfx name="text-pop" at={4} />
      <Sfx name="boing" at={c("scream")} vol={0.5} />
      <Sfx name="empty-tick" at={c("checkYours") + 20} vol={0.5} />
    </AbsoluteFill>
  );
};

export const _actAUnused = { Gerald, PhoneProp };

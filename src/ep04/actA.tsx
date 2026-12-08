import { AbsoluteFill, interpolate } from "remotion";
import { Person } from "../characters/Person";
import { Dog } from "../demo/Dog";
import { INK, Kid } from "../demo/Kid";
import { BigText, Bubble, Glow, Stage, Vignette, YELLOW, clamp, inOut, lerp, pop } from "../full/kit";
import { Bed } from "../full/props";
import { Cross, Outdoors, Room, Sfx, Window } from "../full/scene-kit";
import { Chatter, Ripples, Thought, fadeIn, useScene4 } from "./kit4";
import { Bath, BusInside, BusSeat, CafeCounter, CerealBowl, Cup, Desk, Digital, Lamp, Leash, Lockers, Table, TestPaper, WallClock } from "./props4";

// EPISODE 4 — ACT A: the cold open (11:58 PM), midnight, the rules, hours 1–12.

const Dark: React.FC<{ c?: string }> = ({ c = "#120e20" }) => <rect x={-400} y={-400} width={2800} height={1900} fill={c} />;

/** Night street used for the cold open and the twist. */
export const NightStreet: React.FC<{ lit?: boolean }> = ({ lit = true }) => (
  <g>
    <Outdoors top="#0b0a1e" bottom="#2a2050" ground="#1f1b2e" groundY={860} skyline="#141228" lit={0.6} />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
      <circle key={i} cx={(i * 337) % 1900} cy={60 + ((i * 131) % 260)} r={3 + (i % 3)} fill="#fff" opacity={0.7} />
    ))}
    <Lamp x={1500} y={880} on={lit} />
    <Glow id="ns-lamp" x={1500} y={880} r={420} color="#ffe9a8" opacity={0.25} />
  </g>
);

export const F01Hook = () => {
  const { f, c } = useScene4("hook");
  const push = lerp(f, [0, c("earlier")], [1, 1.2], inOut);
  const hand = lerp(f, [c("niceMeet") - 10, c("niceMeet") + 6], [0, 1]);
  const red = f >= c("giveBack") - 4;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0a1e" }}>
      <Stage s={push} cx={960} cy={620}>
        <NightStreet />
        <Kid x={620} y={1060} s={0.85} expr={f >= c("giveBack") ? "surprised" : "curious"} look={[1, -0.1]} turn={0.4} />
        <Person who="greyCoat" x={1250} y={1060} s={0.85} flip expr={f >= c("niceMeet") ? "happy" : "neutral"} look={[-1, 0]} turn={-0.3} rightHand={[118 + hand * 150, -330 - hand * 30]} />
        <Ripples x={620} y={-575 * 0.85 + 1060} start={c("inHead")} color={red ? "#ff3b3b" : "#b79cff"} />
        {red && <rect x={-400} y={-400} width={2800} height={1900} fill="#ff1e1e" opacity={0.12 + Math.sin(f / 4) * 0.05} />}
      </Stage>
      <Stage>
        <Bubble x={760} y={230} w={500} h={110} text="Nice to meet you." start={c("niceMeet")} tail="right" size={44} />
        <Thought x={1420} y={170} w={620} h={180} text={"Please.\nGive it back."} start={c("giveBack")} tone="red" from={[1310, 330]} size={54} shake />
        {f >= c("clock58") && f < c("niceMeet") && <Digital x={960} y={240} s={0.7} text="11:58" />}
      </Stage>
      <Vignette strength={0.6} />
      <BigText text="YOU HEAR EVERY THOUGHT." x={960} y={920} appear={6} exit={c("clock58")} size={92} color={YELLOW} rot={-2} />
      <BigText text="2 MINUTES LEFT" x={960} y={920} appear={c("clock58")} exit={c("niceMeet")} size={100} color="#ff5a5a" shake />
      <Sfx name="city-wind" at={0} vol={0.25} />
      <Sfx name="tick-tock" at={c("clock58")} vol={0.5} dur={c("earlier") - c("clock58")} loop />
      <Sfx name="whoosh" at={c("niceMeet") - 8} vol={0.35} />
      <Sfx name="riser" at={c("giveBack") - 40} vol={0.3} />
      <Sfx name="low-boom" at={c("giveBack")} vol={0.8} />
    </AbsoluteFill>
  );
};

export const F02Wake = () => {
  const { f, c } = useScene4("earlier");
  const card = f < c("wakeUp");
  return (
    <AbsoluteFill style={{ backgroundColor: "#1b2350" }}>
      {card ? (
        <Stage>
          <Dark />
          <WallClock x={960} y={500} s={1.6} h={lerp(f, [0, c("wakeUp") - 10], [23.97, 0], inOut)} m={lerp(f, [0, c("wakeUp") - 10], [58 + 1440, 0], inOut)} tick={false} />
        </Stage>
      ) : (
        <Stage s={lerp(f, [c("wakeUp"), c("title")], [1, 1.2], inOut)} cx={900} cy={640}>
          <Room wall="#2e3a6e" floor="#3a2a2a" wainscot="#27325e" />
          <Window x={1450} y={150} w={360} h={300} sky="#0f1540">
            <circle cx={1700} cy={230} r={40} fill="#fff3c4" />
          </Window>
          <Glow id="wk" x={760} y={600} r={600} color="#7f9cff" opacity={0.25} />
          <Bed x={760} y={1000} s={1.25} color="#4f7fbf" />
          <Kid x={600} y={1000} s={0.75} pose="sit" expr={f >= c("itsBiscuit") ? "surprised" : "curious"} look={[1, 0]} turn={0.4} />
          <Dog x={1120} y={850} s={0.6} flip expr="excited" look={[-1, -0.2]} wag={f >= c("food") ? 3 : 1} />
          <Ripples x={600} y={570} start={c("food")} color={YELLOW} s={0.8} />
        </Stage>
      )}
      <Stage>
        <Thought x={1120} y={260} w={760} h={230} text={"Food. Food. Is that food?\nI love you. Food."} start={c("food")} tone="dog" from={[1130, 450]} size={50} />
      </Stage>
      <Vignette strength={0.5} />
      <BigText text="MIDNIGHT" x={960} y={170} appear={2} exit={c("wakeUp")} size={140} color={YELLOW} />
      <BigText text="24 HOURS EARLIER" x={960} y={900} appear={20} exit={c("wakeUp")} size={110} />
      <BigText text="…NOBODY IS." x={960} y={950} appear={c("wakeUp") + 70} exit={c("food")} size={100} />
      <Sfx name="whoosh" at={0} vol={0.5} />
      <Sfx name="tick-tock" at={0} vol={0.4} dur={c("wakeUp")} />
      <Sfx name="sparkle" at={c("food")} vol={0.35} />
      <Sfx name="tail-thump" at={c("food") + 20} vol={0.4} />
    </AbsoluteFill>
  );
};

export const F03Rules = () => {
  const { f, c } = useScene4("title");
  const rules = f >= c("howWorks");
  const R = 380;
  return (
    <AbsoluteFill style={{ backgroundColor: "#1b1630" }}>
      {!rules ? (
        <Stage s={lerp(f, [0, c("howWorks")], [1, 1.1], inOut)}>
          <Dark c="#1b1630" />
          <Glow id="t1" x={960} y={620} r={560} color="#b79cff" opacity={0.3} />
          <Kid x={960} y={1120} s={0.9} expr="surprised" look={[0, -0.6]} />
          <Chatter words={["…food?", "is it Friday", "so tired", "I love you", "did I lock it", "nice shoes", "…hmm"]} start={0} rate={5} y0={300} y1={760} seed={3} />
        </Stage>
      ) : (
        <Stage s={lerp(f, [c("howWorks"), c("youHope")], [1, 1.08], inOut)}>
          <Outdoors top="#9fd6f0" bottom="#d6eefa" ground="#7fb069" groundY={860} />
          <ellipse cx={960} cy={900} rx={R * 2 * pop(f, c("tenSteps"), 14)} ry={R * 0.55 * pop(f, c("tenSteps"), 14)} fill="#b79cff" opacity={0.25} stroke="#7a5ca8" strokeWidth={8} strokeDasharray="30 20" />
          <Kid x={960} y={960} s={0.62} expr={f >= c("youHope") ? "surprised" : "curious"} look={[0, 0]} />
          <Person who="barista" x={430} y={980} s={0.55} expr="neutral" />
          <Person who="patel" x={1490} y={980} s={0.55} flip expr="neutral" />
          <g opacity={0.45}>
            <Person who="traveller" x={120} y={900} s={0.4} />
            <Person who="nurse" x={1820} y={900} s={0.4} flip />
          </g>
          <Thought x={430} y={330} w={360} h={130} text="…is it Friday?" start={c("tenSteps") + 20} tone="kind" from={[430, 560]} size={38} type={false} />
          <Thought x={1490} y={330} w={360} h={130} text="…nice shoes." start={c("tenSteps") + 32} tone="kind" from={[1490, 560]} size={38} type={false} />
          {f >= c("tenSteps") && (
            <text x={960 + R * 2 - 160} y={1000} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={54} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">
              10 STEPS
            </text>
          )}
          <Ripples x={960} y={600} start={c("whisper")} s={0.8} />
          {f >= c("endsMid") && <WallClock x={960} y={230} s={0.9} h={0} m={0} tick={false} />}
        </Stage>
      )}
      <Vignette strength={0.45} />
      <BigText text="WHAT IF YOU COULD HEAR" x={960} y={150} appear={2} exit={c("howWorks")} size={92} />
      <BigText text="EVERYONE'S THOUGHTS…" x={960} y={280} appear={30} exit={c("howWorks")} size={110} color={YELLOW} rot={-2} />
      <BigText text="FOR 24 HOURS?" x={960} y={960} appear={c("title") + 75} exit={c("howWorks")} size={130} color="#ff5a5a" rot={2} />
      <BigText text="CAN'T TURN IT OFF" x={960} y={140} appear={c("cantOff")} exit={c("endsMid")} size={96} color="#ff5a5a" />
      <BigText text="ENDS AT MIDNIGHT…" x={960} y={440} appear={c("endsMid") + 10} exit={c("youHope")} size={90} color={YELLOW} />
      <BigText text="…YOU HOPE." x={960} y={440} appear={c("youHope")} size={110} color="#ff5a5a" rot={-3} />
      <Sfx name="riser" at={0} vol={0.3} />
      <Sfx name="low-boom" at={c("title") + 75} vol={0.7} />
      <Sfx name="whoosh" at={c("howWorks")} vol={0.4} />
      <Sfx name="sparkle" at={c("tenSteps")} vol={0.3} />
      <Sfx name="snooze-click" at={c("cantOff")} vol={0.5} />
      <Sfx name="tick-tock" at={c("endsMid")} vol={0.4} dur={60} />
      <Sfx name="low-boom" at={c("youHope")} vol={0.55} />
    </AbsoluteFill>
  );
};

export const F04Hour1 = () => {
  const { f, c } = useScene4("hour1");
  const fact = f >= c("dog89");
  const bath = f >= c("bath");
  const chips = ["SIT", "WALK", "TREAT", "NO", "BALL", "BISCUIT", "BATH", "STAY", "PARK", "DINNER", "GOOD BOY", "VET"];
  return (
    <AbsoluteFill style={{ backgroundColor: "#ffe2b8" }}>
      {!fact ? (
        <Stage s={lerp(f, [0, c("dog89")], [1, 1.12], inOut)} cx={960} cy={640}>
          <Room wall="#ffe2b8" floor="#9a6a44" wainscot="#f2c48a" />
          <Window x={1450} y={150} w={360} h={300} sky="#ffcf8a" />
          <Kid x={600} y={1060} s={0.9} expr={bath ? "happy" : "curious"} look={[1, 0.2]} turn={0.4} rightHand={f >= c("walk") && !bath ? [170, -470] : undefined} holding={f >= c("walk") && !bath ? <Leash x={170} y={-470} s={0.8} /> : undefined} />
          {bath && <Bath x={1500} y={1060} s={0.75} />}
          <g transform={`translate(0 ${f >= c("walkWalk") && !bath ? -Math.abs(Math.sin(f / 4)) * 60 : 0})`}>
            <Dog
              x={bath ? lerp(f, [c("silence"), c("notHere")], [1180, 1700]) : 1180}
              y={1060}
              s={bath ? lerp(f, [c("silence"), c("notHere")], [0.62, 0.4]) : 0.62}
              flip={!bath}
              expr={bath ? "meh" : f >= c("walkWalk") ? "excited" : "happy"}
              look={[-1, -0.2]}
              wag={bath ? 0 : f >= c("walkWalk") ? 4 : 1}
            />
          </g>
        </Stage>
      ) : (
        <Stage>
          <Dark c="#fff1d6" />
          <Dog x={960} y={1080} s={0.5} expr="neutral" look={[0, -0.5]} wag={1} />
          {chips.map((w, i) => {
            const a = (i / chips.length) * Math.PI * 2;
            const p = pop(f, c("dog89") + 6 + i * 3);
            const x = 960 + Math.cos(a) * 700;
            const y = 420 + Math.sin(a) * 280;
            return (
              <g key={w} transform={`translate(${x} ${y}) scale(${p})`}>
                <rect x={-w.length * 17 - 24} y={-38} width={w.length * 34 + 48} height={72} rx={36} fill="#fff" stroke={INK} strokeWidth={6} />
                <text y={16} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={42} fill={INK}>{w}</text>
                {f >= c("ignores") && i % 4 !== 1 && i !== 5 && <Cross x={0} y={0} r={36} p={pop(f, c("ignores") + i * 2)} />}
              </g>
            );
          })}
        </Stage>
      )}
      <Stage>
        {!fact && <Bubble x={560} y={260} w={260} h={110} text={bath ? "Bath?" : "Walk?"} start={bath ? c("bath") : c("walk")} tail="left" size={52} />}
        {!fact && !bath && <Thought x={1240} y={300} w={720} h={200} text="WALK! WALK! BEST DAY! WALK!" start={c("walkWalk")} tone="dog" from={[1180, 640]} size={52} shake />}
        {!fact && bath && <Thought x={1450} y={420} w={440} h={140} text="I am not here." start={c("notHere")} tone="dog" from={[1650, 820]} size={42} />}
      </Stage>
      <Vignette strength={0.3} />
      <BigText text="89 WORDS" x={960} y={480} appear={c("dog89") + 10} size={170} color={YELLOW} rot={-3} />
      <Sfx name="jingle" at={c("walk")} vol={0.4} />
      <Sfx name="bark" at={c("walkWalk") + 4} vol={0.5} />
      <Sfx name="spring" at={c("walkWalk") + 10} vol={0.35} />
      <Sfx name="dog-whine" at={c("bath") + 20} vol={0.35} />
      <Sfx name="footstep" at={c("silence") + 10} vol={0.3} />
      <Sfx name="pen-scratch" at={c("dog89") + 6} vol={0.25} />
      <Sfx name="boing" at={c("ignores") + 4} vol={0.4} />
    </AbsoluteFill>
  );
};

export const F05Hour3 = () => {
  const { f, c } = useScene4("hour3");
  const sad = f >= c("inside");
  return (
    <AbsoluteFill style={{ backgroundColor: "#f6d9a8" }}>
      <Stage s={lerp(f, [0, c("cereal")], [1, 1.25], inOut)} cx={960} cy={600}>
        <Room wall={sad ? "#c9b49a" : "#f6d9a8"} floor="#8a6a4a" wainscot={sad ? "#b39d84" : "#e8c48a"} />
        <Window x={140} y={150} w={340} h={300} sky="#bfe3f4" />
        <g transform="translate(1560 260)">
          <rect x={-110} y={-130} width={220} height={260} rx={10} fill="#8a5a3a" stroke={INK} strokeWidth={6} />
          <rect x={-90} y={-110} width={180} height={220} fill="#e3ecf7" />
          <g transform="translate(0 110) scale(0.26)">
            <Person who="grandpa" x={0} y={0} expr="soft" />
          </g>
          {f >= c("talkingAbout") && <rect x={-120} y={-140} width={240} height={280} rx={14} fill="none" stroke={YELLOW} strokeWidth={10} opacity={0.6 + Math.sin(f / 5) * 0.4} />}
        </g>
        <Person who="mom" x={1240} y={1060} s={0.92} flip expr={sad && f >= c("cantDo") ? "sad" : "happy"} look={[-1, 0]} turn={-0.3} />
        <Kid x={680} y={1060} s={0.85} expr={f >= c("cereal") ? "sad" : f >= c("cantDo") ? "surprised" : "happy"} look={[1, 0]} turn={0.4} />
        <Table x={960} y={780} w={900} />
        <CerealBowl x={760} y={780} />
        <Cup x={1160} y={780} s={0.6} />
        <Ripples x={680} y={570} start={c("inside")} color="#7fa8d9" s={0.7} />
      </Stage>
      <Stage>
        {f < c("cantDo") && <Bubble x={1300} y={200} w={600} h={110} text="Sleep okay, sweetheart?" start={c("sleepOk")} tail="right" size={44} />}
        <Thought x={1180} y={290} w={900} h={250} text={"I can't do this anymore.\nHe doesn't even know me.\nDoes Dad even know I visit?"} start={c("cantDo")} end={c("cereal")} tone="sad" from={[1240, 650]} size={46} />
      </Stage>
      <Vignette strength={sad ? 0.5 : 0.3} />
      <Sfx name="bowl-clink" at={c("hour3") + 10} vol={0.4} />
      <Sfx name="mug-clink" at={c("sleepOk") + 30} vol={0.3} />
      <Sfx name="low-boom" at={c("inside")} vol={0.35} />
      <Sfx name="bowl-clink" at={c("cereal") + 15} vol={0.3} />
    </AbsoluteFill>
  );
};

export const F06Hour7 = () => {
  const { f, c } = useScene4("hour7");
  const fact = f >= c("th6000") && f < c("thirdStop");
  const pain = f >= c("thirdStop");
  const shake = pain ? Math.sin(f * 1.7) * 6 : 0;
  const riders: [Parameters<typeof Person>[0]["who"], number, number, boolean][] = [
    ["patel", 260, 0.62, false],
    ["nurse", 520, 0.6, true],
    ["traveller", 1340, 0.62, false],
    ["barista", 1620, 0.6, true],
    ["rosa", 1840, 0.6, true],
    ["bartender", 60, 0.6, false],
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: "#cfd6dd" }}>
      {!fact ? (
        <Stage s={lerp(f, [0, c("th6000")], [1, 1.15], inOut) + (pain ? 0.25 : 0)} cx={960 + shake} cy={620}>
          <BusInside />
          {riders.map(([w, x, s, fl], i) => (
            <Person key={i} who={w} x={x} y={1080} s={s} flip={fl} expr={i === 2 && f >= c("staring") ? "surprised" : "neutral"} look={[fl ? -1 : 1, 0]} blinkSeed={i * 13} />
          ))}
          <BusSeat x={960} y={1080} s={0.9} />
          <Kid x={960} y={1080} s={0.62} pose="sit" expr={pain ? "sad" : f >= c("yesYou") ? "surprised" : "curious"} look={f >= c("staring") ? [1, 0] : [0, -0.3]} leftHand={pain ? [-140, -580] : undefined} rightHand={pain ? [140, -580] : undefined} />
          {pain && <rect x={-400} y={-400} width={2800} height={1900} fill="#ff1e1e" opacity={0.1 + Math.abs(Math.sin(f / 6)) * 0.12} />}
        </Stage>
      ) : (
        <Stage>
          <Dark c="#1b1630" />
          <Chatter words={["stove?", "rent", "pizza", "is it 5 yet", "she hates me", "cute dog", "I'm late", "lol", "hmm", "why", "bus smells"]} start={c("th6000")} rate={2} seed={7} y0={100} y1={1000} />
        </Stage>
      )}
      <Stage>
        {!fact && !pain && <Chatter words={["…", "late again", "tired", "lunch?", "ugh", "Monday"]} start={c("forty")} rate={4} seed={2} y0={140} y1={520} size={30} />}
        {!fact && (
          <>
            <Thought x={360} y={260} w={560} h={130} text="Did I leave the stove on?" start={c("stove")} end={c("th6000")} tone="kind" size={36} type={false} />
            <Thought x={1460} y={210} w={640} h={130} text="I should've said something smarter." start={c("smarter")} end={c("th6000")} tone="kind" size={34} type={false} />
            <Thought x={1220} y={440} w={560} h={130} text="Is that kid staring at me?" start={c("staring")} end={c("th6000")} tone="kind" from={[1340, 640]} size={36} type={false} />
          </>
        )}
      </Stage>
      <Vignette strength={pain ? 0.6 : 0.35} />
      <BigText text="40 PEOPLE. 40 VOICES." x={960} y={950} appear={c("forty")} exit={c("stove")} size={96} color={YELLOW} />
      <BigText text="YES. YOU ARE." x={960} y={950} appear={c("yesYou")} exit={c("th6000")} size={100} />
      <BigText text="~6,000 THOUGHTS" x={960} y={470} appear={c("th6000") + 6} exit={c("thirdStop")} size={150} color={YELLOW} rot={-2} />
      <BigText text="…A DAY. EACH." x={960} y={640} appear={c("th6000") + 50} exit={c("thirdStop")} size={90} />
      <Sfx name="bus-idle" at={0} vol={0.35} dur={c("th6000")} />
      <Sfx name="static" at={c("forty")} vol={0.12} dur={c("stove") - c("forty")} />
      <Sfx name="text-pop" at={c("stove")} vol={0.35} />
      <Sfx name="text-pop" at={c("smarter")} vol={0.35} />
      <Sfx name="text-pop" at={c("staring")} vol={0.35} />
      <Sfx name="static" at={c("th6000")} vol={0.18} dur={c("thirdStop") - c("th6000")} />
      <Sfx name="low-boom" at={c("thirdStop")} vol={0.5} />
    </AbsoluteFill>
  );
};

export const F07Hour8 = () => {
  const { f, c } = useScene4("hour8");
  const most = f >= c("mostThem");
  return (
    <AbsoluteFill style={{ backgroundColor: "#e9c9a0" }}>
      <Stage s={lerp(f, [0, c("lesson")], [1, 1.15], inOut)} cx={960} cy={600}>
        <CafeCounter y={700} />
        <Person who="barista" x={1100} y={720} s={0.85} flip expr={f >= c("extraShot") ? "soft" : "neutral"} look={[-1, 0.2]} />
        <Kid x={620} y={1080} s={0.82} expr={f >= c("lesson") ? "happy" : "neutral"} look={[1, -0.2]} turn={0.3} />
        <Cup x={900} y={700} s={0.8} star={f >= c("extraShot") + 30} />
        {most && (
          <g opacity={fadeIn(f, c("mostThem"), 10)}>
            <Window x={1460} y={180} w={380} h={320} sky="#bfe3f4">
              <g transform="translate(1650 760) scale(0.55)">
                <Person who="greyCoat" x={0} y={0} expr="neutral" look={[-1, 0]} />
              </g>
            </Window>
          </g>
        )}
      </Stage>
      <Stage>
        <Thought x={1560} y={330} w={620} h={200} text={"They look tired.\nExtra shot. On the house."} start={c("extraShot")} end={c("mostThem")} tone="kind" from={[1180, 300]} size={42} />
      </Stage>
      <Vignette strength={most ? 0.55 : 0.3} />
      <BigText text="KINDER ON THE INSIDE" x={960} y={950} appear={c("lesson") + 20} exit={c("mostThem")} size={88} color={YELLOW} />
      <BigText text="MOST OF THEM." x={960} y={950} appear={c("mostThem")} size={100} color="#ff5a5a" />
      <Sfx name="coffee-pour" at={c("hour8") + 10} vol={0.4} />
      <Sfx name="sparkle" at={c("extraShot")} vol={0.3} />
      <Sfx name="mug-clink" at={c("extraShot") + 30} vol={0.35} />
      <Sfx name="low-boom" at={c("mostThem")} vol={0.5} />
    </AbsoluteFill>
  );
};

export const F08Hour9 = () => {
  const { f, c } = useScene4("hour9");
  const close = f >= c("pen");
  return (
    <AbsoluteFill style={{ backgroundColor: "#f2ead8" }}>
      {!close ? (
        <Stage s={lerp(f, [0, c("pen")], [1, 1.15], inOut)} cx={960} cy={620}>
          <Room wall="#d8e6d2" floor="#b9a78a" />
          <rect x={460} y={120} width={1000} height={360} rx={14} fill="#2f4a3a" stroke={INK} strokeWidth={8} />
          <text x={960} y={320} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={80} fill="#f4f1ea">FINAL TEST</text>
          <Kid x={620} y={1000} s={0.72} pose="sit" expr="curious" look={[1, 0]} turn={0.3} />
          <Desk x={620} y={1190} s={0.8} />
          <Person who="traveller" x={1300} y={1000} s={0.72} pose="sit" flip expr="happy" look={[0, 0.5]} />
          <Desk x={1300} y={1190} s={0.8} />
        </Stage>
      ) : (
        <Stage s={lerp(f, [c("pen"), c("ownAnswer")], [1, 1.1], inOut)}>
          <Dark c="#c99a6a" />
          <TestPaper x={960} y={560} s={1.2} circled={f >= c("ownAnswer") ? "A" : null} pen={f >= c("ownAnswer") ? 0 : lerp(f, [c("pen"), c("wouldYou")], [0.2, 1])} />
          {f >= c("ownAnswer") + 60 && <Cross x={1260} y={360} r={60} p={pop(f, c("ownAnswer") + 60)} />}
        </Stage>
      )}
      <Stage>
        {!close && <Thought x={1300} y={260} w={640} h={180} text={"Question four is B.\nDefinitely B."} start={c("q4")} tone="kind" from={[1300, 470]} size={48} />}
      </Stage>
      <Vignette strength={0.35} />
      <BigText text="WOULD YOU?" x={960} y={950} appear={c("wouldYou")} exit={c("ownAnswer")} size={140} color={YELLOW} rot={-3} />
      <BigText text="WRONG. BUT YOURS." x={960} y={950} appear={c("ownAnswer") + 60} size={96} />
      <Sfx name="tick-tock" at={0} vol={0.3} dur={c("pen")} />
      <Sfx name="text-pop" at={c("q4")} vol={0.4} />
      <Sfx name="low-boom" at={c("wouldYou")} vol={0.5} />
      <Sfx name="pen-scratch" at={c("ownAnswer") + 10} vol={0.5} />
    </AbsoluteFill>
  );
};

export const F09Hour10 = () => {
  const { f, c } = useScene4("hour10");
  const cx = lerp(f, [c("crush"), c("nuggets")], [1900, 1250], inOut);
  const zoom = f >= c("brace") && f < c("relief") ? lerp(f, [c("brace"), c("nuggets")], [1.1, 1.45], inOut) : lerp(f, [0, c("brace")], [1, 1.1], inOut);
  const beat = f >= c("crush") && f < c("nuggets") ? Math.abs(Math.sin(f / 5)) : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#efe6d2" }}>
      <Stage s={zoom} cx={f >= c("brace") ? 1000 : 960} cy={560}>
        <Lockers />
        <Kid x={700} y={1060} s={0.85} expr={f >= c("relief") ? "happy" : f >= c("brace") ? "surprised" : "soft"} look={[1, 0]} turn={0.4} />
        <Person who="crush" x={cx} y={1060} s={0.85} flip pose={f < c("nuggets") ? "walk" : "stand"} expr="neutral" look={[-1, -0.3]} />
        {beat > 0 && (
          <g transform={`translate(700 700) scale(${0.7 + beat * 0.3})`}>
            <path d="M 0 30 C -60 -10, -40 -60, 0 -30 C 40 -60, 60 -10, 0 30 Z" fill="#ff4f6d" stroke={INK} strokeWidth={6} />
          </g>
        )}
      </Stage>
      <Stage>
        <Thought x={1220} y={250} w={780} h={200} text={"…I wonder if the cafeteria\nhas nuggets today."} start={c("nuggets")} tone="gold" from={[1250, 420]} size={46} />
      </Stage>
      <Vignette strength={0.35} />
      <BigText text="THE CRUSH." x={960} y={950} appear={c("crush")} exit={c("brace")} size={110} color="#ff7aa2" />
      <BigText text="…NUGGETS." x={960} y={950} appear={c("wholeThought")} size={120} color={YELLOW} rot={-3} />
      <Sfx name="footstep" at={c("crush")} vol={0.25} />
      <Sfx name="tick-tock" at={c("crush") + 10} vol={0.3} dur={c("nuggets") - c("crush")} rate={1.6} />
      <Sfx name="riser" at={c("brace") - 10} vol={0.35} />
      <Sfx name="boing" at={c("nuggets") + 6} vol={0.45} />
    </AbsoluteFill>
  );
};

export const F10Hour12 = () => {
  const { f, c } = useScene4("hour12");
  return (
    <AbsoluteFill style={{ backgroundColor: "#f6e8c8" }}>
      <Stage s={lerp(f, [0, c("hour14")], [1, 1.2], inOut)} cx={960} cy={620}>
        <Room wall="#cfe3c8" floor="#b9a78a" wainscot="#bfd6b6" />
        <Kid x={640} y={1060} s={0.85} expr={f >= c("cantAsk") ? "soft" : f >= c("tellWhat") ? "curious" : "happy"} look={[1, 0]} turn={0.4} />
        <Person who="maya" x={1280} y={1060} s={0.88} flip expr={f >= c("tellThem") ? "surprised" : "happy"} look={[-1, 0]} turn={-0.3} />
        <Table x={960} y={800} w={1000} color="#d98a5a" />
        <CerealBowl x={1180} y={800} s={0.8} />
        <Cup x={760} y={800} s={0.6} />
        {f >= c("cantAsk") && (
          <path d={`M 600 ${1060 - 575 * 0.85 + 84 * 0.85} h 80`} stroke={INK} strokeWidth={10} strokeLinecap="round" />
        )}
      </Stage>
      <Stage>
        {f < c("tellThem") && <Bubble x={1340} y={200} w={340} h={110} text="HA HA HA!" start={c("laughs")} tail="right" size={50} />}
        <Thought x={1240} y={300} w={760} h={220} text={"I have to tell them. Tonight.\nDon't say anything.\nDon't say anything."} start={c("tellThem")} tone="kind" from={[1290, 470]} size={44} />
      </Stage>
      <Vignette strength={0.35} />
      <BigText text="TELL YOU WHAT?" x={960} y={950} appear={c("tellWhat")} exit={c("hour14")} size={110} color={YELLOW} rot={-2} />
      <Sfx name="bowl-clink" at={6} vol={0.3} />
      <Sfx name="text-pop" at={c("tellThem")} vol={0.4} />
      <Sfx name="low-boom" at={c("tellWhat")} vol={0.4} />
    </AbsoluteFill>
  );
};

export { fadeIn, interpolate, clamp };

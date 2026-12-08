import { AbsoluteFill } from "remotion";
import { Person, type PersonName } from "../characters/Person";
import { Dog } from "../demo/Dog";
import { INK, Kid } from "../demo/Kid";
import { BigText, Bubble, Glow, Heart, Stage, Vignette, YELLOW, inOut, lerp, pop } from "../full/kit";
import { PhoneProp } from "../full/props";
import { Cross, Outdoors, Room, Sfx, Window } from "../full/scene-kit";
import { Armchair } from "../ep03/props3";
import { NightStreet } from "./actA";
import { Chatter, Ripples, Thought, fadeIn, fadeOut, useScene4 } from "./kit4";
import { Balloon, Banner, Booth, Brain, BusInside, CafeCounter, Digital, Door, Fedora, FoodTruck, Lockers, Mall, Tree } from "./props4";

// EPISODE 4 — ACT B: the silent man, Grandpa, the mall, the chase, the party, the twist, the choice.

const Dark: React.FC<{ c?: string }> = ({ c = "#120e20" }) => <rect x={-400} y={-400} width={2800} height={1900} fill={c} />;

/** A small framed panel (for triptychs). Children are drawn in 1920×1080 space and scaled in. */
const Panel: React.FC<{ x: number; y: number; w: number; h: number; p: number; id: string; children: React.ReactNode; r?: number }> = ({ x, y, w, h, p, id, children, r = 0 }) => {
  if (p <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${p})`}>
      <defs>
        <clipPath id={id}>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} />
        </clipPath>
      </defs>
      <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} rx={18} fill="rgba(0,0,0,0.35)" />
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${-w / 2} ${-h / 2}) scale(${w / 1920})`}>{children}</g>
      </g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="none" stroke="#fff" strokeWidth={10} />
    </g>
  );
};

export const F11Hour14 = () => {
  const { f, c } = useScene4("hour14");
  const crowd = f >= c("storm");
  const fact = f >= c("innerVoice") && f < c("door");
  const door = f >= c("door");
  return (
    <AbsoluteFill style={{ backgroundColor: "#1b1630" }}>
      {!crowd && (
        <Stage>
          <Dark c="#1b1630" />
          <Panel id="p1" x={360} y={560} w={560} h={360} p={pop(f, c("onBus"))} r={-3}>
            <BusInside dark />
            <Person who="greyCoat" x={1200} y={1080} s={0.8} flip expr="neutral" />
          </Panel>
          <Panel id="p2" x={960} y={560} w={560} h={360} p={pop(f, c("onBus") + 45)} r={2}>
            <CafeCounter />
            <Person who="greyCoat" x={1500} y={1080} s={0.8} flip expr="neutral" />
          </Panel>
          <Panel id="p3" x={1560} y={560} w={560} h={360} p={pop(f, c("onBus") + 85)} r={-2}>
            <Outdoors top="#9fd6f0" bottom="#d6eefa" ground="#9a9a9a" skyline="#c9b49a" />
            <Person who="greyCoat" x={1300} y={1060} s={0.8} flip expr="neutral" />
          </Panel>
          {f < c("onBus") && (
            <g transform={`scale(${pop(f, c("greyMan"))})`} style={{ transformOrigin: "960px 600px" }}>
              <Person who="greyCoat" x={960} y={1060} s={0.95} expr="neutral" look={[0, 0]} />
            </g>
          )}
        </Stage>
      )}
      {crowd && !fact && !door && (
        <Stage s={lerp(f, [c("storm"), c("innerVoice")], [1, 1.3], inOut)} cx={960} cy={560}>
          <Outdoors top="#7a8fb0" bottom="#b9c4d6" ground="#6b6b70" skyline="#4f5a70" groundY={880} />
          {(["patel", "nurse", "barista", "traveller", "rosa", "bartender"] as PersonName[]).map((w, i) => (
            <Person key={w} who={w} x={150 + i * 330 + (i >= 3 ? 320 : 0)} y={1080} s={0.55} flip={i >= 3} pose="walk" expr="neutral" blinkSeed={i * 9} />
          ))}
          <Person who="greyCoat" x={1080} y={1080} s={0.62} expr={f >= c("silent") + 40 ? "happy" : "neutral"} look={[-1, 0]} />
          <Kid x={420} y={1100} s={0.6} expr="curious" look={[1, 0]} turn={0.4} />
          <Chatter words={["late!", "rent…", "pizza?", "she hates me", "ugh", "where's my bus", "lol", "nice hat"]} start={c("storm")} rate={3} seed={5} x0={60} x1={1860} y0={120} y1={560} size={30} />
        </Stage>
      )}
      {fact && (
        <Stage>
          <Dark c="#efe6f7" />
          <Person who="traveller" x={960} y={1080} s={0.8} expr="neutral" />
          <Thought x={960} y={300} w={520} h={180} text="   " start={c("innerVoice") + 10} tone="kind" from={[960, 520]} size={50} />
          <text x={960} y={320} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={60} fill="#b9b0cc">( quiet )</text>
        </Stage>
      )}
      {door && (
        <Stage s={lerp(f, [c("door"), c("hour16")], [1, 1.2], inOut)}>
          <Dark c="#0d0a16" />
          <Door x={960} y={980} s={1.1} num="" />
          <g transform={`translate(1060 ${640 - pop(f, c("door") + 60) * 20}) scale(${pop(f, c("door") + 60)})`}>
            <rect x={-50} y={-20} width={100} height={90} rx={14} fill="#c9a24a" stroke={INK} strokeWidth={6} />
            <path d="M -30 -20 V -50 Q 0 -90 30 -50 V -20" fill="none" stroke={INK} strokeWidth={14} />
          </g>
        </Stage>
      )}
      {crowd && !fact && !door && (
        <Stage s={lerp(f, [c("storm"), c("innerVoice")], [1, 1.3], inOut)} cx={960} cy={560}>
          <Thought x={1080} y={360} w={300} h={120} text="…" start={c("silent")} tone="dark" from={[1080, 640]} size={70} type={false} />
        </Stage>
      )}
      <Vignette strength={0.5} />
      <BigText text="HOUR 14" x={960} y={140} appear={0} exit={c("onBus")} size={110} color={YELLOW} />
      <BigText text="SILENT." x={960} y={950} appear={c("silent")} exit={c("innerVoice")} size={150} color="#ff5a5a" rot={-2} />
      <BigText text="NO INNER VOICE?" x={960} y={920} appear={c("innerVoice") + 20} exit={c("door")} size={100} color={YELLOW} />
      <BigText text="LOCKED. FROM THE INSIDE." x={960} y={150} appear={c("door") + 60} size={86} color="#ff5a5a" />
      <Sfx name="low-boom" at={c("greyMan")} vol={0.5} />
      <Sfx name="whoosh" at={c("onBus")} vol={0.35} />
      <Sfx name="whoosh" at={c("onBus") + 45} vol={0.35} />
      <Sfx name="whoosh" at={c("onBus") + 85} vol={0.35} />
      <Sfx name="city-wind" at={c("storm")} vol={0.3} dur={c("silent") - c("storm")} />
      <Sfx name="static" at={c("storm")} vol={0.15} dur={c("silent") - c("storm")} />
      <Sfx name="power-down" at={c("silent")} vol={0.45} />
      <Sfx name="knock" at={c("door") + 30} vol={0.5} />
      <Sfx name="door-creak" at={c("door") + 60} vol={0.35} />
    </AbsoluteFill>
  );
};

/** Grandpa's room in the care home. */
const CareRoom: React.FC = () => (
  <g>
    <Room wall="#e6dcc8" floor="#a8907a" wainscot="#d6c9b0" />
    <Window x={1180} y={140} w={520} h={400} sky="#bfe3f4">
      <circle cx={1600} cy={260} r={50} fill="#ffe9a8" />
      <path d="M 1180 470 Q 1350 420 1500 460 T 1720 450 V 560 H 1180 Z" fill="#7fb069" />
    </Window>
    <Glow id="care" x={1440} y={340} r={600} color="#ffe9a8" opacity={0.35} />
  </g>
);

export const F12Grandpa = () => {
  const { f, c } = useScene4("hour16");
  const phone = f >= c("callMom");
  const hear = f >= c("firstTime");
  const mem = (k: "grandma" | "fish" | "proud") => f >= c(k) && f < c("remember");
  return (
    <AbsoluteFill style={{ backgroundColor: "#e6dcc8" }}>
      {!phone ? (
        <Stage s={lerp(f, [0, c("favorite")], [1, 1.25], inOut)} cx={1080} cy={620}>
          <CareRoom />
          <Armchair x={1240} y={1060} s={0.9} color="#7a8fb0" />
          <Person who="grandpa" x={1240} y={1060} s={0.82} pose="sit" flip expr={f >= c("favorite") ? "soft" : "neutral"} look={f >= c("favorite") ? [-1, 0] : [1, -0.4]} turn={f >= c("favorite") ? -0.3 : 0.3} />
          <Kid x={680} y={1060} s={0.78} pose="sit" expr={f >= c("cantBreathe") ? "surprised" : hear ? "curious" : "soft"} look={[1, 0]} turn={0.4} />
          {f >= c("sitWith") && f < c("remember") && <Heart x={960} y={560} start={c("sitWith") + 20} />}
          {hear && <Ripples x={1240} y={732} start={c("firstTime") + 40} color="#ffd23f" />}
          {f >= c("nurses") && <Person who="nurse" x={lerp(f, [c("nurses"), c("nurses") + 40], [2100, 1700])} y={1060} s={0.82} flip expr="soft" look={[-1, 0]} />}
        </Stage>
      ) : (
        <Stage>
          <Dark c="#1b1630" />
          <g>
            <defs>
              <clipPath id="phL">
                <rect x={0} y={0} width={955} height={1080} />
              </clipPath>
              <clipPath id="phR">
                <rect x={965} y={0} width={955} height={1080} />
              </clipPath>
            </defs>
            <g clipPath="url(#phL)">
              <Outdoors top="#f2a65a" bottom="#ffd6a0" ground="#7a7a80" skyline="#b98a6a" />
              <Kid x={480} y={1080} s={0.85} expr={f >= c("crying") ? "happy" : "soft"} look={[1, -0.2]} rightHand={[110, -560]} holding={<PhoneProp x={110} y={-580} s={0.45} />} />
            </g>
            <g clipPath="url(#phR)">
              <Room wall="#f6d9a8" floor="#8a6a4a" x0={900} w={1200} />
              <Person who="mom" x={1440} y={1080} s={0.85} flip expr={f >= c("crying") ? "sad" : "surprised"} look={[-1, 0]} leftHand={[-110, -560]} holding={<PhoneProp x={-110} y={-580} s={0.45} />} />
              {f >= c("crying") &&
                [0, 1].map((k) => <ellipse key={k} cx={1440 + (k ? 44 : -44) * 0.85 - 10} cy={1080 - 575 * 0.85 + 40 + ((f - c("crying") + k * 9) % 24) * 3} rx={7} ry={11} fill="#7fc4ec" />)}
              {f >= c("overPhone") && (
                <g transform={`translate(1440 330) scale(${pop(f, c("overPhone"))})`}>
                  <rect x={-90} y={-50} width={180} height={100} rx={40} fill="#fff" stroke={INK} strokeWidth={6} />
                  <text y={18} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={52} fill="#aaa">…</text>
                  <Cross x={0} y={0} r={50} p={0.8} />
                </g>
              )}
            </g>
            <rect x={955} y={0} width={10} height={1080} fill="#fff" />
          </g>
        </Stage>
      )}
      <Stage>
        {!phone && (
          <>
            <Thought x={1260} y={250} w={520} h={140} text="There's my favorite." start={c("favorite")} end={c("grandma")} tone="gold" from={[1240, 450]} size={50} />
            {mem("grandma") && (
              <g transform={`translate(560 280) scale(${pop(f, c("grandma"))})`}>
                <circle r={130} fill="#fff8e0" stroke={INK} strokeWidth={6} />
                <g transform="translate(-40 100) scale(0.22)">
                  <Person who="grandpa" x={0} y={0} expr="happy" />
                </g>
                <g transform="translate(40 100) scale(0.22)">
                  <Person who="rosa" x={0} y={0} expr="happy" flip />
                </g>
                <path d="M 0 -60 C -30 -80, -20 -100, 0 -85 C 20 -100, 30 -80, 0 -60 Z" fill="#ff4f6d" />
              </g>
            )}
            {mem("fish") && (
              <g transform={`translate(960 240) scale(${pop(f, c("fish"))})`}>
                <circle r={120} fill="#fff8e0" stroke={INK} strokeWidth={6} />
                <path d="M -60 0 Q 0 -50 60 0 Q 0 50 -60 0 Z M 60 0 L 90 -26 L 90 26 Z" fill="#8fb05a" stroke={INK} strokeWidth={5} />
                <circle cx={-30} cy={-6} r={6} fill={INK} />
                <text y={92} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={34} fill={INK}>1971</text>
              </g>
            )}
            {mem("proud") && (
              <g transform={`translate(1360 260) scale(${pop(f, c("proud"))})`}>
                <circle r={120} fill="#fff8e0" stroke={INK} strokeWidth={6} />
                <path d="M 0 -70 L 20 -20 L 72 -18 L 30 14 L 46 66 L 0 36 L -46 66 L -30 14 L -72 -18 L -20 -20 Z" fill={YELLOW} stroke={INK} strokeWidth={5} />
              </g>
            )}
            <Thought x={1180} y={260} w={820} h={200} text={"Tell your mom I remember.\nI remember everything."} start={c("remember")} end={c("nurses")} tone="gold" from={[1240, 450]} size={50} />
          </>
        )}
        {phone && <Bubble x={480} y={170} w={620} h={110} text="He remembers everything." start={c("heRemembers")} tail="left" size={44} />}
      </Stage>
      <Vignette strength={0.35} />
      <BigText text="HOUR 16 · GRANDPA" x={960} y={140} appear={0} exit={c("stroke") + 30} size={90} color={YELLOW} />
      <BigText text="2 YEARS. NO WORDS." x={960} y={950} appear={c("stroke") + 10} exit={c("sitWith")} size={88} />
      <BigText text="SHE'S CRYING." x={960} y={950} appear={c("crying")} size={100} color="#7fc4ec" />
      <Sfx name="tick-tock" at={c("window")} vol={0.25} dur={c("firstTime") - c("window")} />
      <Sfx name="sparkle" at={c("favorite")} vol={0.4} />
      <Sfx name="sparkle" at={c("remember")} vol={0.35} />
      <Sfx name="footstep" at={c("nurses")} vol={0.3} />
      <Sfx name="notify-pop" at={c("callMom") + 10} vol={0.35} />
    </AbsoluteFill>
  );
};

export const F13Stanford = () => {
  const { f, c } = useScene4("stanford");
  const words = ["I", "want", "some", "water"];
  const hand = f >= c("hasYou");
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f1a2e" }}>
      {!hand ? (
        <Stage>
          <Dark c="#0f1a2e" />
          <Glow id="brn" x={700} y={540} r={500} color="#7fe0ff" opacity={0.2} />
          <Brain x={640} y={560} s={1.4} glow={f >= 30 ? 1 : 0} />
          {f >= c("stanford") + 120 &&
            words.map((w, i) => {
              const p = pop(f, c("stanford") + 120 + i * 18);
              return (
                <g key={w} transform={`translate(${1180 + i * 0} ${300 + i * 120}) scale(${p})`}>
                  <rect x={0} y={-50} width={w.length * 40 + 60} height={86} rx={20} fill="#16304a" stroke="#7fe0ff" strokeWidth={5} />
                  <text x={30} y={14} fontFamily="Inter Display" fontWeight={900} fontSize={54} fill="#dff7ff">{w}</text>
                </g>
              );
            })}
          {f >= c("password") && (
            <g transform={`translate(1360 820) scale(${pop(f, c("chitty") - 10)})`}>
              <rect x={-420} y={-70} width={840} height={140} rx={30} fill="#fff8e0" stroke={INK} strokeWidth={8} />
              <text y={22} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={58} fill={INK}>🔒 "chitty chitty bang bang"</text>
            </g>
          )}
        </Stage>
      ) : (
        <Stage s={lerp(f, [c("hasYou"), c("hasYou") + 80], [1.2, 1.35], inOut)} cx={960} cy={560}>
          <Room wall="#e6dcc8" floor="#a8907a" wainscot="#d6c9b0" />
          <Glow id="hy" x={960} y={500} r={600} color="#ffe9a8" opacity={0.4} />
          <Armchair x={1200} y={1060} s={0.9} color="#7a8fb0" />
          <Person who="grandpa" x={1200} y={1060} s={0.82} pose="sit" flip expr="happy" look={[-1, 0]} turn={-0.3} leftHand={[-180, -300]} />
          <Kid x={760} y={1060} s={0.78} pose="sit" expr="happy" look={[1, 0]} turn={0.4} rightHand={[230, -380]} />
          <Heart x={980} y={620} start={c("hasYou") + 30} s={1.2} />
        </Stage>
      )}
      <Vignette strength={0.45} />
      <BigText text="STANFORD, 2025" x={960} y={120} appear={4} exit={c("pct74")} size={90} color="#7fe0ff" />
      <BigText text="UP TO 74%" x={960} y={140} appear={c("pct74")} exit={c("hasYou")} size={130} color={YELLOW} rot={-2} />
      <BigText text="HE HAS YOU." x={960} y={950} appear={c("hasYou") + 40} size={120} color={YELLOW} />
      <Sfx name="neon-hum" at={0} vol={0.2} dur={c("hasYou")} />
      <Sfx name="radio-click" at={c("stanford") + 120} vol={0.4} />
      <Sfx name="text-pop" at={c("stanford") + 138} vol={0.3} />
      <Sfx name="text-pop" at={c("stanford") + 156} vol={0.3} />
      <Sfx name="text-pop" at={c("stanford") + 174} vol={0.3} />
      <Sfx name="low-boom" at={c("pct74")} vol={0.4} />
      <Sfx name="sparkle" at={c("chitty")} vol={0.4} />
    </AbsoluteFill>
  );
};

export const F14Mall = () => {
  const { f, c } = useScene4("hour18");
  const booth = f >= c("changing") && f < c("onlyQuiet");
  const dog = f >= c("onlyQuiet");
  const chaos = f >= c("twoThousand") && !booth && !dog;
  const shake = chaos ? Math.sin(f * 1.9) * 5 : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#f4e6f2" }}>
      {!booth && !dog && (
        <Stage s={lerp(f, [0, c("changing")], [1, 1.25], inOut)} cx={960 + shake} cy={580}>
          <Mall />
          {Array.from({ length: 14 }).map((_, i) => {
            const looks: PersonName[] = ["patel", "nurse", "barista", "traveller", "rosa", "bartender", "mom", "crush", "girl", "elena", "doctor"];
            const dir = i % 2 ? 1 : -1;
            const x = ((i * 290 + f * 3 * dir) % 2400 + 2400) % 2400 - 240;
            return <Person key={i} who={looks[i % looks.length]} x={x} y={1000 + (i % 3) * 40} s={0.5} flip={dir < 0} pose="walk" blinkSeed={i * 5} />;
          })}
          <Kid x={960} y={1080} s={0.62} expr={f >= c("stadium") ? "sad" : "curious"} look={[0, -0.4]} leftHand={f >= c("stadium") ? [-140, -580] : undefined} rightHand={f >= c("stadium") ? [140, -580] : undefined} />
          {chaos && <rect x={-400} y={-400} width={2800} height={1900} fill="#7a5ca8" opacity={0.08 + Math.abs(Math.sin(f / 5)) * 0.1} />}
        </Stage>
      )}
      {booth && (
        <Stage s={lerp(f, [c("changing"), c("onlyQuiet")], [1, 1.2], inOut)}>
          <Booth />
          <Kid x={960} y={1060} s={0.82} expr="sad" look={[0, 0.3]} leftHand={[-140, -580]} rightHand={[140, -580]} />
          <Ripples x={960} y={590} start={c("ears")} color="#ff5a5a" />
        </Stage>
      )}
      {dog && (
        <Stage s={lerp(f, [c("onlyQuiet"), c("hour20")], [1, 1.15], inOut)} cx={960} cy={640}>
          <Room wall="#ffe2b8" floor="#9a6a44" wainscot="#f2c48a" />
          <rect x={500} y={680} width={920} height={200} rx={50} fill="#d06a4a" stroke={INK} strokeWidth={6} />
          <rect x={460} y={560} width={1000} height={170} rx={60} fill="#e07a5a" stroke={INK} strokeWidth={6} />
          <Dog x={960} y={760} s={0.62} expr="happy" look={[0.3, -0.3]} wag={1} />
        </Stage>
      )}
      <Stage>
        {chaos && <Chatter words={["$49.99?!", "so hungry", "PARKING TICKET!!", "♪ la la la ♪", "where's mom", "too expensive", "cute", "ugh", "is that on sale", "my feet", "♪ baby shark ♪"]} start={c("twoThousand")} rate={2} seed={11} y0={100} y1={820} size={32} />}
        {chaos && f >= c("parking") && f < c("stadium") && <Thought x={1360} y={280} w={680} h={150} text="A PARKING TICKET?!?!" start={c("parking")} tone="red" size={50} shake type={false} />}
        {dog && <Thought x={1180} y={300} w={420} h={140} text="…couch." start={c("couch")} tone="dog" from={[1000, 520]} size={50} />}
      </Stage>
      <Vignette strength={booth ? 0.55 : 0.35} />
      <BigText text="HOUR 18 · THE MALL" x={960} y={140} appear={0} exit={c("mistake")} size={90} />
      <BigText text="BIG MISTAKE." x={960} y={950} appear={c("mistake")} exit={c("twoThousand")} size={120} color="#ff5a5a" rot={-2} />
      <BigText text="2,000 VOICES" x={960} y={950} appear={c("twoThousand")} exit={c("changing")} size={120} color={YELLOW} shake />
      <BigText text="THOUGHTS DON'T GO THROUGH EARS." x={960} y={150} appear={c("ears")} exit={c("onlyQuiet")} size={72} color="#ff5a5a" />
      <BigText text="THE ONLY QUIET MIND" x={960} y={150} appear={c("onlyQuiet") + 10} size={88} color={YELLOW} />
      <Sfx name="city-wind" at={0} vol={0.25} dur={c("changing")} />
      <Sfx name="static" at={c("twoThousand")} vol={0.22} dur={c("changing") - c("twoThousand")} />
      <Sfx name="alarm-digital" at={c("parking")} vol={0.2} dur={30} />
      <Sfx name="slide-door" at={c("changing")} vol={0.4} />
      <Sfx name="low-boom" at={c("ears")} vol={0.45} />
      <Sfx name="tail-thump" at={c("couch")} vol={0.4} />
    </AbsoluteFill>
  );
};

export const F15Chase = () => {
  const { f, c } = useScene4("hour20");
  const confront = f >= c("walkUp");
  const spots: [number, number][] = [
    [0, c("buses")],
    [c("buses"), c("park")],
    [c("park"), c("foodTruck")],
    [c("foodTruck"), c("everyTime")],
    [c("everyTime"), c("walkUp")],
  ];
  const idx = spots.findIndex(([a, b]) => f >= a && f < b);
  const hatUp = lerp(f, [c("tipsHat") + 20, c("tipsHat") + 35], [0, 1]) * (1 - lerp(f, [c("tipsHat") + 55, c("tipsHat") + 70], [0, 1]));
  const leave = lerp(f, [c("tipsHat") + 70, c("hour22")], [0, 1], inOut);
  return (
    <AbsoluteFill style={{ backgroundColor: "#9fd6f0" }}>
      {!confront ? (
        <Stage s={1.05} cx={960 + Math.sin(f / 20) * 30} cy={560}>
          {idx <= 0 && <BusInside />}
          {idx === 1 && <BusInside speed={14} />}
          {idx === 2 && (
            <g>
              <Outdoors top="#f2a65a" bottom="#ffd6a0" ground="#7fb069" />
              <Tree x={300} y={840} />
              <Tree x={1500} y={840} s={1.2} />
            </g>
          )}
          {idx >= 3 && (
            <g>
              <Outdoors top="#f2a65a" bottom="#ffd6a0" ground="#9a9a9a" skyline="#b98a6a" />
              <FoodTruck x={760} y={1000} s={0.9} />
            </g>
          )}
          <Kid x={idx >= 3 ? 260 : 600} y={1080} s={0.7} pose={idx === 2 ? "walk" : "stand"} expr="surprised" look={[1, 0]} turn={0.4} />
          <Person who="greyCoat" x={1500} y={1080} s={0.7} flip expr="neutral" look={[-1, 0]} />
          {idx === 4 && (
            <g>
              <path d="M 700 1110 H 1440" stroke={YELLOW} strokeWidth={8} strokeDasharray="24 16" />
              <text x={1070} y={1080} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={54} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">
                ALWAYS 10 STEPS
              </text>
            </g>
          )}
        </Stage>
      ) : (
        <Stage s={lerp(f, [c("walkUp"), c("tipsHat")], [1.05, 1.3], inOut)} cx={960} cy={560}>
          <Outdoors top="#c96a4a" bottom="#f2a65a" ground="#7a7a80" skyline="#6a4a5a" />
          <Kid x={lerp(f, [c("walkUp"), c("whatWant")], [300, 700])} y={1080} s={0.82} pose={f < c("whatWant") ? "walk" : "stand"} expr={f >= c("tipsHat") ? "surprised" : "neutral"} look={[1, 0]} turn={0.4} />
          <g opacity={1 - leave}>
            <Person who="greyCoat" x={1260 + leave * 600} y={1080} s={0.86} flip pose={leave > 0 ? "walk" : "stand"} expr={f >= c("tipsHat") ? "happy" : "neutral"} look={[-1, 0]} rightHand={hatUp > 0 ? [100, -640] : undefined} />
            {hatUp > 0 && <Fedora x={1260} y={1080 - 0.86 * (575 + 72) - hatUp * 60} s={0.86} r={-12 * hatUp} />}
          </g>
        </Stage>
      )}
      <Stage>{confront && <Bubble x={640} y={250} w={520} h={120} text="What do you want?" start={c("whatWant")} tail="left" size={48} />}</Stage>
      <Vignette strength={0.4} />
      <BigText text="3 BUSES." x={960} y={150} appear={c("buses")} exit={c("park")} size={110} color={YELLOW} />
      <BigText text="A PARK." x={960} y={150} appear={c("park")} exit={c("foodTruck")} size={110} color={YELLOW} />
      <BigText text="A FOOD TRUCK." x={960} y={150} appear={c("foodTruck")} exit={c("everyTime")} size={110} color={YELLOW} />
      <BigText text="HE'S THERE." x={960} y={150} appear={c("everyTime")} exit={c("walkUp")} size={120} color="#ff5a5a" shake />
      <Sfx name="bus-idle" at={0} vol={0.3} dur={c("park")} />
      <Sfx name="whoosh" at={c("buses")} vol={0.4} />
      <Sfx name="whoosh" at={c("park")} vol={0.4} />
      <Sfx name="whoosh" at={c("foodTruck")} vol={0.4} />
      <Sfx name="low-boom" at={c("everyTime")} vol={0.5} />
      <Sfx name="footstep" at={c("walkUp")} vol={0.35} />
      <Sfx name="footstep" at={c("walkUp") + 14} vol={0.35} />
      <Sfx name="footstep" at={c("tipsHat") + 75} vol={0.3} />
    </AbsoluteFill>
  );
};

export const F16Party = () => {
  const { f, c } = useScene4("hour22");
  const inside = f >= c("walkIn");
  const lights = f >= c("walkIn") + 25;
  const guests: PersonName[] = ["crush", "patel", "nurse", "barista", "traveller", "girl", "bartender", "elena"];
  return (
    <AbsoluteFill style={{ backgroundColor: "#1b1426" }}>
      {!inside ? (
        <Stage s={lerp(f, [0, c("walkIn")], [1, 1.2], inOut)} cx={960} cy={560}>
          <Room wall="#3b3358" floor="#3a2a2a" wainscot="#2e2846" />
          <Door x={960} y={960} s={1.1} num="4B" />
          <Kid x={560} y={1060} s={0.78} expr={f >= c("secret") ? "happy" : "curious"} look={[1, -0.2]} turn={0.4} />
          {f >= c("thirty") && <Ripples x={960} y={620} start={c("thirty")} color={YELLOW} />}
        </Stage>
      ) : (
        <Stage s={lerp(f, [c("walkIn"), c("hour23")], [1, 1.15], inOut)} cx={960} cy={580}>
          <Room wall={lights ? "#ffd6e7" : "#2a2440"} floor={lights ? "#9a6a44" : "#2a1f1f"} wainscot={lights ? "#f7b9d1" : "#241f38"} />
          <Banner x={960} y={110} text="HAPPY BIRTHDAY" />
          {["#ff8a65", YELLOW, "#7fc4ec", "#b79cff", "#5fa86a", "#ff4f6d"].map((col, i) => (
            <Balloon key={i} x={120 + i * 340} y={300 + (i % 2) * 60} color={col} />
          ))}
          {guests.map((g, i) => (
            <Person key={g} who={g} x={160 + i * 230} y={940 + (i % 2) * 30} s={0.52} expr="happy" flip={i > 3} leftHand={lights && f < c("fakeFace") ? [-150, -560] : undefined} rightHand={lights && f < c("fakeFace") ? [150, -560] : undefined} blinkSeed={i * 7} />
          ))}
          <Person who="maya" x={1300} y={1080} s={0.82} flip expr={f >= c("mayaCries") ? "happy" : "surprised"} look={[-1, 0]} />
          <Kid x={700} y={1080} s={0.82} expr={f >= c("bestFriend") ? "happy" : "surprised"} look={[1, 0]} turn={0.4} leftHand={f >= c("fakeFace") && f < c("mayaCries") ? [-120, -560] : undefined} rightHand={f >= c("fakeFace") && f < c("mayaCries") ? [120, -560] : undefined} />
          {f >= c("mayaCries") && [0, 1].map((k) => <ellipse key={k} cx={1300 + (k ? -36 : 36) * 0.82} cy={1080 - 575 * 0.82 + 40 + ((f + k * 9) % 24) * 3} rx={7} ry={11} fill="#7fc4ec" />)}
          {!lights && <rect x={-400} y={-400} width={2800} height={1900} fill="#000" opacity={0.55} />}
          {lights && f < c("walkIn") + 40 && <rect x={-400} y={-400} width={2800} height={1900} fill="#fff" opacity={1 - (f - c("walkIn") - 25) / 15} />}
          {lights && f < c("fakeFace") &&
            Array.from({ length: 30 }).map((_, i) => {
              const t = f - c("walkIn") - 25;
              return <rect key={i} x={(i * 197) % 1920} y={-50 + ((t * (6 + (i % 5)) + i * 40) % 1100)} width={16} height={26} fill={["#ff8a65", YELLOW, "#7fc4ec", "#b79cff"][i % 4]} transform={`rotate(${(t * 9 + i * 30) % 360} ${(i * 197) % 1920} ${(t * 6 + i * 40) % 1100})`} />;
            })}
        </Stage>
      )}
      <Stage>
        {!inside && <Chatter words={["Surprise!", "Surprise!", "Surprise!", "shh!", "Surprise!", "don't sneeze…"]} start={c("surprise") - 30} rate={4} seed={4} x0={500} x1={1420} y0={180} y1={620} size={40} />}
        {inside && <Bubble x={1340} y={220} w={560} h={120} text="You had NO idea!" start={c("noIdea")} tail="right" size={50} />}
        {inside && <Thought x={1300} y={470} w={620} h={150} text="Best friend in the world." start={c("bestFriend")} tone="gold" from={[1300, 600]} size={46} />}
      </Stage>
      <Vignette strength={inside && lights ? 0.25 : 0.55} />
      <BigText text="HOUR 22" x={960} y={140} appear={0} exit={c("thirty")} size={110} color={YELLOW} />
      <BigText text="SURPRISE!" x={960} y={420} appear={c("screams")} exit={c("fakeFace")} size={170} color={YELLOW} rot={-4} shake />
      <BigText text="(FAKE SURPRISED FACE)" x={700} y={950} appear={c("fakeFace") + 10} exit={c("mayaCries")} size={70} />
      <Sfx name="tick-tock" at={c("lightsOff")} vol={0.3} dur={c("walkIn") - c("lightsOff")} />
      <Sfx name="knock" at={c("walkIn") - 10} vol={0.4} />
      <Sfx name="door-creak" at={c("walkIn")} vol={0.4} />
      <Sfx name="flicker" at={c("walkIn") + 20} vol={0.4} />
      <Sfx name="can-pop" at={c("walkIn") + 26} vol={0.6} />
      <Sfx name="sparkle" at={c("walkIn") + 28} vol={0.5} />
      <Sfx name="boing" at={c("fakeFace") + 10} vol={0.35} />
      <Sfx name="sparkle" at={c("bestFriend")} vol={0.35} />
    </AbsoluteFill>
  );
};

export const F17Twist = () => {
  const { f, c } = useScene4("hour23");
  const memories = f >= c("noConcerts") && f < c("quietMind");
  const forever = f >= c("forever") && f < c("handshake");
  const montage = f >= c("foreverMeans") && f < c("butGrandpa");
  const grandpa = f >= c("butGrandpa");
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0a1e" }}>
      {!memories && !montage && !grandpa && (
        <Stage s={lerp(f, [0, c("foreverMeans")], [1, 1.15], inOut)} cx={1000} cy={600}>
          <NightStreet />
          <Kid x={600} y={1060} s={0.85} expr={f >= c("forever") ? "surprised" : f >= c("there") ? "curious" : "soft"} look={[1, -0.1]} turn={0.4} />
          <g opacity={fadeIn(f, c("there") - 6, 14)}>
            <Person who="greyCoat" x={1300} y={1060} s={0.85} flip expr={f >= c("otherOnes") && f < c("forever") ? "sad" : "neutral"} look={[-1, 0]} turn={-0.3} rightHand={f >= c("handshake") ? [270, -360] : undefined} />
          </g>
          {f >= c("letsHear") && <Ripples x={1300} y={1060 - 0.85 * 575} start={c("letsHear")} color="#7a6aa8" />}
          {forever && <rect x={-400} y={-400} width={2800} height={1900} fill="#ff1e1e" opacity={0.15} />}
        </Stage>
      )}
      {memories && (
        <Stage>
          <Dark c="#1b1630" />
          <g transform={`translate(560 520) scale(${pop(f, c("noConcerts"))})`}>
            <circle r={200} fill="#2a2440" stroke="#fff" strokeWidth={8} />
            <path d="M -80 60 V -60 L 70 -90 V 30" fill="none" stroke="#f3ecff" strokeWidth={14} />
            <circle cx={-100} cy={60} r={30} fill="#f3ecff" />
            <circle cx={50} cy={30} r={30} fill="#f3ecff" />
            <Cross x={0} y={0} r={120} p={pop(f, c("noConcerts") + 20)} />
          </g>
          <g transform={`translate(1360 520) scale(${pop(f, c("wife"))})`}>
            <rect x={-200} y={-230} width={400} height={460} rx={14} fill="#f6efe0" stroke={INK} strokeWidth={8} />
            <rect x={-170} y={-200} width={340} height={330} fill="#cbb89a" />
            <g transform="translate(-60 120) scale(0.3)">
              <Person who="greyCoat" x={0} y={0} expr="happy" />
            </g>
            <g transform="translate(60 120) scale(0.3)">
              <Person who="elena" x={0} y={0} expr={f >= c("otherOnes") ? "sad" : "happy"} flip />
            </g>
            {f >= c("otherOnes") && <path d="M -10 -230 L 20 -120 L -20 -40 L 30 60 L 0 230" stroke={INK} strokeWidth={8} fill="none" />}
          </g>
        </Stage>
      )}
      {montage && (
        <Stage>
          <Dark c="#1b1630" />
          {[c("foreverMeans") + 30, c("foreverMeans") + 70, c("foreverMeans") + 110, c("foreverMeans") + 150].map((t, i) => (
            <Panel key={i} id={`mo${i}`} x={[480, 1440, 480, 1440][i]} y={[290, 290, 790, 790][i]} w={860} h={460} p={pop(f, t)} r={[-2, 2, 1, -1][i]}>
              {i === 0 && <BusInside />}
              {i === 1 && <Mall />}
              {i === 2 && <Lockers />}
              {i === 3 && <CafeCounter />}
              <Kid x={960} y={1080} s={0.8} expr="sad" leftHand={[-140, -580]} rightHand={[140, -580]} />
              <Chatter words={["blah", "…", "ugh", "hmm", "why", "lol"]} start={t} rate={3} seed={i + 2} size={50} />
            </Panel>
          ))}
        </Stage>
      )}
      {grandpa && (
        <Stage s={lerp(f, [c("butGrandpa"), c("butGrandpa") + 90], [1.1, 1.25], inOut)} cx={1100} cy={600}>
          <Room wall="#e6dcc8" floor="#a8907a" wainscot="#d6c9b0" />
          <Glow id="bg" x={1200} y={500} r={600} color="#ffe9a8" opacity={0.5} />
          <Armchair x={1200} y={1060} s={0.9} color="#7a8fb0" />
          <Person who="grandpa" x={1200} y={1060} s={0.82} pose="sit" flip expr="happy" look={[-1, 0]} turn={-0.3} />
        </Stage>
      )}
      <Stage>
        {!memories && !montage && !grandpa && (
          <>
            <Thought x={1000} y={185} w={900} h={210} text={"Don't be scared. I had it for 41 years.\nLast night, it jumped to you."} start={c("dontScared")} end={c("picks") + 50} tone="dark" from={[1250, 330]} size={44} />
            <Thought x={1000} y={185} w={880} h={210} text={"I learned to keep my own mind quiet,\nso nobody could ever do the same to me."} start={c("quietMind")} end={c("forever") - 6} tone="dark" from={[1250, 330]} size={42} />
            <Thought x={1000} y={185} w={860} h={200} text={"At midnight, it stays\nwith whoever has it. FOREVER."} start={c("forever")} end={c("handshake") - 6} tone="red" from={[1250, 330]} size={48} shake />
            <Thought x={1000} y={185} w={760} h={190} text={"Unless you give it back.\nOne handshake."} start={c("handshake")} end={c("foreverMeans")} tone="dark" from={[1250, 330]} size={48} />
          </>
        )}
      </Stage>
      <Vignette strength={0.6} />
      <BigText text="HOUR 23" x={960} y={140} appear={0} exit={c("there")} size={110} color="#ff5a5a" />
      <BigText text="41 YEARS." x={960} y={960} appear={c("dontScared") + 40} exit={c("noConcerts")} size={130} color={YELLOW} />
      <BigText text="NO CONCERTS. NO CROWDS." x={960} y={960} appear={c("noConcerts")} exit={c("wife")} size={90} />
      <BigText text="…AND THE OTHER ONES." x={960} y={960} appear={c("otherOnes")} exit={c("quietMind")} size={90} color="#ff5a5a" />
      <BigText text="FOREVER." x={960} y={960} appear={c("foreverMeans") + 10} exit={c("butGrandpa")} size={170} color="#ff5a5a" shake />
      <BigText text="BUT ALSO… GRANDPA." x={960} y={950} appear={c("butGrandpa") + 20} size={100} color={YELLOW} />
      <Sfx name="city-wind" at={0} vol={0.3} />
      <Sfx name="low-boom" at={c("there")} vol={0.6} />
      <Sfx name="riser" at={c("letsHear") - 30} vol={0.3} />
      <Sfx name="glass-smash" at={c("otherOnes")} vol={0.25} />
      <Sfx name="low-boom" at={c("forever")} vol={0.8} />
      <Sfx name="tick-tock" at={c("foreverMeans")} vol={0.4} dur={c("butGrandpa") - c("foreverMeans")} rate={1.4} />
      <Sfx name="sparkle" at={c("butGrandpa") + 10} vol={0.35} />
    </AbsoluteFill>
  );
};

export const F18Final = () => {
  const { f, c } = useScene4("final58");
  const close = f >= c("reach");
  const reach = lerp(f, [c("reach"), c("wontLet")], [0, 1], inOut);
  const red = f >= c("wontLet");
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0a1e" }}>
      {!close ? (
        <Stage s={lerp(f, [0, c("reach")], [1, 1.2], inOut)} cx={960} cy={620}>
          <NightStreet />
          <Kid x={620} y={1060} s={0.85} expr="curious" look={[1, -0.1]} turn={0.4} />
          <Person who="greyCoat" x={1250} y={1060} s={0.85} flip expr={f >= c("nice2") ? "happy" : "neutral"} look={[-1, 0]} turn={-0.3} rightHand={f >= c("holdsHand") ? [268, -360] : undefined} />
        </Stage>
      ) : (
        <Stage s={lerp(f, [c("reach"), c("choose")], [1, 1.25], inOut)}>
          <Dark c={red ? "#2a0608" : "#0b0a1e"} />
          <Glow id="hnd" x={960} y={560} r={500} color={red ? "#ff3b3b" : "#b79cff"} opacity={0.35} />
          {/* two hands, almost touching */}
          <g transform={`translate(${200 + reach * 520} 600)`}>
            <rect x={-500} y={-60} width={500} height={120} rx={60} fill="#5a8fd6" stroke={INK} strokeWidth={8} />
            <ellipse cx={30} cy={0} rx={80} ry={70} fill="#f2c5a0" stroke={INK} strokeWidth={8} />
          </g>
          <g transform={`translate(${1720 - reach * 520} 600)`}>
            <rect x={0} y={-60} width={500} height={120} rx={60} fill="#8a8d93" stroke={INK} strokeWidth={8} />
            <ellipse cx={-30} cy={0} rx={80} ry={70} fill="#e6c3a4" stroke={INK} strokeWidth={8} />
          </g>
          {red && <rect x={-400} y={-400} width={2800} height={1900} fill="#ff1e1e" opacity={0.1 + Math.abs(Math.sin(f / 4)) * 0.12} />}
        </Stage>
      )}
      <Stage>
        {!close && f < c("holdsHand") && <Digital x={960} y={250} s={0.8} text="11:58" />}
        {!close && <Bubble x={760} y={230} w={500} h={110} text="Nice to meet you." start={c("nice2")} tail="right" size={44} />}
        {!close && <Thought x={1420} y={170} w={620} h={180} text={"Please.\nGive it back."} start={c("please2")} tone="red" from={[1310, 330]} size={54} />}
        {close && <Thought x={960} y={250} w={980} h={220} text={"…and this time,\nI won't let it get away."} start={c("wontLet")} tone="red" size={58} shake />}
      </Stage>
      <Vignette strength={0.65} />
      <BigText text="ONE LAST THOUGHT…" x={960} y={950} appear={c("lastThought")} exit={c("wontLet")} size={96} color={YELLOW} />
      <Sfx name="tick-tock" at={0} vol={0.5} dur={c("wontLet")} loop />
      <Sfx name="riser" at={c("lastThought") - 20} vol={0.4} />
      <Sfx name="low-boom" at={c("wontLet")} vol={0.9} />
      <Sfx name="glass-smash" at={c("wontLet") + 2} vol={0.3} />
    </AbsoluteFill>
  );
};

export const F19Choose = () => {
  const { f, c } = useScene4("choose");
  const a = pop(f, c("optA"), 12);
  const b = pop(f, c("optB"), 12);
  return (
    <AbsoluteFill style={{ backgroundColor: "#120e20" }}>
      <Stage>
        <Dark c="#120e20" />
        <Panel id="ca" x={500} y={560} w={820} h={620} p={a} r={-2}>
          <rect x={0} y={0} width={1920} height={1080} fill="#ffe9a8" />
          <Glow id="ga" x={960} y={500} r={700} color="#fff" opacity={0.5} />
          <Armchair x={1250} y={1060} s={0.9} color="#7a8fb0" />
          <Person who="grandpa" x={1250} y={1060} s={0.82} pose="sit" flip expr="happy" look={[-1, 0]} />
          <Kid x={700} y={1060} s={0.82} expr="happy" look={[1, 0]} turn={0.4} />
          {f >= c("silenceA") && <Chatter words={["…", "blah", "ugh", "hmm"]} start={c("silenceA")} rate={4} seed={3} size={60} />}
        </Panel>
        <Panel id="cb" x={1420} y={560} w={820} h={620} p={b} r={2}>
          <NightStreet />
          <Kid x={600} y={1060} s={0.82} expr="soft" look={[1, 0]} />
          <Person who="greyCoat" x={1300} y={1060} s={0.86} flip expr="happy" look={[-1, 0]} rightHand={[260, -360]} />
          {f >= c("meant") && (
            <text x={1300} y={300} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={200} fill="#ff5a5a" stroke={INK} strokeWidth={14} paintOrder="stroke">
              ?
            </text>
          )}
        </Panel>
        {f >= c("cantBoth") && <Digital x={960} y={960} s={0.6} text="11:58" />}
      </Stage>
      <Vignette strength={0.4} />
      <BigText text="YOU DECIDE." x={960} y={110} appear={0} exit={c("optA")} size={130} color={YELLOW} />
      <BigText text="A · KEEP IT" x={500} y={130} appear={c("optA")} size={96} color={YELLOW} />
      <BigText text="B · GIVE IT BACK" x={1420} y={130} appear={c("optB")} size={86} color="#7fc4ec" />
      <Sfx name="low-boom" at={c("optA")} vol={0.5} />
      <Sfx name="low-boom" at={c("optB")} vol={0.5} />
      <Sfx name="tick-tock" at={c("cantBoth")} vol={0.5} dur={c("whatWould") - c("cantBoth")} />
    </AbsoluteFill>
  );
};

export const F20Outro = () => {
  const { f, c } = useScene4("whatWould");
  const sub = f >= c("faked");
  return (
    <AbsoluteFill style={{ backgroundColor: "#1b1630" }}>
      <Stage s={lerp(f, [0, 400], [1, 1.08], inOut)}>
        <Dark c="#1b1630" />
        <Glow id="out" x={960} y={560} r={700} color="#b79cff" opacity={0.3} />
        {!sub ? (
          <>
            {(["A", "B"] as const).map((k, i) => (
              <g key={k} transform={`translate(${i ? 1340 : 580} 560) scale(${pop(f, c("vote") + i * 8)})`}>
                <circle r={210} fill={i ? "#7fc4ec" : YELLOW} stroke={INK} strokeWidth={12} />
                <text y={90} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={260} fill={INK}>{k}</text>
              </g>
            ))}
            <text x={960} y={600} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={90} fill="#fff" opacity={fadeIn(f, c("vote") + 10)}>or</text>
          </>
        ) : (
          <>
            <Kid x={960} y={1080} s={0.9} expr="surprised" look={[0, 0]} leftHand={[-120, -560]} rightHand={[120, -560]} />
            <Balloon x={420} y={400} color={YELLOW} />
            <Balloon x={1500} y={360} color="#ff8a65" />
          </>
        )}
      </Stage>
      <Vignette strength={0.4} />
      <BigText text="WHAT WOULD YOU DO?" x={960} y={140} appear={0} exit={c("faked")} size={110} color={YELLOW} />
      <BigText text="COMMENT A OR B 👇" x={960} y={940} appear={c("vote")} exit={c("faked")} size={100} />
      <BigText text="MOST VOTES = PART 2" x={960} y={940} appear={c("part2")} exit={c("faked")} size={96} color={YELLOW} />
      <BigText text="LIKE + SUBSCRIBE" x={960} y={170} appear={c("subscribe")} size={130} color="#ff5a5a" rot={-3} />
      <Sfx name="sparkle" at={c("vote")} vol={0.4} />
      <Sfx name="notify-pop" at={c("part2")} vol={0.4} />
      <Sfx name="boing" at={c("faked") + 30} vol={0.35} />
      <Sfx name="jingle" at={c("subscribe")} vol={0.35} />
    </AbsoluteFill>
  );
};

export { fadeOut };

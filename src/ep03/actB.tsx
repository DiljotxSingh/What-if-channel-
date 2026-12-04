import { AbsoluteFill, interpolate } from "remotion";
import { Person } from "../characters/Person";
import { Dog } from "../demo/Dog";
import { INK, Kid } from "../demo/Kid";
import { BigText, Bubble, Glow, Heart, Stage, Vignette, YELLOW, clamp, inOut, lerp, pop } from "../full/kit";
import { Fridge, Globe, PhoneProp, StarSky } from "../full/props";
import { Outdoors, Room, Sfx, Window } from "../full/scene-kit";
import { useScene3 } from "./kit3";
import { AgeBadge, Armchair, Box, Envelope, FinishBanner, FlowerShop, Jellyfish, LemonCake, NewsTV, OldPhoto, Piano, Ramp, Shark, Van, Vial } from "./props3";

// EPISODE 3 — ACT B: the doctor, the long years, Maya's photos, Elena, the news, the choice.

const fadeIn = (f: number, at: number, d = 12) => interpolate(f, [at, at + d], [0, 1], clamp);

const Badge: React.FC<{ age: number; f: number }> = ({ age, f }) => (
  <AbsoluteFill>
    <svg width={1920} height={1080}>
      <AgeBadge x={220} y={120} age={age} s={pop(f, 4)} />
    </svg>
  </AbsoluteFill>
);

const RedRing: React.FC<{ x: number; y: number; r: number; p?: number }> = ({ x, y, r, p = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${p})`}>
    <circle r={r} fill="none" stroke={INK} strokeWidth={22} />
    <circle r={r} fill="none" stroke="#ff2d2d" strokeWidth={12} />
  </g>
);

/** Elena in 1921 / 1975 photos. */
const ElenaPhoto: React.FC<{ id: string; x: number; y: number; year: string; r?: number; s?: number }> = ({ id, x, y, year, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <OldPhoto id={id} x={0} y={0} w={560} h={460} r={r} year={year}>
      <FlowerShop x={0} y={190} s={0.42} name="FLOWERS" />
      <Person who="elena" x={-40} y={200} s={0.42} expr="soft" />
    </OldPhoto>
  </g>
);

export const F12Doctor = () => {
  const { f, c } = useScene3("doctor");
  const phase = f < c("unusual") ? 0 : f < c("jelly") ? 1 : f < c("tests") ? 2 : 3;
  return (
    <AbsoluteFill style={{ backgroundColor: "#e9eef3" }}>
      {phase === 0 && (
        <Stage s={1.15} cx={960} cy={560}>
          <Room wall="#cfe8f2" floor="#9fb0c2" wainscot="#b5d5e2" />
          <Kid x={960} y={1080} s={1.0} expr="curious" look={[0.6, -0.2]} rightHand={[140, -520]} holding={<PhoneProp x={150} y={-560} s={0.45} r={10} />} />
        </Stage>
      )}
      {phase === 1 && (
        <Stage>
          <Room wall="#e9f4f7" floor="#c9d6df" wainscot="#d6e6ec" />
          <g transform="translate(1250 200)">
            <rect x={0} y={0} width={520} height={380} rx={16} fill="#fff" stroke={INK} strokeWidth={8} />
            <text x={260} y={70} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={40} fill="#3f6fbf">BLOOD TEST</text>
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <text x={40} y={150 + i * 70} fontFamily="JetBrains Mono" fontWeight={800} fontSize={30} fill={INK}>{["AGE 25", "AGE 30", "AGE 40"][i]}</text>
                <rect x={240} y={124 + i * 70} width={240} height={34} rx={8} fill="#7fc4ec" stroke={INK} strokeWidth={4} />
              </g>
            ))}
            {f >= c("theSame") && <text x={260} y={360} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={44} fill="#e5533d">= THE SAME</text>}
          </g>
          <Person who="doctor" x={760} y={1060} s={0.95} expr={f >= c("theSame") ? "surprised" : "curious"} look={[1, -0.2]} turn={0.3} />
          <Kid x={260} y={1080} s={0.85} expr="curious" look={[1, 0]} turn={0.5} />
        </Stage>
      )}
      {phase === 2 && (
        <Stage>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#0d3b5c" />
          <Glow id="f12j" x={960} y={500} r={700} color="#7fc4ec" opacity={0.25} />
          {Array.from({ length: 30 }).map((_, i) => (
            <circle key={i} cx={(i * 211) % 1920} cy={1100 - ((f * 2 + i * 70) % 1200)} r={6 + (i % 3) * 3} fill="#bfe4ff" opacity={0.4} />
          ))}
          <Jellyfish x={960} y={420} s={1.2} t={lerp(f, [c("younger") + 10, c("younger") + 60], [0, 1], inOut)} />
        </Stage>
      )}
      {phase === 3 && (
        <Stage s={f >= c("sayYes") ? lerp(f, [c("sayYes"), c("age50")], [1, 1.6], inOut) : 1} cx={1300} cy={520}>
          <Room wall="#e9f4f7" floor="#c9d6df" wainscot="#d6e6ec" />
          <Fridge x={1300} y={880} s={0.9} />
          {f >= c("sample") && <g transform={`translate(0 ${(1 - fadeIn(f, c("sample"), 20)) * -200})`}><Vial x={1300} y={500} s={0.9} label="PATIENT 0417" /></g>}
          {f >= c("sample") + 20 && <RedRing x={1300} y={420} r={150} p={pop(f, c("sample") + 20)} />}
          <Person who="doctor" x={760} y={1060} s={0.95} expr="happy" look={[1, -0.2]} turn={0.3} />
          <Kid x={260} y={1080} s={0.85} expr={f >= c("sayYes") ? "neutral" : "curious"} look={[1, 0]} turn={0.5} />
        </Stage>
      )}
      <Vignette strength={phase === 2 ? 0.4 : 0.2} />
      <Badge age={40} f={f} />
      <BigText text="THE DOCTOR CALLS." x={1100} y={170} appear={4} exit={c("unusual")} size={110} />
      <BigText text="NOT SIMILAR. THE SAME." x={760} y={170} appear={c("theSame") + 10} exit={c("jelly")} size={96} color={YELLOW} />
      <BigText text="TURRITOPSIS DOHRNII" x={960} y={950} appear={c("jelly") + 30} exit={c("immortal")} size={84} />
      <BigText text="THE 'IMMORTAL' JELLYFISH" x={960} y={950} appear={c("immortal")} exit={c("tests")} size={96} color={YELLOW} />
      <BigText text="YOU SAY YES." x={760} y={170} appear={c("sayYes") + 10} size={110} color="#ff6b6b" />
      <Sfx name="notify-pop" at={4} vol={0.6} />
      <Sfx name="paper-slide" at={c("unusual")} vol={0.5} />
      <Sfx name="ocean" at={c("jelly")} vol={0.35} dur={Math.max(1, c("tests") - c("jelly"))} />
      <Sfx name="sparkle" at={c("younger") + 20} vol={0.4} />
      <Sfx name="mug-clink" at={c("sample") + 18} vol={0.5} />
      <Sfx name="low-boom" at={c("sayYes") + 10} vol={0.6} />
    </AbsoluteFill>
  );
};

export const F13Move = () => {
  const { f, c } = useScene3("age50");
  const moving = f >= c("moveAway");
  return (
    <AbsoluteFill style={{ backgroundColor: "#9fd6f0" }}>
      <Stage>
        <Outdoors top="#7fc4ec" bottom="#d9f1ff" ground="#8d969f" groundY={860} skyline="#b9c6d6" />
        {moving && <g transform={`translate(${lerp(f, [c("moveAway") + 30, c("perks")], [0, 900], inOut)} 0)`}><Van x={1350} y={1010} s={1.0} /></g>}
        {moving && <Box x={1000} y={1040} s={0.8} label="BOOKS" />}
        <Person who="patel" x={300} y={1040} s={0.9} expr="curious" look={[1, 0]} turn={0.4} rightHand={[160, -560]} />
        <Person who="traveller" x={520} y={1040} s={0.9} expr="surprised" look={[1, 0]} turn={0.4} />
        <Kid x={moving ? 1000 : 1100} y={1080} s={0.95} expr="sad" look={[-1, 0]} turn={-0.4} leftHand={moving ? [-120, -420] : undefined} rightHand={moving ? [120, -420] : undefined} holding={moving ? <Box x={0} y={-330} s={0.7} label="RAMP" /> : undefined} />
        {f >= c("ownSon") && f < c("moveAway") && <Bubble x={420} y={300} w={560} h={130} text="Is that… his son?" start={c("ownSon")} tail="left" size={44} />}
      </Stage>
      <Badge age={50} f={f} />
      <BigText text="NEW CITY. NEW HAIRCUT." x={1100} y={170} appear={c("moveAway") + 10} size={96} color={YELLOW} />
      <Sfx name="text-pop" at={4} />
      <Sfx name="notify-pop" at={c("ownSon")} vol={0.4} />
      <Sfx name="engine-rev" at={c("moveAway") + 30} vol={0.4} />
    </AbsoluteFill>
  );
};

export const F14Perks = () => {
  const { f, c } = useScene3("perks");
  const phase = f < c("marathon") ? 0 : f < c("wrinkles") ? 1 : 2;
  const card = f < c("spanish") ? "" : f < c("japanese") ? "¡HOLA!" : "こんにちは";
  return (
    <AbsoluteFill style={{ backgroundColor: "#f2c48a" }}>
      {phase === 0 && (
        <Stage>
          <Room wall="#f7d9a8" floor="#9a6a44" wainscot="#e9c088" />
          <Piano x={800} y={900} s={1.0} />
          <Kid x={1150} y={1060} s={0.9} expr="happy" look={[-1, 0.2]} turn={-0.4} leftHand={[-180, -360 + Math.sin(f / 3) * 10]} rightHand={[-90, -360 + Math.cos(f / 3) * 10]} />
          {[0, 1, 2].map((i) => (
            <text key={i} x={700 + i * 120 + Math.sin(f / 8 + i) * 20} y={380 - ((f * 2 + i * 40) % 160)} fontSize={70} fill={INK} opacity={0.7}>
              ♪
            </text>
          ))}
          {card && (
            <g transform={`translate(1500 380) rotate(6) scale(${pop(f, card === "¡HOLA!" ? c("spanish") : c("japanese"))})`}>
              <rect x={-230} y={-120} width={460} height={240} rx={20} fill="#fff" stroke={INK} strokeWidth={8} />
              <text x={0} y={30} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={card === "¡HOLA!" ? 100 : 70} fill="#e5533d">{card}</text>
            </g>
          )}
        </Stage>
      )}
      {phase === 1 && (
        <Stage>
          <Outdoors top="#7fc4ec" bottom="#d9f1ff" ground="#6d7883" groundY={820} skyline="#b9c6d6" />
          <FinishBanner x={1300} y={300} s={0.9} />
          <Person who="patel" x={300} y={1060} s={0.85} expr="happy" look={[1, -0.3]} turn={0.4} leftHand={[-160, -640]} rightHand={[160, -640]} />
          <Kid x={lerp(f, [0, c("goKid")], [700, 1250], inOut)} y={1080} s={0.95} pose="walk" expr="happy" look={[1, 0]} turn={0.5} />
          <rect x={1215} y={540} width={80} height={60} fill="#fff" stroke={INK} strokeWidth={4} />
          {f >= c("goKid") && <Bubble x={420} y={260} w={420} h={130} text="Go on, kid!" start={c("goKid")} tail="left" size={54} />}
        </Stage>
      )}
      {phase === 2 && (
        <Stage s={lerp(f, [c("wrinkles"), c("age60")], [1, 1.2], inOut)}>
          <Outdoors top="#3a4a7a" bottom="#6a7aa8" ground="#3a3f4a" groundY={860} skyline="#2a3050" />
          {f >= c("caught") && <Glow id="f14p" x={1700} y={600} r={500} color={Math.floor(f / 6) % 2 ? "#ff4f4f" : "#4f7fff"} opacity={0.35} />}
          <Kid x={900} y={1080} s={1.0} expr={f >= c("caught") ? "surprised" : "neutral"} look={f >= c("caught") ? [1, 0] : [0, 0]} turn={f >= c("caught") ? 0.6 : 0} />
        </Stage>
      )}
      <Vignette strength={0.25} />
      <BigText text="PERK: TIME." x={960} y={160} appear={6} exit={c("spanish")} size={130} color={YELLOW} rot={-3} />
      <BigText text="YOU CAN." x={1500} y={700} appear={c("japanese") + 50} exit={c("marathon")} size={110} />
      <BigText text="AGE 55: FIRST MARATHON" x={960} y={160} appear={c("marathon")} exit={c("noCorrect")} size={92} />
      <BigText text="NO WRINKLES. NO BACK PAIN." x={960} y={160} appear={c("wrinkles")} exit={c("caught")} size={92} />
      <BigText text="ONE WORRY: GETTING CAUGHT." x={960} y={160} appear={c("caught")} size={92} color="#ff6b6b" />
      <Sfx name="sparkle" at={6} vol={0.4} />
      <Sfx name="text-pop" at={c("spanish")} />
      <Sfx name="text-pop" at={c("japanese")} />
      <Sfx name="footstep" at={c("marathon") + 6} vol={0.4} />
      <Sfx name="footstep" at={c("marathon") + 18} vol={0.4} />
      <Sfx name="footstep" at={c("marathon") + 30} vol={0.4} />
      <Sfx name="notify-pop" at={c("goKid")} vol={0.5} />
      <Sfx name="riser" at={c("caught") - 10} vol={0.35} />
    </AbsoluteFill>
  );
};

export const F15Years = () => {
  const { f, c } = useScene3("age60");
  const corners = f >= c("age70");
  const cities = [[360, 640], [800, 420], [1240, 700], [1620, 460]] as const;
  const hop = Math.min(3, Math.floor(f / 26));
  return (
    <AbsoluteFill style={{ backgroundColor: "#2a3050" }}>
      {!corners ? (
        <Stage>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#cfe0c8" />
          <path d="M -100 900 Q 500 800 900 950 T 2100 880 V 1300 H -100 Z" fill="#7fc4ec" stroke={INK} strokeWidth={6} />
          <path d={`M ${cities.map(([x, y]) => `${x} ${y}`).join(" L ")}`} stroke="#e5533d" strokeWidth={8} strokeDasharray="20 16" fill="none" />
          {cities.map(([x, y], i) => (
            <g key={i} opacity={i <= hop ? 1 : 0.3}>
              <path d={`M ${x} ${y} c -40 -60 -40 -100 0 -100 c 40 0 40 40 0 100 z`} fill={i === hop ? "#e5533d" : "#fff"} stroke={INK} strokeWidth={5} />
            </g>
          ))}
          <g transform={`translate(${cities[hop][0]} ${cities[hop][1] + 40})`}>
            <Kid x={0} y={320} s={0.35} pose="walk" expr="sad" look={[1, 0]} />
          </g>
        </Stage>
      ) : (
        <Stage>
          <defs>
            {[0, 1, 2, 3].map((i) => (
              <clipPath key={i} id={`f15c${i}`}>
                <rect x={(i % 2) * 960 + 10} y={Math.floor(i / 2) * 540 + 10} width={940} height={520} />
              </clipPath>
            ))}
          </defs>
          {[0, 1, 2, 3].map((i) => {
            const x0 = (i % 2) * 960;
            const y0 = Math.floor(i / 2) * 540;
            return (
              <g key={i} clipPath={`url(#f15c${i})`} opacity={fadeIn(f, c("age70") + i * 10)}>
                <rect x={x0} y={y0} width={960} height={540} fill={["#e8c08a", "#cfe8f2", "#d9c8f0", "#f2d0c0"][i]} />
                <rect x={x0} y={y0 + 400} width={960} height={140} fill="#9a6a44" />
                <g transform={`translate(${x0 + 700} ${y0 + 470}) scale(0.7)`}>
                  <Ramp x={0} y={0} />
                </g>
              </g>
            );
          })}
        </Stage>
      )}
      <Badge age={corners ? 70 : 60} f={f} />
      <BigText text="TOO GOOD AT GOODBYES." x={1100} y={170} appear={c("goodbyes")} exit={c("age70")} size={92} color={YELLOW} />
      <BigText text="9 JOBS · 4 CITIES · 0 WRINKLES" x={960} y={540} appear={c("nineJobs")} exit={c("rampCorner")} size={84} />
      <Sfx name="text-pop" at={4} />
      <Sfx name="whoosh" at={26} vol={0.3} />
      <Sfx name="whoosh" at={52} vol={0.3} />
      <Sfx name="whoosh" at={78} vol={0.3} />
      <Sfx name="text-pop" at={c("age70")} />
    </AbsoluteFill>
  );
};

export const F16Cakes = () => {
  const { f, c } = useScene3("mayaNever");
  const n = f < c("mailCake") ? 0 : Math.min(4, 1 + Math.floor((f - c("mailCake")) / 25));
  return (
    <AbsoluteFill style={{ backgroundColor: "#f2c48a" }}>
      <Stage>
        <Room wall="#f2d9b0" floor="#9a6a44" />
        {/* door mat */}
        <rect x={560} y={940} width={800} height={60} rx={20} fill="#c9a24a" stroke={INK} strokeWidth={5} />
        {f >= c("letters") && [0, 1, 2].map((i) => <Envelope key={i} x={420 + i * 90} y={600 - i * 30} s={0.6} r={-10 + i * 12} />)}
        {Array.from({ length: n }).map((_, i) => (
          <g key={i} transform={`translate(${700 + i * 190} ${950}) scale(${pop(f, c("mailCake") + i * 25)})`}>
            <LemonCake x={0} y={0} s={0.45} flat={i * 0.22} />
          </g>
        ))}
        <Person who="maya40" x={1650} y={1060} s={0.7} expr="happy" look={[-1, 0]} />
      </Stage>
      <BigText text="EVERY BIRTHDAY." x={960} y={170} appear={c("mailCake")} exit={c("flatter")} size={110} color={YELLOW} />
      <BigText text="A LITTLE FLATTER." x={960} y={170} appear={c("flatter")} size={110} />
      <Sfx name="paper-slide" at={c("letters")} vol={0.5} />
      <Sfx name="knock" at={c("mailCake")} vol={0.4} />
      <Sfx name="knock" at={c("mailCake") + 25} vol={0.4} />
      <Sfx name="knock" at={c("mailCake") + 50} vol={0.4} />
    </AbsoluteFill>
  );
};

export const F17CareHome = () => {
  const { f, c } = useScene3("age85");
  const env = f >= c("envelope");
  return (
    <AbsoluteFill style={{ backgroundColor: "#e8d6c0" }}>
      <Stage s={env ? lerp(f, [c("envelope"), c("photo1")], [1, 1.25], inOut) : 1} cx={760} cy={600}>
        <Room wall="#ead8c2" floor="#8a6a4a" wainscot="#d9c2a6" />
        <Window x={1400} y={160} w={380} h={330} sky="#f7c98a" />
        <Glow id="f17" x={600} y={500} r={600} color="#ffd27a" opacity={0.35} />
        <Armchair x={560} y={1000} s={0.95} color="#ff8a65" />
        <Person who="mayaOld" x={560} y={1000} s={0.9} pose="sit" expr={f >= c("openIt") ? "soft" : "happy"} look={[1, 0]} turn={0.3} rightHand={env ? [220, -360 + Math.sin(f / 2) * 4] : [80, -300 + Math.sin(f / 2) * 6]} holding={env ? <Envelope x={240} y={-380} s={0.45} r={-8} /> : undefined} />
        <Kid x={1150} y={1080} s={0.95} expr={env ? "curious" : "soft"} look={[-1, 0.2]} turn={-0.4} rightHand={f >= c("bringCake") && !env ? [-160, -380] : undefined} holding={f >= c("bringCake") && !env ? <LemonCake x={-170} y={-360} s={0.35} /> : undefined} />
      </Stage>
      <Vignette strength={0.3} />
      <Badge age={85} f={f} />
      <BigText text="FOR ONCE, YOU BRING THE CAKE." x={1050} y={170} appear={c("bringCake") + 6} exit={c("envelope")} size={78} color={YELLOW} />
      <BigText text="OPEN IT." x={1150} y={170} appear={c("openIt")} size={130} rot={-2} />
      <Sfx name="text-pop" at={4} />
      <Sfx name="paper-slide" at={c("envelope")} vol={0.6} />
    </AbsoluteFill>
  );
};

export const F18Photos = () => {
  const { f, c } = useScene3("photo1");
  const both = f >= c("photo2");
  const maya = f >= c("notOnly");
  return (
    <AbsoluteFill style={{ backgroundColor: "#1a1410" }}>
      {!maya ? (
        <Stage s={lerp(f, [0, c("notOnly")], [1, 1.08], inOut)}>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#2a2018" />
          <Glow id="f18" x={960} y={540} r={800} color="#ffcf7a" opacity={0.2} />
          <g transform={`translate(${both ? lerp(f, [c("photo2"), c("photo2") + 20], [0, -470], inOut) : 0} 0)`}>
            <ElenaPhoto id="p21" x={960} y={540} year="1921" r={-4} s={1.15} />
          </g>
          {both && (
            <g transform={`translate(${lerp(f, [c("photo2"), c("photo2") + 20], [900, 0], inOut)} 0)`}>
              <ElenaPhoto id="p75" x={1430} y={540} year="1975" r={4} s={1.15} />
            </g>
          )}
          {f >= c("sameFace") && (
            <g>
              <RedRing x={472} y={445} r={90} p={pop(f, c("sameFace"))} />
              <RedRing x={1412} y={445} r={90} p={pop(f, c("sameFace") + 6)} />
            </g>
          )}
        </Stage>
      ) : (
        <Stage s={lerp(f, [c("notOnly"), c("shop")], [1.2, 1.35], inOut)} cx={560} cy={560}>
          <Room wall="#ead8c2" floor="#8a6a4a" wainscot="#d9c2a6" />
          <Armchair x={560} y={1000} s={0.95} color="#ff8a65" />
          <Person who="mayaOld" x={560} y={1000} s={0.9} pose="sit" expr="happy" look={[1, -0.1]} turn={0.3} />
          <Heart x={760} y={420} start={c("notOnly") + 10} />
        </Stage>
      )}
      <Vignette strength={0.5} color="0,0,0" />
      <BigText text="1921" x={960} y={140} appear={c("y1921")} exit={c("photo2")} size={150} color={YELLOW} />
      <BigText text="1975" x={1430} y={140} appear={c("y1975")} exit={c("sameFace")} size={150} color={YELLOW} />
      <BigText text="SAME FACE." x={960} y={970} appear={c("sameFace") + 4} exit={c("notOnly")} size={150} color={YELLOW} rot={-2} />
      <BigText text="NOT ONE DAY OLDER." x={960} y={140} appear={c("notOlder")} exit={c("notOnly")} size={100} />
      <BigText text="YOU'RE NOT THE ONLY ONE." x={1200} y={170} appear={c("notOnly") + 6} size={88} color={YELLOW} />
      <Sfx name="paper-slide" at={4} vol={0.5} />
      <Sfx name="paper-slide" at={c("photo2")} vol={0.5} />
      <Sfx name="low-boom" at={c("sameFace") + 4} vol={0.6} />
      <Sfx name="sparkle" at={c("notOnly") + 6} vol={0.4} />
    </AbsoluteFill>
  );
};

export const F19Elena = () => {
  const { f, c } = useScene3("shop");
  const phase = f < c("others") ? 0 : f < c("shark") ? 1 : f < c("bloodSamples") ? 2 : 3;
  return (
    <AbsoluteFill style={{ backgroundColor: "#9fd6f0" }}>
      {phase === 0 && (
        <Stage s={f >= c("looksUp") ? lerp(f, [c("looksUp"), c("looksUp") + 30], [1, 1.35], inOut) : 1} cx={760} cy={520}>
          <Outdoors top="#ffcf9a" bottom="#ffe9c8" ground="#b9a68f" groundY={900} skyline="#e0b89a" />
          <FlowerShop x={760} y={900} s={1.1} />
          <g transform="translate(-10 0)">
            <Person who="elena" x={560} y={760} s={0.55} expr={f >= c("tookYou") ? "happy" : f >= c("looksUp") ? "soft" : "neutral"} look={f >= c("looksUp") ? [1, 0] : [0, 0.6]} turn={0.3} />
          </g>
          <Kid x={1500} y={1080} s={0.95} expr={f >= c("looksUp") ? "surprised" : "curious"} look={[-1, -0.2]} turn={-0.4} />
          {f >= c("tookYou") && f < c("others") && <Bubble x={600} y={330} w={520} h={130} text="Took you long enough." start={c("tookYou")} tail="left" size={46} />}
        </Stage>
      )}
      {phase === 1 && (
        <Stage>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#0b1430" />
          <StarSky twinkle={false} />
          <Globe x={960} y={600} r={380} spin={f / 400} night />
          {Array.from({ length: 30 }).map((_, i) => {
            const a = i * 2.39996;
            const rr = Math.sqrt((i + 0.5) / 30) * 340;
            return <circle key={i} cx={960 + Math.cos(a) * rr} cy={600 + Math.sin(a) * rr} r={10} fill={YELLOW} opacity={fadeIn(f, c("dozen") + i * 2, 6)} style={{ filter: "drop-shadow(0 0 8px #ffd23f)" }} />;
          })}
        </Stage>
      )}
      {phase === 2 && (
        <Stage>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#0b2a40" />
          <Glow id="f19s" x={960} y={500} r={700} color="#7fc4ec" opacity={0.2} />
          <Shark x={lerp(f, [c("shark"), c("bloodSamples")], [1300, 800], (t) => t)} y={520} s={1.2} />
        </Stage>
      )}
      {phase === 3 && (
        <Stage s={lerp(f, [c("bloodSamples"), c("tvOn")], [1, 1.3], inOut)}>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#140a10" />
          <Glow id="f19v" x={960} y={500} r={500} color="#c2273a" opacity={0.35} />
          <Vial x={960} y={600} s={1.6} r={-6} label="PATIENT 0417" />
          <RedRing x={960} y={470} r={240} p={pop(f, c("bloodSamples") + 6)} />
        </Stage>
      )}
      <Vignette strength={0.3} />
      <BigText text="ELENA" x={420} y={900} appear={c("elenaName")} exit={c("others")} size={150} color={YELLOW} rot={-3} />
      <BigText text="BORN BEFORE 1903" x={420} y={1010} appear={c("airplane")} exit={c("others")} size={80} />
      <BigText text="A FEW DOZEN OF US." x={960} y={150} appear={c("dozen") + 6} exit={c("shark")} size={110} color={YELLOW} />
      <BigText text="MOVE EVERY 10 YEARS." x={960} y={960} appear={c("moveTen")} exit={c("shark")} size={96} />
      <BigText text="GREENLAND SHARK" x={960} y={150} appear={c("shark")} exit={c("four100")} size={110} />
      <BigText text="≈ 400 YEARS?" x={960} y={150} appear={c("four100")} exit={c("bloodSamples")} size={140} color={YELLOW} />
      <BigText text="BLOOD SAMPLES." x={960} y={960} appear={c("bloodSamples") + 6} size={130} color="#ff6b6b" />
      <Sfx name="city-wind" at={0} vol={0.25} dur={90} />
      <Sfx name="door-creak" at={c("looksUp") - 10} vol={0.3} />
      <Sfx name="notify-pop" at={c("tookYou")} vol={0.5} />
      <Sfx name="sparkle" at={c("dozen") + 6} vol={0.4} />
      <Sfx name="ocean" at={c("shark")} vol={0.35} dur={Math.max(1, c("bloodSamples") - c("shark"))} />
      <Sfx name="low-boom" at={c("bloodSamples") + 6} vol={0.7} />
    </AbsoluteFill>
  );
};

export const F20News = () => {
  const { f, c } = useScene3("tvOn");
  const map = f >= c("findAll");
  return (
    <AbsoluteFill style={{ backgroundColor: "#141a33" }}>
      {!map ? (
        <Stage s={lerp(f, [c("yourDoctor"), c("yourDoctor") + 40], [1, 1.45], inOut)} cx={lerp(f, [c("yourDoctor"), c("yourDoctor") + 40], [960, 1100], inOut)} cy={lerp(f, [c("yourDoctor"), c("yourDoctor") + 40], [540, 420], inOut)}>
          <Room wall="#2a2f50" floor="#2a2030" wainscot="#22263f" />
          <Glow id="f20" x={1150} y={330} r={600} color="#7fc4ec" opacity={0.35} />
          <NewsTV x={1150} y={330} s={1.1} headline={f >= c("single") ? "…FROM ONE BLOOD SAMPLE" : "KEY TO STOPPING AGING FOUND"}>
            {f >= c("scientist") ? <Person who="doctorOld" x={0} y={210} s={0.42} expr="happy" /> : <Vial x={0} y={30} s={0.7} label="PATIENT 0417" />}
          </NewsTV>
          <Armchair x={420} y={1000} s={0.8} color="#ff8a65" />
          <Person who="mayaOld" x={420} y={1000} s={0.78} pose="sit" expr="surprised" look={[1, -0.4]} turn={0.3} />
          <Person who="elena" x={1650} y={1060} s={0.85} expr={f >= c("pale") ? "surprised" : "curious"} look={[-1, -0.3]} turn={-0.4} />
          <Kid x={760} y={1080} s={0.85} expr={f >= c("yourDoctor") ? "surprised" : "curious"} look={[1, -0.5]} turn={0.4} />
        </Stage>
      ) : (
        <Stage s={lerp(f, [c("findAll"), c("choose")], [1, 1.2], inOut)}>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#0b1430" />
          <StarSky twinkle={false} />
          <Globe x={960} y={600} r={380} spin={f / 400} night />
          {Array.from({ length: 30 }).map((_, i) => {
            const a = i * 2.39996;
            const rr = Math.sqrt((i + 0.5) / 30) * 340;
            const red = f >= c("findAll") + i * 2;
            return <circle key={i} cx={960 + Math.cos(a) * rr} cy={600 + Math.sin(a) * rr} r={10} fill={red ? "#ff4f4f" : YELLOW} style={{ filter: `drop-shadow(0 0 8px ${red ? "#ff4f4f" : "#ffd23f"})` }} />;
          })}
        </Stage>
      )}
      <Vignette strength={0.45} color="0,0,0" />
      <BigText text="45 YEARS AGO." x={960} y={980} appear={c("fortyFive") + 6} exit={c("scientist")} size={110} color={YELLOW} />
      <BigText text="YOUR DOCTOR." x={960} y={980} appear={c("yourDoctor") + 10} exit={c("pale")} size={130} color="#ff6b6b" />
      <BigText text="THEY FIND ALL OF US." x={960} y={150} appear={c("findAll") + 10} size={110} color="#ff6b6b" />
      <Sfx name="static" at={4} vol={0.25} dur={20} />
      <Sfx name="riser" at={c("single") - 10} vol={0.35} />
      <Sfx name="low-boom" at={c("yourDoctor") + 10} vol={0.7} />
      <Sfx name="low-boom" at={c("findAll") + 10} vol={0.6} />
    </AbsoluteFill>
  );
};

export const F21Choice = () => {
  const { f, c } = useScene3("choose");
  const aOn = f >= c("optA") && f < c("optB");
  const bOn = f >= c("optB") && f < c("cantBoth");
  const flash = Math.floor(f / 5) % 3 === 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#111" }}>
      <Stage>
        <defs>
          <clipPath id="f21a">
            <rect x={-100} y={-100} width={1060} height={1300} />
          </clipPath>
          <clipPath id="f21b">
            <rect x={960} y={-100} width={1100} height={1300} />
          </clipPath>
        </defs>
        <g clipPath="url(#f21a)" opacity={bOn ? 0.45 : 1}>
          <rect x={-100} y={-100} width={1060} height={1300} fill="#2a3a6a" />
          {aOn && flash && <rect x={-100} y={-100} width={1060} height={1300} fill="#fff" opacity={0.35} />}
          {[150, 330, 800].map((x, i) => (
            <g key={x} transform={`translate(${x} ${300 + (i % 2) * 60})`}>
              <rect x={-60} y={-40} width={120} height={80} rx={10} fill="#2b2d36" stroke={INK} strokeWidth={5} />
              <circle r={24} fill="#7fc4ec" stroke={INK} strokeWidth={4} />
            </g>
          ))}
          <Kid x={480} y={1080} s={0.95} expr="soft" look={[0, -0.4]} rightHand={[120, -780]} holding={<Vial x={130} y={-820} s={0.6} label="PATIENT 0417" />} />
        </g>
        <g clipPath="url(#f21b)" opacity={aOn ? 0.45 : 1}>
          <rect x={960} y={-100} width={1100} height={1300} fill="#070b1f" />
          <StarSky twinkle={false} />
          <rect x={1700} y={300} width={180} height={220} fill="#ffd27a" stroke={INK} strokeWidth={6} />
          <g transform="translate(1790 520) scale(0.3)">
            <Person who="mayaOld" x={0} y={0} s={1} expr="sad" look={[-1, 0]} />
          </g>
          <Person who="elena" x={1250} y={1060} s={0.85} pose="walk" expr="soft" look={[-1, 0]} flip />
          <Kid x={1450} y={1080} s={0.9} pose="walk" expr="sad" look={[1, -0.3]} />
        </g>
        <rect x={950} y={-100} width={20} height={1300} fill="#fff" stroke={INK} strokeWidth={4} />
      </Stage>
      <BigText text="A: TELL THE WORLD" x={480} y={170} appear={c("optA")} size={92} color={aOn ? YELLOW : "#fff"} rot={-3} />
      <BigText text="B: KEEP THE SECRET" x={1440} y={170} appear={c("optB")} size={92} color={bOn ? YELLOW : "#fff"} rot={3} />
      <BigText text="CHOOSE." x={960} y={540} appear={4} exit={c("optA")} size={180} color={YELLOW} />
      <BigText text="YOU CAN'T DO BOTH." x={960} y={930} appear={c("cantBoth")} size={100} color="#ff6b6b" />
      <Sfx name="low-boom" at={4} vol={0.5} />
      <Sfx name="whoosh" at={c("optA")} vol={0.5} />
      <Sfx name="whoosh" at={c("optB")} vol={0.5} />
      <Sfx name="tick-tock" at={c("cantBoth")} vol={0.5} />
    </AbsoluteFill>
  );
};

export const F22Outro = () => {
  const { f, c } = useScene3("whatWould");
  const liked = f >= c("like") + 6;
  const subbed = f >= c("subscribe") + 6;
  return (
    <AbsoluteFill style={{ backgroundColor: "#f2c48a" }}>
      <Stage>
        <Room wall="#f2d9b0" floor="#9a6a44" wainscot="#e9c088" />
        <Glow id="f22" x={960} y={500} r={700} color="#ffd27a" opacity={0.4} />
        <rect x={560} y={760} width={800} height={34} rx={10} fill="#a0683f" stroke={INK} strokeWidth={6} />
        <LemonCake x={960} y={760} s={0.8} candles={3} lit />
        <Armchair x={420} y={1000} s={0.8} color="#ff8a65" />
        <Person who="mayaOld" x={420} y={1000} s={0.78} pose="sit" expr="happy" look={[1, 0]} turn={0.3} />
        <Kid x={1250} y={1080} s={0.9} expr="happy" look={[-1, 0]} turn={-0.4} />
        <Person who="elena" x={1600} y={1060} s={0.85} expr="happy" look={[-1, 0]} turn={-0.4} />
      </Stage>
      <BigText text="A OR B?" x={960} y={200} appear={2} exit={c("like")} size={190} color={YELLOW} rot={-3} />
      <BigText text="VOTE IN THE COMMENTS" x={960} y={380} appear={c("vote")} exit={c("like")} size={84} />
      <BigText text="PART 2 →" x={1560} y={560} appear={c("part2") + 4} exit={c("like")} size={110} color={YELLOW} rot={4} />
      {f >= c("like") && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 160, display: "flex", justifyContent: "center", gap: 40, scale: String(pop(f, c("like"))) }}>
          <div style={{ fontFamily: "Inter Display", fontWeight: 900, fontSize: 92, padding: "24px 60px", borderRadius: 60, border: `8px solid ${INK}`, background: liked ? "#3ea6ff" : "#fff", color: liked ? "#fff" : INK }}>👍 LIKE</div>
          <div style={{ fontFamily: "Inter Display", fontWeight: 900, fontSize: 92, padding: "24px 60px", borderRadius: 60, border: `8px solid ${INK}`, background: subbed ? "#555" : "#ff2d2d", color: "#fff" }}>{subbed ? "SUBSCRIBED ✓" : "SUBSCRIBE"}</div>
        </div>
      )}
      <Sfx name="text-pop" at={2} />
      <Sfx name="text-pop" at={c("vote")} />
      <Sfx name="sparkle" at={c("part2") + 4} vol={0.4} />
      <Sfx name="snooze-click" at={c("like") + 6} vol={0.7} />
      <Sfx name="snooze-click" at={c("subscribe") + 6} vol={0.7} />
      <Sfx name="sparkle" at={c("subscribe") + 7} vol={0.45} />
    </AbsoluteFill>
  );
};

export const _actBUnused = { Dog, Heart };

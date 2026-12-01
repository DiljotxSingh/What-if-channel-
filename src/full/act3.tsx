import { AbsoluteFill } from "remotion";
import { Bowl, Dog } from "../demo/Dog";
import { BeanCan, Kid } from "../demo/Kid";
import { BigText, Bubble, Glow, Heart, INK, Stage, Vignette, YELLOW, inOut, lerp, pop } from "./kit";
import { Astronaut, Boat, Capsule, Doctor, Globe, Helicopter, ISS, Radio, StarSky } from "./props";
import { Cross, Outdoors, Room, Sfx, useScene } from "./scene-kit";

// ACT 3 — Biscuit, the sky, the station, the radio, the choice.

export const S37Follows = () => {
  const { f, c } = useScene("follows");
  const phase = f < c("sleeps") ? 0 : f < c("talkLoud") ? 1 : 2;
  const walkX = lerp(f, [0, c("sleeps")], [200, 1400], (t) => t);
  return (
    <AbsoluteFill style={{ backgroundColor: "#9fd6f0" }}>
      {phase === 0 && (
        <Stage>
          <Outdoors top="#7fc4ec" bottom="#d9f1ff" ground="#aeb7c2" groundY={860} skyline="#b9c7d6" />
          <Kid x={walkX} y={1040} s={0.9} pose="walk" expr="happy" turn={0.4} look={[1, 0]} />
          <Dog x={walkX - 330} y={1040 + Math.abs(Math.sin(f * 0.45)) * -10} s={0.85} expr="happy" wag={3} look={[1, 0]} />
        </Stage>
      )}
      {phase >= 1 && (
        <Stage>
          <Room wall="#3d5c6e" floor="#6d4a30" />
          <Glow id="s37lamp" x={300} y={400} r={500} color="#ffd27a" opacity={0.5} />
          <rect x={300} y={560} width={1300} height={280} rx={50} fill="#8a3f52" stroke={INK} strokeWidth={6} />
          <rect x={300} y={480} width={1300} height={140} rx={50} fill="#9c4a5e" stroke={INK} strokeWidth={6} />
          <Kid x={820} y={1000} s={1.0} pose="sit" expr={phase === 1 ? "soft" : "happy"} turn={0.4} look={[1, 0.3]} />
          <Dog x={1150} y={1000} s={1.0} expr={phase === 1 ? "happy" : "neutral"} wag={phase === 1 ? 0.5 : 2} headTilt={phase === 2 && f >= c("tilts") ? 22 : 0} look={[-0.8, 0]} />
          {phase === 2 && <Bubble x={1300} y={300} w={760} h={150} text="…so THAT'S why I hate Mondays." start={c("talkLoud") + 4} tail="left" size={46} />}
        </Stage>
      )}
      <Vignette strength={0.3} />
      <BigText text="BEST FRIENDS." x={960} y={160} appear={6} exit={c("sleeps")} size={120} color={YELLOW} />
      <Sfx name="footstep" at={4} vol={0.4} />
      <Sfx name="footstep" at={18} vol={0.4} />
      <Sfx name="footstep" at={32} vol={0.4} />
      <Sfx name="tail-thump" at={c("sleeps") + 10} vol={0.5} />
      <Sfx name="boing" at={c("tilts")} vol={0.35} />
    </AbsoluteFill>
  );
};

export const S38NightSky = () => {
  const { f, c } = useScene("twoWeeks");
  const tilt = lerp(f, [c("everyLight"), c("stars")], [0, 1], inOut);
  const roof = f >= c("roof") - 4;
  return (
    <AbsoluteFill style={{ backgroundColor: "#070b1f" }}>
      {!roof ? (
        <Stage s={1} cx={960} cy={540 + 500 * (1 - tilt)}>
          <g opacity={lerp(f, [c("everyLight"), c("stars")], [0.2, 1])}>
            <StarSky milky={lerp(f, [c("milky"), c("milky") + 40], [0, 1])} />
          </g>
          <g transform="translate(0 500)">
            <Outdoors top="#070b1f00" bottom="#1b2350" ground="#0b0f1f" groundY={900} skyline="#141a33" />
          </g>
        </Stage>
      ) : (
        <Stage s={lerp(f, [c("roof"), c("seeIt")], [1.1, 1], inOut)}>
          <StarSky milky={1} />
          <rect x={-300} y={800} width={2520} height={600} fill="#1c2238" stroke={INK} strokeWidth={6} />
          <Kid x={820} y={960} s={0.95} pose="sit" expr={f >= c("seeIt") ? "surprised" : "soft"} look={[0.4, -1]} />
          <Dog x={1150} y={960} s={0.85} expr="neutral" look={[0.3, -1]} wag={1} />
        </Stage>
      )}
      <Vignette strength={0.5} color="0,0,0" />
      <BigText text="2 WEEKS LATER" x={960} y={160} appear={4} exit={c("everyLight")} size={110} />
      <BigText text="EVERY LIGHT: OFF." x={960} y={160} appear={c("everyLight") + 4} exit={c("milky")} size={100} color={YELLOW} />
      <BigText text="THE MILKY WAY." x={960} y={160} appear={c("milky") + 6} exit={c("roof") - 4} size={110} />
      <Sfx name="city-wind" at={0} vol={0.3} />
      <Sfx name="sparkle" at={c("stars")} vol={0.4} />
      <Sfx name="riser" at={c("seeIt") - 20} vol={0.3} />
    </AbsoluteFill>
  );
};

export const S39Dot = () => {
  const { f, c } = useScene("dot");
  const end = c("disappears") + 10;
  const x = lerp(f, [0, end], [140, 1650], (t) => t);
  const y = 520 - Math.sin(lerp(f, [0, end], [0, Math.PI], (t) => t)) * 260;
  const dotOn = f < c("disappears") + 4 ? 1 : lerp(f, [c("disappears") + 4, c("disappears") + 16], [1, 0]);
  const plane = f >= c("planesBlink") - 6 && f < c("crosses");
  const blink = Math.floor(f / 10) % 2 === 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#070b1f" }}>
      <Stage>
        <StarSky milky={0.6} />
        <circle cx={x} cy={y} r={9} fill="#fff" opacity={dotOn} style={{ filter: "drop-shadow(0 0 10px #fff) drop-shadow(0 0 24px #cfe8ff)" }} />
        {plane && (
          <g transform={`translate(${1500 - (f - c("planesBlink")) * 3} 250)`}>
            <circle cx={-14} cy={0} r={6} fill={blink ? "#ff3b3b" : "#3a0d0d"} style={blink ? { filter: "drop-shadow(0 0 10px #ff3b3b)" } : undefined} />
            <circle cx={14} cy={0} r={6} fill={!blink ? "#4bff7a" : "#0d3a1a"} style={!blink ? { filter: "drop-shadow(0 0 10px #4bff7a)" } : undefined} />
          </g>
        )}
        <rect x={-300} y={900} width={2520} height={600} fill="#1c2238" stroke={INK} strokeWidth={6} />
        <Kid x={800} y={1080} s={0.6} pose="sit" expr="surprised" look={[Math.max(-1, Math.min(1, (x - 800) / 500)), -1]} />
        <Dog x={1040} y={1080} s={0.55} expr="neutral" look={[Math.max(-1, Math.min(1, (x - 1040) / 500)), -1]} wag={0.6} />
      </Stage>
      <Vignette strength={0.5} color="0,0,0" />
      <BigText text="FASTER THAN A STAR." x={960} y={150} appear={c("faster")} exit={c("steady")} size={100} />
      <BigText text="STEADY." x={700} y={150} appear={c("steady")} exit={c("planesBlink")} size={120} color={YELLOW} />
      <BigText text="NOT BLINKING." x={1250} y={150} appear={c("notBlinking")} exit={c("planesBlink")} size={110} />
      <BigText text="PLANES BLINK." x={1450} y={380} appear={c("planesBlink")} exit={c("crosses")} size={90} color="#ff6b6b" />
      <BigText text="THIS DOESN'T." x={700} y={150} appear={c("thisDoesnt")} exit={c("crosses")} size={110} color={YELLOW} />
      <Sfx name="sparkle" at={2} vol={0.35} />
      <Sfx name="riser" at={c("crosses")} vol={0.3} />
    </AbsoluteFill>
  );
};

export const S40Station = () => {
  const { f, c } = useScene("knowWhat");
  const a = (f / 140) * Math.PI * 2 - Math.PI / 2;
  const rx = 560;
  const ry = 200;
  const ix = 960 + Math.cos(a) * rx;
  const iy = 640 + Math.sin(a) * ry;
  const behind = Math.sin(a) < -0.2 && Math.abs(Math.cos(a)) < 0.6;
  return (
    <AbsoluteFill style={{ backgroundColor: "#070b1f" }}>
      <Stage s={lerp(f, [0, c("iss") + 10], [1.3, 1], inOut)}>
        <StarSky twinkle={false} />
        <ellipse cx={960} cy={640} rx={rx} ry={ry} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="12 14" opacity={0.4} />
        {behind && <ISS x={ix} y={iy} s={0.35} r={-10} />}
        <Globe x={960} y={640} r={300} spin={f / 300} />
        {!behind && <ISS x={ix} y={iy} s={0.35} r={-10} />}
      </Stage>
      <Vignette strength={0.45} color="0,0,0" />
      <BigText text="THE INTERNATIONAL SPACE STATION" x={960} y={140} appear={c("iss")} size={84} color={YELLOW} />
      <BigText text="1 ORBIT ≈ 90 MIN" x={380} y={960} appear={c("circles") + 8} size={60} rot={-2} />
      <BigText text="≈ 400 KM UP" x={960} y={960} appear={c("kilometers")} size={60} rot={2} />
      <BigText text="CREWED SINCE 2000" x={1540} y={960} appear={c("sinceYear")} size={60} rot={-2} />
      <Sfx name="riser" at={0} vol={0.35} />
      <Sfx name="low-boom" at={c("iss")} vol={0.5} />
      <Sfx name="text-pop" at={c("circles") + 8} />
      <Sfx name="text-pop" at={c("kilometers")} />
      <Sfx name="text-pop" at={c("sinceYear")} />
    </AbsoluteFill>
  );
};

export const S41Twist = () => {
  const { f, c } = useScene("heartStops");
  const beat = f < c("werent") ? 1 + 0.05 * Math.max(0, Math.sin(f * 0.5)) ** 8 : 1;
  const space = f >= c("werent") - 2;
  return (
    <AbsoluteFill style={{ backgroundColor: "#140d1f" }}>
      {!space ? (
        <Stage s={2.2 * beat} cx={960} cy={420}>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#1c2238" />
          <StarSky milky={0.5} />
          <Kid x={960} y={1080} s={1.0} expr="surprised" look={[0, -0.6]} />
        </Stage>
      ) : (
        <Stage s={lerp(f, [c("werent"), c("noSleep")], [1.4, 1.1], inOut)}>
          <StarSky twinkle={false} />
          <Globe x={960} y={1500} r={900} spin={f / 900} night />
          <ISS x={960} y={420} s={1.25} r={-6} />
          {[930, 990].map((wx, i) => (
            <circle key={wx} cx={wx} cy={418} r={9} fill="#ffe680" opacity={0.6 + 0.4 * Math.sin(f / 5 + i)} style={{ filter: "drop-shadow(0 0 10px #ffe680)" }} />
          ))}
        </Stage>
      )}
      <Vignette strength={0.55} color="0,0,0" />
      <BigText text="EVERYONE ON EARTH VANISHED." x={960} y={930} appear={c("everyoneVanished")} exit={c("werent") - 2} size={90} />
      <BigText text="BUT THEY WEREN'T ON EARTH." x={960} y={930} appear={c("werent") + 4} size={96} color={YELLOW} />
      <Sfx name="tail-thump" at={4} vol={0.8} />
      <Sfx name="tail-thump" at={11} vol={0.8} />
      <Sfx name="tail-thump" at={30} vol={0.8} />
      <Sfx name="tail-thump" at={37} vol={0.8} />
      <Sfx name="riser" at={c("werent") - 30} vol={0.45} />
      <Sfx name="low-boom" at={c("werent")} vol={0.8} />
    </AbsoluteFill>
  );
};

export const S42RadioShop = () => {
  const { f, c } = useScene("noSleep");
  const smash = c("extinguisher") + 6;
  const swing = lerp(f, [smash - 10, smash], [0, 1], inOut) - lerp(f, [smash + 6, smash + 16], [0, 1]);
  const shards = Array.from({ length: 16 }, (_, i) => [Math.cos(i * 1.7) * (8 + (i % 5) * 4), -10 - (i % 4) * 6, i]);
  return (
    <AbsoluteFill style={{ backgroundColor: "#ffb07a" }}>
      <Stage>
        <Outdoors top="#ff8a5a" bottom="#ffd9a0" ground="#aeb7c2" groundY={860} />
        <circle cx={300} cy={760} r={130} fill="#fff1b8" />
        <rect x={700} y={200} width={1100} height={660} fill="#4f7fbf" stroke={INK} strokeWidth={6} />
        <rect x={700} y={200} width={1100} height={120} fill="#2b2d36" stroke={INK} strokeWidth={6} />
        <text x={1250} y={285} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={76} fill="#ffd23f">
          RADIO SHACKUP
        </text>
        <rect x={780} y={380} width={940} height={420} fill="#bfe4f2" opacity={f < smash ? 0.85 : 0.15} stroke={INK} strokeWidth={6} />
        {f >= smash &&
          shards.map(([vx, vy, i]) => {
            const t = f - smash;
            return <path key={i} d="M 0 0 L 26 8 L 8 30 Z" fill="#dff4ff" stroke={INK} strokeWidth={2} transform={`translate(${900 + vx * t} ${600 + vy * t + 0.9 * t * t}) rotate(${t * 20 * (i % 2 ? 1 : -1)})`} opacity={lerp(t, [20, 40], [1, 0])} />;
          })}
        <Kid
          x={lerp(f, [c("sunrise"), smash - 10], [-200, 560], (t) => t)}
          y={1060}
          s={1.0}
          pose={f < smash - 10 ? "walk" : "stand"}
          expr={f >= c("sorry") ? "soft" : "surprised"}
          turn={0.5}
          look={[1, 0]}
          leftHand={[40 + swing * 200, -360 - swing * 60]}
          rightHand={[100 + swing * 200, -330 - swing * 60]}
          holding={
            <g transform={`translate(${70 + swing * 200} ${-350 - swing * 60}) rotate(${-60 + swing * 80})`}>
              <rect x={-36} y={-110} width={72} height={190} rx={30} fill="#e5533d" stroke={INK} strokeWidth={6} />
              <rect x={-16} y={-140} width={32} height={34} fill="#2b2d36" stroke={INK} strokeWidth={4} />
            </g>
          }
        />
      </Stage>
      <Vignette strength={0.3} />
      <BigText text="SUNRISE." x={420} y={170} appear={c("sunrise")} exit={smash} size={110} color={YELLOW} rot={-3} />
      <BigText text="CRASH!" x={1200} y={500} appear={smash} exit={c("sorry")} size={200} color={YELLOW} rot={-8} shake />
      <BigText text="SORRY, NOBODY." x={1250} y={170} appear={c("sorry")} size={110} rot={3} />
      <Sfx name="footstep" at={c("sunrise") + 4} vol={0.4} />
      <Sfx name="footstep" at={c("sunrise") + 14} vol={0.4} />
      <Sfx name="glass-smash" at={smash} vol={0.8} />
      <Sfx name="text-pop" at={c("sorry")} vol={0.4} />
    </AbsoluteFill>
  );
};

export const S43RadioFacts = () => {
  const { f, c } = useScene("real");
  const radioIn = f >= c("handheldPick");
  return (
    <AbsoluteFill style={{ backgroundColor: "#0d1430" }}>
      <Stage>
        <StarSky twinkle={false} />
        <Globe x={960} y={1500} r={800} spin={f / 900} />
        <ISS x={560} y={300} s={0.9} r={-6} />
        <Astronaut x={560} y={300} s={0.32} visor="#7fd3ff" wave />
        {[0, 1, 2].map((i) => {
          const t = ((f * 1.2 + i * 20) % 60) / 60;
          return <path key={i} d={`M ${560 + t * 300} ${360 + t * 380} q 60 -40 120 0`} stroke={YELLOW} strokeWidth={8} fill="none" opacity={1 - t} strokeLinecap="round" />;
        })}
        {radioIn && <Radio x={1450} y={760} s={1.3 * pop(f, c("handheldPick"))} display={f >= c("transmits") ? "145.800" : "---.---"} glow={f >= c("transmits")} waves={f >= c("transmits") ? 1 : 0} />}
      </Stage>
      <Vignette strength={0.4} color="0,0,0" />
      <BigText text="FACT:" x={300} y={170} appear={2} exit={c("handheldPick")} size={110} color={YELLOW} rot={-4} />
      <BigText text="AMATEUR RADIO ON THE ISS" x={1100} y={170} appear={c("astroRadio")} exit={c("handheldPick")} size={84} />
      <BigText text="ANY HANDHELD CAN HEAR IT" x={960} y={170} appear={c("handheldPick")} exit={c("transmits")} size={84} />
      <BigText text="145.8 MHz" x={960} y={170} appear={c("megahertz") - 10} size={150} color={YELLOW} />
      <Sfx name="radio-click" at={c("astroRadio")} vol={0.5} />
      <Sfx name="text-pop" at={c("handheldPick")} />
      <Sfx name="sparkle" at={c("megahertz") - 10} vol={0.45} />
    </AbsoluteFill>
  );
};

export const S44Static = () => {
  const { f, c } = useScene("findHandheld");
  const disp = f >= c("frequency") + 6 ? "145.800" : f >= c("batteries") ? "---.---" : "";
  const staticOn = (f >= c("static1") && f < c("nextPass")) || (f >= c("static2") && f < c("thirdPass"));
  const bark = f >= c("barks") && f < c("barks") + 50;
  return (
    <AbsoluteFill style={{ backgroundColor: "#4a3a5a" }}>
      <Stage>
        <Room wall="#5a4a6a" floor="#3a2a2a" />
        <rect x={-100} y={640} width={2200} height={60} fill="#8a5a3a" stroke={INK} strokeWidth={6} />
        <Kid x={700} y={1060} s={1.05} expr={staticOn ? "sad" : bark ? "surprised" : "curious"} look={[1, -0.2]} turn={0.4} rightHand={[250, -400]} holding={<Radio x={260} y={-300} s={0.6} display={disp} glow={disp === "145.800"} />} />
        <Dog x={1350} y={1060} s={1.0} expr={bark ? "excited" : "neutral"} look={[-1, -0.6]} wag={bark ? 4 : 1} headTilt={bark ? -10 : 0} />
        {f >= c("batteries") && f < c("frequency") && (
          <g transform={`translate(1100 420) scale(${pop(f, c("batteries"))})`}>
            {[0, 1].map((i) => (
              <g key={i} transform={`translate(${i * 90} 0)`}>
                <rect x={-30} y={-80} width={60} height={160} rx={10} fill="#2b2d36" stroke={INK} strokeWidth={6} />
                <rect x={-30} y={-80} width={60} height={50} rx={10} fill="#e5533d" stroke={INK} strokeWidth={6} />
              </g>
            ))}
          </g>
        )}
        {staticOn &&
          Array.from({ length: 6 }).map((_, i) => (
            <path key={i} d={`M ${1000} ${260 + i * 30} l 20 -10 l 20 20 l 20 -20 l 20 20 l 20 -20 l 20 20`} stroke="#fff" strokeWidth={4} fill="none" opacity={(f + i) % 3 === 0 ? 0.2 : 0.9} />
          ))}
      </Stage>
      <Vignette strength={0.35} />
      <BigText text="HANDHELD ✓" x={1400} y={170} appear={c("findHandheld") + 4} exit={c("batteries")} size={90} />
      <BigText text="BATTERIES ✓" x={1400} y={170} appear={c("batteries")} exit={c("frequency")} size={90} />
      <BigText text="145.800 ✓" x={1400} y={170} appear={c("frequency") + 6} exit={c("static1")} size={100} color={YELLOW} />
      <BigText text="…STATIC." x={1400} y={170} appear={c("static1")} exit={c("nextPass")} size={110} />
      <BigText text="+90 MIN" x={1400} y={170} appear={c("nextPass")} exit={c("static2")} size={110} color={YELLOW} />
      <BigText text="…STATIC." x={1400} y={170} appear={c("static2")} exit={c("thirdPass")} size={110} />
      <BigText text="PASS #3" x={1400} y={170} appear={c("thirdPass")} exit={c("barks")} size={110} color={YELLOW} />
      <BigText text="WOOF! WOOF!" x={1400} y={420} appear={c("barks") + 4} size={130} color={YELLOW} rot={-6} shake />
      <Sfx name="radio-click" at={c("batteries") + 2} vol={0.5} />
      <Sfx name="static" at={c("static1")} vol={0.5} dur={Math.max(1, c("nextPass") - c("static1"))} />
      <Sfx name="static" at={c("static2")} vol={0.5} dur={Math.max(1, c("thirdPass") - c("static2"))} />
      <Sfx name="bark" at={c("barks") + 4} vol={0.8} />
      <Sfx name="bark" at={c("barks") + 22} vol={0.7} />
    </AbsoluteFill>
  );
};

export const S45Voice = () => {
  const { f, c } = useScene("voice");
  const crying = f >= c("laughingCrying");
  const kx = 800;
  const ky = 1060;
  const ks = 1.25;
  return (
    <AbsoluteFill style={{ backgroundColor: "#2b2244" }}>
      <Stage s={lerp(f, [0, c("press")], [1.15, 1], inOut)}>
        <Room wall="#3a2f5a" floor="#3a2a2a" />
        <Glow id="s45r" x={1250} y={500} r={420} color="#b6ff8a" opacity={0.35} />
        <Kid x={kx} y={ky} s={ks} expr={crying ? "happy" : f >= c("press") ? "surprised" : "surprised"} look={[1, -0.3]} turn={0.4} rightHand={[330, -420]} holding={<Radio x={340} y={-320} s={0.55} display="145.800" glow waves={1} />} />
        {crying &&
          [-46, 46].map((ex, i) => {
            const t = ((f + i * 10) % 30) / 30;
            return <ellipse key={ex} cx={kx + (ex + 0.4 * 26) * ks} cy={ky + (-575 + 30 + t * 120) * ks} rx={10} ry={16} fill="#7fd3ff" stroke={INK} strokeWidth={3} opacity={1 - t} />;
          })}
        <Bubble x={1420} y={260} w={700} h={150} text={f >= c("asking") ? "…can anyone hear us?" : "…krrsh…hello?…"} start={c("crackly")} tail="left" size={48} />
      </Stage>
      <Vignette strength={0.4} />
      <BigText text="A VOICE." x={480} y={170} appear={2} exit={c("press")} size={130} color={YELLOW} rot={-3} />
      <BigText text="YES! I'M HERE!" x={960} y={930} appear={c("press") + 6} exit={c("laughingCrying")} size={110} rot={-2} shake />
      <BigText text="LAUGHING + CRYING" x={960} y={930} appear={c("laughingCrying")} size={100} color={YELLOW} />
      <Sfx name="static" at={0} vol={0.3} dur={Math.max(1, c("press"))} />
      <Sfx name="radio-click" at={c("press")} vol={0.7} />
      <Sfx name="sparkle" at={c("laughingCrying")} vol={0.45} />
    </AbsoluteFill>
  );
};

export const S46Astronauts = () => {
  const { f, c } = useScene("calling");
  const happy = f >= c("wrong");
  const bob = (i: number) => Math.sin(f / 20 + i) * 14;
  return (
    <AbsoluteFill style={{ backgroundColor: "#cfd6dd" }}>
      <Stage>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#dfe5ec" />
        {Array.from({ length: 8 }).map((_, i) => (
          <rect key={i} x={i * 260 - 40} y={80} width={220} height={140} rx={14} fill="#c0c7cf" stroke={INK} strokeWidth={4} />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <rect key={`b${i}`} x={i * 260 - 40} y={860} width={220} height={140} rx={14} fill="#c0c7cf" stroke={INK} strokeWidth={4} />
        ))}
        <circle cx={1500} cy={520} r={150} fill="#0d1430" stroke={INK} strokeWidth={10} />
        <Globe x={1560} y={600} r={110} spin={f / 200} />
        <rect x={300} y={300} width={420} height={260} rx={16} fill="#1b2b3a" stroke={INK} strokeWidth={6} />
        <text x={510} y={400} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={34} fill={f >= c("missionControl") ? "#ff6b6b" : "#b6ff8a"}>
          MISSION CONTROL
        </text>
        <text x={510} y={460} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={34} fill={f >= c("missionControl") ? "#ff6b6b" : "#b6ff8a"}>
          {f >= c("missionControl") ? "NO SIGNAL" : "CALLING…"}
        </text>
        <Astronaut x={760} y={760 + bob(0)} s={1.0} r={-8} wave={happy} visor="#3a5f8f" />
        <Astronaut x={1150} y={700 + bob(2)} s={0.95} r={10} wave={happy} visor="#5a3f8f" />
        {happy && <Heart x={960} y={450} start={c("wrong") + 4} s={1.3} />}
      </Stage>
      <Vignette strength={0.35} />
      <BigText text="CALLING FOR 2 WEEKS" x={960} y={140} appear={2} exit={c("lastPeople")} size={96} />
      <BigText text="LAST PEOPLE IN THE UNIVERSE?" x={960} y={140} appear={c("lastPeople")} exit={c("wrong")} size={84} color="#ff6b6b" />
      <BigText text="EVERYBODY WAS WRONG." x={960} y={140} appear={c("wrong") + 4} size={100} color={YELLOW} />
      <Sfx name="radio-click" at={6} vol={0.4} />
      <Sfx name="radio-click" at={c("missionControl")} vol={0.4} />
      <Sfx name="sparkle" at={c("wrong") + 4} vol={0.5} />
    </AbsoluteFill>
  );
};

export const S47Landing = () => {
  const { f, c } = useScene("twoThings");
  const space = f < c("team");
  const capY = lerp(f, [c("bringDown"), c("team")], [420, 1200], inOut);
  const crossed = f >= c("nobodyWaiting") + 6;
  return (
    <AbsoluteFill style={{ backgroundColor: space ? "#070b1f" : "#7fc4ec" }}>
      {space ? (
        <Stage>
          <StarSky twinkle={false} />
          <Globe x={960} y={1500} r={800} spin={f / 900} />
          <ISS x={760} y={360} s={0.9} r={-6} />
          <g transform={`translate(${f >= c("bringDown") ? 1100 : 1020} ${f >= c("bringDown") ? capY : 390})`}>
            <Capsule x={0} y={0} s={0.55} chute={f >= c("bringDown") + 20 ? 1 : 0} />
          </g>
        </Stage>
      ) : (
        <Stage>
          <Outdoors top="#7fc4ec" bottom="#d9f1ff" ground="#2f7fbf" groundY={640} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M -300 ${700 + i * 120} Q 200 ${680 + i * 120 + Math.sin(f / 10 + i) * 10} 700 ${700 + i * 120} T 1700 ${700 + i * 120} T 2700 ${700 + i * 120}`} stroke="#9fd6f0" strokeWidth={8} fill="none" />
          ))}
          <Capsule x={960} y={lerp(f, [0, 40], [300, 640], inOut)} s={0.9} chute={lerp(f, [0, 40], [1, 0])} />
          {f >= c("doctors") && <Doctor x={420} y={560} s={pop(f, c("doctors")) * 1.0} crossed={crossed} />}
          {f >= c("boats") && <Boat x={960} y={900} s={pop(f, c("boats")) * 1.3} crossed={crossed} />}
          {f >= c("helicopters") && <Helicopter x={1500} y={300} s={pop(f, c("helicopters")) * 1.3} crossed={crossed} />}
          {f >= c("exceptYou") && <Kid x={1550} y={1080} s={0.95} expr="soft" look={[-1, -0.3]} turn={-0.4} leftHand={[-230, -520]} />}
        </Stage>
      )}
      <Vignette strength={0.35} color="0,0,0" />
      <BigText text="2 THINGS." x={960} y={150} appear={2} exit={c("first")} size={130} color={YELLOW} />
      <BigText text="#1: THE RIDE HOME" x={960} y={150} appear={c("first")} exit={c("team")} size={110} />
      <BigText text="A TEAM ALWAYS WAITS…" x={960} y={150} appear={c("team")} exit={c("barelyStand")} size={100} />
      <BigText text="CAN BARELY STAND." x={960} y={150} appear={c("barelyStand") + 6} exit={c("nobodyWaiting")} size={100} color="#ff6b6b" />
      <BigText text="NOBODY IS WAITING." x={960} y={150} appear={c("nobodyWaiting") + 6} exit={c("exceptYou")} size={110} color="#ff6b6b" />
      <BigText text="EXCEPT YOU." x={700} y={170} appear={c("exceptYou") + 2} size={150} color={YELLOW} rot={-3} />
      <Sfx name="whoosh" at={c("bringDown")} vol={0.5} />
      <Sfx name="ocean" at={c("team")} vol={0.5} loop dur={Math.max(1, c("second") - c("team"))} />
      <Sfx name="text-pop" at={c("doctors")} />
      <Sfx name="text-pop" at={c("boats")} />
      <Sfx name="text-pop" at={c("helicopters")} />
      <Sfx name="empty-tick" at={c("nobodyWaiting") + 6} vol={0.6} />
      <Sfx name="low-boom" at={c("exceptYou")} vol={0.6} />
    </AbsoluteFill>
  );
};

export const S48Light = () => {
  const { f, c } = useScene("second");
  const blinkAt = [c("lightOn"), c("onAgain"), c("threeTimes") + 6, c("threeTimes") + 22];
  const offAt = [c("off"), c("onAgain") + 14, c("threeTimes") + 14, c("signal") + 30];
  let light = 0;
  blinkAt.forEach((b, i) => {
    if (f >= b && f < offAt[i]) light = 1;
  });
  const zoom = lerp(f, [c("otherSide") - 10, c("lightOn")], [1, 2.4], inOut);
  return (
    <AbsoluteFill style={{ backgroundColor: "#03050d" }}>
      <Stage s={zoom} cx={lerp(f, [c("otherSide") - 10, c("lightOn")], [960, 960 + 380 * 0.35], inOut)} cy={lerp(f, [c("otherSide") - 10, c("lightOn")], [560, 600], inOut)}>
        <StarSky twinkle={false} />
        <Globe x={960} y={600} r={380} spin={0.3} night lights={light} />
        {f < c("otherSide") && <ISS x={960 + Math.cos(f / 40) * 520} y={600 + Math.sin(f / 40) * 120} s={0.25} />}
      </Stage>
      <Vignette strength={0.5} color="0,0,0" />
      <BigText text="#2: THE NIGHT SIDE" x={960} y={150} appear={2} exit={c("nothing")} size={110} />
      <BigText text="TOTAL DARKNESS." x={960} y={150} appear={c("darkness")} exit={c("lastNight2")} size={110} />
      <BigText text="…EXCEPT LAST NIGHT." x={960} y={150} appear={c("lastNight2")} exit={c("lightOn")} size={110} color={YELLOW} />
      <BigText text="ON. OFF. ON." x={960} y={150} appear={c("onAgain")} exit={c("someoneElse")} size={120} color={YELLOW} />
      <BigText text="SOMEONE ELSE IS DOWN THERE." x={960} y={150} appear={c("someoneElse") + 4} size={92} color={YELLOW} />
      {blinkAt.map((b, i) => (
        <Sfx key={i} name="radio-click" at={b} vol={0.5} />
      ))}
      <Sfx name="riser" at={c("signal")} vol={0.4} />
      <Sfx name="low-boom" at={c("someoneElse")} vol={0.7} />
    </AbsoluteFill>
  );
};

export const S49Choice = () => {
  const { f, c } = useScene("choose");
  const aOn = f >= c("optA") && f < c("optB");
  const bOn = f >= c("optB") && f < c("cantBoth");
  const shake = f >= c("cantBoth") ? Math.sin(f * 1.6) * 3 : 0;
  const blink = Math.floor(f / 12) % 2 === 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#111" }}>
      <Stage>
        <defs>
          <clipPath id="s49a">
            <rect x={-100} y={-100} width={1060} height={1300} />
          </clipPath>
          <clipPath id="s49b">
            <rect x={960} y={-100} width={1100} height={1300} />
          </clipPath>
        </defs>
        <g clipPath="url(#s49a)" opacity={bOn ? 0.45 : 1} transform={`translate(${shake} 0)`}>
          <Outdoors top="#7fc4ec" bottom="#d9f1ff" ground="#2f7fbf" groundY={700} />
          <rect x={-300} y={860} width={1400} height={400} fill="#f2d39c" stroke={INK} strokeWidth={5} />
          <Capsule x={600} y={lerp(f, [0, 200], [200, 520], (t) => t)} s={0.6} chute={1} />
          <Boat x={300} y={760} s={1.0} />
          <Kid x={420} y={1060} s={0.8} expr="soft" look={[1, -0.6]} turn={0.4} />
          <Dog x={200} y={1060} s={0.7} expr="happy" wag={2} />
        </g>
        <g clipPath="url(#s49b)" opacity={aOn ? 0.45 : 1} transform={`translate(${-shake} 0)`}>
          <Outdoors top="#070b1f" bottom="#1b2350" ground="#0b0f1f" groundY={760} />
          <StarSky twinkle={false} />
          <rect x={960} y={760} width={1100} height={600} fill="#0b0f1f" />
          <path d="M 1440 1080 L 1420 760 L 1460 760 Z" fill="#2b2d36" />
          <g transform="translate(1500 640)">
            {[[-120, 120], [-40, 200], [60, 150], [150, 230]].map(([bx, bh], i) => (
              <rect key={i} x={bx} y={-bh} width={70} height={bh} fill="#14192e" stroke={INK} strokeWidth={4} />
            ))}
            <circle cx={70} cy={-170} r={10} fill="#fff6c8" opacity={blink ? 1 : 0.1} style={{ filter: "drop-shadow(0 0 16px #ffe08a)" }} />
          </g>
        </g>
        <rect x={950} y={-100} width={20} height={1300} fill="#fff" stroke={INK} strokeWidth={4} />
      </Stage>
      <BigText text="A: STAY" x={480} y={170} appear={c("optA")} size={130} color={aOn ? YELLOW : "#fff"} rot={-3} />
      <BigText text="B: GO" x={1440} y={170} appear={c("optB")} size={130} color={bOn ? YELLOW : "#fff"} rot={3} />
      <BigText text="CHOOSE." x={960} y={540} appear={4} exit={c("optA")} size={180} color={YELLOW} />
      <BigText text="YOU CAN'T DO BOTH." x={960} y={930} appear={c("cantBoth")} size={100} color="#ff6b6b" />
      <Sfx name="low-boom" at={4} vol={0.5} />
      <Sfx name="whoosh" at={c("optA")} vol={0.5} />
      <Sfx name="whoosh" at={c("optB")} vol={0.5} />
      <Sfx name="tick-tock" at={c("cantBoth")} vol={0.5} />
    </AbsoluteFill>
  );
};

export const S50Outro = () => {
  const { f, c } = useScene("whatWould");
  const liked = f >= c("like") + 6;
  const subbed = f >= c("like") + 30;
  return (
    <AbsoluteFill style={{ backgroundColor: "#c9824a" }}>
      <Stage>
        <Room wall="#c47a44" floor="#a8683a" floorY={700} />
        <Glow id="s50" x={960} y={400} r={700} color="#ffe6b0" opacity={0.6} />
        <Bowl x={1250} y={1000} food />
        <Dog x={1120} y={1000} s={1.0} expr="happy" wag={3} headDown={f >= c("beansCan") ? 0.55 + Math.sin(f * 0.5) * 0.08 : 0} look={[-0.8, 0]} />
        <Kid x={720} y={1000} s={0.95} pose="sit" expr="happy" turn={0.4} leftHand={[-30, -310]} rightHand={[120, -300]} holding={<BeanCan x={-40} y={-340} s={0.8} />} />
      </Stage>
      <BigText text="A OR B?" x={960} y={180} appear={2} exit={c("beansCan")} size={190} color={YELLOW} rot={-3} />
      <BigText text="VOTE IN THE COMMENTS" x={960} y={360} appear={c("vote")} exit={c("beansCan")} size={84} />
      <BigText text="PART 2 →" x={1500} y={560} appear={c("part2") + 4} exit={c("beansCan")} size={110} color={YELLOW} rot={4} />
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
      <Sfx name="snooze-click" at={c("like") + 30} vol={0.7} />
      <Sfx name="sparkle" at={c("like") + 31} vol={0.45} />
      {[c("beansCan") + 10, c("beansCan") + 18, c("beansCan") + 26, c("beansCan") + 34].map((a) => (
        <Sfx key={a} name="chomp" at={a} vol={0.4} />
      ))}
    </AbsoluteFill>
  );
};

export const _act3Props = { Cross };

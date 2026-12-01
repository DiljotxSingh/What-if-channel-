import { AbsoluteFill } from "remotion";
import { Dog } from "../demo/Dog";
import { BeanCan, Kid } from "../demo/Kid";
import { BigText, Bubble, Glow, Heart, INK, Stage, Vignette, YELLOW, inOut, lerp, pop } from "./kit";
import { AlarmClock, Bed, Bulb, Cart, CanShelf, Fridge, GasPump, Giraffe, Lion, PhoneProp, Pizza, SportsCar, TVSet, TrafficLight } from "./props";
import { Cross, Outdoors, Room, Sfx, Window, useScene } from "./scene-kit";

// ACT 2 — the free day, the three clocks, the zoo, the silence.

export const S14Store = () => {
  const { f, c } = useScene("store");
  const doors = lerp(f, [c("doorsSlide"), c("doorsSlide") + 14], [0, 1], inOut);
  const walkX = lerp(f, [c("doorsSlide") + 4, c("counter")], [300, 900], (t) => t);
  const carrying = f >= c("takeTV");
  const sad = f >= c("onlyOne");
  return (
    <AbsoluteFill style={{ backgroundColor: "#dfe8f0" }}>
      <Stage s={1}>
        <Room wall="#e9eef3" floor="#b9c3cc" floorY={860} />
        {Array.from({ length: 4 }).map((_, r) =>
          Array.from({ length: 6 }).map((__, col) => <TVSet key={`${r}-${col}`} x={760 + col * 200} y={240 + r * 150} s={0.36} />),
        )}
        <rect x={1300} y={700} width={420} height={160} fill="#4f7fbf" stroke={INK} strokeWidth={6} />
        <rect x={1460} y={650} width={110} height={60} rx={8} fill="#2b2d36" stroke={INK} strokeWidth={5} />
        <text x={1510} y={790} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={36} fill="#fff">
          CHECKOUT
        </text>
        {/* sliding glass doors at the left */}
        <rect x={40} y={200} width={460} height={660} fill="#bfe4f2" opacity={0.25} stroke={INK} strokeWidth={6} />
        <rect x={50 - doors * 200} y={210} width={220} height={650} fill="#bfe4f2" opacity={0.6} stroke={INK} strokeWidth={5} />
        <rect x={270 + doors * 200} y={210} width={220} height={650} fill="#bfe4f2" opacity={0.6} stroke={INK} strokeWidth={5} />
        <Kid
          x={f < c("doorsSlide") ? 300 : walkX}
          y={1040}
          s={0.95}
          pose={f > c("doorsSlide") + 4 && f < c("counter") ? "walk" : "stand"}
          expr={sad ? "sad" : carrying ? "happy" : "surprised"}
          look={[1, carrying ? -0.6 : 0]}
          turn={0.3}
          leftHand={carrying ? [-150, -640] : undefined}
          rightHand={carrying ? [150, -640] : undefined}
          holding={carrying ? <TVSet x={0} y={-600} s={0.7} on={false} /> : undefined}
        />
      </Stage>
      <Vignette strength={0.25} />
      <BigText text="NOBODY AT THE COUNTER." x={1100} y={150} appear={c("counter")} exit={c("takeTV")} size={90} rot={-2} />
      <BigText text="BEST TV IN THE SHOP!" x={1100} y={150} appear={c("takeTV") + 6} exit={c("onlyOne") + 30} size={100} color={YELLOW} rot={3} />
      <BigText text="AUDIENCE: 1" x={1100} y={150} appear={c("onlyOne") + 30} size={120} rot={-3} />
      <Sfx name="slide-door" at={c("doorsSlide")} vol={0.6} />
      <Sfx name="text-pop" at={c("takeTV") + 6} />
      <Sfx name="empty-tick" at={c("onlyOne") + 30} vol={0.6} />
    </AbsoluteFill>
  );
};

const Driver: React.FC<{ expr: "happy" | "surprised" | "soft" }> = ({ expr }) => <Kid x={20} y={-70} s={0.42} expr={expr} turn={0.5} look={[1, 0]} />;

export const S15Drive = () => {
  const { f, c } = useScene("drive");
  const showroom = f >= c("fastest") - 4;
  const carX = lerp(f, [4, 40], [-500, 2500], (t) => t);
  return (
    <AbsoluteFill style={{ backgroundColor: "#9fd6f0" }}>
      {!showroom ? (
        <Stage>
          <Outdoors top="#7fc4ec" bottom="#d9f1ff" ground="#6d7883" groundY={760} skyline="#b9c7d6" />
          {[-200, 200, 600, 1000, 1400, 1800].map((x) => (
            <rect key={x} x={x} y={900} width={150} height={16} fill="#f4f1ea" />
          ))}
          <TrafficLight x={1500} y={820} s={0.85} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${carX - 420 - i * 90} ${840 + i * 30} H ${carX - 600 - i * 120}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
          ))}
          <SportsCar x={carX} y={960} s={1.05} driver={<Driver expr="happy" />} />
        </Stage>
      ) : (
        <Stage s={lerp(f, [c("keys"), c("keys") + 20], [1, 1.25], inOut)} cx={lerp(f, [c("keys"), c("keys") + 20], [960, 1450], inOut)} cy={480}>
          <Room wall="#2b2d36" floor="#d9dde2" floorY={840} />
          <Glow id="s15a" x={800} y={600} r={600} color="#fff6d0" opacity={0.4} />
          <ellipse cx={800} cy={880} rx={520} ry={60} fill="#aeb7c2" stroke={INK} strokeWidth={6} />
          <SportsCar x={800} y={880} s={1.25} />
          <rect x={1320} y={260} width={300} height={260} rx={14} fill="#8a5a3a" stroke={INK} strokeWidth={6} />
          {[1370, 1440, 1510, 1580].map((kx, i) => (
            <g key={kx} transform={`rotate(${Math.sin(f / 9 + i) * 6} ${kx} 300)`}>
              <circle cx={kx} cy={300} r={8} fill="#f2c14e" stroke={INK} strokeWidth={3} />
              <path d={`M ${kx} 308 V 360`} stroke="#aeb7c2" strokeWidth={8} />
              <rect x={kx - 16} y={360} width={32} height={60} rx={10} fill={i === 1 ? "#e5533d" : "#2b2d36"} stroke={INK} strokeWidth={4} style={i === 1 && f >= c("keys") ? { filter: "drop-shadow(0 0 16px #ffd23f)" } : undefined} />
            </g>
          ))}
          <Kid x={1500} y={1040} s={0.9} expr="happy" look={[0, -1]} turn={0.1} rightHand={[130, -560]} />
        </Stage>
      )}
      <Vignette strength={0.25} />
      <BigText text="RED LIGHTS MEAN NOTHING." x={960} y={160} appear={c("redLights")} exit={c("fastest") - 4} size={100} color={YELLOW} rot={-2} />
      <BigText text="THE FASTEST ONE." x={800} y={160} appear={c("fastest")} exit={c("keys")} size={110} rot={3} />
      <BigText text="KEYS: RIGHT THERE." x={800} y={160} appear={c("keys") + 4} size={110} color={YELLOW} rot={-3} />
      <Sfx name="engine-rev" at={2} vol={0.6} />
      <Sfx name="whoosh" at={18} vol={0.5} />
      <Sfx name="jingle" at={c("keys") + 4} vol={0.6} />
    </AbsoluteFill>
  );
};

export const S16Highway = () => {
  const { f, c } = useScene("tenMin");
  const scroll = (f * 40) % 400;
  return (
    <AbsoluteFill style={{ backgroundColor: "#ffd9a0" }}>
      <Stage>
        <Outdoors top="#ff9f68" bottom="#ffe0a8" ground="#5a6370" groundY={700} />
        <path d={`M -300 700 Q ${300 - scroll} 520 ${900 - scroll} 700 Q ${1500 - scroll} 540 ${2100 - scroll} 700 Q ${2700 - scroll} 520 3300 700 Z`} fill="#8fbf6a" stroke={INK} strokeWidth={5} />
        <rect x={-300} y={760} width={2520} height={30} fill="#d9dde2" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 8 }).map((_, i) => (
          <rect key={i} x={i * 400 - scroll} y={900} width={200} height={16} fill={YELLOW} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M ${520 - i * 40} ${830 + i * 35} H ${120 - i * 120}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.85} />
        ))}
        <g transform={`translate(0 ${Math.sin(f * 1.7) * 4})`}>
          <SportsCar x={960} y={960} s={1.2} driver={<Driver expr={f >= c("screaming") ? "surprised" : "happy"} />} />
        </g>
      </Stage>
      <Vignette strength={0.3} />
      <BigText text="10 MINUTES LATER…" x={500} y={170} appear={2} exit={c("screaming")} size={96} rot={-3} />
      <BigText text="WOOOOOO!" x={1300} y={240} appear={c("screaming")} size={170} color={YELLOW} rot={-6} shake />
      <Sfx name="engine-rev" at={0} vol={0.45} />
      <Sfx name="engine-rev" at={45} vol={0.45} />
      <Sfx name="whoosh" at={c("screaming")} vol={0.5} />
    </AbsoluteFill>
  );
};

export const S17PizzaCall = () => {
  const { f, c } = useScene("pizza");
  const noAns = f >= c("noAnswer");
  return (
    <AbsoluteFill style={{ backgroundColor: "#5a7fa8" }}>
      <Stage>
        <Room wall="#6a8fb8" floor="#8a5a3a" />
        <rect x={200} y={600} width={900} height={240} rx={50} fill="#9c4a5e" stroke={INK} strokeWidth={6} />
        <rect x={200} y={520} width={900} height={140} rx={50} fill="#b0566c" stroke={INK} strokeWidth={6} />
        <Kid x={650} y={950} s={1.0} pose="sit" expr={noAns ? "sad" : "neutral"} look={[1, -0.2]} turn={0.4} rightHand={[110, -560]} holding={<PhoneProp x={130} y={-565} s={0.32} r={20} />} />
        <Bubble x={1300} y={360} w={520} h={140} text={noAns ? "…hello?" : "One large pizza!"} start={6} tail="left" size={50} />
      </Stage>
      <Vignette strength={0.3} />
      <BigText text="OUT OF HABIT." x={1300} y={680} appear={c("habit")} exit={c("noAnswer")} size={90} rot={-3} />
      <BigText text="NO ANSWER." x={1300} y={680} appear={c("noAnswer")} size={120} color={YELLOW} rot={3} />
      <Sfx name="notify-pop" at={2} vol={0.4} />
      <Sfx name="notify-pop" at={22} vol={0.4} />
      <Sfx name="empty-tick" at={c("noAnswer")} vol={0.6} />
    </AbsoluteFill>
  );
};

export const S18PizzaPlace = () => {
  const { f, c } = useScene("pizzaPlace");
  const burnt = f >= c("terrible") - 6;
  const best = f >= c("bestPizza");
  return (
    <AbsoluteFill style={{ backgroundColor: "#b8613a" }}>
      <Stage s={lerp(f, [c("terrible") - 6, c("terrible") + 10], [1, 1.15], inOut)} cx={1050} cy={560}>
        <Room wall="#c97a4a" floor="#7d4f30" wainscot="#a85c34" />
        {Array.from({ length: 14 }).map((_, i) => (
          <rect key={i} x={-200 + (i % 7) * 340 + (Math.floor(i / 7) % 2) * 170} y={80 + Math.floor(i / 7) * 90} width={320} height={80} fill="#b8613a" stroke="#8a4024" strokeWidth={4} />
        ))}
        <path d="M 1150 820 V 420 Q 1150 220 1400 220 Q 1650 220 1650 420 V 820 Z" fill="#a85c34" stroke={INK} strokeWidth={6} />
        <path d="M 1260 820 V 560 Q 1260 460 1400 460 Q 1540 460 1540 560 V 820 Z" fill="#2b1a12" stroke={INK} strokeWidth={6} />
        <Glow id="s18fire" x={1400} y={740} r={180} color="#ff8a2a" opacity={0.8 + 0.2 * Math.sin(f / 2)} />
        {[1330, 1400, 1470].map((fx, i) => (
          <path key={fx} d={`M ${fx - 25} 820 Q ${fx} ${700 - 20 * Math.sin(f / 3 + i)} ${fx + 25} 820 Z`} fill="#ffb347" />
        ))}
        <rect x={200} y={680} width={800} height={30} rx={8} fill="#dfe5ec" stroke={INK} strokeWidth={6} />
        <rect x={240} y={710} width={720} height={150} fill="#8a5a3a" stroke={INK} strokeWidth={6} />
        <Pizza x={600} y={660} s={1.1} burnt={burnt} crown={best} />
        <Kid x={850} y={1060} s={1.0} expr={best ? "happy" : burnt ? "sad" : "curious"} look={[-1, 0.4]} turn={-0.4} />
      </Stage>
      <Vignette strength={0.35} />
      <BigText text="HOMEMADE." x={480} y={170} appear={6} exit={c("terrible")} size={110} rot={-3} />
      <BigText text="IT'S TERRIBLE." x={600} y={170} appear={c("terrible")} exit={c("bestPizza")} size={120} color="#ff6b6b" rot={3} />
      <BigText text="#1 PIZZA IN THE WORLD" x={960} y={170} appear={c("bestPizza") + 6} exit={c("hotel") - 50} size={96} color={YELLOW} rot={-2} />
      <BigText text="(THE ONLY ONE.)" x={960} y={170} appear={c("hotel") - 50} size={100} rot={2} />
      <Sfx name="whoosh" at={4} vol={0.3} />
      <Sfx name="empty-tick" at={c("terrible")} vol={0.6} />
      <Sfx name="sparkle" at={c("bestPizza") + 6} vol={0.5} />
    </AbsoluteFill>
  );
};

export const S19Hotel = () => {
  const { f, c } = useScene("hotel");
  const jumping = f >= c("jump") && f < c("roomService");
  const jump = jumping ? Math.abs(Math.sin((f - c("jump")) * 0.2)) * 120 : 0;
  const tray = f >= c("downstairs");
  return (
    <AbsoluteFill style={{ backgroundColor: "#1b2350" }}>
      <Stage>
        <Room wall="#2a2f5a" floor="#6b4a7a" />
        <Window x={300} y={100} w={1320} h={560} sky="#151c44" frame="#d9c08a">
          <g transform="translate(300 0) scale(0.69 1)">
            <Outdoors top="#151c44" bottom="#2a2f6a" ground="#101530" groundY={650} skyline="#1e2550" lit={1} />
          </g>
        </Window>
        <Glow id="s19lamp" x={1700} y={600} r={380} color="#ffd27a" opacity={0.5} />
        <Bed x={900} y={980} s={1.2} color="#c9a24a" luxury />
        {!tray ? (
          <Kid x={900} y={850 - jump} s={0.82} expr={jumping ? "happy" : f >= c("nobodyComes") ? "sad" : "neutral"} leftHand={jumping ? [-200, -600] : undefined} rightHand={jumping ? [200, -600] : f >= c("roomService") ? [110, -560] : undefined} holding={!jumping && f >= c("roomService") ? <PhoneProp x={130} y={-565} s={0.32} r={20} /> : undefined} />
        ) : (
          <Kid
            x={lerp(f, [c("downstairs"), c("firstClock")], [200, 1500], (t) => t)}
            y={1050}
            s={0.9}
            pose="walk"
            expr="soft"
            turn={0.4}
            leftHand={[-60, -360]}
            rightHand={[120, -360]}
            holding={
              <g>
                <rect x={-80} y={-380} width={260} height={16} rx={6} fill="#c0c7cf" stroke={INK} strokeWidth={4} />
                <path d="M -40 -380 Q 50 -470 140 -380 Z" fill="#dfe5ec" stroke={INK} strokeWidth={5} />
              </g>
            }
          />
        )}
      </Stage>
      <Vignette strength={0.35} />
      <BigText text="PENTHOUSE." x={480} y={170} appear={4} exit={c("jump")} size={120} color={YELLOW} rot={-3} />
      <BigText text="ROOM SERVICE?" x={1300} y={170} appear={c("roomService")} exit={c("nobodyComes")} size={100} rot={3} />
      <BigText text="NOBODY COMES." x={1300} y={170} appear={c("nobodyComes")} exit={c("downstairs")} size={110} rot={-3} />
      <BigText text="SELF SERVICE." x={1300} y={170} appear={c("downstairs") + 6} size={110} color={YELLOW} rot={3} />
      {jumping && [0, 1, 2, 3].map((i) => <Sfx key={i} name="spring" at={c("jump") + 15 * i + 8} vol={0.4} />)}
      <Sfx name="empty-tick" at={c("nobodyComes")} vol={0.6} />
      <Sfx name="footstep" at={c("downstairs") + 4} vol={0.5} />
      <Sfx name="footstep" at={c("downstairs") + 14} vol={0.5} />
      <Sfx name="footstep" at={c("downstairs") + 24} vol={0.5} />
    </AbsoluteFill>
  );
};

export const S20Day2 = () => {
  const { f, c } = useScene("firstClock");
  const flick = f >= c("flicker") && f < c("die") ? (Math.floor(f / 3) % 3 === 0 ? 0.75 : 0) : 0;
  const dark = f >= c("die") ? 0.82 : flick;
  const clockPhase = f < c("day2");
  return (
    <AbsoluteFill style={{ backgroundColor: "#1a1a2e" }}>
      {clockPhase ? (
        <Stage s={lerp(f, [0, c("day2")], [1, 1.2], inOut)}>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#1a1a2e" />
          <Glow id="s20c" x={960} y={560} r={520} color="#ff4f4f" opacity={0.35} />
          <g transform="translate(960 620) scale(2.2)">
            <AlarmClock x={0} y={110} s={1} ringing={false} />
          </g>
        </Stage>
      ) : (
        <Stage>
          <Room wall="#5a7fa8" floor="#8a5a3a" />
          <path d="M 960 -10 V 120" stroke={INK} strokeWidth={8} />
          <Bulb x={960} y={260} s={1} on={f < c("die") && flick === 0} />
          <Kid x={960} y={1020} s={1.05} expr={f >= c("die") ? "surprised" : "curious"} look={[0, -1]} />
          <rect x={-100} y={-100} width={2200} height={1300} fill="#05060c" opacity={dark} />
          {f >= c("die") && (
            <g>
              <ellipse cx={914} cy={1020 - 575 * 1.05 + 8} rx={32} ry={48} fill="#fff" opacity={0.95} />
              <ellipse cx={1006} cy={1020 - 575 * 1.05 + 8} rx={32} ry={48} fill="#fff" opacity={0.95} />
              <circle cx={914} cy={1020 - 575 * 1.05 - 4} r={13} fill={INK} />
              <circle cx={1006} cy={1020 - 575 * 1.05 - 4} r={13} fill={INK} />
            </g>
          )}
        </Stage>
      )}
      <Vignette strength={0.5} color="0,0,0" />
      <BigText text="CLOCK #1: POWER" x={960} y={170} appear={4} exit={c("day2")} size={110} color="#ff6b6b" />
      <BigText text="DAY 2" x={330} y={170} appear={c("day2")} size={150} rot={-4} />
      <Sfx name="tick-tock" at={0} vol={0.45} />
      <Sfx name="flicker" at={c("flicker")} vol={0.5} />
      <Sfx name="power-down" at={c("die")} vol={0.7} />
    </AbsoluteFill>
  );
};

export const S21Plants = () => {
  const { f, c } = useScene("plants");
  const shut = lerp(f, [c("shutting") + 10, c("shutting") + 40], [1, 0]);
  const cityPhase = f >= c("oneByOne") - 4;
  const blocks = 11;
  const offIndex = cityPhase ? Math.floor(lerp(f, [c("oneByOne"), c("nuclear") - 6], [0, blocks + 1], (t) => t)) : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#2a3550" }}>
      {!cityPhase ? (
        <Stage>
          <Outdoors top="#5a6f9a" bottom="#a7b6d6" ground="#5a6d4a" groundY={820} />
          {[600, 950].map((tx) => (
            <g key={tx}>
              <path d={`M ${tx - 150} 820 Q ${tx - 90} 600 ${tx - 120} 380 H ${tx + 120} Q ${tx + 90} 600 ${tx + 150} 820 Z`} fill="#c9d0d8" stroke={INK} strokeWidth={6} />
              {[0, 1, 2].map((i) => {
                const t = ((f * 1.2 + i * 30) % 90) / 90;
                return <circle key={i} cx={tx + Math.sin(i + f / 20) * 30} cy={360 - t * 260} r={50 + t * 60} fill="#fff" opacity={(1 - t) * 0.8 * shut} />;
              })}
            </g>
          ))}
          <rect x={1200} y={520} width={520} height={300} fill="#8d969f" stroke={INK} strokeWidth={6} />
          <rect x={1260} y={580} width={400} height={150} fill={shut > 0.5 ? "#ffd27a" : "#2b2d36"} stroke={INK} strokeWidth={5} />
          {[1320, 1460, 1600].map((cx2) => (
            <g key={cx2}>
              <rect x={cx2 - 30} y={660} width={60} height={50} rx={10} fill="#4f7fbf" stroke={INK} strokeWidth={4} />
              <rect x={cx2 - 22} y={620} width={44} height={50} rx={10} fill="#4f7fbf" stroke={INK} strokeWidth={4} />
            </g>
          ))}
          {[200, 1820].map((px) => (
            <path key={px} d={`M ${px} 820 L ${px - 50} 420 H ${px + 50} Z M ${px - 70} 470 H ${px + 70}`} fill="none" stroke={INK} strokeWidth={8} />
          ))}
        </Stage>
      ) : (
        <Stage>
          <Outdoors top="#070b1f" bottom="#1b2350" ground="#0b0f1f" groundY={860} />
          <g transform="translate(-200 0) scale(1.2 1)">
            {[
              [0, 300, 180], [170, 420, 150], [310, 340, 200], [500, 500, 160], [650, 380, 220], [860, 560, 170], [1020, 340, 190], [1200, 460, 210], [1400, 390, 160], [1550, 520, 190], [1730, 360, 200],
            ].map(([bx, bh, bw], i) => (
              <g key={i}>
                <rect x={bx} y={860 - bh} width={bw} height={bh} fill="#1e2550" stroke={INK} strokeWidth={4} />
                {Array.from({ length: Math.floor(bh / 80) }).map((_, r) =>
                  [0, 1, 2].map((cc) => <rect key={`${r}-${cc}`} x={bx + 22 + cc * (bw / 3.3)} y={860 - bh + 30 + r * 80} width={24} height={34} fill={i >= offIndex && (i + r + cc) % 3 !== 0 ? "#ffd27a" : "#151a33"} />),
                )}
              </g>
            ))}
          </g>
        </Stage>
      )}
      <Vignette strength={0.35} />
      <BigText text="OPERATORS: 0" x={960} y={170} appear={c("plants") + 4} exit={c("shutting")} size={110} color={YELLOW} />
      <BigText text="SHUTTING DOWN…" x={960} y={170} appear={c("shutting") + 10} exit={c("oneByOne") - 4} size={110} color="#ff6b6b" />
      <BigText text="ONE BY ONE." x={960} y={170} appear={c("oneByOne")} size={120} />
      <Sfx name="power-down" at={c("shutting") + 10} vol={0.6} />
      {Array.from({ length: 6 }).map((_, i) => (
        <Sfx key={i} name="snooze-click" at={c("oneByOne") + Math.round(((c("nuclear") - c("oneByOne")) / 6) * i)} vol={0.4} />
      ))}
    </AbsoluteFill>
  );
};

export const S22Nuclear = () => {
  const { f, c } = useScene("nuclear");
  const drop = lerp(f, [c("rods") + 30, c("rods") + 44], [0, 1], (t) => t * t);
  const glow = 1 - drop * 0.85;
  const yet = f >= c("yet");
  return (
    <AbsoluteFill style={{ backgroundColor: yet ? "#3a0d12" : "#1f3242" }}>
      <Stage s={lerp(f, [c("yet"), c("yet") + 10], [1, 1.12], inOut)}>
        <rect x={-100} y={-100} width={2200} height={1300} fill={yet ? "#3a0d12" : "#1f3242"} />
        <path d="M 560 900 V 420 Q 560 160 960 160 Q 1360 160 1360 420 V 900 Z" fill="#dfe5ec" stroke={INK} strokeWidth={8} />
        <path d="M 640 900 V 440 Q 640 240 960 240 Q 1280 240 1280 440 V 900 Z" fill="#2b2d36" stroke={INK} strokeWidth={6} />
        <rect x={760} y={580} width={400} height={280} rx={20} fill="#18343f" stroke={INK} strokeWidth={6} />
        <Glow id="s22core" x={960} y={720} r={260} color="#4fd8ff" opacity={0.75 * glow} />
        {[800, 880, 960, 1040, 1120].map((rx) => (
          <rect key={rx} x={rx - 14} y={600} width={28} height={240} rx={8} fill="#7fe6ff" opacity={0.4 + 0.6 * glow} stroke={INK} strokeWidth={3} />
        ))}
        {[840, 920, 1000, 1080].map((rx) => (
          <rect key={rx} x={rx - 12} y={340 + drop * 270} width={24} height={240} rx={6} fill="#5a6370" stroke={INK} strokeWidth={4} />
        ))}
        <Kid x={260} y={1060} s={0.85} expr={yet ? "surprised" : f >= c("worry") ? "soft" : "curious"} look={[1, -0.4]} turn={0.4} />
      </Stage>
      <Vignette strength={0.45} color="0,0,0" />
      <BigText text="NUCLEAR PLANTS" x={960} y={150} appear={2} exit={c("rods") + 30} size={100} color={YELLOW} />
      <BigText text="AUTOMATIC SHUTDOWN." x={960} y={150} appear={c("rods") + 44} exit={c("yet")} size={100} />
      <BigText text="…YET." x={1500} y={300} appear={c("yet")} size={190} color="#ff4f4f" rot={-4} />
      <Sfx name="riser" at={c("rods") + 10} vol={0.35} />
      <Sfx name="snooze-click" at={c("rods") + 44} vol={0.9} />
      <Sfx name="power-down" at={c("rods") + 46} vol={0.5} />
      <Sfx name="low-boom" at={c("yet")} vol={0.8} />
    </AbsoluteFill>
  );
};

export const S23Flashlight = () => {
  const { f, c } = useScene("phone40");
  const on = f >= c("flashlight") + 6;
  return (
    <AbsoluteFill style={{ backgroundColor: "#06070d" }}>
      <Stage>
        <Room wall="#1a2133" floor="#1c140e" />
        {on && <path d="M 1130 520 L 1900 -100 L 1900 900 Z" fill="#fff6c8" opacity={0.18} />}
        <Kid x={800} y={1040} s={1.1} expr="neutral" look={[1, -0.2]} turn={0.4} rightHand={[300, -460]} holding={<PhoneProp x={320} y={-480} s={0.45} r={-70} light={false} />} />
        {on && <circle cx={1150} cy={520} r={14} fill="#fffbe0" style={{ filter: "drop-shadow(0 0 20px #fff6c8)" }} />}
        <rect x={-100} y={-100} width={2200} height={1300} fill="#000" opacity={on ? 0.25 : 0.55} />
        <g transform="translate(1500 200)">
          <rect x={0} y={0} width={220} height={100} rx={18} fill="none" stroke="#fff" strokeWidth={10} />
          <rect x={220} y={30} width={18} height={40} rx={5} fill="#fff" />
          <rect x={14} y={14} width={192 * 0.4} height={72} rx={8} fill="#7cbf6a" />
          <text x={110} y={66} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={46} fill="#fff">
            40%
          </text>
        </g>
        {f >= c("noSignal") && (
          <g transform="translate(260 200)">
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={i * 40} y={80 - i * 25} width={26} height={20 + i * 25} rx={4} fill="#555" />
            ))}
            <Cross x={70} y={50} r={60} p={pop(f, c("noSignal"))} />
          </g>
        )}
      </Stage>
      <BigText text="NO SIGNAL." x={360} y={420} appear={c("noSignal") + 4} exit={c("flashlight")} size={90} rot={-3} />
      <BigText text="FLASHLIGHT MODE." x={960} y={930} appear={c("flashlight") + 8} size={100} color={YELLOW} />
      <Sfx name="radio-click" at={c("flashlight") + 6} vol={0.5} />
      <Sfx name="empty-tick" at={c("noSignal")} vol={0.5} />
    </AbsoluteFill>
  );
};

export const S24Fridge = () => {
  const { f, c } = useScene("clock2");
  const open = lerp(f, [c("fridge"), c("fridge") + 12], [0, 0.85], inOut);
  const stink = f >= c("smell");
  return (
    <AbsoluteFill style={{ backgroundColor: "#2a3346" }}>
      <Stage>
        <Room wall="#3a4560" floor="#4a3a2a" />
        <Fridge x={560} y={860} s={1.0} open={open} />
        {stink &&
          [0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M ${430 + i * 60} ${380 - ((f * 2 + i * 20) % 120)} q 20 -30 0 -60 q -20 -30 0 -60`} stroke="#8fd16a" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} />
          ))}
        {stink &&
          [0, 1, 2].map((i) => (
            <circle key={`fly${i}`} cx={600 + Math.sin(f / 4 + i * 2) * 160} cy={250 + Math.cos(f / 3 + i) * 80} r={8} fill={INK} />
          ))}
        <g transform={`translate(1300 330) scale(${pop(f, c("fourHours") + 6)})`}>
          <rect x={-260} y={-90} width={520} height={180} rx={30} fill="#fff8ea" stroke={INK} strokeWidth={7} />
          <text x={0} y={-12} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={50} fill={INK}>
            FRIDGE
          </text>
          <text x={0} y={52} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={56} fill="#e5533d">
            ~4 HOURS
          </text>
        </g>
        <g transform={`translate(1300 600) scale(${pop(f, c("freezer") + 8)})`}>
          <rect x={-260} y={-90} width={520} height={180} rx={30} fill="#e6f4ff" stroke={INK} strokeWidth={7} />
          <text x={0} y={-12} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={50} fill={INK}>
            FULL FREEZER
          </text>
          <text x={0} y={52} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={56} fill="#4f7fbf">
            ~2 DAYS
          </text>
        </g>
        <Kid x={880} y={1060} s={0.85} expr={stink ? "sad" : "curious"} look={[-1, 0]} turn={-0.4} rightHand={stink ? [10, -495] : undefined} />
      </Stage>
      <Vignette strength={0.4} />
      <BigText text="CLOCK #2: FOOD" x={960} y={140} appear={2} exit={c("smell")} size={100} color={YELLOW} />
      <BigText text="…THE SMELL." x={960} y={140} appear={c("smell") + 6} size={130} color="#8fd16a" rot={-3} />
      <Sfx name="door-creak" at={c("fridge")} vol={0.4} />
      <Sfx name="text-pop" at={c("fourHours") + 6} />
      <Sfx name="text-pop" at={c("freezer") + 8} />
      <Sfx name="fly-buzz" at={c("smell")} vol={0.5} dur={Math.max(1, c("learnFast") - c("smell"))} loop />
    </AbsoluteFill>
  );
};

export const S25Market = () => {
  const { f, c } = useScene("learnFast");
  const two = f >= c("another");
  const kx = lerp(f, [c("fillCart"), c("clock3")], [300, 1200], (t) => t);
  return (
    <AbsoluteFill style={{ backgroundColor: "#e9eef3" }}>
      <Stage>
        <Room wall="#f4f6f8" floor="#cfd6dd" floorY={880} />
        <CanShelf x={960} y={860} s={1.2} />
        <Kid x={f >= c("fillCart") ? kx : 300} y={1060} s={0.95} pose={f >= c("fillCart") ? "walk" : "stand"} expr={two ? "happy" : "soft"} turn={0.4} look={[1, 0]} rightHand={[230, -380]} leftHand={[200, -360]} />
        <Cart x={(f >= c("fillCart") ? kx : 300) + 400} y={1060} s={0.9} full={f >= c("fillCart")} />
        {two && <Cart x={(f >= c("fillCart") ? kx : 300) + 850} y={1060} s={0.9} full />}
      </Stage>
      <Vignette strength={0.2} />
      <BigText text="CANNED FOOD." x={960} y={140} appear={c("canned")} exit={c("beansTuna")} size={110} color={YELLOW} />
      <BigText text="BEANS." x={500} y={140} appear={c("beansTuna")} exit={c("lowAcid")} size={110} rot={-4} />
      <BigText text="TUNA." x={960} y={140} appear={c("beansTuna") + 10} exit={c("lowAcid")} size={110} rot={3} />
      <BigText text="CORN." x={1420} y={140} appear={c("beansTuna") + 20} exit={c("lowAcid")} size={110} rot={-3} />
      <BigText text="GOOD FOR YEARS." x={960} y={140} appear={c("lowAcid") + 4} exit={c("another")} size={110} color={YELLOW} />
      <BigText text="×2" x={1500} y={300} appear={c("another") + 4} size={180} color={YELLOW} rot={8} />
      <Sfx name="text-pop" at={c("beansTuna")} />
      <Sfx name="text-pop" at={c("beansTuna") + 10} />
      <Sfx name="text-pop" at={c("beansTuna") + 20} />
      <Sfx name="sparkle" at={c("another") + 4} vol={0.4} />
    </AbsoluteFill>
  );
};

export const S26Fuel = () => {
  const { f, c } = useScene("clock3");
  const gauge = lerp(f, [c("stale"), c("fastCar")], [1, 0.1], inOut);
  const car = f >= c("fastCar") - 4;
  return (
    <AbsoluteFill style={{ backgroundColor: "#ffcf9a" }}>
      <Stage>
        <Outdoors top="#ffb07a" bottom="#ffe2b8" ground="#8d969f" groundY={860} />
        <rect x={150} y={180} width={1100} height={60} fill="#e5533d" stroke={INK} strokeWidth={6} />
        <path d="M 250 240 V 860 M 1150 240 V 860" stroke={INK} strokeWidth={24} />
        <GasPump x={560} y={880} s={1.05} gauge={gauge} />
        {car && <SportsCar x={1400} y={980} s={1.0} />}
        {car && (
          <g transform={`translate(1400 640) scale(${pop(f, c("countdown"))})`}>
            <path d="M -50 -80 H 50 L 0 0 L 50 80 H -50 L 0 0 Z" fill="#ffe680" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
            <path d={`M -30 ${-60 + (f % 60)} H 30`} stroke="#c99a3a" strokeWidth={8} />
          </g>
        )}
      </Stage>
      <Vignette strength={0.3} />
      <BigText text="CLOCK #3: FUEL" x={960} y={150} appear={2} exit={c("stale")} size={110} color={YELLOW} />
      <BigText text="GAS GOES STALE." x={960} y={150} appear={c("stale")} exit={c("months")} size={110} />
      <BigText text="A FEW MONTHS." x={960} y={150} appear={c("months") + 4} exit={c("fastCar")} size={110} color="#ff6b6b" />
      <BigText text="COUNTDOWN: ON." x={960} y={150} appear={c("countdown") + 4} size={110} color="#ff6b6b" rot={-3} />
      <Sfx name="tick-tock" at={c("months")} vol={0.4} />
      <Sfx name="empty-tick" at={c("countdown") + 4} vol={0.5} />
    </AbsoluteFill>
  );
};

export const S27Zoo = () => {
  const { f, c } = useScene("day3");
  const roar = f >= c("animals") && f < c("animals") + 30 ? Math.sin(((f - c("animals")) / 30) * Math.PI) : 0;
  const back = lerp(f, [c("lion"), c("lion") + 20], [0, -160], inOut);
  return (
    <AbsoluteFill style={{ backgroundColor: "#bfe8a8" }}>
      <Stage s={lerp(f, [0, c("keepers")], [1.25, 1], inOut)} cx={960} cy={540}>
        <Outdoors top="#9fd6f0" bottom="#e2f6ff" ground="#7cbf6a" groundY={800} />
        {[150, 1750].map((tx) => (
          <g key={tx}>
            <rect x={tx - 20} y={500} width={40} height={300} fill="#8a5a3a" stroke={INK} strokeWidth={5} />
            <circle cx={tx} cy={460} r={130} fill="#5fa24f" stroke={INK} strokeWidth={6} />
          </g>
        ))}
        <rect x={700} y={420} width={940} height={400} fill="#d9c08a" stroke={INK} strokeWidth={6} />
        <Lion x={1220} y={800} s={0.95} roar={roar} />
        {Array.from({ length: 13 }).map((_, i) => (
          <rect key={i} x={700 + i * 75} y={420} width={14} height={400} fill="#5a6370" stroke={INK} strokeWidth={3} />
        ))}
        <rect x={690} y={410} width={960} height={24} fill="#5a6370" stroke={INK} strokeWidth={4} />
        <rect x={80} y={180} width={560} height={110} rx={16} fill="#2a7f7a" stroke={INK} strokeWidth={6} />
        <text x={360} y={256} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={66} fill="#fff">
          CITY ZOO
        </text>
        <Kid x={450 + back} y={1040} s={0.95} expr={roar > 0.1 || f >= c("lion") ? "surprised" : "happy"} look={[1, 0]} turn={0.5} />
      </Stage>
      <Vignette strength={0.3} />
      <BigText text="DAY 3" x={330} y={420} appear={2} exit={c("keepers")} size={150} rot={-4} />
      <BigText text="KEEPERS: GONE." x={1180} y={150} appear={c("keepers")} exit={c("animals")} size={100} />
      <BigText text="ANIMALS: NOT." x={1180} y={150} appear={c("animals")} exit={c("lonely")} size={100} color={YELLOW} />
      <BigText text="LONELY. NOT STUPID." x={1100} y={150} appear={c("lonely") + 4} size={100} rot={-2} />
      <Sfx name="roar" at={c("animals")} vol={0.8} />
      <Sfx name="text-pop" at={c("lonely") + 4} />
    </AbsoluteFill>
  );
};

export const S28Giraffe = () => {
  const { f, c } = useScene("giraffe");
  const bend = lerp(f, [c("lettuce") - 10, c("lettuce") + 12], [0, -38], inOut);
  const close = f >= c("firstFace") - 4;
  return (
    <AbsoluteFill style={{ backgroundColor: "#bfe8a8" }}>
      <Stage s={close ? lerp(f, [c("firstFace") - 4, c("firstFace") + 30], [1, 1.5], inOut) : 1} cx={close ? 900 : 960} cy={close ? 480 : 540}>
        <Outdoors top="#9fd6f0" bottom="#e2f6ff" ground="#8fca6a" groundY={860} />
        <rect x={-300} y={760} width={2520} height={40} fill="#a0683f" stroke={INK} strokeWidth={5} />
        <Giraffe x={1420} y={980} s={1.1} neck={bend} chew={f >= c("lettuce") + 12} />
        <Kid x={700} y={1060} s={1.0} expr="happy" look={[1, -0.6]} turn={0.5} rightHand={[220, -470]} holding={f < c("lettuce") + 40 ? <ellipse cx={240} cy={-480} rx={40} ry={30} fill="#7cbf6a" stroke={INK} strokeWidth={5} /> : undefined} />
        <Heart x={1000} y={400} start={c("lettuce") + 20} />
        <Heart x={1100} y={300} start={c("firstFace") + 6} s={1.2} />
      </Stage>
      <Vignette strength={0.3} />
      <BigText text="FEEDING TIME." x={480} y={170} appear={4} exit={c("firstFace")} size={110} rot={-3} />
      <BigText text="FIRST FACE IN 3 DAYS." x={960} y={170} appear={c("firstFace") + 8} size={110} color={YELLOW} rot={-2} />
      {Array.from({ length: 6 }).map((_, i) => (
        <Sfx key={i} name="chomp" at={c("lettuce") + 14 + i * 9} vol={0.5} />
      ))}
      <Sfx name="sparkle" at={c("firstFace") + 8} vol={0.45} />
    </AbsoluteFill>
  );
};

export const S29Silence = () => {
  const { f, c } = useScene("nobodyWarns");
  const icons: [string, number][] = [["car", c("noTraffic")], ["plane", c("noPlanes")], ["note", c("noMusic")]];
  return (
    <AbsoluteFill style={{ backgroundColor: "#2b2244" }}>
      <Stage s={lerp(f, [0, c("talking")], [1, 1.12], inOut)}>
        <Outdoors top="#3a2f6a" bottom="#c98a8a" ground="#3a3550" groundY={820} skyline="#2a2350" />
        <Kid x={960} y={960} s={0.45} expr="sad" />
        {icons.map(([kind, at], i) =>
          f >= at ? (
            <g key={kind} transform={`translate(${560 + i * 400} 470) scale(${pop(f, at)})`}>
              <circle r={110} fill="#fff8ea" stroke={INK} strokeWidth={7} />
              {kind === "car" && <path d="M -70 20 L -50 -20 H 50 L 70 20 Z M -60 40 a 14 14 0 1 0 0.1 0 M 60 40 a 14 14 0 1 0 0.1 0" fill="#4f7fbf" stroke={INK} strokeWidth={6} />}
              {kind === "plane" && <path d="M -70 0 H 70 M 0 -50 L 20 0 L 0 50 M -60 -20 L -50 0 L -60 20" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />}
              {kind === "note" && <path d="M -20 40 V -50 L 40 -60 V 30 M -20 40 a 22 18 0 1 1 -0.1 0 M 40 30 a 22 18 0 1 1 -0.1 0" fill="#e5533d" stroke={INK} strokeWidth={8} />}
              <Cross x={0} y={0} r={80} p={pop(f, at + 6)} />
            </g>
          ) : null,
        )}
      </Stage>
      <Vignette strength={0.5} color="0,0,0" />
      <BigText text="CLOCK #4" x={960} y={150} appear={2} exit={c("silence")} size={110} color="#ff6b6b" />
      <BigText text="THE SILENCE." x={960} y={150} appear={c("silence") + 4} size={130} />
      <Sfx name="city-wind" at={0} vol={0.25} />
      <Sfx name="low-boom" at={c("silence")} vol={0.4} />
    </AbsoluteFill>
  );
};

export const S30Talking = () => {
  const { f, c } = useScene("talking");
  const night = f >= c("goodnight") - 4;
  return (
    <AbsoluteFill style={{ backgroundColor: night ? "#141a33" : "#f2d39c" }}>
      {!night ? (
        <Stage>
          <Room wall="#f2d39c" floor="#c48a55" wainscot="#e9c287" />
          <rect x={500} y={700} width={900} height={36} rx={10} fill="#a0683f" stroke={INK} strokeWidth={6} />
          <path d="M 560 736 V 880 M 1340 736 V 880" stroke={INK} strokeWidth={18} />
          <ellipse cx={1000} cy={690} rx={110} ry={26} fill="#f4f1ea" stroke={INK} strokeWidth={6} />
          <BeanCan x={1200} y={640} s={0.7} />
          <Kid x={900} y={980} s={1.0} pose="sit" expr="neutral" look={[0.6, 0.3]} turn={0.3} rightHand={[120, -310]} />
          <Bubble x={1350} y={320} w={720} h={150} text={f >= c("narrate") ? "…and now, the spoon." : "Hello? …anyone?"} start={4} tail="left" size={52} />
        </Stage>
      ) : (
        <Stage>
          <Room wall="#1f2a4a" floor="#2a2030" />
          <Bed x={960} y={960} s={1.2} color="#3f5f9f" />
          <Kid x={660} y={880} s={0.85} pose="sit" expr="soft" look={[0, -1]} />
          <path d="M 560 880 H 1380 Q 1395 880 1395 900 V 930 H 560 Z" fill="#3f5f9f" stroke={INK} strokeWidth={6} />
          <Bubble x={1050} y={300} w={720} h={150} text="Goodnight, ceiling." start={c("goodnight")} tail="left" size={56} />
        </Stage>
      )}
      <Vignette strength={night ? 0.55 : 0.3} />
      <BigText text="TALKING OUT LOUD." x={600} y={160} appear={6} exit={c("narrate")} size={96} rot={-3} />
      <Sfx name="text-pop" at={4} vol={0.4} />
      <Sfx name="text-pop" at={c("goodnight")} vol={0.4} />
    </AbsoluteFill>
  );
};

export const _act2Props = { Dog, Window, AlarmClock };

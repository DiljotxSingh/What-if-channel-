import { AbsoluteFill } from "remotion";
import { BeanCan, Kid } from "../demo/Kid";
import { BigText, Glow, INK, Stage, Vignette, YELLOW, inOut, lerp, pop, wobble } from "./kit";
import { AlarmClock, Bed, Bulb, Bus, Cart, EggPlate, Gear, Globe, Jacket, Mug, PhoneProp, TVSet } from "./props";
import { Card, Cross, Outdoors, Room, Sfx, Window, useScene } from "./scene-kit";

// ACT 1 — waking up alone, the rules, and day one.

export const S01Bedroom = () => {
  const { f, c } = useScene("alarm");
  const ring = f >= 14 && f < c("snooze");
  const reach = lerp(f, [c("snooze") - 10, c("snooze")], [0, 1]) - lerp(f, [c("snooze") + 12, c("snooze") + 24], [0, 1]);
  const awake = f >= 18;
  return (
    <AbsoluteFill style={{ backgroundColor: "#6f93b8" }}>
      <Stage s={lerp(f, [0, 60], [1.08, 1], inOut)} cx={900} cy={560}>
        <Room wall="#7fa3c8" floor="#9a6a42" wainscot="#6f93b8" />
        <Window x={1250} y={160} w={460} h={380} sky="#ffe7a8">
          <circle cx={1600} cy={300} r={70} fill="#fff3c4" />
        </Window>
        <Glow id="s01sun" x={1480} y={350} r={520} color="#fff2c4" opacity={0.55} />
        <rect x={60} y={640} width={260} height={180} rx={10} fill="#8a5a3a" stroke={INK} strokeWidth={6} />
        <AlarmClock x={190} y={640} s={0.75} ringing={ring} dim={f >= c("snooze")} />
        <Bed x={820} y={900} s={1.15} />
        <Kid x={500} y={820} s={0.82} pose="sit" expr={awake ? (f < c("snooze") ? "surprised" : "soft") : "happy"} look={[-1, -0.3]} turn={-0.4} leftHand={[-330 * reach - 60 * (1 - reach), -330 + 40 * (1 - reach)]} rightHand={[90, -300]} />
        <path d="M 400 820 H 1210 Q 1225 820 1225 840 V 870 H 400 Z" fill="#4f7fbf" stroke={INK} strokeWidth={6} />
      </Stage>
      <Vignette strength={0.35} />
      <BigText text="7:00 AM" x={420} y={170} appear={12} exit={c("calls") - 4} size={140} color={YELLOW} rot={-4} />
      <BigText text="SNOOZE." x={1300} y={170} appear={c("snooze") + 1} size={120} rot={4} />
      <Sfx name="alarm-digital" at={14} dur={Math.max(1, c("snooze") - 14)} vol={0.3} loop />
      <Sfx name="snooze-click" at={c("snooze")} vol={0.9} />
      <Sfx name="text-pop" at={12} vol={0.5} />
    </AbsoluteFill>
  );
};

export const S02Phone = () => {
  const { f, c } = useScene("calls");
  const zeroP = pop(f, c("zero"));
  return (
    <AbsoluteFill style={{ backgroundColor: "#4a6f96" }}>
      <Stage s={lerp(f, [0, c("coffee")], [1, 1.08], inOut)}>
        <Room wall="#5a7fa8" floor="#9a6a42" />
        <Glow id="s02glow" x={1300} y={520} r={600} color="#bfe4ff" opacity={0.35} />
        <Kid x={520} y={1420} s={1.55} expr={f < c("zero") ? "curious" : "surprised"} look={[1, -0.2]} turn={0.5} headTilt={f < c("zero") ? 6 : 0} rightHand={[330, -500]} leftHand={[-120, -240]} />
        <PhoneProp
          x={1320}
          y={560}
          s={2.6}
          r={4}
          screen={
            <g fontFamily="Inter Display" fontWeight={800} textAnchor="middle">
              <text x={0} y={-90} fontSize={14} fill="#9fb7cf">
                7:01 AM
              </text>
              {f >= 6 && (
                <g transform={`scale(${pop(f, 6)})`}>
                  <rect x={-56} y={-70} width={112} height={34} rx={8} fill="#24384c" />
                  <text x={-20} y={-47} fontSize={16} fill="#fff">📞 Calls</text>
                  <text x={38} y={-46} fontSize={20} fill={YELLOW}>0</text>
                </g>
              )}
              {f >= c("texts") && (
                <g transform={`translate(0 44) scale(${pop(f, c("texts"))})`}>
                  <rect x={-56} y={-70} width={112} height={34} rx={8} fill="#24384c" />
                  <text x={-20} y={-47} fontSize={16} fill="#fff">💬 Texts</text>
                  <text x={38} y={-46} fontSize={20} fill={YELLOW}>0</text>
                </g>
              )}
              {f >= c("zero") && (
                <g transform={`translate(0 50) scale(${zeroP})`}>
                  <text x={0} y={30} fontSize={70} fill="#fff">
                    0
                  </text>
                  <text x={0} y={56} fontSize={12} fill="#9fb7cf">
                    notifications
                  </text>
                </g>
              )}
            </g>
          }
        />
      </Stage>
      <Vignette strength={0.4} />
      <BigText text="NOBODY CALLS." x={640} y={180} appear={2} exit={c("texts")} size={110} rot={-3} />
      <BigText text="NOBODY TEXTS." x={640} y={180} appear={c("texts")} exit={c("phoneShows")} size={110} rot={3} />
      <BigText text="ZERO." x={560} y={190} appear={c("zero")} exit={c("firstTime")} size={170} color={YELLOW} rot={-4} />
      <BigText text="FIRST TIME. EVER." x={640} y={190} appear={c("firstTime") + 8} size={110} rot={-3} />
      <Sfx name="empty-tick" at={4} />
      <Sfx name="empty-tick" at={c("texts") + 2} />
      <Sfx name="low-boom" at={c("zero")} vol={0.55} />
      <Sfx name="text-pop" at={c("firstTime") + 8} vol={0.5} />
    </AbsoluteFill>
  );
};

export const S03Coffee = () => {
  const { f, c } = useScene("coffee");
  const look = f >= c("bus") - 4;
  return (
    <AbsoluteFill style={{ backgroundColor: "#f0c987" }}>
      <Stage s={lerp(f, [c("bus") - 6, c("bus") + 20], [1, 1.25], inOut)} cx={lerp(f, [c("bus") - 6, c("bus") + 20], [960, 1300], inOut)} cy={500}>
        <Room wall="#f2d39c" floor="#c48a55" wainscot="#e9c287" />
        {Array.from({ length: 10 }).map((_, i) => (
          <rect key={i} x={-100 + i * 240} y={560} width={236} height={2} fill="#d9b37a" />
        ))}
        <Window x={1150} y={150} w={520} h={380}>
          <rect x={1150} y={430} width={520} height={100} fill="#7d8a96" />
          <rect x={1300} y={360} width={260} height={110} rx={20} fill="#f2b33d" stroke={INK} strokeWidth={4} />
          {[1320, 1380, 1440, 1500].map((wx) => (
            <rect key={wx} x={wx} y={378} width={40} height={36} rx={6} fill="#bfe4f2" />
          ))}
        </Window>
        <rect x={-100} y={640} width={1100} height={200} fill="#b57b4a" stroke={INK} strokeWidth={6} />
        <rect x={-100} y={620} width={1100} height={30} fill="#dfe5ec" stroke={INK} strokeWidth={5} />
        <Kid x={640} y={1000} s={1.02} expr={look ? "curious" : "soft"} look={look ? [1, -0.3] : [-0.3, 0.4]} turn={look ? 0.6 : -0.1} leftHand={[-30, -330]} rightHand={[60, -330]} holding={<Mug x={20} y={-300} s={0.75} />} />
      </Stage>
      <Vignette strength={0.3} />
      <BigText text="COFFEE." x={360} y={170} appear={3} exit={c("bus")} size={120} rot={-4} />
      <Sfx name="coffee-pour" at={0} dur={45} vol={0.4} />
      <Sfx name="mug-clink" at={22} vol={0.35} />
      <Sfx name="whoosh" at={c("bus") - 4} vol={0.3} />
    </AbsoluteFill>
  );
};

export const S04Bus = () => {
  const { f, c } = useScene("bus");
  const doors = lerp(f, [c("doors"), c("doors") + 12], [0, 1]);
  return (
    <AbsoluteFill style={{ backgroundColor: "#9fd6f0" }}>
      <Stage s={lerp(f, [c("doors"), c("empty") + 10], [1, 1.3], inOut)} cx={lerp(f, [c("doors"), c("empty") + 10], [960, 1260], inOut)} cy={620}>
        <Outdoors top="#7fc4ec" bottom="#d9f1ff" ground="#7d8a96" groundY={760} skyline="#b9c7d6" />
        <rect x={-300} y={760} width={2520} height={60} fill="#aeb7c2" stroke={INK} strokeWidth={5} />
        {[-200, 200, 600, 1000, 1400, 1800].map((x) => (
          <rect key={x} x={x} y={930} width={150} height={16} fill="#f4f1ea" />
        ))}
        <Bus x={960} y={960} s={1.05} doorsOpen={doors} />
        <Kid x={150} y={830} s={0.62} expr={f >= c("empty") ? "surprised" : "curious"} look={[1, 0]} turn={0.5} />
      </Stage>
      <Vignette strength={0.3} />
      <BigText text="DOORS: OPEN" x={420} y={180} appear={c("doors")} exit={c("engine")} size={100} rot={-3} />
      <BigText text="ENGINE: ON" x={420} y={180} appear={c("engine")} exit={c("empty")} size={100} rot={3} />
      <BigText text="EMPTY." x={760} y={190} appear={c("empty")} size={190} color={YELLOW} rot={-3} />
      <Sfx name="bus-idle" at={0} vol={0.45} loop dur={c("cart")} />
      <Sfx name="slide-door" at={c("doors")} vol={0.6} />
      <Sfx name="city-wind" at={0} vol={0.4} />
      <Sfx name="low-boom" at={c("empty")} vol={0.4} />
    </AbsoluteFill>
  );
};

export const S05Cart = () => {
  const { f, c } = useScene("cart");
  const end = c("knock");
  const cx = lerp(f, [0, end], [-250, 1350], (t) => t);
  return (
    <AbsoluteFill style={{ backgroundColor: "#bfe3f5" }}>
      <Stage s={1}>
        <Outdoors top="#a9d8f2" bottom="#eaf6fb" ground="#8d969f" groundY={620} />
        <rect x={360} y={260} width={1200} height={360} fill="#e5533d" stroke={INK} strokeWidth={6} />
        <rect x={360} y={260} width={1200} height={90} fill="#f4f1ea" stroke={INK} strokeWidth={6} />
        <text x={960} y={328} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={64} fill="#e5533d">
          SUPERMART
        </text>
        {[430, 700, 970, 1240].map((wx) => (
          <rect key={wx} x={wx} y={400} width={220} height={220} fill="#bfe4f2" stroke={INK} strokeWidth={5} />
        ))}
        {[-100, 220, 540, 860, 1180, 1500, 1820].map((lx) => (
          <path key={lx} d={`M ${lx} 680 L ${lx - 120} 1080`} stroke="#f4f1ea" strokeWidth={10} />
        ))}
        <g transform={`rotate(${Math.sin(f / 6) * 1.5} ${cx} 900)`}>
          <Cart x={cx} y={930} s={0.9} />
        </g>
        <Kid x={1650} y={1060} s={0.95} expr={f >= c("nobodyPush") ? "sad" : "surprised"} look={[Math.max(-1, Math.min(1, (cx - 1650) / 600)), 0.1]} turn={-0.5} />
      </Stage>
      <Vignette strength={0.3} />
      <BigText text="NOBODY." x={760} y={170} appear={c("nobodyPush") + 6} size={170} color={YELLOW} rot={-3} />
      <Sfx name="city-wind" at={0} vol={0.5} />
      <Sfx name="text-pop" at={c("nobodyPush") + 6} />
    </AbsoluteFill>
  );
};

export const S06Knock = () => {
  const { f, c } = useScene("knock");
  const k = c("knock") + 4;
  const knockX = f >= k && f < k + 20 ? Math.abs(Math.sin((f - k) * 0.95)) * 40 : 0;
  const open = lerp(f, [c("swings"), c("swings") + 16], [1, 0.1], inOut);
  return (
    <AbsoluteFill style={{ backgroundColor: "#34536a" }}>
      <Stage s={lerp(f, [c("swings"), c("swings") + 30], [1, 1.15], inOut)} cx={1000} cy={560}>
        <Room wall="#34536a" floor="#6d4a30" wainscot="#2c4a5f" floorY={880} />
        <rect x={720} y={150} width={500} height={730} fill="#3a3530" />
        <rect x={720} y={150} width={500} height={730} fill="#1a1614" opacity={0.5} />
        <rect x={820} y={300} width={180} height={150} fill="#7cc8ff" opacity={Math.max(0, 0.6 - open) * (0.6 + 0.4 * Math.sin(f / 3))} />
        <g transform={`translate(730 0) scale(${open} 1) translate(-730 0)`}>
          <rect x={730} y={160} width={480} height={720} fill="#9a6238" stroke={INK} strokeWidth={6} />
          <rect x={770} y={210} width={400} height={260} rx={10} fill="none" stroke="#7d4f30" strokeWidth={8} />
          <rect x={770} y={520} width={400} height={300} rx={10} fill="none" stroke="#7d4f30" strokeWidth={8} />
          <circle cx={1160} cy={520} r={14} fill="#f2c14e" stroke={INK} strokeWidth={4} />
          <text x={970} y={250} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={44} fill="#f2c14e">
            4B
          </text>
        </g>
        <path d="M 715 890 V 140 H 1225 V 890" fill="none" stroke="#5e3a22" strokeWidth={30} />
        <Kid x={430} y={1080} s={1.05} expr={f >= c("swings") ? "surprised" : "sad"} look={[1, -0.1]} turn={0.5} rightHand={[230 + knockX, -460]} />
      </Stage>
      <Vignette strength={0.45} />
      <BigText text="KNOCK KNOCK…" x={1440} y={220} appear={k} exit={c("swings")} size={96} color={YELLOW} rot={4} shake />
      <BigText text="…HELLO?" x={1480} y={220} appear={c("swings") + 4} size={110} rot={-3} />
      <Sfx name="knock" at={k} vol={0.8} />
      <Sfx name="door-creak" at={c("swings")} vol={0.7} />
    </AbsoluteFill>
  );
};

export const S07Apartment = () => {
  const { f, c } = useScene("tv");
  const cx = lerp(f, [c("eggs") - 8, c("eggs") + 10], [700, 1450], inOut);
  const cx2 = lerp(f, [c("jacket") - 8, c("jacket") + 12], cx > 1400 ? [1450, 2150] : [cx, cx], inOut);
  return (
    <AbsoluteFill style={{ backgroundColor: "#c9a27a" }}>
      <Stage s={1.05} cx={f >= c("jacket") - 8 ? cx2 : cx} cy={560}>
        <Room wall="#d9b08a" floor="#8a5a3a" w={3200} x0={-300} wainscot="#c79a70" />
        <Glow id="s07tv" x={700} y={560} r={420} color="#9fd6ff" opacity={0.35 + 0.15 * Math.sin(f / 4)} />
        <rect x={470} y={700} width={460} height={140} fill="#6b4226" stroke={INK} strokeWidth={6} />
        <TVSet x={700} y={700} s={0.95} />
        <rect x={1240} y={700} width={420} height={30} rx={8} fill="#8a5a3a" stroke={INK} strokeWidth={6} />
        <path d="M 1270 730 V 860 M 1630 730 V 860" stroke={INK} strokeWidth={16} />
        <EggPlate x={1450} y={690} s={1.1} />
        <Mug x={1600} y={700} s={0.5} />
        <Jacket x={2150} y={960} s={1.0} />
        <ellipse cx={2010} cy={980} rx={50} ry={22} fill="#2b2d36" stroke={INK} strokeWidth={5} />
        <ellipse cx={2110} cy={990} rx={50} ry={22} fill="#2b2d36" stroke={INK} strokeWidth={5} />
        <Kid x={130} y={1080} s={0.95} expr="surprised" look={[1, 0]} turn={0.5} />
      </Stage>
      <Vignette strength={0.45} />
      <BigText text="TV: ON." x={460} y={180} appear={3} exit={c("eggs") - 2} size={110} rot={-3} />
      <BigText text="STILL WARM." x={960} y={180} appear={c("eggs") + 10} exit={c("jacket") - 2} size={120} color={YELLOW} rot={3} />
      <BigText text="…WHERE ARE THEY?" x={960} y={180} appear={c("jacket") + 40} size={110} rot={-3} />
      <Sfx name="static" at={0} vol={0.12} loop dur={c("eggs")} />
      <Sfx name="text-pop" at={c("eggs") + 10} vol={0.5} />
      <Sfx name="riser" at={c("jacket") + 10} vol={0.4} />
    </AbsoluteFill>
  );
};

export const S08Earth = () => {
  const { f, c } = useScene("billion");
  const gone = lerp(f, [c("vanished"), c("vanished") + 30], [0, 1], inOut);
  const count = Math.round(8_000_000_000 * (1 - gone)) || 1;
  const zoom = lerp(f, [c("you1") - 4, c("you1") + 20], [1, 2.2], inOut);
  const dots = Array.from({ length: 70 }, (_, i) => {
    const a = i * 2.39996;
    const r = Math.sqrt((i + 0.5) / 70) * 290;
    return [Math.cos(a) * r, Math.sin(a) * r];
  });
  return (
    <AbsoluteFill style={{ backgroundColor: "#070b1f" }}>
      <Stage s={zoom} cx={lerp(f, [c("you1") - 4, c("you1") + 20], [960, 1060], inOut)} cy={lerp(f, [c("you1") - 4, c("you1") + 20], [560, 560], inOut)}>
        {Array.from({ length: 90 }).map((_, i) => (
          <circle key={i} cx={(i * 211) % 1920} cy={(i * 137) % 1080} r={1 + (i % 3)} fill="#fff" opacity={0.7} />
        ))}
        <Globe x={960} y={600} r={330} spin={f / 400} />
        {dots.map(([dx, dy], i) => (
          <circle key={i} cx={960 + dx} cy={600 + dy} r={7} fill="#ffd27a" stroke={INK} strokeWidth={2} opacity={i === 37 ? 1 : 1 - gone} />
        ))}
        {f >= c("exceptOne") && <circle cx={960 + dots[37][0]} cy={600 + dots[37][1]} r={14 + Math.sin(f / 3) * 4} fill={YELLOW} stroke={INK} strokeWidth={3} style={{ filter: "drop-shadow(0 0 12px #ffd23f)" }} />}
      </Stage>
      <Vignette strength={0.5} color="0,0,0" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", fontFamily: "Inter Display", fontWeight: 900, fontSize: 120, color: "#fff", WebkitTextStroke: `12px ${INK}`, paintOrder: "stroke fill", opacity: f < c("you1") - 6 ? 1 : 0 }}>
        {count.toLocaleString("en-US")}
      </div>
      <BigText text="EXCEPT ONE." x={960} y={930} appear={c("exceptOne")} exit={c("you1")} size={110} color={YELLOW} />
      <BigText text="YOU." x={960} y={200} appear={c("you1") + 6} size={220} color={YELLOW} rot={-4} />
      <Sfx name="riser" at={c("lastNight")} vol={0.35} />
      <Sfx name="power-down" at={c("vanished")} vol={0.6} />
      <Sfx name="sparkle" at={c("exceptOne")} vol={0.45} />
      <Sfx name="low-boom" at={c("you1")} vol={0.6} />
    </AbsoluteFill>
  );
};

export const S09Title = () => {
  const { f, c } = useScene("title");
  return (
    <AbsoluteFill style={{ backgroundColor: "#ffb36b" }}>
      <Stage s={lerp(f, [0, c("howWorks")], [1.6, 1], inOut)} cx={960} cy={lerp(f, [0, c("howWorks")], [760, 560], inOut)}>
        <Outdoors top="#ff9f68" bottom="#ffd9a0" ground="#7d8a96" groundY={820} skyline="#8f6f8f" />
        <rect x={-300} y={820} width={2520} height={40} fill="#aeb7c2" stroke={INK} strokeWidth={5} />
        {[-200, 200, 600, 1000, 1400, 1800].map((x) => (
          <rect key={x} x={x} y={960} width={150} height={16} fill="#f4f1ea" />
        ))}
        <Kid x={960} y={950} s={0.55} expr="sad" look={[0, -0.6]} />
      </Stage>
      <Vignette strength={0.4} />
      <BigText text="WHAT IF EVERYONE VANISHED…" x={960} y={180} appear={6} size={110} />
      <BigText text="…THE MOMENT YOU WOKE UP?" x={960} y={330} appear={c("wokeUp")} size={110} color={YELLOW} />
      <Sfx name="riser" at={0} vol={0.4} />
      <Sfx name="low-boom" at={c("wokeUp") + 8} vol={0.6} />
    </AbsoluteFill>
  );
};

export const S10Rules = () => {
  const { f, c } = useScene("howWorks");
  return (
    <AbsoluteFill style={{ backgroundColor: "#1f4a4a" }}>
      <Stage>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#1f4a4a" />
        {Array.from({ length: 30 }).map((_, i) => (
          <circle key={i} cx={(i * 263) % 1920} cy={(i * 173) % 1080} r={3} fill="#fff" opacity={0.08} />
        ))}
        <Card x={560} y={560} label="PEOPLE: GONE" p={pop(f, c("personGone"))}>
          <Jacket x={0} y={40} s={0.7} />
          <Cross x={0} y={-40} r={70} p={pop(f, c("personGone") + 12)} />
        </Card>
        <Card x={1060} y={560} label="ANIMALS: HERE" p={pop(f, c("animal"))}>
          <g transform="translate(0 -30)">
            <ellipse cx={0} cy={20} rx={90} ry={70} fill="#aeb7c2" stroke={INK} strokeWidth={6} />
            <circle cx={60} cy={-50} r={50} fill="#aeb7c2" stroke={INK} strokeWidth={6} />
            <path d="M 105 -50 L 140 -40 L 105 -30 Z" fill="#f2b33d" stroke={INK} strokeWidth={4} />
            <circle cx={72} cy={-60} r={8} fill={INK} />
            <path d="M -20 90 V 120 M 20 90 V 120" stroke="#f2b33d" strokeWidth={10} />
          </g>
        </Card>
        <Card x={1560} y={560} label="MACHINES: ON" p={pop(f, c("machine"))}>
          <Gear x={-40} y={-60} r={70} spin={f * 4} />
          <Gear x={80} y={20} r={45} spin={-f * 6} color="#f2b33d" />
        </Card>
      </Stage>
      <BigText text="HOW IT WORKS" x={960} y={140} appear={2} exit={c("fix")} size={100} color={YELLOW} />
      <BigText text="NOBODY TO FIX IT." x={960} y={150} appear={c("fix")} size={110} color="#ff6b6b" rot={-2} />
      <Sfx name="text-pop" at={c("personGone")} />
      <Sfx name="text-pop" at={c("animal")} />
      <Sfx name="text-pop" at={c("machine")} />
      <Sfx name="low-boom" at={c("fix")} vol={0.4} />
    </AbsoluteFill>
  );
};

export const S11Clock = () => {
  const { f, c } = useScene("catch");
  const pulse = f >= c("everyClock") ? 1 + 0.04 * Math.sin(f / 3) : 1;
  return (
    <AbsoluteFill style={{ backgroundColor: "#2b2244" }}>
      <Stage s={lerp(f, [0, c("day1")], [1, 1.1], inOut)}>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#2b2244" />
        <Glow id="s11g" x={960} y={560} r={600} color={f >= c("everyClock") ? "#ff4f4f" : "#7a6cff"} opacity={0.35} />
        <Gear x={420} y={300} r={90} spin={f * 3} />
        <Gear x={1500} y={820} r={110} spin={-f * 2.5} color="#f2b33d" />
        <Gear x={1600} y={260} r={60} spin={f * 5} color="#7fd3ff" />
        <g transform={`translate(960 600) scale(${pulse * 2})`}>
          <AlarmClock x={0} y={110} s={1} />
          <path d={`M 0 0 L ${Math.sin(f / 4) * 60} ${-Math.cos(f / 4) * 60}`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
        </g>
        <Kid x={300} y={1100} s={0.95} expr="curious" headTilt={-8} look={[1, -0.5]} turn={0.4} />
      </Stage>
      <BigText text="THE WORLD DIDN'T STOP." x={1100} y={150} appear={c("didntStop")} exit={c("lastInstr")} size={96} />
      <BigText text="IT'S ON AUTOPILOT." x={1100} y={150} appear={c("lastInstr")} exit={c("everyClock")} size={100} color={YELLOW} />
      <BigText text="EVERY SYSTEM HAS A CLOCK." x={1060} y={150} appear={c("everyClock")} size={96} color="#ff6b6b" rot={-2} />
      <Sfx name="tick-tock" at={0} loop dur={c("day1")} vol={0.45} />
      <Sfx name="low-boom" at={c("everyClock")} vol={0.6} />
    </AbsoluteFill>
  );
};

export const S12DayOne = () => {
  const { f, c } = useScene("day1");
  const shiver = f < c("realize") ? Math.sin(f * 2.2) * 3 : 0;
  const idea = f >= c("realize");
  return (
    <AbsoluteFill style={{ backgroundColor: "#3b4f6b" }}>
      <Stage s={lerp(f, [c("realize"), c("realize") + 30], [1, 1.2], inOut)} cx={960} cy={620}>
        <Room wall="#4a6283" floor="#6d4a30" wainscot="#3b4f6b" />
        <Glow id="s12" x={960} y={700} r={500} color={idea ? "#ffe680" : "#9fb7cf"} opacity={idea ? 0.5 : 0.2} />
        <Kid x={960 + shiver} y={1000} s={1.05} pose="sit" expr={idea ? "soft" : "sad"} look={idea ? [0.3, -1] : [0, 0.6]} headTilt={idea ? 6 : 0} leftHand={[-70, -260]} rightHand={[70, -260]} />
        {idea && <Bulb x={960} y={420} s={pop(f, c("realize")) * 1.2} />}
      </Stage>
      <Vignette strength={0.5} />
      <BigText text="DAY 1" x={330} y={170} appear={2} size={150} rot={-4} />
      <BigText text="SCARED: 1 HOUR" x={1460} y={180} appear={c("scared") + 4} exit={c("realize")} size={90} rot={3} />
      <Sfx name="tick-tock" at={c("scared")} vol={0.35} />
      <Sfx name="sparkle" at={c("realize")} vol={0.5} />
    </AbsoluteFill>
  );
};

export const S13Free = () => {
  const { f } = useScene("free");
  const jump = Math.abs(Math.sin(f * 0.22)) * 80;
  const conf = Array.from({ length: 40 }, (_, i) => [(i * 97) % 1920, ((i * 53 + f * (6 + (i % 5))) % 1300) - 100, i]);
  return (
    <AbsoluteFill style={{ backgroundColor: YELLOW }}>
      <Stage>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#ffcf3a" />
        <g transform={`translate(960 600) rotate(${f * 0.6})`}>
          {Array.from({ length: 16 }).map((_, i) => (
            <path key={i} d="M 0 0 L 1400 -120 L 1400 120 Z" fill="#ffe27a" transform={`rotate(${i * 22.5})`} />
          ))}
        </g>
        {conf.map(([x, y, i]) => (
          <rect key={i} x={x} y={y} width={18} height={30} rx={4} fill={["#e5533d", "#2a7f7a", "#4f7fbf", "#fff"][i % 4]} transform={`rotate(${f * 8 + i * 30} ${x} ${y})`} />
        ))}
        <Kid x={960} y={1030 - jump} s={1.05} expr="happy" leftHand={[-230, -620]} rightHand={[230, -620]} />
      </Stage>
      <BigText text="EVERYTHING IS FREE!" x={960} y={170} appear={2} size={130} color="#fff" rot={-3} />
      <Sfx name="sparkle" at={0} vol={0.55} />
      <Sfx name="spring" at={8} vol={0.4} />
      <Sfx name="spring" at={22} vol={0.4} />
    </AbsoluteFill>
  );
};

// keep the import used even if a scene changes
export const _act1Props = { BeanCan, wobble };

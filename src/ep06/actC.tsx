import { AbsoluteFill, interpolate } from "remotion";
import { Kid, INK } from "../demo/Kid";
import { Dog } from "../demo/Dog";
import { Person } from "../characters/Person";
import { Sfx } from "../full/scene-kit";
import { WallClock } from "../ep04/props4";
import { Act, BACK, C, Cam, EASE, OUT, hop, kf, kp, sp, squash } from "../ep05/motion";
import { Panel, Say, SceneIn, Txt } from "../ep05/kit5";
import {
  Bedroom,
  Bill,
  Burst,
  Calendar,
  CardFan,
  DayStamp,
  LampGlow,
  Laptop,
  Notebook,
  O,
  RED,
  Rat,
  SpinClock,
  TiredVignette,
  Wiggle,
  YEL,
  Zzz,
  rnd,
  useScene6,
} from "./kit6";

// Act C: the twist (Leo was never here) → Biscuit takes his place → day 15 + rats → day 19 →
// the blur → day 30 → Mom's camera → finally sleep → Biscuit slept too → outro.

const Over: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
    {children}
  </svg>
);

/** Blanket drawn over a lying kid. */
const Blanket: React.FC<{ x0: number; x1: number; y: number; breathe?: number }> = ({ x0, x1, y, breathe = 0 }) => (
  <path d={`M ${x0} ${y} Q ${(x0 + x1) / 2} ${y - 60 - breathe} ${x1} ${y - 10} L ${x1 + 20} ${y + 110} H ${x0 - 10} Z`} fill="#4f7fbf" {...O} />
);

/** 19 — Day 12, 3 a.m.: Mom opens the door. "Leo flew to his grandma's on day two." Leo was never here. */
export const S19Twist: React.FC = () => {
  const { f, c } = useScene6("dayTwelve");
  const door = kf(f, [[c("momHears") - 2, 0], [c("momHears") + 16, 1]], EASE);
  const leoFade = kf(f, [[c("neverHere") - 4, 1], [c("neverHere") + 14, 0]], EASE);
  const glitch = f >= c("neverHere") - 4 && f < c("neverHere") + 14 ? Math.sin(f * 3) * 14 : 0;
  const laugh = f < c("momHears") + 10;
  const red = interpolate(f, [c("neverHere"), c("neverHere") + 20], [0, 0.3], C);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn from="fade">
        <Cam
          keys={[
            [0, 1.0, 960, 540],
            [c("momHears"), 1.05, 760, 540],
            [c("who"), 1.25, 460, 540],
            [c("leoComes"), 1.25, 1200, 520],
            [c("quiet"), 1.4, 420, 460],
            [c("country") + 10, 1.2, 560, 500],
            [c("lookEnd"), 1.3, 1560, 560],
            [c("twoHands"), 1.6, 1560, 600],
            [c("neverHere"), 1.25, 1460, 540],
          ]}
          shakeAt={[c("neverHere")]}
          shakeAmp={10}
        >
          <Bedroom night={1} desk={false} lamp={false} />
          <WallClock x={760} y={260} s={0.7} h={3} m={(f / 6) % 60} />
          {/* door + light wedge */}
          <rect x={220} y={240} width={300} height={580} fill="#0b0a14" {...O} />
          <path d={`M 220 820 L ${220 + 300 * door} 820 L ${520 + 500 * door} 1300 L 220 1300 Z`} fill="#ffe2a0" opacity={0.35 * door} />
          <rect x={220} y={240} width={300} height={580} fill="#ffe2a0" opacity={0.5 * door} />
          <g transform={`translate(220 240) scale(${1 - 0.85 * door} 1)`}>
            <rect width={300} height={580} fill="#8a5a3a" {...O} />
            <circle cx={260} cy={300} r={14} fill={YEL} {...O} strokeWidth={4} />
          </g>
          {door > 0.4 && (
            <Act x={370} y={830} sway={0.4}>
              <Person who="mom" x={0} y={0} s={0.8} turn={0.5} expr={f >= c("quiet") ? "sad" : "curious"} talk={(f >= c("who") && f < c("leoComes") - 4) || (f >= c("sweetheart") && f < c("lookEnd") - 4)} look={[1, 0]} />
            </Act>
          )}
          <Act x={1250} y={690} sway={0.7} rot={laugh ? Math.sin(f / 2) * 3 : 0}>
            <Kid x={0} y={0} s={0.7} pose="sit" expr={f >= c("neverHere") - 4 ? "surprised" : f >= c("quiet") ? "neutral" : "happy"} tired={0.75} turn={f >= c("who") && f < c("lookEnd") ? -0.5 : 0.5} look={f >= c("who") && f < c("lookEnd") ? [-1, 0] : [1, 0.2]} talk={f >= c("leoComes") && f < c("quiet")} leftHand={[-60, -300]} rightHand={[100, -330]} holding={<CardFan x={100} y={-340} s={0.7} rot={10} />} />
          </Act>
          {/* Leo… or not */}
          {leoFade > 0.01 && (
            <g opacity={leoFade} transform={`translate(${glitch} 0)`}>
              <Act x={1660} y={690} sway={0.6} seed={5}>
                <Person who="leo" x={0} y={0} s={0.7} pose="sit" flip turn={0.5} expr="happy" rightHand={[90, -330]} holding={<CardFan x={90} y={-340} s={0.7} rot={-10} back />} />
              </Act>
            </g>
          )}
          {/* both hands of cards on the bed, dealt by you */}
          {f >= c("twoHands") - 6 && (
            <g>
              <CardFan x={1500} y={640} s={0.8} rot={-8} />
              <CardFan x={1680} y={640} s={0.8} rot={8} back />
              <Txt text="BOTH DEALT BY YOU" x={1590} y={430} at={c("bothDealt")} out={c("neverHere") - 4} size={56} color="#fff" />
            </g>
          )}
          <Say text={"Who are you\ntalking to?"} x={520} y={250} at={c("who") - 2} out={c("leoComes") - 2} size={46} tail={[420, 300]} />
          <Say text={"Leo. He comes every\nnight. We play cards."} x={1160} y={230} at={c("leoComes") - 2} out={c("quiet")} size={44} tail={[1200, 360]} />
          <Say text={"Sweetheart… Leo flew to his\ngrandma's on day two."} x={600} y={160} at={c("sweetheart") - 2} out={c("lookEnd") - 2} size={42} tail={[440, 300]} />
          <Say text={"He's in another country."} x={600} y={160} at={c("country") - 2} out={c("lookEnd") - 2} size={44} tail={[440, 300]} />
        </Cam>
        <Over>
          <DayStamp text="DAY 12 · 3 AM" x={1460} y={170} at={2} out={c("who")} size={100} color={YEL} />
          <Txt text="LEO WAS NEVER HERE." x={960} y={960} at={c("neverHere") + 6} size={110} color={RED} />
        </Over>
      </SceneIn>
      <AbsoluteFill style={{ background: `rgba(120,0,20,${red})`, mixBlendMode: "multiply" }} />
      <TiredVignette k={0.6} />
      <Sfx name="tick-tock" at={0} vol={0.25} dur={c("momHears")} />
      <Sfx name="class-laugh" at={4} vol={0.1} dur={c("momHears")} />
      <Sfx name="door-creak" at={c("momHears") - 2} vol={0.5} />
      <Sfx name="low-boom" at={c("quiet")} vol={0.3} />
      <Sfx name="heartbeat" at={c("country")} vol={0.4} />
      <Sfx name="static" at={c("neverHere") - 4} vol={0.35} dur={18} />
      <Sfx name="sub-drop" at={c("neverHere") + 4} vol={0.5} />
    </AbsoluteFill>
  );
};

/** 20 — You stare at the empty spot. Biscuit climbs up and lies down where Leo should be. Every night. */
export const S20Biscuit: React.FC = () => {
  const { f, c } = useScene6("stare");
  const climb = kf(f, [[c("climbs") - 4, 0], [c("climbs") + 22, 1]], EASE);
  const lie = kf(f, [[c("rightThere") - 2, 0], [c("rightThere") + 14, 1]], EASE);
  const [dx, dy] = kp(climb, [[0, [1960, 900]], [0.6, [1760, 830]], [1, [1660, 690]]], EASE);
  const hopY = hop(f, c("climbs") + 8, 12, 80);
  const nights = f >= c("everyNight");
  const nightIdx = Math.floor((f - c("everyNight")) / 18);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn from="fade">
        <Cam keys={[[0, 1.35, 1500, 560], [c("climbs") - 6, 1.1, 1420, 600], [c("rightThere") + 10, 1.35, 1500, 560], [c("everyNight"), 1.0, 1300, 540]]}>
          <Bedroom night={1} desk={false} lamp={false} />
          {nights && (
            <g>
              <rect x={1180} y={120} width={420} height={360} fill="#16204a" />
              <text x={1390} y={330} textAnchor="middle" fontSize={130} transform={`rotate(${nightIdx * 40} 1390 300)`}>
                🌙
              </text>
            </g>
          )}
          <LampGlow x={1450} y={560} r={500} o={0.25} />
          <Act x={1250} y={690} sway={0.4}>
            <Kid x={0} y={0} s={0.7} pose="sit" expr={f >= c("rightThere") + 10 ? "soft" : "sad"} tired={0.75} turn={0.5} look={[1, 0.3]} leftHand={f >= c("rightThere") + 10 ? [200, -300] : [-60, -260]} rightHand={[110, -260]} />
          </Act>
          <Act x={dx} y={dy + hopY} rot={lie * -4} sx={squash(f, c("climbs") + 20)[0]} sy={squash(f, c("climbs") + 20)[1] - 0.12 * lie} sway={0.3}>
            <Dog x={0} y={0} s={0.5} flip expr={lie > 0.5 ? "happy" : "neutral"} headDown={lie * 0.6} asleep={nights && nightIdx % 2 === 1} wag={lie > 0.5 ? 0.6 : 1.5} />
          </Act>
          {lie > 0.8 && <Zzz x={1720} y={560} on={nights} />}
          {f >= c("rightThere") + 6 &&
            [0, 1].map((i) => (
              <text key={i} x={1460 + i * 90} y={480 - ((f - c("rightThere") + i * 14) % 44) * 3} fontSize={58} textAnchor="middle" opacity={1 - ((f - c("rightThere") + i * 14) % 44) / 44}>
                ❤️
              </text>
            ))}
        </Cam>
        <Over>
          <Txt text="EVERY NIGHT" x={960} y={970} at={c("everyNight") + 4} size={96} color={YEL} />
          {nights && <Txt text={`NIGHT ${12 + Math.min(3, nightIdx)}`} x={1500} y={170} at={c("everyNight") + 4} size={64} color="#fff" />}
        </Over>
      </SceneIn>
      <TiredVignette k={0.55} />
      <Sfx name="footstep" at={c("climbs") - 4} vol={0.2} />
      <Sfx name="spring" at={c("climbs") + 8} vol={0.25} />
      <Sfx name="tail-thump" at={c("rightThere") + 10} vol={0.35} />
      <Sfx name="shimmer" at={c("rightThere") + 6} vol={0.25} />
    </AbsoluteFill>
  );
};

/** 21 — Day 15: counting Biscuit's breaths. Rats in 1989: 2–3 weeks; none past 32 days. */
export const S21Rats: React.FC = () => {
  const { f, c } = useScene6("dayFifteen");
  const ratsOn = f >= c("in1989") - 6;
  const br = (Math.sin(((f - c("countBreath")) / 36) * Math.PI * 2) + 1) / 2;
  const word = f >= c("inOut") ? (Math.floor((f - c("inOut")) / 18) % 2 ? "OUT" : "IN") : "";
  const panel = sp(f, c("in1989") - 6, 11);
  const bar = kf(f, [[c("mostRats") - 4, 0], [c("mostRats") + 20, 1]], EASE);
  const cap = kf(f, [[c("none32") - 4, 0], [c("none32") + 14, 1]], BACK);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {!ratsOn ? (
        <SceneIn from="fade">
          <Cam keys={[[0, 1.5, 1300, 560], [c("countBreath"), 2.0, 1320, 560], [c("inOut"), 2.3, 1320, 580]]} drift={0.4}>
            <Bedroom night={1} desk={false} lamp={false} />
            <LampGlow x={1300} y={560} r={420} o={0.3} />
            <Act x={1360} y={700} sy={1 + 0.05 * br} sx={1 - 0.02 * br} sway={0.1}>
              <Dog x={0} y={0} s={0.5} flip expr="neutral" headDown={0.6} asleep wag={0} />
            </Act>
          </Cam>
          <Over>
            <DayStamp text="DAY 15" x={1580} y={170} at={2} out={c("countBreath")} size={120} color={YEL} />
            {word && (
              <text x={960} y={980} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={150 + 30 * br} fill="#bfe3ff" stroke={INK} strokeWidth={20} paintOrder="stroke" opacity={0.9}>
                {word}
              </text>
            )}
          </Over>
        </SceneIn>
      ) : (
        <SceneIn from="zoom">
          <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #22364a 0%, #0b1018 80%)" }}>
            <Over>
              <Txt text="LAB · 1989" x={960} y={110} at={c("in1989")} size={90} color="#fff" />
              <Panel x={960} y={560} w={1400} h={720} p={panel}>
                {/* cage + rats on a turning disk */}
                <g transform="translate(-360 80)">
                  <ellipse cx={0} cy={140} rx={280} ry={50} fill="#7fd0f5" opacity={0.6} {...O} strokeWidth={4} />
                  <ellipse cx={0} cy={60} rx={240} ry={40} fill="#cfd6de" {...O} />
                  <g transform={`translate(0 30)`}>
                    <Rat x={-90 + Math.sin(f / 6) * 20} y={0} s={0.6} />
                    <Rat x={100 - Math.sin(f / 6) * 20} y={0} s={0.6} flip sleepy={f > c("none32")} />
                  </g>
                  <path d="M -260 -260 V 100 M -170 -260 V 100 M -80 -260 V 100 M 10 -260 V 100 M 100 -260 V 100 M 190 -260 V 100 M -280 -260 H 280" stroke="#9aa5b1" strokeWidth={6} />
                </g>
                {/* timeline 0..32 days */}
                <g transform="translate(300 -30)">
                  <text x={0} y={-180} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={44} fill={INK}>
                    DAYS WITHOUT SLEEP
                  </text>
                  <rect x={-260} y={-120} width={520} height={50} rx={25} fill="#e6e0d2" {...O} strokeWidth={4} />
                  <rect x={-260 + 520 * (14 / 32)} y={-120} width={520 * (7 / 32) * bar} height={50} fill={YEL} {...O} strokeWidth={4} />
                  <text x={-260 + 520 * (17.5 / 32)} y={-20} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={40} fill={INK} opacity={bar}>
                    MOST: 2–3 WEEKS
                  </text>
                  <g opacity={cap} transform={`translate(${260} -95) scale(${cap})`}>
                    <path d="M 0 -60 V 60" stroke={RED} strokeWidth={12} />
                    <text x={0} y={130} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={44} fill={RED}>
                      32
                    </text>
                  </g>
                  <text x={0} y={240} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={54} fill={RED} opacity={cap}>
                    NONE PAST 32 DAYS
                  </text>
                </g>
              </Panel>
            </Over>
          </AbsoluteFill>
        </SceneIn>
      )}
      <Sfx name="whoosh" at={c("in1989") - 6} vol={0.3} />
      <Sfx name="tick" at={c("mostRats")} vol={0.3} />
      <Sfx name="low-boom" at={c("none32")} vol={0.4} />
    </AbsoluteFill>
  );
};

/** 22 — Day 19: back to the notebook. The record line. Then days 20–29: a blur. */
export const S22Blur: React.FC = () => {
  const { f, c } = useScene6("dayNineteen");
  const blur = f >= c("blur") - 4;
  const tape = kf(f, [[c("nobodyAllowed") - 4, 0], [c("nobodyAllowed") + 10, 1]], OUT);
  const day = Math.round(kf(f, [[c("blur"), 20], [c("literally") - 4, 29]], EASE));
  const wig = blur ? 0.9 : 0;
  return (
    <AbsoluteFill style={{ background: "#07060e" }}>
      {!blur ? (
        <SceneIn from="fade">
          <Cam keys={[[0, 1.0, 960, 540], [c("reached"), 1.2, 960, 520]]}>
            <rect x={-400} y={-400} width={2720} height={1880} fill="#1a1530" />
            <rect x={-400} y={760} width={2720} height={600} fill="#5a3a24" />
            <Notebook x={960} y={560} s={1.25} pages={f / 6} lines={6} />
            <LampGlow x={1200} y={300} r={760} o={0.4} />
            {tape > 0.01 && (
              <g>
                {[-1, 1].map((k) => (
                  <g key={k} transform={`translate(960 ${560 + k * 120}) rotate(${k * 8}) scale(${tape} 1)`}>
                    <rect x={-1300} y={-40} width={2600} height={80} fill={YEL} {...O} />
                    {Array.from({ length: 12 }).map((_, i) => (
                      <text key={i} x={-1200 + i * 220} y={16} fontFamily="Inter Display" fontWeight={900} fontSize={40} fill={INK}>
                        DO NOT CROSS
                      </text>
                    ))}
                  </g>
                ))}
              </g>
            )}
          </Cam>
          <Over>
            <DayStamp text="DAY 19" x={1580} y={170} at={2} out={c("reached")} size={120} color={YEL} />
            <Txt text="= THE LAST RECORD" x={960} y={170} at={c("reached")} out={c("nobodyAllowed") - 4} size={84} color={RED} />
          </Over>
        </SceneIn>
      ) : (
        <Wiggle k={wig} id="wig22">
          <AbsoluteFill style={{ filter: `blur(${4 + 3 * Math.sin(f / 3)}px) saturate(1.4)` }}>
            <Cam keys={[[c("blur"), 1.1, 960, 540], [c("literally"), 1.4, 960, 540]]} drift={3}>
              <Bedroom night={((f / 10) | 0) % 2 ? 1 : 0.1} sun={((f / 10) | 0) % 2 ? 0 : 0.8} desk lamp />
              {[0, 1, 2].map((i) => (
                <Act key={i} x={700 + i * 300 + Math.sin(f / 5 + i) * 60} y={880} sway={2}>
                  <g opacity={0.35 + 0.3 * i}>
                    <Kid x={0} y={0} s={0.72} expr="neutral" tired={0.9} look={[Math.sin(f / 7), 0]} />
                  </g>
                </Act>
              ))}
            </Cam>
          </AbsoluteFill>
        </Wiggle>
      )}
      {blur && (
        <Over>
          <text x={960} y={600} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={260} fill="#fff" stroke={INK} strokeWidth={30} paintOrder="stroke" opacity={0.85} transform={`rotate(${Math.sin(f / 4) * 4} 960 540)`}>
            DAY {day}
          </text>
          <Txt text="LITERALLY." x={960} y={900} at={c("literally")} size={100} color={YEL} />
        </Over>
      )}
      <TiredVignette k={0.75} blinkAt={[c("blur") + 20, c("blur") + 60]} />
      <Sfx name="pen-scratch" at={4} vol={0.25} />
      <Sfx name="stamp" at={c("nobodyAllowed")} vol={0.45} />
      <Sfx name="rewind-tape" at={c("blur") - 4} vol={0.3} dur={c("literally") - c("blur")} rate={1.6} />
      <Sfx name="eerie" at={c("blur")} vol={0.3} />
    </AbsoluteFill>
  );
};

/** 23 — Day 30, hour 720: you did it. Leo video-calls with ten dollars. */
export const S23Day30: React.FC = () => {
  const { f, c } = useScene6("dayThirty");
  const cal = sp(f, 4, 11) * interpolate(f, [c("leoCalls") - 6, c("leoCalls")], [1, 0], C);
  const crossed = kf(f, [[6, 25], [c("didIt"), 30]], EASE);
  const call = sp(f, c("leoCalls") - 4, 11);
  const jump = hop(f, c("didIt") + 2, 16, 90);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn from="zoom" d={6}>
        <Cam keys={[[0, 1.0, 960, 540], [c("didIt"), 1.05, 960, 540], [c("leoCalls"), 1.15, 1100, 520], [c("noWay"), 1.3, 1200, 480]]} shakeAt={[c("didIt") + 2]} shakeAmp={10}>
          <Bedroom night={0} desk lamp={false} />
          <Act x={560} y={880 + jump} sx={squash(f, c("didIt") + 18)[0]} sy={squash(f, c("didIt") + 18)[1]} sway={0.8}>
            <Kid x={0} y={0} s={0.82} expr={f >= c("didIt") ? "happy" : "surprised"} tired={0.95} leftHand={f >= c("didIt") ? [-200, -600] : [-130, -240]} rightHand={f >= c("didIt") ? [200, -600] : f >= c("leoCalls") ? [200, -420] : [130, -240]} />
          </Act>
          <g opacity={cal}>
            <Calendar x={1260} y={460} s={0.85 * cal} crossed={crossed} />
          </g>
          {call > 0.01 && (
            <g transform={`translate(1200 520) scale(${call}) rotate(${Math.sin(f / 14) * 2})`}>
              <rect x={-230} y={-330} width={460} height={660} rx={50} fill="#2b2d36" {...O} strokeWidth={8} />
              <rect x={-200} y={-290} width={400} height={580} rx={20} fill="#ffd9a8" />
              {/* grandma's wallpaper */}
              {Array.from({ length: 6 }).map((_, i) => (
                <circle key={i} cx={-160 + (i % 3) * 160} cy={-230 + Math.floor(i / 3) * 120} r={20} fill="#e8a0a8" opacity={0.6} />
              ))}
              <Act x={0} y={300} sway={0.6}>
                <Person who="leo" x={0} y={0} s={0.62} expr={f >= c("noWay") ? "surprised" : "happy"} talk={f >= c("noWay")} rightHand={[160, -500 + Math.sin(f / 4) * 10]} />
              </Act>
              <Bill x={100} y={-200 + Math.sin(f / 4) * 10} s={0.7} rot={-8} />
              <rect x={-200} y={-290} width={400} height={50} rx={20} fill="rgba(0,0,0,0.5)" />
              <text x={0} y={-255} textAnchor="middle" fontFamily="Inter Display" fontWeight={800} fontSize={28} fill="#fff">
                📹 LEO · Grandma's house
              </text>
            </g>
          )}
          <Say text={"No way.\nNobody does that."} x={1640} y={220} at={c("noWay") - 2} size={44} tail={[1430, 300]} />
          <Burst x={560} y={400} at={c("didIt")} n={40} spread={700} life={70} />
          <Burst x={1300} y={300} at={c("didIt") + 6} n={30} spread={600} life={70} />
        </Cam>
        <Over>
          <DayStamp text="DAY 30" x={960} y={170} at={2} out={c("leoCalls")} size={140} color={YEL} />
          <Txt text="YOU DID IT!" x={1300} y={330} at={c("didIt")} out={c("leoCalls") - 8} size={100} color="#fff" wob />
        </Over>
      </SceneIn>
      <Sfx name="riser" at={0} vol={0.3} />
      <Sfx name="crowd-cheer" at={c("didIt")} vol={0.35} dur={70} />
      <Sfx name="sparkle" at={c("didIt")} vol={0.35} />
      <Sfx name="jingle" at={c("leoCalls") - 4} vol={0.35} />
      <Sfx name="notify-pop" at={c("holdsTen")} vol={0.3} />
    </AbsoluteFill>
  );
};

/** 24 — Mom's camera: fast-forward. Frozen, eyes open, hundreds of times a night. */
export const S24Camera: React.FC = () => {
  const { f, c } = useScene6("momLaptop");
  const footage = f >= c("putCamera") - 4;
  const ff = f >= c("fastForward");
  const frozenSpans: [number, number][] = [
    [c("frozen") - 6, c("moveAgain") - 2],
    [c("freezeAgain") - 2, c("hundreds") - 6],
  ];
  const isFrozen = frozenSpans.some(([a, b]) => f >= a && f <= b) || (f >= c("hundreds") && Math.floor(f / 5) % 2 === 0);
  const clockMin = ff ? Math.floor((f - c("fastForward")) * 7) : 0;
  const hh = (2 + Math.floor(clockMin / 60)) % 12 || 12;
  const mm = clockMin % 60;
  const count = Math.round(kf(f, [[c("hundreds") - 6, 2], [c("didntStay"), 400]], EASE));
  const zoomToScreen = kf(f, [[c("putCamera") - 6, 0], [c("fastForward"), 1], [c("didntStay") - 4, 1], [c("didntStay") + 8, 0]], EASE);
  const final = f >= c("eyesNever") - 4;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn>
        <Cam
          keys={[
            [0, 1.0, 960, 540],
            [c("needSee"), 1.15, 860, 520],
            [c("putCamera") - 6, 1.15, 860, 520],
            [c("fastForward"), 2.15, 1180, 420],
            [c("didntStay") - 4, 2.15, 1180, 420],
            [c("didntStay") + 8, 1.15, 860, 520],
            [c("eyesNever"), 1.0, 960, 540],
          ]}
        >
          <Bedroom night={0.2} desk={false} lamp={false} />
          <Act x={560} y={880} sway={0.5}>
            <Kid x={0} y={0} s={0.8} pose="sit" expr={f >= c("frozen") ? "surprised" : "curious"} tired={0.9} turn={0.5} look={[1, 0.3]} />
          </Act>
          <Act x={880} y={880} sway={0.5} seed={2}>
            <Person who="mom" x={0} y={0} s={0.8} pose="sit" turn={0.4} expr={f >= c("didntStay") ? "sad" : "neutral"} talk={(f >= c("needSee") && f < c("putCamera")) || (f >= c("didntStay") && f < c("eyesNever"))} rightHand={[160, -330]} />
          </Act>
          <Laptop x={1180} y={720} s={1.0}>
            {footage ? (
              <g>
                {/* CCTV of the room */}
                <rect width={440} height={270} fill="#26302a" />
                <rect y={180} width={440} height={90} fill="#1a2018" />
                <rect x={240} y={150} width={180} height={50} fill="#3a4a3a" />
                <g transform={`translate(${isFrozen ? 300 : 300 + Math.sin(f * 1.7) * 6} 205) scale(0.26)`}>
                  <Kid x={0} y={0} s={1} pose="sit" expr="neutral" look={[0, 0]} tired={isFrozen ? 0 : 0.6} leftHand={isFrozen ? [-130, -240] : [-130 + Math.sin(f * 2) * 40, -300]} rightHand={isFrozen ? [130, -240] : [130 - Math.sin(f * 2.3) * 40, -330]} />
                </g>
                <rect width={440} height={270} fill="rgba(80,200,120,0.12)" />
                {Array.from({ length: 30 }).map((_, i) => (
                  <rect key={i} y={i * 9} width={440} height={2} fill="rgba(0,0,0,0.25)" />
                ))}
                <circle cx={22} cy={22} r={8} fill={Math.floor(f / 10) % 2 ? RED : "transparent"} />
                <text x={36} y={30} fontFamily="JetBrains Mono" fontWeight={800} fontSize={20} fill="#fff">
                  REC  {ff ? `${hh}:${String(mm).padStart(2, "0")} AM` : "DAY 12"}
                </text>
                {ff && (
                  <text x={360} y={30} fontFamily="JetBrains Mono" fontWeight={800} fontSize={20} fill="#fff">
                    ▶▶ x64
                  </text>
                )}
                {isFrozen && ff && (
                  <g>
                    <rect x={120} y={100} width={150} height={40} rx={6} fill={RED} />
                    <text x={195} y={128} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={24} fill="#fff">
                      FROZEN
                    </text>
                  </g>
                )}
              </g>
            ) : (
              <rect width={440} height={270} fill="#3a6bd8" />
            )}
          </Laptop>
          <Say text={"There's something\nyou need to see."} x={880} y={250} at={c("needSee") - 2} out={c("putCamera") - 4} size={44} tail={[880, 380]} />
          <Say text={"Nobody can. Your brain just\nstopped asking for permission."} x={960} y={200} at={c("nobodyCan") - 2} out={c("eyesNever") - 4} size={42} tail={[900, 330]} />
        </Cam>
        <Over>
          {f >= c("hundreds") - 6 && zoomToScreen > 0.5 && (
            <g>
              <rect x={1260} y={860} width={600} height={140} rx={24} fill="rgba(14,12,26,0.85)" stroke={INK} strokeWidth={5} />
              <text x={1560} y={910} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={34} fill="#fff">
                MICROSLEEPS THIS WEEK
              </text>
              <text x={1560} y={975} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={60} fill={RED} stroke={INK} strokeWidth={6} paintOrder="stroke">
                {count}+
              </text>
            </g>
          )}
          <Txt text="ON DAY 12, SHE HID A CAMERA" x={960} y={980} at={c("putCamera")} out={c("thereYou") - 4} size={64} color="#fff" />
          {final && (
            <g>
              <rect width={1920} height={1080} fill="#07060e" opacity={kf(f, [[c("eyesNever") - 4, 0], [c("eyesNever") + 8, 0.82]])} />
              <Txt text="YOUR EYES NEVER CLOSED." x={960} y={360} at={c("eyesNever")} size={86} color="#fff" />
              <Txt text="BUT YOU SLEPT ANYWAY." x={960} y={520} at={c("sleptAnyway")} size={86} color="#bfe3ff" />
              <Txt text="YOUR BRAIN NEVER LET YOU WIN." x={960} y={720} at={c("neverWin")} size={90} color={YEL} />
            </g>
          )}
        </Over>
      </SceneIn>
      <TiredVignette k={0.5} />
      <Sfx name="radio-click" at={c("putCamera")} vol={0.3} />
      <Sfx name="rewind-tape" at={c("fastForward")} vol={0.35} dur={c("frozen") - c("fastForward") + 10} rate={1.4} />
      <Sfx name="power-down" at={c("frozen") - 6} vol={0.35} />
      <Sfx name="power-down" at={c("freezeAgain") - 2} vol={0.3} />
      <Sfx name="static" at={c("hundreds")} vol={0.25} dur={40} />
      <Sfx name="low-boom" at={c("eyesNever")} vol={0.35} />
      <Sfx name="shimmer" at={c("neverWin")} vol={0.3} />
    </AbsoluteFill>
  );
};

/** 25 — You finally sleep (18 h vs Randy's ~15). Biscuit snores in his own bed; he stayed up too. Leo: rematch. */
export const S25Sleep: React.FC = () => {
  const { f, c } = useScene6("lieDown");
  const lying = kf(f, [[0, 0], [16, 1]], EASE);
  const night = kf(f, [[0, 0.3], [c("youSleep"), 1], [c("wake") - 10, 1], [c("wake"), 0]], EASE);
  const clocks = sp(f, c("randy15") - 4, 11) * interpolate(f, [c("wake") - 8, c("wake")], [1, 0], C);
  const randyBar = kf(f, [[c("randy15"), 0], [c("randy15") + 30, 14.8 / 18]], EASE);
  const youBar = kf(f, [[c("eighteen") - 4, 0], [c("eighteen") + 20, 1]], EASE);
  const awake = f >= c("wake");
  const shiver = f >= c("feetCold") && f < c("notOnThem") + 20 ? Math.sin(f * 2.4) * 4 : 0;
  const phone = sp(f, c("phone") - 4, 11);
  const breathe = Math.sin(f / 14) * 6;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn from="fade">
        <Cam
          keys={[
            [0, 1.2, 1400, 560],
            [c("youSleep"), 1.35, 1380, 560],
            [c("randy15") - 4, 1.0, 960, 540],
            [c("wake"), 1.35, 1620, 620],
            [c("notOnThem"), 1.2, 1380, 600],
            [c("ownBed"), 1.4, 420, 760],
            [c("momSmiles") - 4, 1.05, 800, 540],
            [c("phone") - 4, 1.2, 1300, 520],
          ]}
          shakeAt={[c("phone")]}
          shakeAmp={5}
        >
          <Bedroom night={night} sun={awake ? 0.9 : 0} desk={false} lamp={false} />
          {/* the kid lies down: rotate from sitting to lying on the bed */}
          <Act x={1720} y={650} rot={-90 * lying + shiver * 0.3} sway={0.1}>
            <Kid x={0} y={0} s={0.82} expr={awake ? (f >= c("momSmiles") ? "happy" : "curious") : "happy"} tired={awake ? 0 : 0.2} look={awake ? [0.5, -0.4] : [0, 0]} blinkSeed={awake ? 0 : 99} leftHand={[-130, -240]} rightHand={f >= c("phone") ? [200, -560] : [130, -240]} />
          </Act>
          <Blanket x0={1300} x1={1860} y={660} breathe={breathe} />
          <Zzz x={1240} y={420} s={1.3} on={!awake && f > 20} />
          {f >= c("feetCold") && f < c("ownBed") && (
            <g>
              <text x={1830} y={580} fontSize={60}>🥶</text>
              {[0, 1, 2].map((i) => (
                <path key={i} d={`M ${1820 + i * 26} 640 q 8 -12 0 -24 q -8 -12 0 -24`} stroke="#7fd0f5" strokeWidth={5} fill="none" />
              ))}
            </g>
          )}
          {/* Biscuit's own bed */}
          <g transform="translate(420 900)">
            <ellipse cx={0} cy={0} rx={220} ry={70} fill="#c9584a" {...O} />
            <ellipse cx={0} cy={-10} rx={170} ry={44} fill="#e8a0a8" />
          </g>
          {f >= c("youSleep") - 30 && (
            <Act x={420} y={890} sy={1 + 0.04 * Math.sin(f / 9)} sway={0.1}>
              <Dog x={0} y={0} s={0.46} expr="neutral" headDown={0.8} asleep wag={0} />
            </Act>
          )}
          <Zzz x={460} y={620} s={1.8} on={f >= c("ownBed")} />
          {f >= c("snoring") && <Txt text="SNOOORE" x={420} y={430} at={c("snoring")} out={c("momSmiles")} size={70} color="#bfe3ff" wob />}
          {f >= c("momSmiles") - 10 && (
            <Act x={980} y={880} sway={0.5} seed={3}>
              <Person who="mom" x={0} y={0} s={0.8} turn={-0.4} expr="happy" talk={f >= c("momSmiles") && f < c("phone") - 4} />
            </Act>
          )}
          <Say text={"He hasn't slept properly either.\nHe stayed up with you the whole time."} x={900} y={250} at={c("momSmiles") + 4} out={c("phone") - 4} size={40} tail={[960, 380]} />
          {phone > 0.01 && (
            <g transform={`translate(1360 380) scale(${phone}) rotate(${Math.sin(f / 1.5) * (f < c("phone") + 14 ? 4 : 0)})`}>
              <rect x={-170} y={-120} width={340} height={240} rx={30} fill="#2b2d36" {...O} />
              <rect x={-150} y={-100} width={300} height={200} rx={16} fill="#fff8ea" />
              <text x={-130} y={-60} fontFamily="Inter Display" fontWeight={900} fontSize={28} fill="#3a6bd8">
                LEO
              </text>
              <text x={-130} y={-14} fontFamily="Inter Display" fontWeight={800} fontSize={26} fill={INK}>
                Rematch? This time,
              </text>
              <text x={-130} y={22} fontFamily="Inter Display" fontWeight={800} fontSize={26} fill={INK}>
                whoever sleeps the
              </text>
              <text x={-130} y={58} fontFamily="Inter Display" fontWeight={800} fontSize={26} fill={INK}>
                longest wins 😴
              </text>
            </g>
          )}
        </Cam>
        <Over>
          {clocks > 0.01 && (
            <g transform={`translate(960 540) scale(${clocks}) translate(-960 -540)`}>
              <rect x={360} y={330} width={1200} height={420} rx={34} fill="#fff8ea" stroke={INK} strokeWidth={8} />
              <text x={960} y={400} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={48} fill={INK}>
                RECOVERY SLEEP
              </text>
              <SpinClock x={500} y={560} s={0.55} speed={4} />
              <text x={640} y={520} fontFamily="Inter Display" fontWeight={800} fontSize={36} fill={INK}>
                Randy (1964)
              </text>
              <rect x={640} y={535} width={800} height={44} rx={22} fill="#e6e0d2" stroke={INK} strokeWidth={4} />
              <rect x={640} y={535} width={800 * randyBar} height={44} rx={22} fill="#7fb8e8" stroke={INK} strokeWidth={4} />
              <text x={650 + 800 * randyBar} y={570} fontFamily="Inter Display" fontWeight={900} fontSize={30} fill={INK} opacity={randyBar > 0.1 ? 1 : 0}>
                {" "}~15 h
              </text>
              <text x={640} y={640} fontFamily="Inter Display" fontWeight={800} fontSize={36} fill={INK}>
                You
              </text>
              <rect x={640} y={655} width={800} height={44} rx={22} fill="#e6e0d2" stroke={INK} strokeWidth={4} />
              <rect x={640} y={655} width={800 * youBar} height={44} rx={22} fill={YEL} stroke={INK} strokeWidth={4} />
              <text x={1460} y={690} fontFamily="Inter Display" fontWeight={900} fontSize={30} fill={INK} opacity={youBar}>
                18 h
              </text>
            </g>
          )}
        </Over>
      </SceneIn>
      <Sfx name="thud" at={10} vol={0.25} />
      <Sfx name="tick-tock" at={c("randy15") - 4} vol={0.25} dur={c("wake") - c("randy15")} />
      <Sfx name="alarm-bell" at={c("wake") - 4} vol={0.15} dur={20} />
      <Sfx name="growl" at={c("snoring")} vol={0.3} rate={0.7} />
      <Sfx name="growl" at={c("snoring") + 30} vol={0.25} rate={0.7} />
      <Sfx name="notify-pop" at={c("phone")} vol={0.45} />
      <Sfx name="notify-pop" at={c("phone") + 8} vol={0.35} />
    </AbsoluteFill>
  );
};

/** 26 — Outro: how many days would you last? Comment your number. In the Shorts, you decide every day. */
export const S26Outro: React.FC = () => {
  const { f, c } = useScene6("howMany");
  const guesses = ["3", "7", "11", "1", "30?!"];
  const g = guesses[Math.floor(Math.max(0, f - c("comment")) / 12) % guesses.length];
  const box = sp(f, c("comment") - 4, 11);
  const phone = sp(f, c("shorts") - 4, 11);
  const ab = Math.floor(f / 10) % 2;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #3a4a8a 0%, #12142a 80%)" }}>
      <SceneIn from="zoom">
        <Over>
          {Array.from({ length: 30 }).map((_, i) => (
            <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 30) * 1080} r={2 + rnd(i + 3) * 3} fill="#fff" opacity={0.3 + 0.5 * Math.abs(Math.sin(f / 9 + i))} />
          ))}
          <Txt text="HOW MANY DAYS" x={phone > 0.3 ? 620 : 960} y={170} at={2} size={phone > 0.3 ? 80 : 110} color="#fff" />
          <Txt text="WOULD YOU LAST?" x={phone > 0.3 ? 620 : 960} y={phone > 0.3 ? 270 : 310} at={8} size={phone > 0.3 ? 80 : 120} color={YEL} />
          {box > 0.01 && (
            <g transform={`translate(${phone > 0.3 ? 620 : 960} 560) scale(${box})`}>
              <rect x={-460} y={-90} width={920} height={180} rx={30} fill="#fff" stroke={INK} strokeWidth={8} />
              <circle cx={-370} cy={0} r={50} fill="#e5533d" stroke={INK} strokeWidth={5} />
              <text x={-290} y={-20} fontFamily="Inter Display" fontWeight={800} fontSize={32} fill="#777">
                Add a comment…
              </text>
              <text x={-290} y={50} fontFamily="Inter Display" fontWeight={900} fontSize={64} fill={INK}>
                I'd last {g} days{Math.floor(f / 8) % 2 ? "|" : ""}
              </text>
            </g>
          )}
          <Act x={phone > 0.3 ? 400 : 640} y={1120} sway={0.6}>
            <Kid x={0} y={0} s={0.62} expr="happy" leftHand={[-150, -560 + Math.sin(f / 3) * 30]} rightHand={[150, -260]} />
          </Act>
          <Act x={phone > 0.3 ? 760 : 1300} y={1090} sway={0.4}>
            <Dog x={0} y={0} s={0.45} flip expr="happy" wag={3} />
          </Act>
          {phone > 0.01 && (
            <g transform={`translate(1460 560) scale(${phone}) rotate(${4 + Math.sin(f / 12) * 2})`}>
              <rect x={-230} y={-440} width={460} height={880} rx={50} fill="#2b2d36" stroke={INK} strokeWidth={8} />
              <rect x={-205} y={-410} width={410} height={820} rx={24} fill="#1b1430" />
              <text x={0} y={-330} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={44} fill="#fff">
                SHORTS
              </text>
              <text x={0} y={-230} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={70} fill={YEL} stroke={INK} strokeWidth={8} paintOrder="stroke">
                DAY 4
              </text>
              <text x={0} y={-150} textAnchor="middle" fontFamily="Inter Display" fontWeight={800} fontSize={36} fill="#fff">
                YOU DECIDE
              </text>
              {["A", "B"].map((l, i) => (
                <g key={l} transform={`translate(0 ${-20 + i * 190}) scale(${ab === i ? 1.08 : 1})`}>
                  <rect x={-170} y={-70} width={340} height={140} rx={26} fill={i ? "#3a6bd8" : RED} stroke={INK} strokeWidth={6} />
                  <text x={0} y={30} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={96} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">
                    {l}
                  </text>
                </g>
              ))}
              <text x={0} y={380} textAnchor="middle" fontSize={60}>
                👇 💬
              </text>
            </g>
          )}
        </Over>
      </SceneIn>
      <Sfx name="text-pop" at={2} vol={0.35} />
      <Sfx name="text-pop" at={8} vol={0.3} />
      <Sfx name="notify-pop" at={c("comment")} vol={0.35} />
      <Sfx name="whoosh" at={c("shorts") - 4} vol={0.35} />
      <Sfx name="ding" at={c("everyDay")} vol={0.3} />
    </AbsoluteFill>
  );
};

export { BACK, OUT, Rat, Notebook };

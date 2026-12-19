import { AbsoluteFill, interpolate } from "remotion";
import { Kid, INK, type KidExpression } from "../demo/Kid";
import { Dog } from "../demo/Dog";
import { Person } from "../characters/Person";
import { Sfx } from "../full/scene-kit";
import { WallClock } from "../ep04/props4";
import { Act, BACK, C, Cam, EASE, OUT, hop, kf, kp, shake, sp, squash } from "../ep05/motion";
import { Panel, SceneIn, TimeCard, Txt } from "../ep05/kit5";
import {
  Bedroom,
  Bill,
  Burst,
  Calendar,
  Chips,
  DayStamp,
  Glass,
  LampGlow,
  Notebook,
  O,
  Pad,
  Pen,
  RED,
  RecordBook,
  SpinClock,
  TiredVignette,
  Warn,
  YEL,
  Zzz,
  rnd,
  useScene6,
} from "./kit6";

// Act A: cold open (day 19 notebook) → the bet → the record → title → warning → day 1 → hour 18 → sunrise.

/** 00 — Cold open: 456 hours awake, forty pages of "still awake". */
export const S00Hook: React.FC = () => {
  const { f, c } = useScene6("hook");
  const flip1 = kf(f, [[c("turnPage") - 4, 0], [c("turnPage") + 10, 1]], EASE);
  const flip2 = kf(f, [[c("turnAgain") - 4, 0], [c("turnAgain") + 10, 1]], EASE);
  const flurry = kf(f, [[c("fortyPages") - 6, 0], [c("fortyPages") + 40, 38]], EASE);
  const pages = flip1 + flip2 + flurry;
  // pen writes "still awake" while the voice says it
  const writing = (f > c("twoWords") && f < c("turnPage")) || (f > c("still2") && f < c("turnAgain")) || (f > c("still3") && f < c("fortyPages"));
  const penX = writing ? 60 + ((f * 9) % 220) : 250;
  const penY = writing ? -150 + Math.sin(f * 1.3) * 8 : -60;
  const face = f >= c("dontRemember") - 8;
  const faceK = kf(f, [[c("dontRemember") - 8, 0], [c("dontRemember") + 4, 1]], OUT);
  const flicker = 0.85 + 0.15 * Math.sin(f * 0.9) * Math.sin(f * 0.37);
  return (
    <AbsoluteFill style={{ background: "#07060e" }}>
      <AbsoluteFill style={{ opacity: 1 - faceK }}>
        <Cam
          keys={[
            [0, 1.5, 960, 470],
            [c("hours"), 1.15, 960, 560],
            [c("desk"), 1.0, 960, 560],
            [c("twoWords"), 1.25, 1120, 520],
            [c("turnPage"), 1.2, 1040, 540],
            [c("fortyPages"), 1.0, 960, 560],
            [c("fortyPages") + 40, 1.15, 960, 560],
          ]}
          shakeAt={[c("fortyPages") + 2]}
          shakeAmp={8}
        >
          <rect x={-400} y={-400} width={2720} height={1880} fill="#1a1530" />
          {/* desk top */}
          <rect x={-400} y={760} width={2720} height={600} fill="#5a3a24" />
          <rect x={-400} y={740} width={2720} height={34} fill="#6b4a30" {...O} />
          {/* mugs piling up: many days of coffee */}
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${260 + i * 70 + (i % 2) * 20} ${760 - (i % 2) * 6}) rotate(${-6 + rnd(i) * 12})`}>
              <rect x={-34} y={-90} width={68} height={90} rx={10} fill={["#e5533d", "#4f7fbf", "#ffd23f", "#9ed39a", "#c9584a"][i]} {...O} strokeWidth={5} />
              <path d="M 34 -70 q 30 0 30 26 q 0 26 -30 26" fill="none" stroke={INK} strokeWidth={6} />
            </g>
          ))}
          <Notebook x={1020} y={560} s={1.25} pages={pages} lines={6} />
          <g transform={`translate(${1020 + penX * 1.25} ${560 + penY * 1.25})`}>
            <circle cx={30} cy={-60} r={36} fill="#c98d62" {...O} />
            <Pen x={0} y={0} rot={24} s={1.3} />
          </g>
          <LampGlow x={1300} y={300} r={760} o={0.45 * flicker} />
          {/* a page counter that blurs upward */}
          <Txt text={`PAGE ${Math.min(40, Math.max(1, Math.round(pages) + 1))}`} x={1560} y={190} at={c("turnPage")} size={60} color={YEL} rot={6} />
        </Cam>
      </AbsoluteFill>
      {face && (
        <AbsoluteFill style={{ opacity: faceK }}>
          <Cam keys={[[c("dontRemember") - 8, 1.5, 960, 420], [c("earlier"), 1.85, 960, 380]]} drift={0.6}>
            <rect x={-400} y={-400} width={2720} height={1880} fill="#14122a" />
            <LampGlow x={960} y={300} r={700} o={0.4} />
            <Act x={960} y={1200} sway={0.3}>
              <Kid x={0} y={0} s={1.25} expr="neutral" tired={0.85} look={[0, 0.1]} blinkSeed={40} leftHand={[-150, -260]} rightHand={[150, -260]} />
            </Act>
          </Cam>
        </AbsoluteFill>
      )}
      <TiredVignette k={0.7} blinkAt={[c("hours") + 10, c("dontRemember") + 30]} />
      <Sfx name="pen-scratch" at={c("twoWords") + 2} vol={0.35} />
      <Sfx name="page-flip" at={c("turnPage") - 2} vol={0.45} />
      <Sfx name="pen-scratch" at={c("still2") + 2} vol={0.3} />
      <Sfx name="page-flip" at={c("turnAgain") - 2} vol={0.45} />
      <Sfx name="pen-scratch" at={c("still3") + 2} vol={0.3} />
      {Array.from({ length: 12 }).map((_, i) => (
        <Sfx key={i} name="page-flip" at={c("fortyPages") - 4 + i * 3.5} vol={0.25} />
      ))}
      <Sfx name="low-boom" at={c("dontRemember") - 6} vol={0.45} />
      <Sfx name="heartbeat" at={c("dontRemember") + 6} vol={0.3} />
    </AbsoluteFill>
  );
};

/** 01 — "Nineteen days earlier." */
export const S01Earlier: React.FC = () => {
  const { c } = useScene6("earlier");
  return (
    <AbsoluteFill>
      <TimeCard text="19 DAYS EARLIER" />
      <Sfx name="rewind-tape" at={0} vol={0.4} dur={45} />
      <Sfx name="whoosh" at={c("bet") - 8} vol={0.35} />
    </AbsoluteFill>
  );
};

/** 02 — Leo's bet: 30 days, 720 hours, no naps, handshake. */
export const S02Bet: React.FC = () => {
  const { f, c } = useScene6("bet");
  const calP = sp(f, c("thirtyDays") - 4, 11);
  const calOut = interpolate(f, [c("shake") - 10, c("shake")], [1, 0], C);
  const shaking = f >= c("shake") && f < c("easyMoney") + 10;
  const meet = kf(f, [[c("shake") - 12, 0], [c("shake"), 1]], EASE);
  const pump = shaking ? Math.sin((f - c("shake")) * 0.9) * 26 : 0;
  const billWave = Math.sin(f / 4) * 10;
  const kidExpr: KidExpression = f >= c("easyMoney") - 4 ? "happy" : f >= c("thirtyDays") ? "curious" : "neutral";
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn>
        <Cam
          keys={[
            [0, 1.15, 960, 560],
            [c("thirtyDays"), 1.0, 960, 520],
            [c("noBlinks") + 10, 1.0, 960, 520],
            [c("shake"), 1.35, 960, 600],
            [c("easyMoney"), 1.5, 760, 470],
          ]}
          shakeAt={[c("shake") + 2]}
          shakeAmp={6}
        >
          <Bedroom night={0} />
          <Act x={720} y={880} sway={0.8}>
            <Kid x={0} y={0} s={0.82} expr={kidExpr} look={[1, -0.1]} turn={0.45} rightHand={[110 + 110 * meet, -300 + pump * (meet > 0.9 ? 1 : 0)]} leftHand={[-130, -240]} talk={false} />
          </Act>
          <Act x={1240} y={880} sway={0.8} seed={3}>
            <Person who="leo" x={0} y={0} s={0.8} flip turn={0.5} expr={f >= c("shake") ? "happy" : "curious"} talk={f < c("thirtyDays") + 20} rightHand={[110 + 110 * meet, -300 + pump * (meet > 0.9 ? 1 : 0)]} leftHand={f < c("shake") ? [-150, -470 + billWave] : [-130, -240]} />
          </Act>
          {f < c("shake") && <Bill x={1400} y={400 + billWave} s={0.85} rot={-12 + billWave * 0.5} />}
          {shaking && <Burst x={980} y={560} at={c("shake") + 2} n={18} spread={300} life={40} />}
          <Txt text="$10 BET" x={1240} y={210} at={4} out={c("thirtyDays") - 4} size={84} color={YEL} rot={-4} />
          <g opacity={calOut}>
            <Calendar x={960} y={360} s={0.62 * calP} crossed={0} />
          </g>
          <Txt text="720 HOURS" x={1530} y={300} at={c("seven20")} out={c("shake") - 6} size={80} color="#fff" rot={5} />
          <Txt text="NO NAPS" x={360} y={640} at={c("noNaps")} out={c("shake") - 6} size={72} color={RED} rot={-6} />
          <Txt text="NO LONG BLINKS" x={400} y={750} at={c("noBlinks")} out={c("shake") - 6} size={60} color={RED} rot={-3} />
          <Txt text="EASY MONEY" x={760} y={250} at={c("easyMoney")} size={96} color={YEL} wob />
        </Cam>
      </SceneIn>
      <Sfx name="paper-slide" at={4} vol={0.35} />
      <Sfx name="stamp" at={c("thirtyDays") - 2} vol={0.35} />
      <Sfx name="text-pop" at={c("seven20")} vol={0.4} />
      <Sfx name="buzz-wrong" at={c("noNaps")} vol={0.25} />
      <Sfx name="buzz-wrong" at={c("noBlinks")} vol={0.2} />
      <Sfx name="hand-whoosh" at={c("shake") - 10} vol={0.4} />
      <Sfx name="thud" at={c("shake")} vol={0.35} />
      <Sfx name="ding" at={c("easyMoney")} vol={0.35} />
    </AbsoluteFill>
  );
};

/** 03 — No human has done it; the last record; records no longer counted. */
export const S03Record: React.FC = () => {
  const { f, c } = useScene6("dontKnow");
  const open = sp(f, c("lastRecord") - 6, 12);
  const stamp = interpolate(f, [c("stopped") + 4, c("stopped") + 12], [0, 1], { ...C, easing: OUT });
  const warn = sp(f, c("tooDangerous") - 2, 9, 160);
  const red = interpolate(f, [c("tooDangerous"), c("tooDangerous") + 20], [0, 0.35], C);
  const spot = 0.6 + 0.4 * Math.sin(f / 13);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn from="fade">
        <Cam keys={[[0, 1.1, 960, 560], [c("lastRecord"), 1.0, 960, 560], [c("stopped") + 6, 1.2, 1040, 580], [c("tooDangerous"), 1.0, 960, 540], [c("title"), 1.1, 960, 540]]} shakeAt={[c("stopped") + 8]} shakeAmp={10}>
          <rect x={-400} y={-400} width={2720} height={1880} fill="#121020" />
          <path d={`M ${900 - 80} -200 L ${400} 1300 L ${1500} 1300 L ${1020} -200 Z`} fill="#fff6d6" opacity={0.08 * spot + 0.05} />
          <ellipse cx={960} cy={900} rx={560} ry={70} fill="#fff6d6" opacity={0.08} />
          {/* "no human" icons: three people, each crossed */}
          {f < c("lastRecord") + 4 &&
            [0, 1, 2].map((i) => {
              const p = sp(f, c("noHuman") + i * 5, 10);
              return (
                <g key={i} transform={`translate(${620 + i * 340} 560) scale(${p})`}>
                  <circle cy={-200} r={70} fill="#e8d6c0" {...O} />
                  <path d="M -110 60 Q -110 -110 0 -110 Q 110 -110 110 60 Z" fill="#8aa0c8" {...O} />
                  <path d="M -130 -280 L 130 80 M 130 -280 L -130 80" stroke={RED} strokeWidth={22} strokeLinecap="round" opacity={interpolate(f, [c("noHuman") + 10 + i * 5, c("noHuman") + 16 + i * 5], [0, 1], C)} />
                </g>
              );
            })}
          {f >= c("lastRecord") - 6 && <RecordBook x={960} y={520} s={1.1 * open} open={open} stamp={stamp} />}
          {warn > 0.01 && (
            <g transform={`translate(1610 300) scale(${warn}) rotate(${Math.sin(f / 3) * 4})`}>
              <Warn x={0} y={0} s={0.7} />
            </g>
          )}
          <Txt text="0 PEOPLE HAVE DONE IT" x={960} y={170} at={c("noHuman")} out={c("lastRecord") - 2} size={84} color="#fff" />
          <Txt text="JUST UNDER 19 DAYS" x={960} y={140} at={c("nineteenDays")} out={c("stopped")} size={80} color={YEL} />
          <Txt text="TOO DANGEROUS" x={960} y={960} at={c("tooDangerous")} size={110} color={RED} wob />
        </Cam>
      </SceneIn>
      <AbsoluteFill style={{ background: `rgba(160,10,20,${red})`, mixBlendMode: "multiply" }} />
      <Sfx name="low-boom" at={c("noHuman")} vol={0.35} />
      <Sfx name="buzz-wrong" at={c("noHuman") + 12} vol={0.2} />
      <Sfx name="page-flip" at={c("lastRecord") - 4} vol={0.45} />
      <Sfx name="stamp" at={c("stopped") + 6} vol={0.6} />
      <Sfx name="alarm-digital" at={c("tooDangerous")} vol={0.18} dur={40} />
      <Sfx name="sub-drop" at={c("tooDangerous") + 2} vol={0.4} />
    </AbsoluteFill>
  );
};

/** 04 — Title: "What if you didn't sleep for 30 days?" Sun and moon racing over the bed. */
export const S04Title: React.FC = () => {
  const { f, c } = useScene6("title");
  const cyc = f / 16; // day/night cycles flying past
  const ang = cyc * Math.PI * 2;
  const isNight = Math.sin(ang) < 0;
  const skyK = (Math.sin(ang) + 1) / 2;
  const t1 = sp(f, 4, 10);
  const t2 = sp(f, 14, 10);
  const dur = c("warning");
  return (
    <AbsoluteFill style={{ background: `rgb(${Math.round(20 + 120 * skyK)},${Math.round(26 + 130 * skyK)},${Math.round(70 + 150 * skyK)})` }}>
      <SceneIn d={8}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          {/* stars at night */}
          {Array.from({ length: 40 }).map((_, i) => (
            <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 50) * 600} r={2 + rnd(i + 3) * 3} fill="#fff" opacity={(1 - skyK) * (0.5 + 0.5 * Math.sin(f / 7 + i))} />
          ))}
          {/* sun + moon orbit */}
          <g transform={`translate(960 900) rotate(${(cyc * 360) % 360})`}>
            <g transform="translate(0 -760)">
              <circle r={90} fill="#ffd23f" {...O} strokeWidth={8} />
            </g>
            <g transform="translate(0 760)">
              <path d="M 20 -70 A 70 70 0 1 0 64 30 A 56 56 0 1 1 20 -70 Z" fill="#ffe9a8" {...O} strokeWidth={6} />
            </g>
          </g>
          <rect x={0} y={820} width={1920} height={260} fill="#2a2244" />
          <Act x={960} y={930} sway={0.5}>
            <Kid x={0} y={0} s={0.62} expr={isNight ? "surprised" : "curious"} tired={kf(f, [[0, 0], [dur, 0.7]])} look={[Math.sin(ang) * 0.8, -0.6]} leftHand={[-150, -250]} rightHand={[150, -250]} />
          </Act>
          <Zzz x={1060} y={500} s={1.2} on={false} />
          <g transform={`translate(960 210) scale(${t1}) rotate(-2)`}>
            <text x={0} y={30} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={104} fill="#fff" stroke={INK} strokeWidth={18} paintOrder="stroke">
              WHAT IF YOU DIDN'T SLEEP
            </text>
          </g>
          <g transform={`translate(960 360) scale(${t2}) rotate(2)`}>
            <text x={0} y={40} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={150} fill={YEL} stroke={INK} strokeWidth={24} paintOrder="stroke">
              FOR 30 DAYS?
            </text>
          </g>
        </svg>
      </SceneIn>
      <Sfx name="riser" at={0} vol={0.35} />
      <Sfx name="smash-hit" at={14} vol={0.4} />
      <Sfx name="tick-tock" at={0} vol={0.25} dur={dur} />
    </AbsoluteFill>
  );
};

/** 05 — Warning: don't try this. You're real; this is a cartoon. */
export const S05Warning: React.FC = () => {
  const { f, c } = useScene6("warning");
  const w = sp(f, 0, 9, 180);
  const split = sp(f, c("realPerson") - 4, 12);
  const toon = sp(f, c("cartoon") - 2, 10);
  return (
    <AbsoluteFill style={{ background: "#1b1426" }}>
      <SceneIn from="zoom" d={6}>
        <Cam keys={[[0, 1.0, 960, 540], [c("dontTry"), 1.08, 960, 540], [c("realPerson"), 1.0, 960, 540]]} shakeAt={[2]} shakeAmp={12}>
          {/* hazard stripes */}
          {Array.from({ length: 30 }).map((_, i) => (
            <rect key={i} x={-600 + i * 120 + ((f * 4) % 240)} y={980} width={60} height={140} fill={YEL} transform={`skewX(-30)`} />
          ))}
          {Array.from({ length: 30 }).map((_, i) => (
            <rect key={i} x={-600 + i * 120 - ((f * 4) % 240)} y={-40} width={60} height={110} fill={YEL} transform={`skewX(-30)`} />
          ))}
          <g transform={`translate(960 ${430 - 180 * split}) scale(${w * (1 - 0.45 * split)})`}>
            <Warn x={0} y={0} s={1.2} rot={Math.sin(f / 5) * 3} />
          </g>
          <Txt text="DON'T TRY THIS" x={960} y={760 - 260 * split} at={c("dontTry")} size={120} color={RED} />
          {split > 0.01 && (
            <g opacity={split}>
              <g transform={`translate(${560} 900)`}>
                <circle cx={0} cy={-200} r={150} fill="#2a2244" {...O} />
                {/* a real person: just a silhouette with a heart */}
                <circle cx={0} cy={-290} r={56} fill="#e8d6c0" {...O} />
                <path d="M -90 -120 Q -90 -220 0 -220 Q 90 -220 90 -120 Z" fill="#8aa0c8" {...O} />
                <Txt text="YOU: REAL" x={0} y={40} at={c("realPerson")} size={64} color="#fff" />
              </g>
              <g transform={`translate(1360 ${900 + hop(f, c("cartoon"), 16, 50)}) scale(${0.9 + 0.1 * toon})`}>
                <Act x={0} y={0} sx={squash(f, c("cartoon") + 16)[0]} sy={squash(f, c("cartoon") + 16)[1]}>
                  <Kid x={0} y={-40} s={0.42} expr="happy" leftHand={[-120, -560]} rightHand={[150, -240]} />
                </Act>
                <Txt text="HIM: CARTOON" x={0} y={40} at={c("cartoon")} size={64} color={YEL} />
              </g>
            </g>
          )}
        </Cam>
      </SceneIn>
      <Sfx name="alarm-digital" at={0} vol={0.22} dur={30} />
      <Sfx name="smash-hit" at={c("dontTry")} vol={0.3} />
      <Sfx name="whoosh" at={c("realPerson") - 4} vol={0.3} />
      <Sfx name="boing" at={c("cartoon")} vol={0.4} />
    </AbsoluteFill>
  );
};

/** 06 — Day 1: games, chips, memes; Biscuit falls asleep on your feet. Lightweight. */
export const S06DayOne: React.FC = () => {
  const { f, c } = useScene6("dayOne");
  const mash = f >= c("games") && f < c("biscuitAsleep") ? Math.sin(f * 2.2) * 8 : 0;
  const munch = f >= c("chips") && f < c("memes") + 10;
  const lol = f >= c("memes") && f < c("biscuitAsleep") + 10;
  const dogX = kf(f, [[c("biscuitAsleep") - 30, 1500], [c("biscuitAsleep") + 6, 1060]], EASE);
  const dogDown = kf(f, [[c("biscuitAsleep") + 6, 0], [c("biscuitAsleep") + 26, 1]], EASE);
  const screenCol = ["#3a6bd8", "#e5533d", "#9ed39a", "#ffd23f"][Math.floor(f / 7) % 4];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn from="left">
        <Cam
          keys={[
            [0, 1.2, 960, 560],
            [c("games"), 1.3, 820, 600],
            [c("chips"), 1.35, 760, 560],
            [c("memes"), 1.3, 820, 520],
            [c("biscuitAsleep") - 10, 1.25, 1000, 700],
            [c("lightweight"), 1.5, 1060, 780],
          ]}
        >
          <Bedroom night={0.8} lamp desk>
            {/* TV glow on the kid */}
            <ellipse cx={420} cy={420} rx={260} ry={160} fill={screenCol} opacity={0.18} />
          </Bedroom>
          <LampGlow x={420} y={420} r={420} o={0.35} />
          {/* kid on a beanbag, playing */}
          <ellipse cx={860} cy={850} rx={220} ry={90} fill="#c9584a" {...O} />
          <Act x={860} y={900} sway={0.6}>
            <Kid
              x={0}
              y={0}
              s={0.78}
              pose="sit"
              expr={lol ? "happy" : munch ? "neutral" : "curious"}
              look={[-1, -0.3]}
              turn={-0.4}
              leftHand={munch ? [-60, -460 + Math.sin(f * 1.4) * 30] : [-70, -330 + mash]}
              rightHand={lol ? [150, -380] : [70, -330 - mash]}
              talk={munch}
            />
          </Act>
          {!munch && !lol && <Pad x={860} y={760} s={0.6} rot={mash} />}
          {f >= c("chips") - 10 && <Chips x={1000} y={760} s={0.7} rot={-12} />}
          {munch &&
            [0, 1, 2, 3].map((i) => {
              const t = ((f - c("chips") + i * 6) % 24) / 24;
              return <circle key={i} cx={830 + (rnd(i) - 0.5) * 80 + t * 40} cy={480 + t * 260} r={8} fill={YEL} stroke={INK} strokeWidth={3} opacity={1 - t} />;
            })}
          {lol && (
            <g>
              <g transform={`translate(1110 ${480 + Math.sin(f / 4) * 6}) rotate(10)`}>
                <rect x={-70} y={-120} width={140} height={240} rx={20} fill="#2b2d36" {...O} />
                <rect x={-56} y={-100} width={112} height={200} rx={8} fill="#fff8ea" />
                <text x={0} y={-30} textAnchor="middle" fontSize={60}>😂</text>
                <text x={0} y={50} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={22} fill={INK}>
                  LEO: lol
                </text>
              </g>
              {[0, 1, 2].map((i) => (
                <text key={i} x={1180 + i * 70} y={360 - ((f - c("memes") + i * 10) % 40) * 4} fontSize={54} opacity={1 - ((f - c("memes") + i * 10) % 40) / 40}>
                  😂
                </text>
              ))}
            </g>
          )}
          {/* Biscuit trots in and flops onto the feet */}
          <Act x={dogX} y={900 + hop(f, c("biscuitAsleep") + 2, 10, 30)} rot={dogDown * -6} sway={0.3}>
            <Dog x={0} y={0} s={0.5} flip expr={dogDown > 0.6 ? "meh" : "happy"} headDown={dogDown * 0.9} asleep={dogDown > 0.8} wag={dogDown > 0.5 ? 0.4 : 2} earFlop={dogDown * 10} />
          </Act>
          <Zzz x={1100} y={640} s={1} on={dogDown > 0.8} />
          <Txt text="LIGHTWEIGHT." x={1220} y={470} at={c("lightweight")} size={80} color={YEL} rot={-5} />
        </Cam>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <DayStamp text="DAY 1" x={1500} y={170} at={2} out={c("fine1") + 30} size={120} color={YEL} />
          <Txt text="TOTALLY FINE 👍" x={1450} y={320} at={c("fine1")} out={c("games") + 20} size={70} color="#fff" />
        </svg>
      </SceneIn>
      <Sfx name="text-pop" at={2} vol={0.3} />
      <Sfx name="radio-click" at={c("games")} vol={0.25} />
      <Sfx name="chomp" at={c("chips")} vol={0.4} />
      <Sfx name="chomp" at={c("chips") + 10} vol={0.35} />
      <Sfx name="notify-pop" at={c("memes")} vol={0.35} />
      <Sfx name="footstep" at={c("biscuitAsleep") - 28} vol={0.2} />
      <Sfx name="tail-thump" at={c("biscuitAsleep") + 12} vol={0.35} />
      <Sfx name="ding" at={c("lightweight")} vol={0.25} />
    </AbsoluteFill>
  );
};

/** 07 — Hour 18: past midnight, sandpaper eyes, the same sentence four times. */
export const S07Hour18: React.FC = () => {
  const { f, c } = useScene6("hour18");
  const reads = Math.min(4, Math.max(0, Math.floor((f - c("sentence")) / 14) + 1));
  const eyeK = kf(f, [[c("sandpaper") - 6, 0], [c("sandpaper") + 6, 1], [c("sentence") - 6, 1], [c("sentence") + 4, 0]], EASE);
  const lineY = -40 + ((f - c("sentence")) % 14) * 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn from="fade">
        <Cam keys={[[0, 1.0, 960, 540], [c("midnight"), 1.25, 700, 360], [c("sandpaper") - 4, 1.0, 960, 540], [c("sentence"), 1.15, 960, 600]]}>
          <Bedroom night={1} desk lamp />
          <WallClock x={720} y={300} s={0.9} h={12} m={(f / 3) % 60} />
          <Txt text="12:00 AM" x={720} y={500} at={c("midnight")} out={c("sentence") - 6} size={64} color="#fff" />
          <LampGlow x={610} y={420} r={500} o={0.5} />
          <Act x={1250} y={830} sway={0.4}>
            <Kid x={0} y={0} s={0.8} pose="sit" expr="neutral" tired={0.3} look={[-0.2, 0.6]} leftHand={[-90, -300]} rightHand={[90, -300]} />
          </Act>
          {/* book */}
          <g transform="translate(1250 690)">
            <path d="M -150 -90 L 0 -70 L 150 -90 L 150 90 L 0 110 L -150 90 Z" fill="#fbf7ea" {...O} />
            <path d="M 0 -70 V 110" stroke={INK} strokeWidth={5} />
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M -126 ${-50 + i * 34} H -24 M 24 ${-50 + i * 34} H 126`} stroke="#9aa5b1" strokeWidth={6} strokeLinecap="round" />
            ))}
            {f >= c("sentence") && <rect x={-130} y={lineY - 14} width={110} height={18} rx={6} fill={YEL} opacity={0.6 + 0.4 * Math.sin(f / 3)} />}
          </g>
          {f >= c("sentence") && <Txt text={`READ IT ×${reads}`} x={1250} y={300} at={c("sentence")} size={72} color={YEL} rot={-4} />}
        </Cam>
      </SceneIn>
      {/* eye close-up: sandpaper */}
      {eyeK > 0.01 && (
        <AbsoluteFill style={{ opacity: eyeK }}>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <rect width={1920} height={1080} fill="#c98d62" />
            <ellipse cx={960} cy={560} rx={520} ry={280 - 60 * Math.abs(Math.sin(f / 10))} fill="#fff" stroke={INK} strokeWidth={14} />
            {Array.from({ length: 14 }).map((_, i) => (
              <path key={i} d={`M ${560 + i * 60} ${380 + rnd(i) * 40} q 30 ${40 + rnd(i + 4) * 40} 10 ${100 + rnd(i + 8) * 60}`} stroke="#e5533d" strokeWidth={4} fill="none" opacity={0.7} />
            ))}
            <circle cx={960} cy={560} r={150} fill="#5a3a24" stroke={INK} strokeWidth={10} />
            <circle cx={960} cy={560} r={70} fill={INK} />
            <circle cx={920} cy={520} r={24} fill="#fff" />
            {/* sandpaper grain sweeping over */}
            {Array.from({ length: 160 }).map((_, i) => (
              <circle key={i} cx={(rnd(i) * 1920 + f * 30) % 1920} cy={rnd(i + 300) * 1080} r={3 + rnd(i + 7) * 4} fill="#d8b780" opacity={0.6} />
            ))}
            <path d={`M 440 ${560 - 280} Q 960 ${560 - 80 - 200 * Math.abs(Math.sin(f / 10))} 1480 ${560 - 280} V 0 H 440 Z`} fill="#c98d62" />
            <text x={960} y={160} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={110} fill={YEL} stroke={INK} strokeWidth={18} paintOrder="stroke">
              SANDPAPER EYES
            </text>
          </svg>
        </AbsoluteFill>
      )}
      <TiredVignette k={0.4} blinkAt={[c("sentence") + 30]} />
      <Sfx name="tick-tock" at={c("midnight") - 10} vol={0.3} dur={70} />
      <Sfx name="paper-slide" at={c("sandpaper") - 4} vol={0.4} />
      <Sfx name="page-flip" at={c("sentence") + 14} vol={0.2} />
      <Sfx name="page-flip" at={c("sentence") + 42} vol={0.2} />
    </AbsoluteFill>
  );
};

/** 08 — After 18 hours: reactions as slow as being drunk. Reach for water, miss by a mile. */
export const S08Drunk: React.FC = () => {
  const { f, c } = useScene6("after18");
  const panel = sp(f, 4, 11) * interpolate(f, [c("reach") - 10, c("reach")], [1, 0], C);
  const fresh = kf(f, [[10, 0], [26, 1]], OUT);
  const slow = kf(f, [[22, 0], [c("drinking") - 4, 1]], EASE);
  const reachT = kf(f, [[c("reach"), 0], [c("miss") - 4, 1], [c("miss") + 10, 1.25]], EASE);
  const handTo = kp(f, [[c("reach"), [140, -260]], [c("miss") - 4, [300, -330]], [c("miss") + 6, [470, -280]]], EASE);
  const tip = kf(f, [[c("miss") + 2, 0], [c("miss") + 12, 1]], BACK);
  const spill = kf(f, [[c("miss") + 8, 0], [c("miss") + 30, 1]], OUT);
  const glare = f >= c("glares");
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn>
        <Cam keys={[[0, 1.0, 960, 540], [c("reach") - 6, 1.35, 1000, 640], [c("miss") + 8, 1.5, 1120, 680], [c("glares"), 1.3, 1100, 700]]} shakeAt={[c("miss") + 10]} shakeAmp={8}>
          <Bedroom night={1} desk={false} />
          <LampGlow x={960} y={500} r={600} o={0.35} />
          {/* nightstand */}
          <rect x={1160} y={640} width={220} height={190} rx={10} fill="#8a5a3a" {...O} />
          <Glass x={1300} y={640} s={0.8} tip={tip} spill={spill} />
          <Act x={900} y={880} sway={1.4} rot={Math.sin(f / 9) * 2}>
            <Kid x={0} y={0} s={0.8} pose="sit" expr={f >= c("miss") ? "surprised" : "neutral"} tired={0.35} look={[1, 0.2]} turn={0.5} rightHand={reachT > 0 ? handTo : [130, -240]} leftHand={[-130, -240]} />
          </Act>
          <Act x={640} y={880} sway={0.3}>
            <Dog x={0} y={0} s={0.48} expr={glare ? "meh" : "neutral"} asleep={!glare && f < c("miss") + 8} look={glare ? [1, -0.2] : [0, 0]} wag={0} headDown={glare ? 0.1 : 0.6} />
          </Act>
          {f >= c("miss") + 4 && <Txt text="MISSED BY A MILE" x={1180} y={360} at={c("miss") + 4} size={76} color={YEL} rot={-6} />}
          {glare && <Txt text="😒" x={640} y={420} at={c("glares")} size={100} />}
          <Panel x={960} y={420} w={1200} h={480} p={panel}>
            <text x={0} y={-160} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={54} fill={INK}>
              REACTION TIME
            </text>
            <text x={-520} y={-50} fontFamily="Inter Display" fontWeight={800} fontSize={40} fill={INK}>
              Rested
            </text>
            <rect x={-260} y={-90} width={700} height={56} rx={28} fill="#e6e0d2" {...O} strokeWidth={4} />
            <rect x={-260} y={-90} width={240 * fresh} height={56} rx={28} fill="#7cbf6a" {...O} strokeWidth={4} />
            <text x={-520} y={60} fontFamily="Inter Display" fontWeight={800} fontSize={40} fill={INK}>
              18 h awake
            </text>
            <rect x={-260} y={20} width={700} height={56} rx={28} fill="#e6e0d2" {...O} strokeWidth={4} />
            <rect x={-260} y={20} width={Math.max(56, 640 * slow)} height={56} rx={28} fill={RED} {...O} strokeWidth={4} />
            <text x={0} y={180} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={50} fill={RED} opacity={interpolate(f, [c("drinking"), c("drinking") + 8], [0, 1], C)}>
              ≈ AS SLOW AS DRUNK 🍺
            </text>
          </Panel>
        </Cam>
      </SceneIn>
      <TiredVignette k={0.45} />
      <Sfx name="tick" at={14} vol={0.3} />
      <Sfx name="tick-tock" at={22} vol={0.2} dur={c("drinking") - 22} />
      <Sfx name="buzz-wrong" at={c("drinking")} vol={0.25} />
      <Sfx name="hand-whoosh" at={c("reach")} vol={0.35} />
      <Sfx name="glass-smash" at={c("miss") + 10} vol={0.2} />
      <Sfx name="milk-splash" at={c("miss") + 12} vol={0.4} />
      <Sfx name="growl" at={c("glares") + 4} vol={0.3} />
    </AbsoluteFill>
  );
};

/** 09 — Hour 24: the sun comes up and you feel… great. The body clock switches you on. */
export const S09Sunrise: React.FC = () => {
  const { f, c } = useScene6("hour24");
  const sun = kf(f, [[0, 0.05], [c("weird"), 0.7], [c("great"), 1]], EASE);
  const night = kf(f, [[0, 1], [c("great"), 0.05]], EASE);
  const perk = sp(f, c("great") - 2, 8, 160);
  const panel = sp(f, c("bodyClock") - 4, 11);
  const sw = kf(f, [[c("switchesOn") - 2, 0], [c("switchesOn") + 6, 1]], BACK);
  const rays = interpolate(f, [c("great"), c("great") + 30], [0, 1], C);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn from="fade">
        <Cam keys={[[0, 1.4, 1390, 330], [c("sunUp"), 1.2, 1300, 420], [c("weird"), 1.05, 1100, 540], [c("great"), 1.25, 900, 520], [c("bodyClock") - 4, 1.0, 960, 540]]} shakeAt={[c("great")]} shakeAmp={6}>
          <Bedroom night={night} sun={sun} desk lamp={false} />
          <g opacity={rays * 0.5}>
            {Array.from({ length: 9 }).map((_, i) => (
              <path key={i} d="M 1390 300 L 1000 1100 L 1150 1100 Z" fill="#fff3b0" transform={`rotate(${-30 + i * 7 + Math.sin(f / 20) * 2} 1390 300)`} opacity={0.35} />
            ))}
          </g>
          <Act x={860} y={880 - perk * 20} sx={1 + 0.06 * perk} sy={1 - 0.03 * perk} sway={0.8}>
            <Kid
              x={0}
              y={0}
              s={0.82}
              expr={f >= c("great") ? "happy" : f >= c("weird") ? "curious" : "neutral"}
              tired={kf(f, [[0, 0.5], [c("great"), 0]])}
              look={[1, -0.5]}
              turn={0.4}
              leftHand={f >= c("great") ? [-200, -560 + Math.sin(f / 3) * 20] : [-130, -240]}
              rightHand={f >= c("great") ? [200, -560 - Math.sin(f / 3) * 20] : [130, -240]}
            />
          </Act>
          <Txt text="WIDE AWAKE?!" x={860} y={180} at={c("great") + 2} out={c("bodyClock") - 6} size={110} color={YEL} wob />
          <Panel x={960} y={540} w={1100} h={640} p={panel}>
            <text x={0} y={-210} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={60} fill={INK}>
              YOUR BODY CLOCK
            </text>
            <SpinClock x={-280} y={30} s={1.1} speed={0.6} />
            <path d="M -120 30 H 60" stroke={INK} strokeWidth={10} strokeDasharray="20 16" strokeDashoffset={-f * 3} />
            {/* sun-powered switch */}
            <g transform="translate(240 30)">
              <circle cy={-150} r={46} fill="#ffd23f" {...O} />
              <rect x={-110} y={-70} width={220} height={200} rx={24} fill="#e6e0d2" {...O} />
              <rect x={-34} y={-40} width={68} height={140} rx={34} fill="#9aa5b1" {...O} strokeWidth={5} />
              <circle cx={0} cy={70 - 110 * sw} r={30} fill={sw > 0.5 ? "#7cbf6a" : RED} {...O} strokeWidth={5} />
              <text x={0} y={190} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={44} fill={sw > 0.5 ? "#3a7a3a" : RED}>
                {sw > 0.5 ? "ON" : "OFF"}
              </text>
            </g>
            <text x={0} y={285} textAnchor="middle" fontFamily="Inter Display" fontWeight={800} fontSize={36} fill={INK} opacity={interpolate(f, [c("skipped"), c("skipped") + 8], [0, 1], C)}>
              Sleep or no sleep, sunrise switches you on.
            </text>
          </Panel>
        </Cam>
      </SceneIn>
      <Sfx name="shimmer" at={c("sunUp")} vol={0.35} />
      <Sfx name="sparkle" at={c("great")} vol={0.4} />
      <Sfx name="whoosh" at={c("bodyClock") - 4} vol={0.3} />
      <Sfx name="snooze-click" at={c("switchesOn")} vol={0.5} />
    </AbsoluteFill>
  );
};

export { shake };

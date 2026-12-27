import { AbsoluteFill, interpolate } from "remotion";
import { Kid, INK } from "../demo/Kid";
import { Dog } from "../demo/Dog";
import { Person } from "../characters/Person";
import { Sfx } from "../full/scene-kit";
import { Radio } from "../full/props";
import { BACK, Cam, EASE, OUT, kf, shake } from "../ep05/motion";
import { Kitchen, Say, SceneIn, Txt } from "../ep05/kit5";
import { Bedroom, Pancake, Zzz } from "../ep06/kit6";
import {
  Bolt,
  ChatBubble,
  CompareCard,
  Crater,
  EarArrow,
  Flash,
  Grade,
  Mark,
  NewsVan,
  O,
  OldPhone,
  PoliceCar,
  PovArm,
  RED,
  Rock,
  Slushie,
  Spatula,
  Suburb,
  YEL,
  ramp,
  rnd,
  useScene8,
} from "./kit8";

// Act B (1:37–4:16): the kitchen (Biscuit's ears, Mom's left hand) → Leo's text → the storm →
// lightning in the same spot → the rock → the police take it → a 2019 holiday → sleep.

/** Kitchen with a table in front. */
const KitchenSet: React.FC<{ dim?: number }> = ({ dim = 0 }) => (
  <g>
    <Kitchen clock="8:22" />
    <rect x={-400} y={-400} width={2720} height={1880} fill="#1a1030" opacity={dim * 0.45} />
  </g>
);
const Table: React.FC<{ x?: number; y?: number }> = ({ x = 960, y = 820 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-460} y={-40} width={920} height={44} rx={10} fill="#a0683f" {...O} />
    <path d="M -420 4 V 260 M 420 4 V 260" stroke={INK} strokeWidth={16} />
  </g>
);

/** 18 — Out of the washroom: Mom making breakfast, Dad reading the news on his phone. Everything normal. */
export const S18Kitchen: React.FC = () => {
  const { f, c } = useScene8("kitchen");
  const walkX = kf(f, [[0, -200], [70, 420]], EASE);
  const ticks = ["MOM", "DAD", "HOUSE"];
  return (
    <AbsoluteFill>
      <SceneIn d={8}>
        <Cam keys={[[0, 0.95, 960, 540], [c("biscuit"), 1.02, 960, 520]]}>
          <KitchenSet />
          <Person who="mom" x={1420} y={960} s={0.85} turn={0.3} look={[0.5, 0.2]} rightHand={[140, -420]} leftHand={[-60, -420]} />
          <Table x={760} y={880} />
          <Person who="dad" x={900} y={1000} s={0.85} pose="sit" expr="neutral" look={[0, 0.6]} leftHand={[-30, -330]} rightHand={[40, -330]} holding={<rect x={-60} y={-420} width={110} height={170} rx={14} fill="#222" stroke={INK} strokeWidth={5} />} />
          <Kid x={walkX} y={1000} s={0.82} age="kid" outfit="sunshine" pose={f < 70 ? "walk" : "stand"} expr="curious" look={[0.6, 0]} />
        </Cam>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          {ticks.map((t, i) => (
            <g key={t}>
              <Txt text={t} x={1580} y={180 + i * 110} at={c("normal") + i * 8} size={60} color="#fff" anchor="end" />
              <Mark x={1660} y={170 + i * 110} ok p={ramp(f, c("normal") + i * 8, c("normal") + i * 8 + 8)} s={0.55} />
            </g>
          ))}
        </svg>
      </SceneIn>
      <Grade vig={0.45} warm={0.35} />
      <Sfx name="ep08/sizzle" at={0} vol={0.25} dur={c("biscuit") + 10} />
      {[10, 26, 42, 58].map((t) => (
        <Sfx key={t} name="footstep" at={t} vol={0.25} />
      ))}
      {[0, 8, 16].map((t) => (
        <Sfx key={t} name="ding" at={c("normal") + t} vol={0.2} />
      ))}
    </AbsoluteFill>
  );
};

/** 19 — Object: Biscuit's ears. ALWAYS: left ear up. THIS DOG: the other way round. */
export const S19Ears: React.FC = () => {
  const { f, c } = useScene8("biscuit");
  const right = ramp(f, c("otherWay") - 30, c("otherWay") - 10, OUT);
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <AbsoluteFill style={{ background: "linear-gradient(90deg, #2f8f6f 0%, #2f8f6f 50%, #7a2a3a 50%, #7a2a3a 100%)" }} />
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <CompareCard x={500} y={560} w={720} h={800} label="BISCUIT · ALWAYS" color="#2f8f6f" p={ramp(f, 2, 14, OUT)}>
            <Dog x={0} y={360} s={1.3} expr="happy" wag={2} />
            <EarArrow x={110} y={-150} p={ramp(f, 30, 50)} text="LEFT UP" dir={1} />
          </CompareCard>
          <CompareCard x={1420} y={560} w={720} h={800} label="THIS DOG" color={RED} p={right}>
            <Dog x={0} y={360} s={1.3} flip expr="neutral" look={[0.4, 0]} />
            <EarArrow x={-110} y={-150} p={ramp(f, c("otherWay") - 10, c("otherWay") + 10)} text="RIGHT UP?!" dir={-1} />
          </CompareCard>
          <Mark x={1700} y={250} ok={false} p={ramp(f, c("otherWay"), c("otherWay") + 8)} />
        </svg>
      </SceneIn>
      <Grade vig={0.45} />
      <Sfx name="bark" at={20} vol={0.25} />
      <Sfx name="buzz-wrong" at={c("otherWay")} vol={0.35} />
    </AbsoluteFill>
  );
};

/** 20 — "It's not Biscuit. It's not my world..." — the kitchen goes cold, slow push-in on your face. */
export const S20NotMyWorld: React.FC = () => {
  const { f } = useScene8("notMyWorld");
  const dim = ramp(f, 0, 40);
  return (
    <AbsoluteFill>
      <Cam keys={[[0, 1.3, 700, 620], [84, 1.9, 640, 520]]}>
        <KitchenSet dim={dim} />
        <Kid x={560} y={1000} s={0.82} age="kid" outfit="sunshine" expr="surprised" look={[0.5, 0.3]} />
        <Dog x={980} y={1000} s={0.45} flip look={[-0.8, -0.3]} />
      </Cam>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <Txt text="NOT MY WORLD" x={1300} y={840} at={30} size={110} color={RED} />
      </svg>
      <Grade vig={0.8} tint="rgba(120,120,200,0.9)" />
      <Sfx name="low-boom" at={2} vol={0.5} />
      <Sfx name="eerie" at={4} vol={0.35} />
    </AbsoluteFill>
  );
};

/** 21 — Breakfast. Mom slides pancakes over — spatula in her LEFT hand. Mom is right-handed. */
export const S21Breakfast: React.FC = () => {
  const { f, c } = useScene8("breakfast");
  const slide = kf(f, [[20, 0], [60, 1]], EASE);
  const toHand = kf(f, [[c("spatula") - 4, 0], [c("spatula") + 14, 1]], EASE);
  const card = ramp(f, c("rightHanded"), c("rightHanded") + 12, OUT);
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <Cam keys={[[0, 1.0, 960, 560], [c("spatula") - 4, 1.0, 960, 560], [c("spatula") + 14, 2.0, 1100, 470]]}>
          <KitchenSet />
          <Table x={900} y={880} />
          <Kid x={700} y={1060} s={0.82} age="kid" outfit="sunshine" pose="sit" expr="neutral" look={[0.6, 0]} leftHand={[-60, -360]} rightHand={[60, -360]} />
          <g transform={`translate(${interpolate(slide, [0, 1], [1050, 860])} 830)`}>
            <ellipse cx={0} cy={0} rx={110} ry={26} fill="#f4f1ea" {...O} />
            <Pancake x={0} y={-16} s={0.9} />
            <Pancake x={0} y={-36} s={0.85} />
          </g>
          {/* Mom faces left: her LEFT hand is on the viewer's left side of her body */}
          <Person who="mom" x={1240} y={1000} s={0.85} turn={-0.3} look={[-0.6, 0.3]} expr="soft" rightHand={[-150, -440]} leftHand={[120, -300]} holding={<Spatula x={-150} y={-430} s={0.6} rot={-30} />} />
          <circle cx={1090} cy={565} r={toHand * 90} fill="none" stroke={YEL} strokeWidth={8} opacity={toHand} />
        </Cam>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <Txt text="LEFT HAND" x={1500} y={200} at={c("spatula") + 10} size={90} color={YEL} />
          <CompareCard x={460} y={560} w={600} h={420} label="MOM" color="#8f6fbf" p={card}>
            <text x={0} y={30} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={64} fill={INK}>
              RIGHT-HANDED
            </text>
            <text x={0} y={120} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={50} fill={RED}>
              YOUR WHOLE LIFE
            </text>
          </CompareCard>
        </svg>
      </SceneIn>
      <Grade vig={0.5} warm={0.3} />
      <Sfx name="paper-slide" at={20} vol={0.3} />
      <Sfx name="whoosh" at={c("spatula")} vol={0.3} />
      <Sfx name="tick" at={c("rightHanded")} vol={0.3} />
    </AbsoluteFill>
  );
};

/** 22 — "You okay, sweetie?" / "Yeah. Just... a weird dream." She flips a pancake. Left-handed. */
export const S22Sweetie: React.FC = () => {
  const { f, c } = useScene8("sweetie");
  const t = c("smiles") + 14;
  const flipP = kf(f, [[t, 0], [t + 26, 1]], EASE);
  const freeze = f >= c("leftHanded") - 2;
  return (
    <AbsoluteFill>
      <Cam keys={[[0, 1.2, 960, 600], [c("weird"), 1.25, 880, 600], [c("smiles"), 1.3, 1060, 580], [c("leftHanded"), 1.5, 1080, 560]]} drift={freeze ? 0 : 1}>
        <KitchenSet dim={freeze ? 0.5 : 0} />
        <Table x={900} y={880} />
        <Kid x={700} y={1060} s={0.82} age="kid" outfit="sunshine" pose="sit" expr={f > c("weird") ? "soft" : "neutral"} look={[0.6, -0.2]} talk={f > c("weird") && f < c("smiles") - 6} leftHand={[-60, -360]} rightHand={[60, -360]} />
        <Person who="mom" x={1240} y={1000} s={0.85} turn={-0.3} look={[-0.6, 0]} expr={f > c("smiles") ? "happy" : "soft"} talk={f < c("weird") - 8} rightHand={[-150 + flipP * 40, -440 - Math.sin(flipP * Math.PI) * 120]} leftHand={[120, -300]} holding={<Spatula x={-150 + flipP * 40} y={-430 - Math.sin(flipP * Math.PI) * 120} s={0.6} rot={-30 - Math.sin(flipP * Math.PI) * 40} />} />
        {f > t && <Pancake x={1080 + flipP * 30} y={540 - Math.sin(flipP * Math.PI) * 260} s={0.8} rot={flipP * 360} />}
      </Cam>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <Say text={"You okay, sweetie?\nYou look like you've seen a ghost."} x={1250} y={170} at={4} out={c("weird") - 4} size={40} />
        <Say text={"Yeah. Just...\na weird dream."} x={560} y={200} at={c("weird")} out={c("smiles")} size={46} />
        <Txt text="LEFT-HANDED." x={960} y={900} at={c("leftHanded")} size={130} color={RED} />
      </svg>
      {freeze && <AbsoluteFill style={{ background: "rgba(40,20,80,0.25)" }} />}
      <Grade vig={freeze ? 0.8 : 0.5} warm={freeze ? 0 : 0.3} />
      <Sfx name="whip" at={t} vol={0.3} />
      <Sfx name="thud" at={t + 26} vol={0.25} />
      <Sfx name="sub-drop" at={c("leftHanded")} vol={0.55} />
    </AbsoluteFill>
  );
};

/** 23 — "What is happening..." */
export const S23Happening: React.FC = () => {
  return (
    <AbsoluteFill>
      <Cam keys={[[0, 1.5, 700, 640], [44, 1.7, 700, 620]]}>
        <KitchenSet dim={0.6} />
        <Table x={900} y={880} />
        <Kid x={700} y={1060} s={0.82} age="kid" outfit="sunshine" pose="sit" expr="sad" look={[0, 0.5]} leftHand={[-60, -360]} rightHand={[60, -360]} />
      </Cam>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <Txt text="WHAT IS HAPPENING..." x={960} y={900} at={4} size={90} color="#fff" />
      </svg>
      <Grade vig={0.8} tint="rgba(130,130,200,0.9)" />
    </AbsoluteFill>
  );
};

/** 24 — POV: phone buzzes. Leo. "Pool at noon?" / "Leo. I'm from 2026." / "lol ok. bring snacks, time traveler." */
export const S24Leo: React.FC = () => {
  const { f, c } = useScene8("buzz");
  const lift = kf(f, [[0, 0], [16, 1]], OUT);
  const typed = "Leo. I'm from 2026.";
  const nType = Math.floor(interpolate(f, [c("type") + 30, c("type") + 90], [0, typed.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const sent = f > c("type") + 96;
  const dots = f > c("dots") && f < c("dots") + 40;
  const laugh = f > c("laugh");
  return (
    <AbsoluteFill>
      <Cam keys={[[0, 1.3, 700, 560]]} drift={0.6}>
        <KitchenSet />
      </Cam>
      <AbsoluteFill style={{ backdropFilter: "blur(6px)", background: "rgba(0,0,0,0.35)" }} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <g transform={`translate(0 ${(1 - lift) * 600})`}>
          <PovArm kind="kid" side={-1} hand={[800, 860]} grip={0.5} />
          <PovArm kind="kid" side={1} hand={[1120, 860]} grip={0.5} />
          <OldPhone x={960} y={560} s={1.18} buzz={f < 30 ? 1 : 0} screen="#fdfdfd">
            <rect x={-180} y={-350} width={360} height={80} fill="#f0f0f4" />
            <circle cx={-120} cy={-310} r={26} fill="#e5533d" />
            <text x={-120} y={-300} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={28} fill="#fff">
              L
            </text>
            <text x={-80} y={-300} fontFamily="Inter" fontWeight={700} fontSize={30} fill="#111">
              Leo
            </text>
            <ChatBubble y={-200} text="Pool at noon?" at={c("noon")} f={f} />
            {!sent && nType > 0 && (
              <g>
                <rect x={-170} y={270} width={340} height={56} rx={28} fill="#fff" stroke="#ccc" strokeWidth={3} />
                <text x={-150} y={308} fontFamily="Inter" fontWeight={600} fontSize={26} fill="#111">
                  {typed.slice(0, nType)}
                  {Math.floor(f / 8) % 2 ? "|" : ""}
                </text>
              </g>
            )}
            {sent && <ChatBubble y={-100} text={"Leo. I'm from 2026."} me at={c("type") + 96} f={f} />}
            {dots && (
              <g>
                <rect x={-160} y={-30} width={110} height={56} rx={28} fill="#e9e9ee" />
                {[0, 1, 2].map((i) => (
                  <circle key={i} cx={-130 + i * 26} cy={-2 - (Math.floor(f / 6) % 3 === i ? 8 : 0)} r={8} fill="#888" />
                ))}
              </g>
            )}
            <ChatBubble y={30} text={"lol ok. bring snacks,\ntime traveler."} at={c("dots") + 40} f={f} />
          </OldPhone>
        </g>
        {laugh && (
          <g transform={`translate(1560 760) scale(${ramp(f, c("laugh"), c("laugh") + 10, BACK)})`}>
            <circle r={210} fill="#ffcf5a" {...O} strokeWidth={8} />
            <g transform="translate(0 600) scale(0.7)">
              <Kid x={0} y={0} s={1} age="kid" outfit="sunshine" expr="happy" />
            </g>
          </g>
        )}
        <Txt text="FIRST LAUGH TODAY" x={560} y={900} at={c("laugh") + 6} size={70} color={YEL} />
      </svg>
      <Grade vig={0.5} />
      <Sfx name="ep08/phone-buzz" at={0} vol={0.45} />
      <Sfx name="text-pop" at={c("noon")} vol={0.4} />
      <Sfx name="ep08/keyboard" at={c("type") + 30} vol={0.35} dur={60} />
      <Sfx name="notify-pop" at={c("type") + 96} vol={0.35} />
      <Sfx name="text-pop" at={c("dots") + 40} vol={0.4} />
    </AbsoluteFill>
  );
};

/** 25 — Through the window, the sky goes dark. Clouds roll in fast. */
export const S25Sky: React.FC = () => {
  const { f, c } = useScene8("sky");
  const dark = ramp(f, 0, c("storm") - 20, EASE);
  return (
    <AbsoluteFill>
      <SceneIn d={8}>
        <Cam keys={[[0, 1.0, 960, 500], [c("storm"), 1.12, 960, 470]]}>
          <Suburb dark={dark} sway={1 + dark * 4} />
          {/* window frame: we're looking out from the kitchen */}
          <path d="M -400 -400 H 2320 V 1480 H -400 Z M 260 120 V 900 H 1660 V 120 Z" fill="#f3e3c4" fillRule="evenodd" />
          <rect x={260} y={120} width={1400} height={780} fill="none" stroke="#f4f1ea" strokeWidth={36} />
          <path d="M 960 120 V 900 M 260 510 H 1660" stroke="#f4f1ea" strokeWidth={22} />
          <rect x={232} y={92} width={1456} height={836} fill="none" {...O} />
          <path d={`M 180 60 H 330 Q 300 500 ${330 + Math.sin(f / 10) * 20 * dark} 960 H 180 Z`} fill="#c9584a" {...O} />
          <path d={`M 1740 60 H 1590 Q 1620 500 ${1590 - Math.sin(f / 11) * 20 * dark} 960 H 1740 Z`} fill="#c9584a" {...O} />
          <g transform="translate(1180 1240)">
            <Kid x={0} y={0} s={0.8} age="kid" outfit="sunshine" flip expr="curious" look={[0, -1]} />
          </g>
        </Cam>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <Txt text={"NOT ANOTHER\nSURPRISE..."} x={960} y={470} at={c("storm") - 120} size={96} color="#fff" />
        </svg>
      </SceneIn>
      <Grade vig={0.5 + 0.3 * dark} tint={dark > 0.3 ? `rgba(${200 - dark * 60},${200 - dark * 60},230,1)` : undefined} />
      <Sfx name="city-wind" at={10} vol={0.3} dur={c("storm") + 10} />
      <Sfx name="thunder" at={c("storm") - 80} vol={0.25} />
    </AbsoluteFill>
  );
};

const Rain: React.FC<{ f: number; k?: number }> = ({ f, k = 1 }) => (
  <g opacity={0.6 * k}>
    {Array.from({ length: 120 }).map((_, i) => {
      const x = -300 + rnd(i) * 2600;
      const y = ((rnd(i + 3) * 1400 + f * (38 + rnd(i) * 10)) % 1400) - 200;
      return <path key={i} d={`M ${x} ${y} l -14 50`} stroke="#c8d8f0" strokeWidth={3} />;
    })}
  </g>
);

/** 26–27 — Thunderstorm. You step outside; walking back in, lightning strikes not far away. */
export const S26Storm: React.FC = () => {
  const { f, c } = useScene8("storm");
  const s1 = c("strike1");
  const walk = kf(f, [[c("outside") + 10, 640], [s1 - 10, 520]], EASE);
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <Cam keys={[[0, 1.05, 960, 520], [s1 - 4, 1.0, 960, 540], [s1 + 30, 1.05, 1100, 560]]} shakeAt={[s1]} shakeAmp={30}>
          <Suburb dark={1} sway={5} />
          <Bolt x={1400} y={930} at={s1} d={12} seed={2} />
          <Kid x={walk} y={1000} s={0.65} age="kid" outfit="sunshine" pose={f > c("outside") + 10 && f < s1 - 10 ? "walk" : "stand"} flip={f < s1} expr={f > s1 ? "surprised" : "neutral"} look={f > s1 ? [1, -0.3] : [-0.4, -0.6]} />
          <Rain f={f} />
        </Cam>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <Txt text="THUNDERSTORM" x={960} y={170} at={4} out={c("outside") - 4} size={110} color="#fff" />
        </svg>
      </SceneIn>
      <Flash at={[s1, s1 + 6]} d={10} />
      <Grade vig={0.7} tint="rgba(170,180,230,1)" />
      <Sfx name="rain" at={0} vol={0.35} dur={c("strike2") + 10} />
      <Sfx name="thunder" at={20} vol={0.3} />
      <Sfx name="ep08/lightning" at={s1} vol={0.7} />
    </AbsoluteFill>
  );
};

/** 28 — Another strike. Same place. Again. And again. For a whole minute. */
export const S28Strikes: React.FC = () => {
  const { f, c } = useScene8("strike2");
  const strikes = [0, 30, c("again") - 4, c("again") + 12, c("again") + 26, c("again") + 40, c("again") + 52, c("again") + 64, c("again") + 74, c("again") + 84, c("again") + 92];
  const n = strikes.filter((t) => f >= t).length;
  const stopped = f > c("stops");
  return (
    <AbsoluteFill>
      <Cam keys={[[0, 1.2, 1400, 700], [c("stops"), 1.35, 1400, 720]]} shakeAt={strikes} shakeAmp={14}>
        <Suburb dark={1} sway={5} crater={false}>
          <Crater x={1400} y={930} s={Math.min(1.2, 0.3 + n * 0.1)} />
        </Suburb>
        {strikes.map((t, i) => (
          <Bolt key={i} x={1400} y={930} at={t} d={8} seed={i + 4} />
        ))}
        <Rain f={f} k={stopped ? 0.3 : 1} />
      </Cam>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <g transform="translate(330 180)">
          <rect x={-230} y={-80} width={460} height={160} rx={24} fill="rgba(10,10,20,0.75)" {...O} />
          <text x={0} y={-20} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={40} fill="#fff">
            SAME SPOT
          </text>
          <text x={0} y={50} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={66} fill={YEL}>
            ×{n + 1}
          </text>
        </g>
        <Txt text="FOR A WHOLE MINUTE" x={1100} y={180} at={c("again") + 40} out={c("stops") - 4} size={76} color="#fff" />
        <Txt text="...THEN IT STOPS." x={960} y={180} at={c("stops")} size={90} color={YEL} />
      </svg>
      <Flash at={strikes} d={6} />
      <Grade vig={0.7} tint="rgba(170,180,230,1)" />
      {strikes.map((t, i) => (
        <Sfx key={i} name={i % 2 ? "thunder" : "ep08/lightning"} at={t} vol={i < 2 ? 0.6 : 0.35} />
      ))}
      <Sfx name="rain" at={0} vol={0.3} dur={c("stops")} />
    </AbsoluteFill>
  );
};

/** 29 — The clouds clear away, like they came to deliver something. */
export const S29Clear: React.FC = () => {
  const { f, c } = useScene8("clear");
  const dark = 1 - ramp(f, 0, 70, EASE);
  return (
    <AbsoluteFill>
      <Cam keys={[[0, 1.1, 1300, 600], [c("run"), 1.0, 1100, 540]]}>
        <Suburb dark={dark} sway={1}>
          <Crater x={1400} y={930} s={1.2} />
          <Rock x={1400} y={905} s={0.5} smoke={1} glow={0.15} />
        </Suburb>
        {/* sun rays breaking through */}
        <g opacity={1 - dark}>
          {Array.from({ length: 7 }).map((_, i) => (
            <path key={i} d={`M ${1500 + i * 30} -200 L ${1100 + i * 160} 1000 L ${1180 + i * 160} 1000 Z`} fill="#fff6c8" opacity={0.12} />
          ))}
        </g>
      </Cam>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <Txt text="SPECIAL DELIVERY?" x={700} y={220} at={c("deliver") + 4} size={96} color={YEL} rot={-4} />
      </svg>
      <Grade vig={0.5} warm={0.3 * (1 - dark)} />
      <Sfx name="shimmer" at={20} vol={0.3} />
      <Sfx name="ep08/birds" at={60} vol={0.2} />
    </AbsoluteFill>
  );
};

/** 30 — You run there. Sunshine T-shirt, beach shorts. Body 7 years younger than your brain. */
export const S30Run: React.FC = () => {
  const { f, c } = useScene8("run");
  const x = kf(f, [[0, -200], [c("younger") - 10, 900]], EASE);
  const card = ramp(f, c("younger"), c("younger") + 12, OUT);
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <Cam keys={[[0, 1.0, 600, 560], [c("younger"), 1.05, 960, 560], [c("block"), 1.15, 960, 520]]}>
          <Suburb dark={0} />
          <Kid x={x} y={1000} s={0.75} age="kid" outfit="sunshine" pose={f < c("younger") - 10 ? "walk" : "stand"} expr="curious" look={[1, 0]} />
        </Cam>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <g opacity={card}>
            <CompareCard x={520} y={330} w={560} h={300} label="BODY" color="#35a5b8" p={card}>
              <text x={0} y={80} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={110} fill={INK}>
                2019
              </text>
            </CompareCard>
            <CompareCard x={1400} y={330} w={560} h={300} label="BRAIN" color="#8f6fbf" p={ramp(f, c("younger") + 10, c("younger") + 22, OUT)}>
              <text x={0} y={80} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={110} fill={INK}>
                2026
              </text>
            </CompareCard>
          </g>
        </svg>
      </SceneIn>
      <Grade vig={0.45} warm={0.3} />
      {[6, 18, 30, 42, 54, 66, 78].map((t) => (
        <Sfx key={t} name="footstep" at={t} vol={0.3} />
      ))}
    </AbsoluteFill>
  );
};

/** 31 — The whole block is there. You're one of the kids now. */
export const S31Block: React.FC = () => {
  const { f, c } = useScene8("block");
  const crowd: ["patel" | "rosa" | "dad" | "leo" | "barista" | "traveller" | "nurse" | "girl", number, boolean][] = [
    ["patel", 380, false],
    ["rosa", 620, false],
    ["barista", 1320, true],
    ["traveller", 1560, true],
    ["nurse", 1800, true],
    ["girl", 860, false],
  ];
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <Cam keys={[[0, 1.05, 1080, 560], [c("rock"), 1.12, 1080, 580]]}>
          <Suburb dark={0}>
            <Crater x={1080} y={960} s={1.1} />
            <Rock x={1080} y={935} s={0.5} smoke={0.8} glow={0.15} />
          </Suburb>
          {crowd.map(([who, x, flip], i) => (
            <Person key={who} who={who} x={x} y={1010 + (i % 2) * 30} s={0.62} flip={flip} expr={i % 2 ? "surprised" : "curious"} look={[flip ? -0.8 : 0.8, 0.4]} talk={Math.floor(f / 30 + i) % 3 === 0} />
          ))}
          <Kid x={1080 - 300} y={1060} s={0.62} age="kid" outfit="sunshine" expr="curious" look={[0.8, 0.4]} />
        </Cam>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <Txt text="ONE OF THE KIDS" x={760} y={170} at={c("kids") + 4} size={90} color={YEL} />
          <path d="M 780 230 Q 760 330 780 430" stroke={YEL} strokeWidth={10} fill="none" strokeLinecap="round" opacity={ramp(f, c("kids") + 10, c("kids") + 20)} />
        </svg>
      </SceneIn>
      <Grade vig={0.45} warm={0.25} />
      <Sfx name="ep08/crowd" at={0} vol={0.3} dur={c("rock") + 10} />
    </AbsoluteFill>
  );
};

/** 32 — Object: the rock in the crater. Black. Still warm. */
export const S32Rock: React.FC = () => {
  const { f, c } = useScene8("rock");
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 60%, #6a6460 0%, #2a2624 80%)" }} />
        <Cam keys={[[0, 1.0, 960, 560], [c("pick"), 1.25, 960, 580]]}>
          <Crater x={960} y={700} s={2.6} />
          <Rock x={960} y={620} s={2.2} smoke={1} glow={ramp(f, c("warm"), c("warm") + 30) * 0.4} />
          {/* heat shimmer */}
          {Array.from({ length: 5 }).map((_, i) => (
            <path key={i} d={`M ${820 + i * 70} 440 q 20 -40 0 -80 q -20 -40 0 -80`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.25 * ramp(f, c("warm"), c("warm") + 10)} transform={`translate(0 ${-((f * 2 + i * 20) % 60)})`} />
          ))}
        </Cam>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <Txt text="BLACK." x={480} y={300} at={c("warm")} size={110} color="#fff" />
          <Txt text="STILL WARM." x={1440} y={300} at={c("warm") + 18} size={110} color={RED} />
        </svg>
      </SceneIn>
      <Grade vig={0.6} />
      <Sfx name="ep08/sizzle" at={0} vol={0.2} dur={c("pick")} />
      <Sfx name="low-boom" at={c("warm")} vol={0.3} />
    </AbsoluteFill>
  );
};

/** 33–34 — POV: you pick it up and... BOOM. ...Nothing. You feel nothing. */
export const S33Pick: React.FC = () => {
  const { f, c } = useScene8("pick");
  const reach = kf(f, [[0, 0], [24, 1]], EASE);
  const lift = kf(f, [[24, 0], [c("boom") - 2, 1]], EASE);
  const boom = c("boom");
  const after = f > c("nothing");
  return (
    <AbsoluteFill>
      <Cam keys={[[0, 1.0, 960, 560], [boom, 1.08, 960, 520]]} shakeAt={[boom]} shakeAmp={40}>
        <rect x={-300} y={-300} width={2600} height={1700} fill="#4a4d57" />
        <Crater x={960} y={860} s={3} />
        <g transform={`translate(0 ${-lift * 360})`}>
          <Rock x={960} y={820} s={1.6} smoke={1 - lift} glow={f > boom && !after ? 1 : 0.1} />
        </g>
        <PovArm kind="kid" side={-1} hand={[interpolate(reach, [0, 1], [500, 830]), interpolate(reach, [0, 1], [1200, 830]) - lift * 360]} grip={0.5} />
        <PovArm kind="kid" side={1} hand={[interpolate(reach, [0, 1], [1420, 1090]), interpolate(reach, [0, 1], [1200, 830]) - lift * 360]} grip={0.5} />
      </Cam>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <Txt text="BOOM" x={960} y={220} at={boom} out={boom + 20} size={220} color={YEL} wob />
        <Txt text="...NOTHING." x={960} y={220} at={c("nothing") + 6} size={130} color="#fff" />
      </svg>
      <Flash at={[boom]} d={18} color="#e6d6ff" />
      <Grade vig={0.55} />
      <Sfx name="tension-riser" at={4} vol={0.35} />
      <Sfx name="smash-hit" at={boom} vol={0.6} />
      <Sfx name="sub-drop" at={boom} vol={0.5} />
      <Sfx name="ep08/crickets" at={c("nothing") + 6} vol={0.3} />
    </AbsoluteFill>
  );
};

/** 35 — News vans. Police. An officer bags the rock. "Go home, kid." */
export const S35Police: React.FC = () => {
  const { f, c } = useScene8("vans");
  const van = kf(f, [[0, 2600], [40, 1650]], OUT);
  const car = kf(f, [[10, -700], [50, 260]], OUT);
  const take = kf(f, [[c("officer") + 10, 0], [c("officer") + 40, 1]], EASE);
  const rockX = interpolate(take, [0, 1], [880, 1020]);
  const rockY = interpolate(take, [0, 1], [690, 640]);
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <Cam keys={[[0, 1.0, 960, 560], [c("officer"), 1.25, 960, 600]]}>
          <Suburb dark={0}>
            <Crater x={960} y={960} s={1.1} />
          </Suburb>
          <NewsVan x={van} y={1000} s={0.7} flip />
          <PoliceCar x={car} y={1010} s={0.7} />
          <Person who="reporter" x={1560} y={1040} s={0.6} flip expr="surprised" rightHand={[-120, -480]} holding={<rect x={-140} y={-520} width={30} height={60} rx={8} fill="#222" />} />
          <Kid x={820} y={1060} s={0.62} age="kid" outfit="sunshine" expr={take > 0.5 ? "sad" : "neutral"} look={[0.8, -0.3]} rightHand={take < 0.5 ? [120, -360] : [128, -232]} />
          <Person who="officer" x={1120} y={1060} s={0.68} flip look={[-0.8, 0.3]} talk={f > c("goHome") && f < c("goHome") + 30} rightHand={[interpolate(take, [0, 1], [180, 60]), -360]} />
          <g>
            <Rock x={rockX} y={rockY} s={0.25} />
            {take > 0.7 && <path d={`M ${rockX - 40} ${rockY - 50} H ${rockX + 40} L ${rockX + 46} ${rockY + 40} H ${rockX - 46} Z`} fill="rgba(240,240,255,0.55)" stroke={INK} strokeWidth={4} />}
            {take > 0.7 && <rect x={rockX - 30} y={rockY + 10} width={60} height={20} fill="#ffd23f" />}
          </g>
        </Cam>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <Say text="Go home, kid." x={1300} y={260} at={c("goHome")} size={54} />
          <Txt text="EVIDENCE" x={500} y={200} at={c("officer") + 44} size={90} color={YEL} rot={-5} />
        </svg>
      </SceneIn>
      <Grade vig={0.45} warm={0.2} />
      <Sfx name="ep08/siren" at={0} vol={0.3} dur={c("home") + 10} />
      <Sfx name="engine-rev" at={4} vol={0.25} />
      <Sfx name="ep08/camera" at={40} vol={0.3} />
      <Sfx name="paper-slide" at={c("officer") + 30} vol={0.3} />
    </AbsoluteFill>
  );
};

/** 36 — Home. You explain. Mom: "Lightning? Wear shoes next time." (you're barefoot) */
export const S36Shoes: React.FC = () => {
  const { f, c } = useScene8("home");
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <Cam keys={[[0, 1.0, 960, 540], [c("shoes") + 26, 1.05, 960, 540], [c("shoes") + 40, 2.2, 520, 960]]}>
          <KitchenSet />
          <Person who="dad" x={1460} y={1000} s={0.82} flip expr="surprised" look={[-0.8, 0]} />
          <Person who="mom" x={1160} y={1000} s={0.82} flip look={[-0.8, 0.2]} expr={f > c("shoes") ? "soft" : "curious"} talk={f > c("shoes") && f < c("shoes") + 40} leftHand={[-120, -440]} />
          <Kid x={520} y={1010} s={0.82} age="kid" outfit="sunshine" expr="neutral" talk={f > 20 && f < c("shoes") - 10} look={[0.8, 0]} leftHand={[-150, -420]} rightHand={[170, -440]} />
        </Cam>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <Say text={"Lightning?\nWear shoes next time."} x={1300} y={220} at={c("shoes")} size={50} />
          <Txt text="BAREFOOT" x={1300} y={420} at={c("shoes") + 44} size={110} color={YEL} rot={-4} />
        </svg>
      </SceneIn>
      <Grade vig={0.45} warm={0.35} />
      <Sfx name="door-creak" at={0} vol={0.3} />
      <Sfx name="boing" at={c("shoes") + 40} vol={0.2} />
    </AbsoluteFill>
  );
};

/** 37 — Object montage: a regular 2019 holiday. Old songs on the radio. Two-dollar slushies. No masks. */
export const S37Holiday: React.FC = () => {
  const { f, c } = useScene8("holiday");
  const a = ramp(f, 4, 16, OUT);
  const b = ramp(f, c("slushies"), c("slushies") + 12, OUT);
  const d = ramp(f, c("masks"), c("masks") + 12, OUT);
  const sunset = ramp(f, c("likes") - 6, c("likes") + 14);
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <AbsoluteFill style={{ background: `linear-gradient(180deg, ${sunset > 0.5 ? "#ff9f6a" : "#ffcf5a"} 0%, ${sunset > 0.5 ? "#7a3a7a" : "#ff9f43"} 100%)` }} />
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <g opacity={1 - sunset}>
            <g transform={`translate(420 ${700 + (1 - a) * 300})`}>
              <Radio x={0} y={0} s={1.1} display="2019 HITS" waves={1} glow />
              {[0, 1, 2].map((i) => (
                <text key={i} x={-80 + i * 90} y={-460 - ((f * 2 + i * 40) % 120)} fontFamily="Inter Display" fontWeight={900} fontSize={70} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke" opacity={1 - ((f * 2 + i * 40) % 120) / 120}>
                  ♪
                </text>
              ))}
            </g>
            <g opacity={b} transform={`translate(1000 ${760 + (1 - b) * 300})`}>
              <Slushie x={0} y={0} s={1.2} />
              <Slushie x={220} y={20} s={1.0} color="#3a8bff" />
            </g>
            <g opacity={d} transform={`translate(1540 ${880 + (1 - d) * 300})`}>
              <Person who="barista" x={-90} y={0} s={0.5} expr="happy" />
              <Person who="leo" x={90} y={0} s={0.5} expr="happy" />
              <Txt text="NO MASKS" x={0} y={-500} at={c("masks") + 6} size={64} color="#fff" />
            </g>
            <Txt text="OLD SONGS" x={420} y={180} at={8} size={70} color="#fff" />
            <Txt text="$2 SLUSHIES" x={1060} y={180} at={c("slushies") + 2} size={70} color="#fff" />
          </g>
          <g opacity={sunset}>
            <circle cx={960} cy={760} r={220} fill="#ffd23f" opacity={0.9} />
            <rect x={0} y={760} width={1920} height={320} fill="#4a2a5a" />
            <Kid x={960} y={1020} s={0.7} age="kid" outfit="sunshine" expr="soft" look={[0, -0.4]} />
            <Txt text="KIND OF LIKES IT HERE" x={960} y={200} at={c("likes") + 10} size={84} color="#fff" />
          </g>
        </svg>
      </SceneIn>
      <Grade vig={0.45} warm={0.4} />
      <Sfx name="radio-click" at={4} vol={0.3} />
      <Sfx name="ep08/slurp" at={c("slushies") + 10} vol={0.3} />
      <Sfx name="ep08/birds" at={c("likes")} vol={0.2} />
    </AbsoluteFill>
  );
};

/** 38 — Night. You go to sleep. */
export const S38Night: React.FC = () => {
  const { f, c } = useScene8("night");
  const fade = ramp(f, c("ship") - 30, c("ship") - 2);
  return (
    <AbsoluteFill>
      <SceneIn d={10} from="fade">
        <Cam keys={[[0, 1.0, 960, 540], [c("ship"), 1.35, 1250, 520]]}>
          <Bedroom night={1} lamp={false} />
          <g transform="translate(1520 640) rotate(-90)">
            <Kid x={0} y={0} s={0.62} age="kid" outfit="sunshine" eyesShut expr="soft" />
          </g>
          <path d="M 1100 620 H 1850 Q 1870 620 1870 640 V 760 H 1100 Z" fill="#4f7fbf" {...O} />
          <Zzz x={1240} y={380} s={1.1} />
        </Cam>
      </SceneIn>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
      <Grade vig={0.7} />
      <Sfx name="ep08/crickets" at={0} vol={0.25} dur={c("ship")} />
    </AbsoluteFill>
  );
};

export { Bedroom, shake };

import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { INK, Kid } from "../demo/Kid";
import { Person } from "../characters/Person";
import { Cam, EASE, OUT, kf } from "../ep05/motion";
import { Say } from "../ep05/kit5";
import { FlipCal, PovArm } from "../ep08/kit8";
import { useT } from "../full/time";
import { BRICK, Drop, GOLD, Label, PAPER, TEAL, Toon, drop, loopX } from "../style2/fastkit";
import { CUE, type CueName } from "./cues";
import {
  Car85,
  ColaCan,
  Diner,
  Goose,
  Mug,
  MotelRoom,
  Newspaper,
  Note,
  Payphone,
  Phone,
  RadioStudio,
  ScrList,
  ScrMap,
  ScrPhotos,
  SectionCard,
  Shot,
  Sonar,
  StatusBar,
  Stool,
  Street85,
  ramp,
  rnd,
  useScene9,
} from "./kit9";

const ME = { age: "adult" as const, outfit: "hoodie" as const };

/** Phone held up in POV against a dimmed background. */
const PovPhone: React.FC<{ children: React.ReactNode; bg?: React.ReactNode; s?: number; x?: number; y?: number; rot?: number }> = ({ children, bg, s = 0.8, x = 960, y = 560, rot = -3 }) => (
  <>
    {bg}
    <rect x={-200} y={-200} width={2400} height={1500} fill="#000" opacity={0.35} />
    <Toon>
      <PovArm kind="kid" side={1} hand={[x + 120, y + 290]} rot={10} />
      <Phone x={x} y={y} s={s} rot={rot}>
        {children}
      </Phone>
    </Toon>
  </>
);

// 23 · what's on this thing: 4,312 photos, 212 songs, offline map, notes
export const S23Memory: React.FC = () => {
  const { f, c } = useScene9("what");
  const n = Math.round(interpolate(f, [c("photos"), c("photos") + 40], [0, 4312], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const items: [string, string, CueName][] = [
    ["4,312", "PHOTOS", "photos"],
    ["212", "SONGS", "photos"],
    ["1", "OFFLINE MAP", "map1"],
    ["∞", "GROCERY LISTS", "notes"],
  ];
  return (
    <Shot era="none" bg="#e9dfc8" over={<Label text="WHAT'S ON THIS THING?" x={960} y={120} at={2} size={64} band={GOLD} />}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#e9dfc8" />
      <Toon>
        <Phone x={520} y={600} s={0.7} rot={-4} screen="#fbfbfb">
          <ScrPhotos n={n} scroll={f * 2} />
        </Phone>
      </Toon>
      {items.map(([big, lab, k], i) => {
        const a = c(k) + (i === 1 ? 24 : 0);
        if (f < a) return null;
        return (
          <Drop key={lab} x={1300} y={300 + i * 190} at={a}>
            <rect x={-330} y={-70} width={660} height={140} rx={14} fill={INK} transform="translate(9 10)" />
            <rect x={-330} y={-70} width={660} height={140} rx={14} fill={PAPER} stroke={INK} strokeWidth={8} />
            <text x={-290} y={28} fontFamily="Inter Display" fontWeight={900} fontSize={78} fill={BRICK}>{big}</text>
            <text x={290} y={24} textAnchor="end" fontFamily="Inter Display" fontWeight={900} fontSize={56} fill={INK}>{lab}</text>
          </Drop>
        );
      })}
    </Shot>
  );
};

// 24 · and one screenshot: "Weird things that happened in 1985" (last week, as a joke) — battery 22%
export const S24Screenshot: React.FC = () => {
  const { f, c } = useScene9("screenshot");
  const memory = f >= c("meme") && f < c("read");
  return (
    <Shot
      era={memory ? "26" : "85"}
      bg="#1a1410"
      over={
        <>
          <Label text="…AND ONE SCREENSHOT" x={1440} y={160} at={4} out={c("meme") - 4} size={58} band={GOLD} />
          {memory && <Label text="LAST WEEK · AS A JOKE" x={1440} y={160} at={c("meme")} size={56} band={TEAL} sub="2026" />}
          {f >= c("read") && <Label text="NOW YOU READ IT." x={1440} y={160} at={c("read")} size={60} />}
        </>
      }
    >
      <Cam keys={[[0, 1.0, 960, 560], [c("read"), 1.1, 900, 560], [c("coke") - 2, 1.25, 860, 520]]}>
        {memory ? (
          <>
            <rect x={-200} y={-200} width={2400} height={1500} fill="#3a4a6a" />
            <Toon>
              <Phone x={880} y={560} s={0.82} rot={-3} screen="#fff8e6">
                <ScrList pct={64} />
              </Phone>
            </Toon>
            <text x={1400} y={700} fontFamily="Inter Display" fontWeight={900} fontSize={90} fill="#fff">😂 lol</text>
          </>
        ) : (
          <PovPhone x={880} bg={<Street85 />}>
            <ScrList pct={f >= c("read") ? 22 : 23} />
          </PovPhone>
        )}
      </Cam>
    </Shot>
  );
};

// 25 · line one: New Coke. The date on that line… is tomorrow.
export const S25Coke: React.FC = () => {
  const { f, c } = useScene9("coke");
  const t = c("tomorrow");
  return (
    <Shot
      era="none"
      bg="#c8202a"
      over={
        <>
          <Label text={'"NEW COKE"'} x={960} y={170} at={8} size={74} band={GOLD} sub="PEOPLE HATE IT" />
          {f >= t && <Label text="TOMORROW." x={1330} y={890} at={t + 14} size={100} fill={PAPER} rot={-4} />}
        </>
      }
    >
      <rect x={-200} y={-200} width={2400} height={1500} fill="#9a1a22" />
      {Array.from({ length: 16 }).map((_, i) => (
        <path key={i} d={`M 960 540 L ${960 + Math.cos(i * 0.4 + f / 90) * 2000} ${540 + Math.sin(i * 0.4 + f / 90) * 2000}`} stroke="#a8222a" strokeWidth={90} />
      ))}
      <Drop x={560} y={620} at={6}>
        <Toon>
          <ColaCan x={0} y={0} s={1.25} kind="new" rot={-6} />
        </Toon>
      </Drop>
      {f >= t && (
        <Drop x={1330} y={520} at={t}>
          <Toon>
            <FlipCal x={0} y={0} s={0.85} month="APRIL" year="1985" day="23" red />
          </Toon>
        </Drop>
      )}
    </Shot>
  );
};

// 26 · TEST ONE: MONEY
export const S26Test1: React.FC = () => {
  const { f } = useScene9("test1");
  return (
    <Shot era="none" bg={GOLD}>
      <SectionCard n="TEST 1" title="MONEY" f={f} />
    </Shot>
  );
};

/** Diner with you + trucker at the counter (bet scenes). */
const BetDiner: React.FC<{ f: number; kid?: "neutral" | "happy" | "curious" | "surprised"; trucker?: "neutral" | "happy" | "curious" | "surprised" | "squeeze"; tv?: React.ReactNode; shakeHands?: boolean; laugh?: boolean }> = ({ f, kid = "neutral", trucker = "curious", tv, shakeHands, laugh }) => (
  <>
    <Diner tv={tv} />
    <Toon>
      <Person who="waitress" x={300} y={760} s={0.72} expr="neutral" look={[1, 0]} />
      <Stool x={760} />
      <Stool x={1160} />
      <Kid x={760} y={980} s={0.78} {...ME} pose="sit" turn={0.3} expr={kid} look={[0.9, -0.1]} rightHand={shakeHands ? [250, -520] : [200, -470]} leftHand={[150, -460]} />
      <g transform={laugh ? `translate(0 ${Math.abs(Math.sin(f / 2.5)) * -12})` : undefined}>
        <Person who="trucker" x={1160} y={980} s={0.8} pose="sit" flip turn={0.3} expr={trucker} look={[-0.9, 0]} leftHand={shakeHands ? [-230, -520] : [-150, -420]} rightHand={[-170, -360]} />
      </g>
      <Mug x={1000} y={548} s={0.9} />
    </Toon>
  </>
);

// 27 · the bet: no money, one idea. Lose = dishes for a week. Win = $20. Coke changes tomorrow.
export const S27Bet: React.FC = () => {
  const { f, c } = useScene9("bet");
  const lose = c("lose");
  const win = c("win");
  const says = c("says");
  return (
    <Shot
      over={
        <>
          <Label text={"NO MONEY.\nONE IDEA."} x={960} y={200} at={6} out={lose - 4} size={58} />
          {f >= lose && f < win && <Label text="LOSE: DISHES × 7 DAYS" x={960} y={190} at={lose} size={52} band={BRICK} />}
          {f >= win && f < says && <Label text="WIN: $20" x={960} y={190} at={win} size={70} band={GOLD} />}
          {f >= says && <Say text={"COKE CHANGES\nTOMORROW."} x={560} y={250} at={says} size={56} tail={[760, 520]} />}
        </>
      }
    >
      <Cam keys={[[0, 1.1, 960, 520], [lose, 1.2, 960, 520], [says, 1.35, 900, 480]]}>
        <BetDiner f={f} kid={f > says ? "happy" : "neutral"} trucker="curious" shakeHands={f > win && f < says} />
        {f >= lose && f < win && (
          <g>
            {Array.from({ length: 7 }).map((_, i) => (
              <ellipse key={i} cx={1560} cy={520 - i * 26 * ramp(f, lose + i * 2, lose + i * 2 + 6)} rx={110} ry={22} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
            ))}
          </g>
        )}
        {f >= win && f < says && (
          <Toon>
            <Note x={960} y={360} s={0.45} kind="1985" rot={-6} />
          </Toon>
        )}
      </Cam>
    </Shot>
  );
};

// 28 · he laughs so hard he coughs: "Kid, Coke's been the same for a hundred years."
export const S28Laughs: React.FC = () => {
  const { f, c } = useScene9("laughs");
  return (
    <Shot over={<Say text={"KID, COKE'S BEEN THE SAME\nFOR A HUNDRED YEARS."} x={760} y={220} at={40} size={52} tail={[1100, 440]} />}>
      <Cam keys={[[0, 1.6, 1160, 560], [c("tv"), 1.7, 1160, 550]]}>
        <BetDiner f={f} kid="neutral" trucker={f % 24 < 12 ? "happy" : "squeeze"} laugh />
        {f < 60 && <text x={1300} y={300 - (f % 30) * 3} fontFamily="Inter Display" fontWeight={900} fontSize={80} fill={INK} opacity={1 - (f % 30) / 30}>HA!</text>}
      </Cam>
    </Shot>
  );
};

/** TV news contents (local box 300×190 centred). */
const TvNews: React.FC<{ text: string; color?: string }> = ({ text, color = "#c8202a" }) => (
  <g>
    <rect x={-150} y={-95} width={300} height={190} fill="#2a3a5a" />
    <rect x={-150} y={30} width={300} height={50} fill={color} />
    <text x={0} y={66} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={34} fill="#fff">{text}</text>
    <g transform="translate(-50 30) scale(0.25)">
      <ColaCan x={0} y={-200} kind="new" />
    </g>
  </g>
);

// 29 · next morning: it's on every TV in the diner
export const S29Tv: React.FC = () => {
  const { f } = useScene9("tv");
  return (
    <Shot over={<Label text="THE NEXT MORNING" x={960} y={160} at={2} size={58} band={TEAL} sub="APRIL 23, 1985" />}>
      <Cam keys={[[0, 1.9, 1640, 300], [40, 1.9, 1640, 300], [70, 1.15, 1150, 600]]}>
        <BetDiner f={f} kid="happy" trucker="surprised" tv={<TvNews text="NEW COKE!" />} />
      </Cam>
    </Shot>
  );
};

// 30 · $20: your first real money — a week of breakfasts, and a motel room
export const S30Twenty: React.FC = () => {
  const { f, c } = useScene9("twenty");
  const m = c("motel");
  return (
    <Shot
      era={f >= m ? "night" : "85"}
      over={
        <>
          <Label text="$20 · YOUR FIRST REAL MONEY" x={960} y={150} at={2} out={m - 4} size={58} band={GOLD} />
          {f >= m && <Label text="+ A MOTEL ROOM" x={1300} y={880} at={m + 2} size={64} band={TEAL} />}
        </>
      }
    >
      {f < m ? (
        <Cam keys={[[0, 1, 960, 560]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#e9dfc8" />
          <Drop x={960} y={600} at={4}>
            <Toon>
              <Note x={0} y={0} s={1.1} kind="1985" rot={-4} />
            </Toon>
          </Drop>
          {Array.from({ length: 7 }).map((_, i) =>
            f > 40 + i * 10 ? (
              <g key={i} transform={`translate(${280 + i * 230} 930)`}>
                <ellipse cx={0} cy={0} rx={90} ry={26} fill="#fff" stroke={INK} strokeWidth={5} />
                <circle cx={-20} cy={-14} r={26} fill="#ffd23f" stroke={INK} strokeWidth={4} />
                <rect x={10} y={-26} width={50} height={20} rx={6} fill="#b8452f" stroke={INK} strokeWidth={4} />
              </g>
            ) : null,
          )}
        </Cam>
      ) : (
        <Cam keys={[[m, 1.15, 960, 520], [m + 40, 1.05, 960, 540]]}>
          <MotelRoom />
        </Cam>
      )}
    </Shot>
  );
};

// 31 · double or nothing — 79 days later: Classic is back
export const S31Classic: React.FC = () => {
  const { f, c } = useScene9("double");
  const cl = c("classic");
  const days = Math.min(79, Math.max(0, Math.round(interpolate(f, [cl, cl + 50], [0, 79]))));
  return (
    <Shot
      era={f >= cl ? "none" : "85"}
      bg="#9a1a22"
      over={
        <>
          {f < cl && <Label text="DOUBLE OR NOTHING" x={960} y={170} at={4} size={74} band={BRICK} />}
          {f < cl && <Say text={"THE OLD ONE COMES BACK\nBEFORE SUMMER ENDS."} x={600} y={420} at={30} size={46} tail={[760, 560]} />}
          {f >= cl && <Label text={`${days} DAYS LATER`} x={960} y={150} at={cl} size={74} band={GOLD} />}
          {f >= cl + 56 && <Label text="CLASSIC IS BACK." x={1380} y={900} at={cl + 56} size={66} />}
        </>
      }
    >
      {f < cl ? (
        <Cam keys={[[0, 1.3, 960, 480]]}>
          <BetDiner f={f} kid="happy" trucker="curious" shakeHands={f > 30} />
        </Cam>
      ) : (
        <Cam keys={[[cl, 1, 960, 560]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#9a1a22" />
          <Toon>
            <FlipCal x={720} y={620} s={0.85} month={days < 40 ? "MAY" : days < 70 ? "JUNE" : "JULY"} year="1985" day={days < 79 ? `${((days * 7) % 28) + 1}` : "11"} />
          </Toon>
          {f >= cl + 50 && (
            <Drop x={1380} y={580} at={cl + 50}>
              <Toon>
                <ColaCan x={-120} y={0} s={1.0} kind="classic" rot={-6} />
                <ColaCan x={130} y={20} s={0.9} kind="classic" rot={8} />
              </Toon>
            </Drop>
          )}
        </Cam>
      )}
    </Shot>
  );
};

// 32 · the trucker pays — asks for lottery numbers — your phone knows memes
export const S32Lottery: React.FC = () => {
  const { f, c } = useScene9("lottery");
  const mm = c("memes");
  return (
    <Shot
      over={
        <>
          <Label text="+$20 · CASH: $40" x={960} y={160} at={4} out={50} size={56} band={GOLD} />
          <Say text={"…GOT ANY\nLOTTERY NUMBERS?"} x={1350} y={230} at={50} out={mm - 30} size={52} tail={[1220, 420]} />
          {f >= mm - 26 && <Label text="IT KNOWS MEMES." x={1380} y={200} at={mm - 20} size={64} band={TEAL} />}
        </>
      }
    >
      <Cam keys={[[0, 1.25, 1000, 480], [mm - 30, 1.25, 1000, 480], [mm - 26, 1.7, 820, 440]]}>
        <BetDiner f={f} kid={f > mm - 30 ? "happy" : "neutral"} trucker={f > 50 ? "happy" : "neutral"} shakeHands={f < 40} />
        {f >= mm - 26 && (
          <Toon>
            <Phone x={880} y={500} s={0.2} rot={-8} screen="#fff">
              <rect x={-150} y={-260} width={300} height={300} fill="#e9c47a" />
              <text x={0} y={-80} textAnchor="middle" fontSize={140}>🐸</text>
              <text x={0} y={120} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={38} fill={INK}>when the</text>
              <text x={0} y={166} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={38} fill={INK}>wifi dies</text>
              <StatusBar pct={22} />
            </Phone>
          </Toon>
        )}
      </Cam>
    </Shot>
  );
};

// 33 · TEST TWO: THE MAP
export const S33Test2: React.FC = () => {
  const { f } = useScene9("test2");
  return (
    <Shot era="none" bg={TEAL}>
      <SectionCard n="TEST 2" title="THE MAP" f={f} color="#7fd1b9" />
    </Shot>
  );
};

/** Ground truth 1985 landscapes (world). */
const Cornfield: React.FC = () => (
  <g>
    <rect x={-200} y={-200} width={2400} height={900} fill="#9fd3ec" />
    <rect x={-200} y={600} width={2400} height={800} fill="#c8a85a" />
    {Array.from({ length: 60 }).map((_, i) => (
      <g key={i} transform={`translate(${(i % 15) * 140 - 40} ${620 + Math.floor(i / 15) * 120})`}>
        <path d="M 0 0 V -160" stroke="#5f8a3a" strokeWidth={10} />
        <ellipse cx={14} cy={-120} rx={14} ry={40} fill="#f2c84a" stroke={INK} strokeWidth={3} />
      </g>
    ))}
  </g>
);
const Swamp: React.FC = () => (
  <g>
    <rect x={-200} y={-200} width={2400} height={900} fill="#b8d8d0" />
    <rect x={-200} y={600} width={2400} height={800} fill="#6a8a5a" />
    <ellipse cx={960} cy={820} rx={700} ry={140} fill="#4a7a7a" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 18 }).map((_, i) => (
      <path key={i} d={`M ${200 + i * 90} 700 q -10 -80 4 -140`} stroke="#3a5a2a" strokeWidth={8} fill="none" />
    ))}
  </g>
);

// 34 · offline map: highway — cornfield; mall — swamp + one very confused goose
export const S34MapSplit: React.FC = () => {
  const { f, c } = useScene9("openMap");
  const hw = c("highway");
  const ml = c("mall");
  const showMall = f >= ml - 4;
  return (
    <Shot
      bg="#1a1410"
      over={
        f >= hw ? (
          <>
            <Label text="ON YOUR SCREEN" x={480} y={980} at={hw} size={50} band={TEAL} />
            <Label text="IN REAL LIFE" x={1440} y={140} at={c("cornfield")} size={50} band={GOLD} />
            {!showMall && <Label text="A CORNFIELD." x={1440} y={930} at={c("cornfield") + 6} size={60} />}
            {showMall && <Label text="A SWAMP." x={1440} y={930} at={ml + 40} size={60} />}
            {f >= c("goose") + 30 && <Label text="(1 CONFUSED GOOSE)" x={1440} y={260} at={c("goose") + 30} size={40} rot={4} />}
          </>
        ) : (
          <Label text="BATTERY: 19%" x={1440} y={200} at={6} size={60} band={GOLD} />
        )
      }
    >
      {f < hw ? (
        <Cam keys={[[0, 1, 960, 560]]}>
          <PovPhone bg={<Street85 />}>
            <ScrMap future dot={1} />
          </PovPhone>
        </Cam>
      ) : (
        <Cam keys={[[hw, 1, 960, 540]]}>
          <svg x={0} y={0} width={960} height={1080} viewBox="0 0 960 1080">
            <rect width={960} height={1080} fill="#e8e6e0" />
            {Array.from({ length: 16 }).map((_, i) => (
              <path key={i} d={`M ${i * 64} 0 V 1080 M 0 ${i * 72} H 960`} stroke="#d4d1c9" strokeWidth={3} />
            ))}
            {!showMall ? (
              <g>
                <path d="M -40 900 C 300 700 600 500 1000 260" stroke="#f7c948" strokeWidth={120} fill="none" />
                <path d="M -40 900 C 300 700 600 500 1000 260" stroke="#fff" strokeWidth={8} strokeDasharray="30 24" fill="none" />
                <rect x={330} y={540} width={230} height={70} rx={10} fill="#2f8f6f" stroke={INK} strokeWidth={5} />
                <text x={445} y={588} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={40} fill="#fff">I-26</text>
              </g>
            ) : (
              <g>
                <rect x={160} y={300} width={640} height={420} rx={24} fill="#c9b6e8" stroke="#8a74b8" strokeWidth={8} />
                <text x={480} y={540} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={110} fill="#4a3a78">MALL</text>
                {Array.from({ length: 12 }).map((_, i) => (
                  <rect key={i} x={170 + (i % 6) * 104} y={760 + Math.floor(i / 6) * 60} width={80} height={40} fill="#bbb" />
                ))}
              </g>
            )}
          </svg>
          <svg x={960} y={0} width={960} height={1080} viewBox="480 0 960 1080">
            {!showMall ? <Cornfield /> : <Swamp />}
            {showMall && f >= c("goose") && (
              <Toon>
                <Goose x={960} y={860} s={1.1} />
              </Toon>
            )}
          </svg>
          <path d="M 960 -10 V 1100" stroke={INK} strokeWidth={14} />
        </Cam>
      )}
    </Shot>
  );
};

// 35 · everything on your phone is a future not built yet — buy the swamp? — $40 and a trucker who thinks you're a wizard
export const S35Future: React.FC = () => {
  const { f, c } = useScene9("future");
  const bs = c("buySwamp");
  const wz = c("wizard");
  const ghost = ramp(f, 10, 50);
  return (
    <Shot
      over={
        <>
          {f < bs && <Label text="A FUTURE NOT BUILT YET" x={960} y={150} at={20} size={62} band={GOLD} />}
          {f >= bs && f < wz && <Label text="BUY THE SWAMP?" x={960} y={150} at={bs} size={74} band={TEAL} />}
          {f >= wz && <Label text="YOU HAVE: $40" x={960} y={160} at={wz} size={62} band={BRICK} />}
          {f >= wz + 40 && <Label text="+ 1 TRUCKER WHO THINKS YOU'RE A WIZARD" x={1100} y={940} at={wz + 40} size={44} />}
        </>
      }
    >
      {f < wz ? (
        <Cam keys={[[0, 1, 960, 560], [bs, 1.1, 960, 600]]}>
          <Swamp />
          {/* ghost future */}
          <g opacity={ghost * 0.7}>
            <rect x={600} y={420} width={720} height={340} rx={24} fill="#c9b6e8" stroke="#8a74b8" strokeWidth={8} strokeDasharray="20 14" />
            <text x={960} y={630} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={100} fill="#4a3a78">MALL · 1998</text>
          </g>
          <Toon>
            <Goose x={1500} y={900} s={0.9} flip />
            <Kid x={420} y={1010} s={0.8} {...ME} expr="curious" look={[1, -0.3]} rightHand={[150, -560]} />
            <Phone x={540} y={560} s={0.14} rot={-10} glow={0.6}>
              <ScrMap future />
            </Phone>
          </Toon>
        </Cam>
      ) : (
        <Cam keys={[[wz, 1.2, 960, 500]]}>
          <Diner />
          <Toon>
            <Kid x={720} y={1000} s={0.8} {...ME} expr="neutral" look={[0.6, 0]} rightHand={[170, -480]} />
            <Note x={850} y={600} s={0.22} kind="1985" rot={-10} />
            <Note x={880} y={620} s={0.22} kind="1985" rot={6} />
            <Person who="trucker" x={1250} y={1000} s={0.82} flip expr="surprised" look={[-1, 0]} />
          </Toon>
          {f >= wz + 40 &&
            Array.from({ length: 10 }).map((_, i) => (
              <text key={i} x={1180 + Math.cos(i + f / 10) * 180} y={360 + Math.sin(i * 2 + f / 10) * 120} fontSize={44} fill={GOLD} stroke={INK} strokeWidth={3} paintOrder="stroke">
                ✦
              </text>
            ))}
        </Cam>
      )}
    </Shot>
  );
};

// 36 · TEST THREE: FAME
export const S36Test3: React.FC = () => {
  const { f } = useScene9("test3");
  return (
    <Shot era="none" bg={BRICK}>
      <SectionCard n="TEST 3" title="FAME" f={f} color="#e8775a" />
    </Shot>
  );
};

// 37 · radio show "crazy predictions" — payphone call (no battery, from memory) — "someone finds the Titanic"
export const S37Radio: React.FC = () => {
  const { f, c } = useScene9("radioShow");
  const pp = c("payphone");
  const ti = c("titanic");
  return (
    <Shot
      over={
        <>
          {f < pp && <Label text={'"CRAZY PREDICTIONS"'} x={960} y={160} at={6} size={60} band={GOLD} sub="CALL-IN SHOW · KRZY 98.5" />}
          {f >= pp && f < ti && <Label text="0% BATTERY NEEDED" x={1380} y={170} at={pp + 30} size={54} band={TEAL} />}
          {f >= ti && <Say text={'"ON SEPTEMBER 1ST,\nSOMEONE FINDS THE TITANIC."'} x={1200} y={230} at={ti} size={48} tail={[900, 420]} />}
        </>
      }
    >
      {f < pp ? (
        <Cam keys={[[0, 1.1, 960, 520], [pp, 1.2, 1000, 500]]}>
          <RadioStudio />
          <Toon>
            <Person who="host" x={860} y={1000} s={0.85} expr="happy" look={[0.6, -0.2]} talk={f % 20 < 12} />
            <path d="M 1100 600 L 1000 430" stroke={INK} strokeWidth={14} />
            <rect x={960} y={380} width={70} height={110} rx={30} fill="#3a3d45" stroke={INK} strokeWidth={6} />
          </Toon>
        </Cam>
      ) : (
        <Cam keys={[[pp, 1.05, 960, 540], [ti, 1.35, 900, 460]]}>
          <Street85 night />
          <Toon>
            <Payphone x={1000} y={980} s={1.0} />
            <Kid x={760} y={990} s={0.85} {...ME} turn={0.4} expr={f > ti ? "happy" : "curious"} look={[0.8, -0.2]} rightHand={[220, -640]} talk={f > ti && f % 16 < 9} />
          </Toon>
        </Cam>
      )}
    </Shot>
  );
};

/** Laughing crowd row. */
const Crowd: React.FC<{ f: number; laugh: boolean; silent?: boolean }> = ({ f, laugh, silent }) => {
  const who = ["barista", "patel", "nurse", "traveller", "trucker", "waitress", "leo", "elena"] as const;
  return (
    <Toon>
      {who.map((w, i) => (
        <g key={w} transform={laugh ? `translate(0 ${Math.abs(Math.sin(f / 3 + i)) * -14})` : undefined}>
          <Person who={w} x={180 + i * 225} y={1040} s={0.62} flip={i % 2 === 1} expr={silent ? "surprised" : laugh ? (Math.floor(f / 8 + i) % 2 ? "happy" : "squeeze") : "neutral"} look={[0, -0.2]} />
        </g>
      ))}
    </Toon>
  );
};

// 38 · the host laughs, the whole town laughs — 70+ years nobody could find it
export const S38TownLaughs: React.FC = () => {
  const { f, c } = useScene9("townLaughs");
  const sv = c("seventy");
  return (
    <Shot
      era={f >= sv ? "none" : "85"}
      over={
        <>
          {f < sv && <Label text="HA HA HA!" x={960} y={170} at={4} size={90} band={GOLD} rot={-3} />}
          {f >= sv && <Label text="LOST FOR 73 YEARS" x={960} y={160} at={sv + 4} size={66} band={TEAL} sub="SANK: 1912" />}
        </>
      }
    >
      {f < sv ? (
        <Cam keys={[[0, 1.05, 960, 520]]}>
          <Street85 />
          <Crowd f={f} laugh />
        </Cam>
      ) : (
        <Cam keys={[[sv, 1, 960, 560]]}>
          <Sonar found={0} />
        </Cam>
      )}
    </Shot>
  );
};

// 39 · September 1st, 1985: they find the Titanic
export const S39Found: React.FC = () => {
  const { f } = useScene9("found");
  return (
    <Shot era="none" bg="#06231f" over={<Label text="SEPT 1, 1985 · FOUND." x={960} y={160} at={30} size={74} band={GOLD} />}>
      <Cam keys={[[0, 1, 960, 560], [120, 1.15, 1040, 600]]} shakeAt={[30]}>
        <Sonar found={ramp(f, 18, 40)} />
      </Cam>
    </Shot>
  );
};

// 40 · nobody is laughing now — the newspaper calls you THE DINER PROPHET
export const S40Prophet: React.FC = () => {
  const { f, c } = useScene9("notLaughing");
  const pr = c("prophet");
  return (
    <Shot
      over={<>{f < pr && <Label text="NOBODY IS LAUGHING NOW." x={960} y={170} at={4} size={66} />}</>}
    >
      {f < pr ? (
        <Cam keys={[[0, 1.05, 960, 520]]}>
          <Street85 />
          <Crowd f={f} laugh={false} silent />
        </Cam>
      ) : (
        <Cam keys={[[pr, 1.25, 960, 560], [pr + 80, 1.05, 960, 540]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#4a4d57" />
          <Drop x={960} y={560} at={pr}>
            <Toon>
              <Newspaper
                x={0}
                y={0}
                s={1}
                rot={-3}
                headline="THE DINER PROPHET"
                date="TUESDAY, SEPTEMBER 3, 1985"
                photo={<Kid x={0} y={300} s={0.42} {...ME} expr="neutral" look={[0, 0]} />}
              />
            </Toon>
          </Drop>
        </Cam>
      )}
    </Shot>
  );
};

export const SCENES_B: [string, CueName, React.FC][] = [
  ["23 What's on the phone", "what", S23Memory],
  ["24 The screenshot", "screenshot", S24Screenshot],
  ["25 New Coke: tomorrow", "coke", S25Coke],
  ["26 TEST 1 card", "test1", S26Test1],
  ["27 The bet", "bet", S27Bet],
  ["28 Trucker laughs", "laughs", S28Laughs],
  ["29 Next morning TV", "tv", S29Tv],
  ["30 $20 + motel", "twenty", S30Twenty],
  ["31 Double: Classic back", "double", S31Classic],
  ["32 Lottery / memes", "lottery", S32Lottery],
  ["33 TEST 2 card", "test2", S33Test2],
  ["34 Map vs real", "openMap", S34MapSplit],
  ["35 Future / wizard", "future", S35Future],
  ["36 TEST 3 card", "test3", S36Test3],
  ["37 Radio + payphone", "radioShow", S37Radio],
  ["38 Town laughs / 73 yrs", "townLaughs", S38TownLaughs],
  ["39 Titanic found", "found", S39Found],
  ["40 Diner Prophet", "notLaughing", S40Prophet],
];

// ───────────── transitions (overlay layer, hides the cut) ─────────────

type TrKind = "tear" | "whip" | "page" | "flash";
const TRANS: [CueName, TrKind][] = [
  ["cray", "whip"],
  ["title", "flash"],
  ["earlier", "tear"],
  ["bed", "page"],
  ["daylight", "page"],
  ["maps", "whip"],
  ["radio", "whip"],
  ["house", "tear"],
  ["soda", "whip"],
  ["got", "tear"],
  ["battery", "whip"],
  ["rules", "page"],
  ["what", "tear"],
  ["coke", "whip"],
  ["test1", "page"],
  ["bet", "tear"],
  ["twenty", "whip"],
  ["double", "page"],
  ["test2", "page"],
  ["openMap", "tear"],
  ["future", "whip"],
  ["test3", "page"],
  ["radioShow", "tear"],
  ["found", "flash"],
  ["notLaughing", "whip"],
  ["personal", "page"],
  ["across", "tear"],
  ["lemonade", "whip"],
  ["motelNight", "page"],
  ["cost", "tear"],
  ["california", "whip"],
  ["offer", "tear"],
  ["lastTime", "page"],
  ["fourDay", "tear"],
  ["morning", "page"],
  ["deadPhone", "whip"],
  ["buzz", "tear"],
  ["question", "page"],
];

const jag = (seed: number, n = 14) => Array.from({ length: n + 1 }).map((_, i) => [i / n, (rnd(i + seed) - 0.5) * 70] as const);

const TrOverlay: React.FC<{ kind: TrKind; t: number; seed: number }> = ({ kind, t, seed }) => {
  // t: -1..1 around the cut (0 = cut). Cover grows until 0, then reveals.
  if (kind === "flash") {
    const o = Math.max(0, 1 - Math.abs(t) * 1.4);
    return <AbsoluteFill style={{ background: "#fff8e6", opacity: o }} />;
  }
  if (kind === "whip") {
    const o = Math.max(0, 1 - Math.abs(t) * 1.2);
    return (
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {Array.from({ length: 22 }).map((_, i) => (
          <rect key={i} x={-400 + t * 1600 + rnd(i + seed) * 800} y={i * 50} width={900 + rnd(i) * 900} height={36} fill={i % 3 ? "#fbf1dc" : "#e0c8a0"} opacity={o * 0.95} />
        ))}
        <rect width={1920} height={1080} fill="#fbf1dc" opacity={Math.max(0, 1 - Math.abs(t) * 3)} />
      </svg>
    );
  }
  if (kind === "page") {
    // a cream page sweeps diagonally across
    const x = interpolate(t, [-1, 1], [2600, -2600]);
    return (
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={`translate(${x} 0) skewX(-18)`}>
          <rect x={-1300} y={-100} width={2600} height={1300} fill={PAPER} stroke={INK} strokeWidth={10} />
          <rect x={1260} y={-100} width={70} height={1300} fill="rgba(0,0,0,0.18)" />
          {Array.from({ length: 9 }).map((_, i) => (
            <rect key={i} x={-1100} y={80 + i * 110} width={1800 - (i % 3) * 300} height={20} rx={8} fill="#e6d8b8" />
          ))}
        </g>
      </svg>
    );
  }
  // tear: a torn paper sheet slides up over the shot, then rips away upward
  const cover = t < 0 ? interpolate(t, [-1, 0], [1200, 0]) : interpolate(t, [0, 1], [0, -1200]);
  const pts = jag(seed);
  const top = pts.map(([u, d]) => `${u * 1920},${d - 40}`).join(" L ");
  const bot = pts
    .slice()
    .reverse()
    .map(([u, d]) => `${u * 1920},${1120 + d}`)
    .join(" L ");
  const topIn = pts.map(([u, d]) => `${u * 1920},${d - 22}`).join(" L ");
  const botIn = pts
    .slice()
    .reverse()
    .map(([u, d]) => `${u * 1920},${1102 + d}`)
    .join(" L ");
  return (
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <g transform={`translate(0 ${cover})`}>
        <path d={`M ${top} L ${bot} Z`} fill="#fff" />
        <path d={`M ${topIn} L ${botIn} Z`} fill={PAPER} />
        <rect x={0} y={0} width={1920} height={1080} fill="url(#s2-dots)" opacity={0.07} />
      </g>
    </svg>
  );
};

export const Transitions: React.FC = () => {
  const f = useT();
  const HALF = 7;
  for (let i = 0; i < TRANS.length; i++) {
    const [k, kind] = TRANS[i];
    const t0 = CUE[k];
    if (f >= t0 - HALF && f <= t0 + HALF) {
      return <TrOverlay kind={kind} t={(f - t0) / HALF} seed={i * 7} />;
    }
  }
  return null;
};

export { loopX, kf, OUT, EASE, Car85, Mug, drop };

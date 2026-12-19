import { AbsoluteFill, interpolate } from "remotion";
import { Kid, INK } from "../demo/Kid";
import { Dog } from "../demo/Dog";
import { Person } from "../characters/Person";
import { Sfx } from "../full/scene-kit";
import { Act, BACK, C, Cam, EASE, OUT, hop, kf, kp, sp, squash } from "../ep05/motion";
import { Classroom, Kitchen, Panel, Say, SceneIn, SchoolDesk, Student, Txt } from "../ep05/kit5";
import {
  Ants,
  Bedroom,
  BrainCells,
  CardFan,
  DayStamp,
  Germ,
  LampGlow,
  MicroFreeze,
  O,
  Pancake,
  RED,
  Rat,
  Shield,
  Sock,
  Spoon,
  Throb,
  TiredVignette,
  Toaster,
  Toothbrush,
  Wiggle,
  YEL,
  rnd,
  useScene6,
} from "./kit6";

// Act B: pancake → day 3 headache → hallucinations → Randy Gardner → microsleeps → Leo's nights
// → day 9 → brain wash → day 11 shower.

const Over: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
    {children}
  </svg>
);

/** 10 — Day 2, science class: "Pancake." */
export const S10Pancake: React.FC = () => {
  const { f, c } = useScene6("dayTwo");
  const say = f >= c("pancake") - 2;
  const fly = kf(f, [[c("pancake"), 0], [c("pancake") + 30, 1]], OUT);
  const turn = kf(f, [[c("pancake") + 4, 0], [c("pancake") + 14, 1]], BACK);
  const lean = kf(f, [[c("leoLeans") - 4, 0], [c("leoLeans") + 10, 1]], EASE);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn from="right">
        <Cam
          keys={[
            [0, 1.0, 960, 540],
            [c("science"), 1.0, 960, 540],
            [c("openMouth") - 4, 1.35, 1180, 560],
            [c("pancake") + 4, 1.15, 1100, 520],
            [c("nobodyAsked"), 1.05, 960, 520],
            [c("leoLeans"), 1.4, 1280, 560],
          ]}
          shakeAt={[c("pancake")]}
          shakeAmp={7}
        >
          <Classroom board="SCIENCE 🔬" />
          <Act x={360} y={830} sway={0.7}>
            <Person who="okafor" x={0} y={0} s={0.82} turn={0.4} expr={f >= c("pancake") + 6 ? "surprised" : "curious"} talk={f >= c("science") && f < c("openMouth")} rightHand={f >= c("science") && f < c("pancake") ? [260, -460] : [130, -240]} />
          </Act>
          {/* students (backs), turning to stare after "pancake" */}
          {[600, 820, 1500, 1720].map((x, i) => (
            <g key={x} transform={`translate(${x} 980) scale(${1 - 0.1 * turn * (i % 2)} 1)`}>
              <Student x={0} y={0} hair={["#3a2418", "#d8a040", "#14100c", "#8a3a1a"][i]} shirt={["#e5533d", "#4f7fbf", "#9ed39a", "#c9584a"][i]} />
              {turn > 0.5 && (
                <text x={0} y={-290} textAnchor="middle" fontSize={50} opacity={turn}>
                  {i % 2 ? "😐" : "🤨"}
                </text>
              )}
            </g>
          ))}
          <SchoolDesk x={1150} y={720} w={360} />
          <Act x={1150} y={930} sway={0.5}>
            <Kid x={0} y={0} s={0.72} pose="sit" expr={say && f < c("nobodyAsked") ? "surprised" : "neutral"} tired={0.45} talk={say && f < c("pancake") + 18} look={[-1, -0.2]} turn={-0.3} leftHand={[-100, -260]} rightHand={[110, -260]} />
          </Act>
          <Act x={1500 - 90 * lean} y={930} rot={-6 * lean} sway={0.5} seed={2}>
            <Person who="leo" x={0} y={0} s={0.7} pose="sit" flip turn={0.5} expr={f >= c("leoLeans") ? "happy" : "curious"} talk={f >= c("tenBuddy") - 2} look={[1, 0]} />
          </Act>
          {say && (
            <g transform={`translate(${1150 - 500 * fly} ${380 - 160 * Math.sin(fly * Math.PI)}) rotate(${fly * 540})`}>
              <Pancake x={0} y={0} s={0.8 + 0.3 * fly} />
            </g>
          )}
          <Say text={"Pancake."} x={1150} y={300} at={c("pancake") - 2} out={c("nobodyAsked") + 10} size={60} tail={[1150, 420]} />
          <Say text={"Ten dollars, buddy."} x={1440} y={330} at={c("tenBuddy") - 2} size={46} tail={[1420, 450]} />
        </Cam>
        <Over>
          <DayStamp text="DAY 2" x={1600} y={170} at={2} out={c("openMouth")} size={120} color={YEL} />
          <Txt text="NOBODY ASKED ABOUT PANCAKES" x={960} y={980} at={c("nobodyAsked")} out={c("leoLeans") - 4} size={70} color="#fff" />
        </Over>
      </SceneIn>
      <TiredVignette k={0.5} blinkAt={[c("science") + 20]} />
      <Sfx name="chair-scrape" at={6} vol={0.2} />
      <Sfx name="boing" at={c("pancake")} vol={0.4} />
      <Sfx name="whoosh" at={c("pancake") + 2} vol={0.35} />
      <Sfx name="tick" at={c("nobodyAsked")} vol={0.4} />
      <Sfx name="chair-scrape" at={c("leoLeans")} vol={0.3} />
    </AbsoluteFill>
  );
};

/** 11 — Day 3: pounding head, Mom says go to bed, you answer the fridge. */
export const S11Day3: React.FC = () => {
  const { f, c } = useScene6("dayThree");
  const pan = kf(f, [[c("momBehind") - 6, 0], [c("momBehind") + 12, 1]], EASE);
  const kidTurn = f >= c("imFine") - 4 ? 0.7 : -0.5;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn>
        <Cam
          keys={[
            [0, 1.1, 960, 540],
            [c("pounding"), 1.45, 820, 380],
            [c("momTouch") - 4, 1.15, 760, 520],
            [c("imFine") - 2, 1.2, 1000, 520],
            [c("fridge"), 1.35, 1260, 480],
            [c("momBehind") - 6, 1.35, 1260, 480],
            [c("momBehind") + 12, 1.0, 960, 540],
          ]}
        >
          <Kitchen clock="7:42" />
          {/* fridge on the right */}
          <g transform="translate(1520 820)">
            <rect x={-170} y={-700} width={340} height={700} rx={24} fill="#eef2f6" {...O} />
            <path d="M -170 -440 H 170" stroke={INK} strokeWidth={6} />
            <rect x={120} y={-640} width={16} height={150} rx={8} fill="#aeb7c2" {...O} strokeWidth={4} />
            <rect x={120} y={-400} width={16} height={180} rx={8} fill="#aeb7c2" {...O} strokeWidth={4} />
            <circle cx={-60} cy={-560} r={22} fill={RED} {...O} strokeWidth={4} />
            <rect x={-110} y={-330} width={80} height={56} rx={6} fill={YEL} {...O} strokeWidth={4} />
          </g>
          <Act x={900} y={880} sway={1.2} rot={Math.sin(f / 11) * 2}>
            <Kid
              x={0}
              y={0}
              s={0.82}
              expr={f >= c("momTouch") && f < c("imFine") ? "sad" : "neutral"}
              tired={0.6}
              turn={kidTurn}
              look={[kidTurn > 0 ? 1 : -1, -0.2]}
              talk={f >= c("imFine") && f < c("fridge")}
              leftHand={f < c("momTouch") ? [-60, -620] : [-130, -240]}
              rightHand={f < c("momTouch") ? [60, -620] : [130, -240]}
            />
          </Act>
          <Throb x={900} y={420} k={f < c("imFine") ? 1 : 0.5} />
          <Act x={500 - 0 * pan} y={880} sway={0.6} seed={4}>
            <Person
              who="mom"
              x={0}
              y={0}
              s={0.84}
              turn={0.5}
              expr={f >= c("momBehind") ? "surprised" : "sad"}
              talk={f >= c("goBed") && f < c("imFine")}
              rightHand={f >= c("momTouch") && f < c("imFine") ? [330, -560] : [130, -240]}
            />
          </Act>
          <Say text={"You look awful.\nGo to bed."} x={420} y={240} at={c("goBed") - 2} out={c("imFine") - 2} size={48} tail={[480, 360]} />
          <Say text={"I'm fine."} x={1350} y={200} at={c("imFine")} out={c("momBehind") + 30} size={56} tail={[1450, 300]} />
        </Cam>
        <Over>
          <DayStamp text="DAY 3" x={1600} y={170} at={2} out={c("pounding") + 20} size={120} color={YEL} />
          <Txt text="WRONG WAY ←" x={960} y={970} at={c("momBehind")} size={86} color={RED} wob />
        </Over>
      </SceneIn>
      <TiredVignette k={0.6} />
      <Sfx name="heartbeat" at={c("pounding")} vol={0.45} />
      <Sfx name="heartbeat" at={c("pounding") + 28} vol={0.4} />
      <Sfx name="footstep" at={c("momTouch") - 8} vol={0.2} />
      <Sfx name="buzz-wrong" at={c("momBehind")} vol={0.25} />
      <Sfx name="whip" at={c("momBehind") - 4} vol={0.3} />
    </AbsoluteFill>
  );
};

/** 12 — The room wiggles, the carpet crawls, Biscuit says "Go to sleep." */
export const S12Hallucinate: React.FC = () => {
  const { f, c } = useScene6("wiggle");
  const wig = kf(f, [[0, 0], [16, 1], [c("dogsCant") + 20, 0.8], [c("after3") - 4, 0.6]], EASE);
  const ants = kf(f, [[c("carpet") - 4, 0], [c("carpet") + 14, 1]], EASE);
  const talk = f >= c("goSleep") + 6 && f < c("dogsCant") - 6;
  const wink = f >= c("biscuitKnows") && f < c("biscuitKnows") + 14;
  const hue = Math.sin(f / 20) * 25 * wig;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Wiggle k={wig} id="wig12">
        <AbsoluteFill style={{ filter: `hue-rotate(${hue}deg) saturate(${1 + 0.4 * wig})` }}>
          <SceneIn from="fade">
            <Cam
              keys={[
                [0, 1.05, 960, 540],
                [c("carpet"), 1.25, 960, 760],
                [c("biscuitLooks") - 4, 1.2, 760, 620],
                [c("goSleep"), 1.75, 680, 520],
                [c("dogsCant"), 1.15, 860, 560],
                [c("biscuitKnows"), 1.6, 680, 540],
              ]}
              drift={2.2}
            >
              <Bedroom night={0.4} desk lamp={false} />
              {/* carpet with a crawling pattern */}
              <ellipse cx={900} cy={960} rx={700} ry={130} fill="#9a4a6a" {...O} />
              {Array.from({ length: 24 }).map((_, i) => (
                <circle key={i} cx={300 + (i % 8) * 170 + Math.sin(f / 6 + i) * 20 * ants} cy={900 + Math.floor(i / 8) * 50 + Math.cos(f / 5 + i) * 10 * ants} r={14} fill="#d07a9a" />
              ))}
              <Ants y={860} k={ants} n={36} />
              <Act x={1100} y={880} sway={1.4}>
                <Kid x={0} y={0} s={0.82} expr={f >= c("goSleep") + 6 ? "surprised" : "curious"} tired={0.7} turn={-0.4} look={f >= c("biscuitLooks") ? [-1, 0.6] : [0, 0.8]} leftHand={[-130, -240]} rightHand={[130, -240]} />
              </Act>
              <Act x={640} y={900 + hop(f, c("goSleep") + 4, 8, 14)} sway={0.4}>
                <Dog x={0} y={0} s={0.56} expr={talk ? "excited" : "neutral"} look={f >= c("biscuitLooks") ? [1, -0.8] : [0, 0]} headTilt={wink ? 14 : f >= c("dogsCant") ? -8 : 0} wag={0.6} />
              </Act>
              {wink && <path d="M 600 610 q 20 -14 40 0" stroke={INK} strokeWidth={8} fill="none" />}
              <Say text={"Go to sleep."} x={560} y={300} at={c("goSleep") + 4} out={c("dogsCant") - 2} size={58} tail={[620, 470]} />
            </Cam>
          </SceneIn>
        </AbsoluteFill>
      </Wiggle>
      <Over>
        <Txt text="DOGS CAN'T TALK." x={960} y={960} at={c("dogsCant")} size={92} color={YEL} wob />
      </Over>
      <TiredVignette k={0.6} />
      <Sfx name="eerie" at={0} vol={0.35} />
      <Sfx name="fly-buzz" at={c("carpet")} vol={0.2} dur={60} />
      <Sfx name="low-boom" at={c("goSleep") + 4} vol={0.35} />
      <Sfx name="sparkle" at={c("biscuitKnows") + 2} vol={0.25} />
    </AbsoluteFill>
  );
};

/** 13 — Randy Gardner (1964): 11 days; on day 4 he thought he was a football player. Your toaster watches you. */
export const S13Gardner: React.FC = () => {
  const { f, c } = useScene6("after3");
  const paper = sp(f, c("in1964") - 4, 11);
  const spin = kf(f, [[c("in1964") - 6, 360], [c("in1964") + 10, 0]], OUT);
  const days = Math.round(kf(f, [[c("eleven") - 6, 0], [c("eleven") + 20, 11]], EASE));
  const dream = sp(f, c("football") - 4, 11);
  const toastP = f >= c("notFootball") - 4;
  const eyes = kf(f, [[c("toaster"), 0], [c("toaster") + 8, 1]], BACK);
  const look = kf(f, [[c("toaster") + 10, -1], [c("toaster") + 30, 1], [c("toaster") + 50, -1]], EASE);
  return (
    <AbsoluteFill style={{ background: "#14122a" }}>
      {!toastP ? (
        <SceneIn from="zoom">
          <Over>
            <rect width={1920} height={1080} fill="#1d1a30" />
            {/* brain seeing things */}
            {f < c("in1964") && (
              <g>
                {[0, 1, 2, 3, 4].map((i) => (
                  <text key={i} x={400 + i * 280} y={540 + Math.sin(f / 8 + i) * 40} textAnchor="middle" fontSize={110} opacity={interpolate(f, [8 + i * 6, 16 + i * 6], [0, 0.9], C)} style={{ filter: "blur(1px)" }}>
                    {["👻", "🕷️", "👀", "🐍", "🌀"][i]}
                  </text>
                ))}
                <Txt text="SEEING THINGS THAT AREN'T THERE" x={960} y={900} at={10} size={70} color="#fff" />
              </g>
            )}
            {paper > 0.01 && (
              <g transform={`translate(960 520) rotate(${spin}) scale(${paper})`}>
                <rect x={-620} y={-380} width={1240} height={760} fill="#f1ead8" {...O} strokeWidth={8} />
                <text x={0} y={-290} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={70} fill={INK}>
                  THE DAILY NEWS · 1964
                </text>
                <path d="M -580 -250 H 580" stroke={INK} strokeWidth={6} />
                <text x={0} y={-160} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={76} fill={INK}>
                  TEEN, 17, STAYS AWAKE
                </text>
                <text x={0} y={-60} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={120} fill={RED} stroke={INK} strokeWidth={8} paintOrder="stroke">
                  {days} DAYS
                </text>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <path key={i} d={`M -560 ${40 + i * 50} H ${-80 - rnd(i) * 120}`} stroke="#9a927e" strokeWidth={14} strokeLinecap="round" />
                ))}
                {/* thought bubble: day 4, football */}
                <g transform={`translate(300 170) scale(${dream})`}>
                  <circle cx={-140} cy={110} r={14} fill="#fff" {...O} strokeWidth={4} />
                  <circle cx={-110} cy={70} r={22} fill="#fff" {...O} strokeWidth={4} />
                  <ellipse cx={0} cy={-10} rx={230} ry={150} fill="#fff" {...O} />
                  <g transform={`rotate(${Math.sin(f / 6) * 10})`}>
                    <path d="M -120 0 Q 0 -90 120 0 Q 0 90 -120 0 Z" fill="#8a4a24" {...O} />
                    <path d="M -50 0 H 50 M -30 -10 V 10 M -10 -10 V 10 M 10 -10 V 10 M 30 -10 V 10" stroke="#fff" strokeWidth={6} />
                  </g>
                  <text x={0} y={110} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={34} fill={INK}>
                    "I'M A FOOTBALL STAR"
                  </text>
                </g>
              </g>
            )}
            {paper > 0.01 && <Txt text="DAY 4" x={1640} y={140} at={c("dayFour")} size={90} color={YEL} rot={8} />}
          </Over>
        </SceneIn>
      ) : (
        <SceneIn from="right" d={8}>
          <Cam keys={[[c("notFootball") - 4, 1.0, 960, 540], [c("toaster"), 1.25, 900, 540], [c("dayFive"), 1.4, 840, 520]]}>
            <Kitchen clock="11:13" />
            <rect x={-400} y={620} width={2720} height={40} fill="#a0683f" {...O} />
            <Toaster x={760} y={620} s={1} eyes={eyes} look={look} />
            <Act x={1380} y={1020} sway={0.8}>
              <Kid x={0} y={0} s={0.9} expr={f >= c("toaster") + 4 ? "surprised" : "neutral"} tired={0.7} turn={-0.6} look={[-1, 0]} leftHand={[-120, -280]} rightHand={[120, -280]} />
            </Act>
          </Cam>
          <Over>
            <Txt text="THE TOASTER IS WATCHING." x={960} y={980} at={c("toaster") + 6} size={78} color={YEL} wob />
          </Over>
        </SceneIn>
      )}
      <TiredVignette k={0.5} />
      <Sfx name="eerie" at={2} vol={0.25} />
      <Sfx name="whoosh" at={c("in1964") - 6} vol={0.4} />
      <Sfx name="stamp" at={c("in1964") + 8} vol={0.35} />
      <Sfx name="tick" at={c("eleven")} vol={0.3} />
      <Sfx name="crowd-cheer" at={c("football")} vol={0.2} dur={50} />
      <Sfx name="whip" at={c("notFootball") - 4} vol={0.3} />
      <Sfx name="spring" at={c("toaster") + 2} vol={0.4} />
    </AbsoluteFill>
  );
};

/** 14 — Day 5: losing time. Brushing teeth → kitchen holding a sock. Microsleeps steal seconds. */
export const S14Microsleep: React.FC = () => {
  const { f, c } = useScene6("dayFive");
  const inBath = f < c("kitchen") - 4;
  const inKitchen = f >= c("kitchen") - 4 && f < c("microsleep") - 4;
  const brush = Math.sin(f * 1.6) * 30;
  const glitch = f >= c("kitchen") - 6 && f < c("kitchen") + 2;
  const sw = kf(f, [[c("switchOff") - 2, 0], [c("switchOff") + 6, 1]], BACK);
  const thief = kf(f, [[c("stealing") - 6, 0], [c("stealing") + 20, 1]], OUT);
  const bagSecs = Math.round(kf(f, [[c("stealing"), 0], [c("daySeven") - 4, 47]], EASE));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {inBath && (
        <SceneIn from="fade">
          <Cam keys={[[0, 1.0, 960, 540], [c("losingTime"), 1.15, 960, 520], [c("brushing"), 1.35, 1000, 480]]}>
            <rect x={-400} y={-400} width={2720} height={1880} fill="#cfe8e4" />
            {Array.from({ length: 16 }).map((_, i) => (
              <path key={i} d={`M ${-400 + i * 180} -400 V 900`} stroke="rgba(255,255,255,0.6)" strokeWidth={4} />
            ))}
            {Array.from({ length: 8 }).map((_, i) => (
              <path key={i} d={`M -400 ${-400 + i * 180} H 2400`} stroke="rgba(255,255,255,0.6)" strokeWidth={4} />
            ))}
            <rect x={-400} y={820} width={2720} height={600} fill="#9ab8c4" />
            {/* mirror */}
            <rect x={760} y={120} width={400} height={360} rx={30} fill="#bfe3f0" {...O} strokeWidth={10} />
            <path d="M 800 160 L 880 160 L 800 260 Z" fill="#fff" opacity={0.6} />
            <Act x={960} y={1000} sway={0.6}>
              <Kid x={0} y={0} s={0.8} expr="neutral" tired={0.75} look={[0, -0.4]} leftHand={[-130, -240]} rightHand={[30 + brush * 0.3, -560]} holding={<Toothbrush x={30 + brush * 0.3} y={-560} rot={-80} s={0.8} />} />
            </Act>
            {/* sink (in front of the kid) */}
            <path d="M 700 600 H 1220 Q 1220 720 960 720 Q 700 720 700 600 Z" fill="#fff" {...O} />
            <rect x={900} y={720} width={120} height={200} fill="#fff" {...O} />
            {[0, 1, 2].map((i) => (
              <circle key={i} cx={980 + Math.sin(f / 3 + i) * 50} cy={500 - ((f * 2 + i * 20) % 60)} r={10} fill="#fff" stroke="#9fd6f0" strokeWidth={3} />
            ))}
          </Cam>
          <Over>
            <DayStamp text="DAY 5" x={1600} y={170} at={2} out={c("brushing")} size={120} color={YEL} />
            <Txt text="LOSING TIME" x={960} y={970} at={c("losingTime")} out={c("kitchen") - 6} size={96} color={RED} />
          </Over>
        </SceneIn>
      )}
      {inKitchen && (
        <AbsoluteFill>
          <Cam keys={[[c("kitchen") - 4, 1.2, 960, 520], [c("noIdea"), 1.05, 960, 540]]}>
            <Kitchen clock="4:51" />
            <Act x={960} y={1000} sway={0.5}>
              <Kid x={0} y={0} s={0.82} expr={f >= c("sock") ? "surprised" : "neutral"} tired={0.75} look={[0.6, -0.3]} rightHand={[160, -420]} leftHand={[-130, -240]} holding={<Sock x={170} y={-420} s={0.9} rot={-10 + Math.sin(f / 5) * 6} />} />
            </Act>
            {f >= c("sock") && (
              <text x={1180} y={380} fontFamily="Inter Display" fontWeight={900} fontSize={120} fill={YEL} stroke={INK} strokeWidth={14} paintOrder="stroke" transform={`rotate(${Math.sin(f / 4) * 8} 1180 380)`}>
                ?!
              </text>
            )}
          </Cam>
          <Over>
            <Txt text="…HOLDING A SOCK?" x={960} y={970} at={c("sock")} size={86} color="#fff" />
          </Over>
        </AbsoluteFill>
      )}
      {!inBath && !inKitchen && (
        <SceneIn from="zoom">
          <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #2b3a66 0%, #0d1020 75%)" }}>
            <Over>
              {/* the kid, eyes open, brain switched off */}
              <Act x={560} y={1080} sway={0.2}>
                <Kid x={0} y={0} s={1.1} expr="neutral" tired={0.4} look={[0, 0]} blinkSeed={60} />
              </Act>
              <g transform="translate(1300 420)">
                <g transform="scale(0.9)">
                  <path d="M -200 40 C -260 -40 -220 -160 -120 -170 C -100 -240 40 -250 70 -190 C 170 -220 260 -120 210 -40 C 260 40 180 130 90 110 C 40 160 -80 160 -110 110 C -200 130 -250 90 -200 40 Z" fill={sw > 0.5 ? "#7a6a8a" : "#f2a6b8"} {...O} strokeWidth={8} />
                  <path d="M -150 -60 Q -90 -100 -40 -50 Q 0 -100 60 -60 Q 110 -100 160 -50 M -130 40 Q -70 0 -20 40 Q 40 0 100 40" fill="none" stroke={sw > 0.5 ? "#5a4a6a" : "#c9768a"} strokeWidth={8} strokeLinecap="round" />
                </g>
                {/* light switch */}
                <g transform="translate(0 280)">
                  <rect x={-70} y={-90} width={140} height={180} rx={20} fill="#f4f1ea" {...O} />
                  <rect x={-24} y={-56 + 56 * sw} width={48} height={56} rx={10} fill={sw > 0.5 ? RED : "#7cbf6a"} {...O} strokeWidth={5} />
                  <text x={120} y={14} fontFamily="Inter Display" fontWeight={900} fontSize={54} fill={sw > 0.5 ? RED : "#7cbf6a"} stroke={INK} strokeWidth={6} paintOrder="stroke">
                    {sw > 0.5 ? "OFF" : "ON"}
                  </text>
                </g>
                {sw > 0.5 && <text x={160} y={-160} fontFamily="Inter Display" fontWeight={900} fontSize={80} fill="#bfe3ff" stroke={INK} strokeWidth={8} paintOrder="stroke">z z</text>}
              </g>
              {/* thief brain running off with seconds */}
              {thief > 0.01 && (
                <g transform={`translate(${1900 - 700 * thief} ${860 + Math.abs(Math.sin(f / 3)) * -20})`}>
                  <path d="M -60 20 C -80 -20 -60 -70 -20 -70 C 0 -100 60 -90 60 -50 C 90 -40 90 20 50 30 C 30 60 -40 60 -60 20 Z" fill="#f2a6b8" {...O} />
                  <rect x={-50} y={-50} width={100} height={22} fill={INK} />
                  <circle cx={-20} cy={-39} r={6} fill="#fff" />
                  <circle cx={20} cy={-39} r={6} fill="#fff" />
                  <path d="M 50 0 Q 120 -40 140 30" stroke={INK} strokeWidth={6} fill="none" />
                  <circle cx={150} cy={70} r={60} fill="#c9a66a" {...O} />
                  <text x={150} y={84} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={34} fill={INK}>
                    {bagSecs}s
                  </text>
                  <path d="M -30 60 l -20 40 M 30 60 l 20 40" stroke={INK} strokeWidth={10} strokeLinecap="round" transform={`rotate(${Math.sin(f) * 20})`} />
                </g>
              )}
              <Txt text="MICROSLEEP" x={1300} y={110} at={c("microsleep")} size={110} color={YEL} />
              <Txt text="EYES OPEN. BRAIN OFF." x={1300} y={920} at={c("eyesOpen")} out={c("stealing") - 6} size={64} color="#fff" />
            </Over>
          </AbsoluteFill>
        </SceneIn>
      )}
      {glitch && (
        <AbsoluteFill style={{ background: "#000" }}>
          <AbsoluteFill style={{ opacity: 0.6, background: "repeating-linear-gradient(0deg, #fff 0px, #fff 2px, transparent 2px, transparent 7px)", transform: `translateY(${(f * 37) % 40}px)` }} />
        </AbsoluteFill>
      )}
      <TiredVignette k={0.55} />
      <Sfx name="hand-whoosh" at={c("brushing")} vol={0.2} />
      <Sfx name="static" at={c("kitchen") - 6} vol={0.4} dur={10} />
      <Sfx name="buzz-wrong" at={c("sock")} vol={0.2} />
      <Sfx name="whoosh" at={c("microsleep") - 4} vol={0.3} />
      <Sfx name="power-down" at={c("switchOff")} vol={0.4} />
      <Sfx name="footstep" at={c("stealing")} vol={0.2} />
      <Sfx name="footstep" at={c("stealing") + 8} vol={0.2} />
      <Sfx name="footstep" at={c("stealing") + 16} vol={0.2} />
    </AbsoluteFill>
  );
};

/** 15 — Day 7: Leo comes over every night and plays cards. (He casts no shadow.) */
export const S15LeoNights: React.FC = () => {
  const { f, c } = useScene6("daySeven");
  const deal = (f - c("cards")) / 6;
  const sunCycle = (f / 40) % 1;
  const laugh = f >= c("jokes") && f < c("onlyReason");
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn from="fade">
        <Cam keys={[[0, 1.0, 960, 540], [c("endBed"), 1.15, 1300, 560], [c("cards") + 10, 1.3, 1300, 600], [c("only23"), 1.4, 1560, 520], [c("onlyReason"), 1.25, 1280, 560]]}>
          <Bedroom night={1} sun={0} desk lamp />
          {/* window: nights and sunrises flicking past */}
          <rect x={1180} y={120} width={420} height={360} fill={`rgba(255,200,120,${Math.max(0, Math.sin(sunCycle * Math.PI * 2)) * 0.45})`} />
          <LampGlow x={1300} y={560} r={600} o={0.4} />
          <Act x={1080} y={720} sway={0.6}>
            <Kid x={0} y={0} s={0.7} pose="sit" expr={laugh ? "happy" : "soft"} tired={0.6} turn={0.5} look={[1, 0.2]} leftHand={[-60, -300]} rightHand={[100, -330]} holding={<CardFan x={100} y={-340} s={0.7} rot={10} />} />
          </Act>
          {/* Leo: no shadow under him (a hint) */}
          <Act x={1660} y={720} sway={0.6} seed={5}>
            <Person who="leo" x={0} y={0} s={0.7} pose="sit" flip turn={0.5} expr={laugh ? "happy" : "curious"} talk={f >= c("jokes") && f < c("onlyReason") - 6} rightHand={[90, -330]} holding={<CardFan x={90} y={-340} s={0.7} rot={-10} back />} />
          </Act>
          {/* cards flying from the deck */}
          {f >= c("cards") &&
            [0, 1, 2, 3, 4, 5].map((i) => {
              const t = Math.max(0, Math.min(1, deal - i));
              if (t <= 0 || t >= 1) return null;
              const [x, y] = kp(t, [[0, [1360, 560]], [1, [i % 2 ? 1620 : 1120, 440]]], OUT);
              return <rect key={i} x={x - 30} y={y - 42} width={60} height={84} rx={8} fill="#c9584a" {...O} strokeWidth={4} transform={`rotate(${t * 360} ${x} ${y})`} />;
            })}
          <rect x={1320} y={540} width={80} height={36} rx={6} fill="#c9584a" {...O} strokeWidth={4} />
          <Say text={"Only 23 days\nto go, buddy."} x={1640} y={250} at={c("only23") - 2} out={c("onlyReason") + 20} size={44} tail={[1650, 370]} />
          {f >= c("onlyReason") + 6 &&
            [0, 1, 2].map((i) => (
              <text key={i} x={1300 + (i - 1) * 90} y={330 - ((f - c("onlyReason") + i * 12) % 50) * 3} fontSize={56} textAnchor="middle" opacity={1 - ((f - c("onlyReason") + i * 12) % 50) / 50}>
                💛
              </text>
            ))}
        </Cam>
        <Over>
          <DayStamp text="DAY 7" x={1640} y={170} at={2} out={c("endBed") + 10} size={120} color={YEL} />
          <Txt text="EVERY NIGHT" x={420} y={980} at={c("daySeven") + 30} out={c("onlyReason") - 4} size={76} color="#fff" />
        </Over>
      </SceneIn>
      <TiredVignette k={0.45} />
      <Sfx name="paper-slide" at={c("cards")} vol={0.3} />
      <Sfx name="paper-slide" at={c("cards") + 8} vol={0.3} />
      <Sfx name="paper-slide" at={c("cards") + 16} vol={0.3} />
      <Sfx name="class-laugh" at={c("jokes") + 6} vol={0.12} dur={40} />
      <Sfx name="shimmer" at={c("onlyReason") + 4} vol={0.25} />
    </AbsoluteFill>
  );
};

/** 16 — Day 9: shaking hands, every cold in school, no repairs. */
export const S16Day9: React.FC = () => {
  const { f, c } = useScene6("dayNine");
  const shakeX = Math.sin(f * 2.6) * 6;
  const germsIn = kf(f, [[c("colds") - 4, 0], [c("colds") + 20, 1]], OUT);
  const shield = sp(f, c("defences") - 4, 11);
  const crack = kf(f, [[c("repairs"), 0], [c("repairs") + 24, 1]], EASE);
  const fixes = Math.round(kf(f, [[c("repairs") + 4, 0], [c("worse") - 10, 9]], EASE));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn>
        <Cam keys={[[0, 1.0, 960, 540], [c("shakeHands"), 1.6, 960, 520], [c("colds") - 4, 1.0, 960, 540], [c("defences"), 1.0, 960, 540]]}>
          <Classroom board="HEALTH 🦠" />
          <Act x={960} y={1000} sway={0.4}>
            <Kid x={0} y={0} s={0.86} expr={f >= c("colds") ? "sad" : "neutral"} tired={0.8} look={[0, 0.4]} leftHand={[-60 + shakeX, -420]} rightHand={[60 - shakeX, -420]} holding={<rect x={-40 + shakeX * 0.5} y={-470} width={80} height={90} rx={10} fill="#4f7fbf" {...O} strokeWidth={5} />} />
          </Act>
          {f >= c("shakeHands") && f < c("colds") && <Txt text="SHAKY" x={1260} y={430} at={c("shakeHands")} size={72} color="#fff" wob />}
          {germsIn > 0 &&
            Array.from({ length: 7 }).map((_, i) => {
              const a = (i / 7) * Math.PI * 2 + f / 30;
              const r = 900 - 520 * germsIn;
              return <Germ key={i} x={960 + Math.cos(a) * r} y={520 + Math.sin(a) * r * 0.55} s={0.8} color={["#7ccf5a", "#b07ce0", "#e5a03d"][i % 3]} />;
            })}
          {f >= c("colds") + 10 && <text x={1080} y={360} fontSize={90}>🤧</text>}
        </Cam>
        <Over>
          <DayStamp text="DAY 9" x={1640} y={170} at={2} out={c("colds")} size={120} color={YEL} />
          <Panel x={1500} y={600} w={620} h={700} p={shield}>
            <text x={0} y={-270} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={46} fill={INK}>
              SLEEP = REPAIR TIME
            </text>
            <Shield x={0} y={-40} s={1} crack={crack} />
            <text x={0} y={220} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={52} fill={RED} opacity={interpolate(f, [c("repairs"), c("repairs") + 8], [0, 1], C)}>
              {fixes} NIGHTS SKIPPED
            </text>
            <g opacity={interpolate(f, [c("repairs") + 4, c("repairs") + 12], [0, 1], C)}>
              {Array.from({ length: 9 }).map((_, i) => (
                <text key={i} x={-240 + i * 60} y={290} textAnchor="middle" fontSize={40} opacity={i < fixes ? 1 : 0.25}>
                  🔧
                </text>
              ))}
            </g>
          </Panel>
        </Over>
      </SceneIn>
      <TiredVignette k={0.6} />
      <Sfx name="mug-clink" at={c("shakeHands")} vol={0.3} />
      <Sfx name="mug-clink" at={c("shakeHands") + 6} vol={0.25} />
      <Sfx name="fly-buzz" at={c("colds")} vol={0.25} dur={50} />
      <Sfx name="whoosh" at={c("defences") - 4} vol={0.3} />
      <Sfx name="glass-smash" at={c("repairs") + 10} vol={0.18} />
    </AbsoluteFill>
  );
};

/** 17 — While you sleep, your brain washes itself. Seen in mice. Yours hasn't washed in 9 days. */
export const S17BrainWash: React.FC = () => {
  const { f, c } = useScene6("worse");
  const panelIn = sp(f, 2, 11);
  const wash = kf(f, [[c("fluid") - 6, 0], [c("fluid") + 14, 1], [c("notWashed") - 6, 1], [c("notWashed") + 4, 0]], EASE);
  const dirt = kf(f, [[0, 0.7], [c("fluid") + 10, 0.8], [c("mice") - 4, 0], [c("notWashed"), 0], [c("notWashed") + 30, 1]], EASE);
  const gap = kf(f, [[c("washes"), 0], [c("fluid"), 1], [c("notWashed"), 1], [c("notWashed") + 10, 0]], EASE);
  const mouse = sp(f, c("mice") - 4, 10);
  const red = interpolate(f, [c("notWashed"), c("notWashed") + 20], [0, 0.25], C);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #3a2a5a 0%, #0d0a18 80%)" }}>
      <SceneIn from="zoom">
        <Cam keys={[[0, 1.2, 960, 540], [c("washes"), 1.0, 960, 540], [c("mice"), 1.0, 960, 540], [c("notWashed"), 1.15, 960, 540]]} drift={0.6}>
          <g transform={`translate(960 520) scale(${panelIn}) translate(-960 -520)`}>
            <BrainCells x={960} y={520} s={1.05} wash={wash} dirt={dirt} gap={gap} />
          </g>
          {mouse > 0.01 && (
            <g transform={`translate(1580 ${900 + (1 - mouse) * 200})`}>
              <circle r={150} fill="#fff8ea" {...O} strokeWidth={8} />
              <Rat x={-20} y={60} s={0.65} sleepy />
              <text x={0} y={-90} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={30} fill={INK}>
                SEEN IN MICE
              </text>
            </g>
          )}
        </Cam>
        <Over>
          <Txt text="YOUR BRAIN WASHES ITSELF" x={960} y={1000} at={c("washes")} out={c("notWashed") - 6} size={78} color="#7fd8ff" />
          <Txt text="9 DAYS UNWASHED 🤢" x={960} y={1000} at={c("notWashed") + 4} size={88} color={RED} wob />
        </Over>
      </SceneIn>
      <AbsoluteFill style={{ background: `rgba(120,90,10,${red})`, mixBlendMode: "multiply" }} />
      <Sfx name="low-boom" at={2} vol={0.3} />
      <Sfx name="ocean" at={c("fluid") - 6} vol={0.3} dur={c("notWashed") - c("fluid") + 6} />
      <Sfx name="text-pop" at={c("mice")} vol={0.3} />
      <Sfx name="sub-drop" at={c("notWashed")} vol={0.35} />
    </AbsoluteFill>
  );
};

/** 18 — Day 11, hour 264: you matched Randy Gardner… crying in the shower, fully dressed, about a spoon. */
export const S18Shower: React.FC = () => {
  const { f, c } = useScene6("dayEleven");
  const news = sp(f, c("newspapers") - 6, 10) * interpolate(f, [c("shower") - 8, c("shower")], [1, 0], C);
  const inShower = f >= c("shower") - 6;
  const tears = f >= c("spoon") - 6;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {!inShower ? (
        <SceneIn>
          <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #2b3a66 0%, #0d1020 75%)" }}>
            <Over>
              <Txt text="HOUR 264" x={960} y={300} at={4} size={160} color={YEL} />
              <Txt text="= RANDY GARDNER'S 11 DAYS" x={960} y={480} at={c("matched")} size={74} color="#fff" />
              {news > 0.01 &&
                [0, 1, 2].map((i) => (
                  <g key={i} transform={`translate(${560 + i * 400} ${820 + Math.sin(f / 7 + i) * 8}) rotate(${-10 + i * 10}) scale(${news})`}>
                    <rect x={-170} y={-120} width={340} height={240} fill="#f1ead8" {...O} />
                    <text x={0} y={-60} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={34} fill={INK}>
                      {["NEWS", "TIMES", "HERALD"][i]}
                    </text>
                    <text x={0} y={-6} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={30} fill={RED}>
                      11 DAYS!
                    </text>
                    <path d="M -140 40 H 140 M -140 70 H 80" stroke="#9a927e" strokeWidth={12} strokeLinecap="round" />
                  </g>
                ))}
            </Over>
          </AbsoluteFill>
        </SceneIn>
      ) : (
        <SceneIn from="right" d={8}>
          <Cam keys={[[c("shower") - 6, 1.0, 960, 540], [c("dressed"), 1.15, 960, 500], [c("spoon"), 1.5, 960, 420]]}>
            <rect x={-400} y={-400} width={2720} height={1880} fill="#cfe8e4" />
            {Array.from({ length: 14 }).map((_, i) => (
              <rect key={i} x={-400 + i * 200} y={-400} width={196} height={1300} fill={i % 2 ? "#bfe0da" : "#d8efea"} />
            ))}
            <rect x={-400} y={880} width={2720} height={600} fill="#9ab8c4" />
            {/* shower head + water */}
            <path d="M 1180 60 V 120 Q 1180 160 1140 160 H 1060" stroke="#aeb7c2" strokeWidth={20} fill="none" strokeLinecap="round" />
            <path d="M 1000 140 H 1120 L 1100 190 H 1020 Z" fill="#aeb7c2" {...O} />
            {Array.from({ length: 26 }).map((_, i) => {
              const x = 1010 + rnd(i) * 110 + ((rnd(i + 3) - 0.5) * 700 * (((f * 0.05 + rnd(i + 7)) % 1)));
              const y = 200 + ((f * 34 + i * 57) % 760);
              return <path key={i} d={`M ${x} ${y} l 0 40`} stroke="#7fd0f5" strokeWidth={6} strokeLinecap="round" opacity={0.8} />;
            })}
            <Act x={960} y={1000} sway={0.5}>
              <Kid x={0} y={0} s={0.85} expr={tears ? "sad" : "neutral"} tired={0.85} look={[0.4, 0.5]} rightHand={[120, -420]} leftHand={[-130, -250]} holding={<Spoon x={130} y={-430} s={1} rot={-20} />} />
            </Act>
            {tears &&
              [0, 1, 2, 3].map((i) => {
                const t = ((f + i * 8) % 32) / 32;
                return <path key={i} d={`M ${i % 2 ? 1000 : 920} ${520 + t * 160} q -8 14 0 22 q 8 -8 0 -22`} fill="#7fd0f5" stroke={INK} strokeWidth={3} opacity={1 - t} />;
              })}
          </Cam>
          <Over>
            <Txt text="FULLY DRESSED" x={480} y={240} at={c("dressed")} size={70} color="#fff" rot={-6} />
            <Txt text="CRYING ABOUT A SPOON" x={960} y={980} at={c("spoon") + 4} size={84} color={YEL} wob />
          </Over>
        </SceneIn>
      )}
      <TiredVignette k={0.6} />
      <Sfx name="tick" at={4} vol={0.35} />
      <Sfx name="page-flip" at={c("newspapers") - 4} vol={0.35} />
      <Sfx name="page-flip" at={c("newspapers")} vol={0.3} />
      <Sfx name="ocean" at={c("shower") - 6} vol={0.35} dur={c("dayTwelve") - c("shower") + 16} />
      <Sfx name="dog-whine" at={c("spoon") + 2} vol={0.2} />
    </AbsoluteFill>
  );
};

export { MicroFreeze, LampGlow, squash };

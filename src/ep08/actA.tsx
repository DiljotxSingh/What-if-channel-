import { AbsoluteFill, interpolate } from "remotion";
import { Kid, INK } from "../demo/Kid";
import { Sfx } from "../full/scene-kit";
import { Globe } from "../full/props";
import { Thought } from "../ep04/kit4";
import { BACK, C, Cam, EASE, OUT, kf, kp, shake } from "../ep05/motion";
import { SceneIn, Txt } from "../ep05/kit5";
import { Bedroom, Zzz } from "../ep06/kit6";
import {
  Chip,
  CompareCard,
  FlipCal,
  Focus,
  Glitch,
  Grade,
  Lids,
  Mark,
  MemoryBrain,
  MemoryFX,
  O,
  OfficeDesk,
  OldPhone,
  Pillow,
  PovArm,
  RED,
  Stopwatch,
  Washroom,
  XmasTree,
  YEL,
  ramp,
  rnd,
  useScene8,
} from "./kit8";

// Act A (0:00–1:37): waking up in June 2019 → the 2026 memories → the phone → the pandemic thought →
// pinch → washroom → the chipped mirror on the WRONG side.

const Sky2019: React.FC<{ f: number }> = ({ f }) => <Bedroom night={0} sun={0.9 + 0.02 * Math.sin(f / 40)} lamp={false} />;

/** 01 — POV: eyes open in a 2019 bedroom. "You just did time travel... or did you?" */
export const S01Hook: React.FC = () => {
  const { f, c } = useScene8("hook");
  const open = kf(f, [[0, 0], [12, 0.35], [22, 0.15], [40, 1]], EASE);
  const blur = kf(f, [[0, 14], [45, 0]], OUT);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Glitch spans={[[c("orDid"), c("orDid") + 14], [c("orDid") + 30, c("orDid") + 36]]}>
        <Focus blur={blur}>
          <Cam keys={[[0, 1.25, 1100, 380], [c("june"), 1.08, 1000, 450]]} drift={1.4}>
            <Sky2019 f={f} />
            {/* the kid's own feet under the blanket at the bottom */}
            <path d="M 700 1060 Q 960 960 1220 1060 Z" fill="#4f7fbf" {...O} />
          </Cam>
        </Focus>
      </Glitch>
      <Lids open={open} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <Txt text={"YOU JUST DID\nTIME TRAVEL"} x={960} y={500} at={14} out={c("orDid") - 4} size={130} color={YEL} />
        <Txt text="...OR DID YOU?" x={960} y={520} at={c("orDid") + 2} size={140} color="#fff" wob />
      </svg>
      <Grade vig={0.7} />
      <Sfx name="ep08/breath-wake" at={4} vol={0.5} />
      <Sfx name="whoosh" at={14} vol={0.35} />
      <Sfx name="static" at={c("orDid")} vol={0.25} dur={16} />
    </AbsoluteFill>
  );
};

/** 02 — Object: the calendar flips back from 2026 to JUNE 2019. */
export const S02June: React.FC = () => {
  const { f } = useScene8("june");
  const years = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019];
  const idx = Math.min(years.length - 1, Math.floor(kf(f, [[2, 0], [44, 7.99]], EASE)));
  const flip = (kf(f, [[2, 0], [44, 7.99]], EASE) % 1) * (idx < 7 ? 1 : 0);
  const land = f > 44;
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #ffe9a8 0%, #f0a54a 55%, #8a3b2e 100%)" }} />
        <Cam keys={[[0, 1, 960, 540], [80, 1.06, 960, 520]]} shakeAt={land ? [45] : []} shakeAmp={10}>
          {Array.from({ length: 10 }).map((_, i) => (
            <path key={i} d="M 0 -900 L 70 0 L -70 0 Z" fill="#fff" opacity={0.08} transform={`translate(960 520) rotate(${i * 36 + f * 0.4})`} />
          ))}
          <FlipCal x={960} y={500} s={1.05} month={land ? "JUNE" : "DEC"} year={String(years[idx])} flip={flip} red={!land} />
          <Txt text="FIRST DAY OF SUMMER" x={960} y={950} at={56} size={84} color="#fff" />
        </Cam>
      </SceneIn>
      <Grade vig={0.5} warm={0.4} />
      {[4, 10, 16, 22, 28, 34, 40].map((t) => (
        <Sfx key={t} name="page-flip" at={t} vol={0.4} />
      ))}
      <Sfx name="stamp" at={45} vol={0.6} />
    </AbsoluteFill>
  );
};

/** 03 — Memory flash: five minutes ago you were 25, at your corporate job. */
export const S03Corporate: React.FC = () => {
  const { f } = useScene8("corporate");
  const type = Math.floor(f / 3) % 2 === 0;
  return (
    <AbsoluteFill>
      <SceneIn d={5} from="fade">
        <Cam keys={[[0, 1.15, 960, 520], [100, 1.0, 960, 560]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#d9dde6" />
          {Array.from({ length: 6 }).map((_, i) => (
            <rect key={i} x={-100 + i * 360} y={80} width={300} height={420} fill="#b9c4d6" {...O} />
          ))}
          <rect x={-200} y={760} width={2400} height={600} fill="#8a93a3" />
          <Kid x={700} y={1010} s={0.9} age="adult" outfit="office" pose="sit" turn={0.5} expr="neutral" look={[0.8, 0.2]} leftHand={[200, type ? -330 : -340]} rightHand={[300, type ? -340 : -330]} />
          <OfficeDesk x={1060} y={700} s={1.1} />
          <g transform="translate(1600 260)">
            <rect x={-150} y={-110} width={300} height={220} rx={16} fill="#f4f1ea" {...O} />
            <text x={0} y={-30} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={46} fill={INK}>
              DEC 23
            </text>
            <text x={0} y={50} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={80} fill={RED}>
              2026
            </text>
          </g>
        </Cam>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <Txt text="5 MINUTES AGO" x={960} y={150} at={6} size={100} color={YEL} />
        </svg>
        <MemoryFX />
      </SceneIn>
      <Grade vig={0.6} />
      <Sfx name="rewind-short" at={0} vol={0.4} />
      <Sfx name="ep08/keyboard" at={6} vol={0.35} dur={80} />
    </AbsoluteFill>
  );
};

/** 04 — POV: close your eyes, rub your eyes (small kid hands), nothing adds up. */
export const S04Rub: React.FC = () => {
  const { f, c } = useScene8("closeEyes");
  const shut = kf(f, [[0, 1], [6, 0], [24, 0], [32, 1], [c("rub") - 2, 1], [c("rub") + 6, 0.4], [c("nothingAdds"), 0.5], [c("nothingAdds") + 10, 1]], EASE);
  const rubT = kf(f, [[c("rub") - 4, 0], [c("rub") + 6, 1], [c("nothingAdds") + 4, 1], [c("nothingAdds") + 14, 0]], EASE);
  const wig = Math.sin(f * 0.9) * 26 * rubT;
  const nums = ["2019?", "2026?", "SUMMER?", "CHRISTMAS?", "25?", "WHAT?"];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Focus blur={(1 - shut) * 8 + 2}>
        <Cam keys={[[0, 1.1, 1000, 420], [140, 1.16, 1000, 440]]} drift={1.6}>
          <Sky2019 f={f} />
        </Cam>
      </Focus>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        {rubT > 0 && (
          <g>
            <PovArm kind="kid" side={-1} hand={[interpolate(rubT, [0, 1], [500, 760]) + wig, interpolate(rubT, [0, 1], [1100, 420])]} grip={0.6} />
            <PovArm kind="kid" side={1} hand={[interpolate(rubT, [0, 1], [1420, 1160]) - wig, interpolate(rubT, [0, 1], [1100, 420])]} grip={0.6} />
          </g>
        )}
      </svg>
      <Lids open={shut} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        {nums.map((n, i) => (
          <Txt key={n} text={n} x={300 + (i % 3) * 660 + Math.sin(f / 20 + i) * 30} y={260 + Math.floor(i / 3) * 560 + Math.cos(f / 24 + i) * 20} at={c("nothingAdds") + 2 + i * 3} size={70} color={i % 2 ? "#fff" : YEL} rot={(rnd(i) - 0.5) * 20} wob />
        ))}
      </svg>
      <Grade vig={0.7} />
      <Sfx name="ep08/rub" at={c("rub")} vol={0.4} />
      <Sfx name="eerie" at={c("nothingAdds")} vol={0.25} />
    </AbsoluteFill>
  );
};

/** 05 — Object split: FIRST DAY OF SUMMER 2019 | TOMORROW: CHRISTMAS 2026. */
export const S05Split: React.FC = () => {
  const { f, c } = useScene8("summer");
  const right = ramp(f, c("christmas") - 6, c("christmas") + 8, OUT);
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <AbsoluteFill style={{ background: "linear-gradient(90deg, #ffcf5a 0%, #ff9f43 50%, #1d2a5a 50%, #0b1030 100%)" }} />
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          {/* summer side */}
          <g transform={`translate(480 430)`}>
            {Array.from({ length: 12 }).map((_, i) => (
              <path key={i} d="M 0 -150 V -210" stroke="#fff6c8" strokeWidth={18} strokeLinecap="round" transform={`rotate(${i * 30 + f})`} />
            ))}
            <circle r={120} fill={YEL} {...O} strokeWidth={8} />
            <path d="M -40 -20 h 1 M 40 -20 h 1" stroke={INK} strokeWidth={20} strokeLinecap="round" />
            <path d="M -50 30 Q 0 80 50 30" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
          </g>
          <Txt text={"FIRST DAY OF\nSUMMER 2019"} x={480} y={830} at={4} size={84} color="#fff" />
          {/* christmas side */}
          <g opacity={right} transform={`translate(1440 ${780 + (1 - right) * 80})`}>
            <XmasTree x={0} y={0} s={0.95} />
            {Array.from({ length: 30 }).map((_, i) => (
              <circle key={i} cx={-460 + rnd(i) * 920} cy={-760 + ((rnd(i + 5) * 900 + f * (2 + rnd(i) * 2)) % 900)} r={4 + rnd(i + 2) * 6} fill="#fff" opacity={0.8} />
            ))}
          </g>
          <Txt text={"TOMORROW:\nCHRISTMAS 2026"} x={1440} y={140} at={c("christmas") + 2} size={78} color={YEL} />
          <path d="M 960 0 V 1080" stroke={INK} strokeWidth={14} />
        </svg>
      </SceneIn>
      <Grade vig={0.45} />
      <Sfx name="ep08/birds" at={0} vol={0.25} dur={c("christmas")} />
      <Sfx name="jingle" at={c("christmas")} vol={0.25} />
    </AbsoluteFill>
  );
};

/** 06 — WAIT! The kid (2019, younger) sits bolt upright in bed. */
export const S06Wait: React.FC = () => {
  const { f } = useScene8("wait");
  const up = kf(f, [[0, 0], [5, 1]], BACK);
  return (
    <AbsoluteFill>
      <Cam keys={[[0, 1.6, 1260, 360], [20, 1.45, 1260, 380]]} shakeAt={[2]} shakeAmp={22}>
        <Sky2019 f={f} />
        <g transform={`translate(1220 ${700 - up * 30}) rotate(${(1 - up) * -60} 0 -100)`}>
          <Kid x={0} y={0} s={0.8} age="kid" outfit="sunshine" pose="sit" expr="surprised" leftHand={[-170, -330]} rightHand={[170, -330]} />
        </g>
        <path d="M 980 680 H 1840 Q 1860 680 1860 700 V 760 H 980 Z" fill="#4f7fbf" {...O} />
      </Cam>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <Txt text="WAIT!" x={760} y={420} at={1} size={220} color={RED} rot={-6} />
      </svg>
      <Grade vig={0.55} />
      <Sfx name="smash-hit" at={1} vol={0.5} />
    </AbsoluteFill>
  );
};

/** 07 — Dream? Or time travel? Why the past? How? */
export const S07Dream: React.FC = () => {
  const { f, c } = useScene8("dream");
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <Cam keys={[[0, 1.0, 960, 520], [c("remember"), 1.08, 960, 500]]}>
          <Sky2019 f={f} />
          <Kid x={960} y={960} s={0.85} age="kid" outfit="sunshine" expr="curious" look={[-0.6, -0.7]} turn={-0.2} headTilt={Math.sin(f / 30) * 4} rightHand={[110, -480]} />
          <Thought x={500} y={260} w={480} h={260} text="A DREAM?" start={2} tone="kind" size={64} />
          <Thought x={1420} y={260} w={540} h={260} text="TIME TRAVEL?" start={c("dream") + 40} tone="gold" size={60} />
          <Zzz x={250} y={470} s={1.0} />
          <g transform={`translate(1640 160) rotate(${-f * 3})`}>
            <circle r={40} fill="#f4f1ea" {...O} />
            <path d="M 0 0 V -28 M 0 0 L 18 8" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          </g>
        </Cam>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <Txt text="WHY THE PAST?" x={480} y={760} at={c("past")} size={74} color={YEL} rot={-4} />
          <Txt text="HOW?" x={1480} y={760} at={c("past") + 40} size={110} color="#fff" rot={5} />
        </svg>
      </SceneIn>
      <Grade vig={0.5} warm={0.2} />
      <Sfx name="text-pop" at={2} vol={0.3} />
      <Sfx name="text-pop" at={c("dream") + 40} vol={0.3} />
      <Sfx name="whoosh" at={c("past")} vol={0.25} />
    </AbsoluteFill>
  );
};

/** 08 — Object: the brain, with seven years of memories rolling out on film. */
export const S08Brain: React.FC = () => {
  const { f, c } = useScene8("remember");
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 35% 50%, #3a2a66 0%, #120c26 80%)" }} />
        <Cam keys={[[0, 1.0, 960, 540], [180, 1.05, 1000, 540]]}>
          <MemoryBrain x={520} y={560} s={1.25} p={ramp(f, 4, 30)} />
          <Txt text="7 YEARS" x={520} y={260} at={c("sevenYears")} size={130} color={YEL} />
          <Txt text="OF MEMORIES" x={1200} y={860} at={c("sevenYears") + 8} size={90} color="#fff" />
        </Cam>
      </SceneIn>
      <Grade vig={0.55} />
      <Sfx name="shimmer" at={6} vol={0.3} />
      <Sfx name="stamp" at={c("sevenYears")} vol={0.4} />
    </AbsoluteFill>
  );
};

/** 09 — Object: the old phone on the pillow, cracked case, JUNE 2019 on the lock screen. */
export const S09Phone: React.FC = () => {
  const { f, c } = useScene8("phone");
  const zoom = kf(f, [[c("dateSays") - 6, 1], [c("dateSays") + 12, 1.55]], EASE);
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <Cam keys={[[0, 0.95, 960, 560], [c("dateSays") - 6, 1.0, 960, 540], [c("dateSays") + 12, zoom, 960, 470]]}>
          <rect x={-300} y={-300} width={2600} height={1700} fill="#4f7fbf" />
          {Array.from({ length: 9 }).map((_, i) => (
            <path key={i} d={`M -300 ${-100 + i * 180} Q 960 ${-40 + i * 180} 2300 ${-100 + i * 180}`} stroke="rgba(255,255,255,0.12)" strokeWidth={30} fill="none" />
          ))}
          <Pillow x={960} y={760} s={1.25} />
          <OldPhone x={960} y={560} s={0.95} rot={-8} screen="#203a7a">
            <rect x={-180} y={-350} width={360} height={700} fill="url(#lockg)" />
            <defs>
              <linearGradient id="lockg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2a4a9a" />
                <stop offset="100%" stopColor="#ff9f6a" />
              </linearGradient>
            </defs>
            <text x={0} y={-150} textAnchor="middle" fontFamily="Inter Display" fontWeight={800} fontSize={110} fill="#fff">
              8:14
            </text>
            <text x={0} y={-80} textAnchor="middle" fontFamily="Inter Display" fontWeight={800} fontSize={40} fill="#fff">
              SATURDAY
            </text>
            <rect x={-150} y={-40} width={300} height={90} rx={20} fill={RED} opacity={ramp(f, c("dateSays"), c("dateSays") + 6)} />
            <text x={0} y={22} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={58} fill="#fff">
              JUNE 2019
            </text>
            <text x={0} y={250} textAnchor="middle" fontFamily="Inter" fontWeight={600} fontSize={26} fill="#fff" opacity={0.8}>
              swipe up to unlock
            </text>
          </OldPhone>
          <Txt text="YOUR OLD PHONE" x={960} y={140} at={8} out={c("dateSays") - 8} size={80} color="#fff" />
        </Cam>
      </SceneIn>
      <Grade vig={0.5} warm={0.25} />
      <Sfx name="notify-pop" at={6} vol={0.3} />
      <Sfx name="low-boom" at={c("dateSays")} vol={0.4} />
    </AbsoluteFill>
  );
};

/** 10 — Object: six months on the calendar, then the globe: it starts in Wuhan, China. */
export const S10Pandemic: React.FC = () => {
  const { f, c } = useScene8("pandemic");
  const months = ["JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const mi = Math.min(6, Math.floor(kf(f, [[30, 0], [c("covid") - 10, 6.99]], EASE)));
  const globe = ramp(f, c("covid") - 6, c("covid") + 12, OUT);
  const pin = ramp(f, c("wuhan"), c("wuhan") + 10, BACK);
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #22305a 0%, #070a18 85%)" }} />
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <g opacity={1 - globe} transform={`translate(0 ${-globe * 60})`}>
            <FlipCal x={960} y={520} s={0.95} month={months[mi]} year="2019" red={mi === 6} />
            <Txt text="6 MONTHS" x={960} y={950} at={c("pandemic") + 50} size={90} color={YEL} />
          </g>
          <g opacity={globe} transform={`translate(960 520) scale(${0.7 + 0.3 * globe}) translate(-960 -520)`}>
            <Globe x={960} y={520} r={330} spin={f / 200} />
            <g opacity={pin} transform={`translate(1110 430) scale(${pin})`}>
              <circle r={70} fill={RED} opacity={0.25 + 0.15 * Math.sin(f / 5)} />
              <path d="M 0 0 L -24 -50 A 30 30 0 1 1 24 -50 Z" fill={RED} {...O} />
              <circle cx={0} cy={-62} r={11} fill="#fff" />
            </g>
          </g>
          <Txt text="COVID-19" x={960} y={140} at={c("covid")} size={110} color={RED} />
          <Txt text={"WUHAN, CHINA\nDEC 2019"} x={1500} y={880} at={c("wuhan") + 4} size={64} color="#fff" />
        </svg>
      </SceneIn>
      <Grade vig={0.6} />
      {months.map((_, i) => (
        <Sfx key={i} name="page-flip" at={30 + i * ((c("covid") - 40) / 7)} vol={0.3} />
      ))}
      <Sfx name="low-boom" at={c("covid")} vol={0.45} />
      <Sfx name="tick" at={c("wuhan")} vol={0.3} />
    </AbsoluteFill>
  );
};

/** 11 — "I have a bigger problem. How did I end up here?" — pacing. */
export const S11Bigger: React.FC = () => {
  const { f } = useScene8("bigger");
  const x = 960 + Math.sin(f / 22) * 360;
  const facing = Math.cos(f / 22) < 0;
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <Cam keys={[[0, 1.0, 960, 540], [120, 1.1, 960, 520]]}>
          <Sky2019 f={f} />
          <Kid x={x} y={960} s={0.85} age="kid" outfit="sunshine" pose="walk" flip={facing} expr="curious" look={[0.3, -0.5]} rightHand={[100, -560]} />
          {[0, 1, 2].map((i) => (
            <Txt key={i} text="?" x={x + (i - 1) * 140} y={260 - i * 30 + Math.sin(f / 9 + i) * 14} at={10 + i * 10} size={120} color={i === 1 ? YEL : "#fff"} wob />
          ))}
        </Cam>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <Txt text={"HOW DID I\nEND UP HERE?"} x={960} y={160} at={60} size={90} color={YEL} />
        </svg>
      </SceneIn>
      <Grade vig={0.5} warm={0.2} />
      <Sfx name="footstep" at={8} vol={0.3} />
      <Sfx name="footstep" at={24} vol={0.3} />
      <Sfx name="footstep" at={40} vol={0.3} />
    </AbsoluteFill>
  );
};

/** 12 — POV: pinch your arm. OUCH. Not a dream. */
export const S12Pinch: React.FC = () => {
  const { f, c } = useScene8("pinch");
  const reach = kf(f, [[c("pinch") + 40, 0], [c("ouch") - 10, 1]], EASE);
  const sq = f > c("ouch") - 4 && f < c("ouch") + 14 ? 1 : 0;
  const sh = shake(f, c("ouch"), 26);
  return (
    <AbsoluteFill>
      <Cam keys={[[0, 1.2, 960, 600], [200, 1.25, 960, 620]]} drift={1.3}>
        <Sky2019 f={f} />
      </Cam>
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.25)" }} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <g transform={`translate(${sh} 0)`}>
          {/* left forearm lies across the view, the right hand pinches it */}
          <PovArm kind="kid" side={-1} hand={[1180, 640]} rot={-20} />
          <PovArm kind="kid" side={1} hand={[interpolate(reach, [0, 1], [1500, 980]), interpolate(reach, [0, 1], [1100, 760])]} grip={0.4 + sq * 0.6} />
          {sq > 0 && <path d="M 900 700 l -40 -40 M 960 680 l 0 -60 M 1020 700 l 40 -40" stroke={RED} strokeWidth={10} strokeLinecap="round" />}
        </g>
        <Txt text="OUCH!" x={960} y={300} at={c("ouch")} size={180} color={RED} rot={-5} />
        <Txt text="NOT A DREAM." x={960} y={300} at={c("notDream1") + 14} size={120} color={YEL} />
      </svg>
      <Grade vig={0.6} />
      <Sfx name="ep08/pinch" at={c("ouch") - 2} vol={0.5} />
      <Sfx name="thud" at={c("notDream1") + 14} vol={0.4} />
    </AbsoluteFill>
  );
};

/** Reflection of the kid inside the mirror (a mirror image: flipped). */
const Reflection: React.FC<{ f: number; expr?: "neutral" | "surprised" | "curious"; wet?: number; lean?: number }> = ({ f, expr = "neutral", wet = 0, lean = 0 }) => (
  <g>
    <Kid x={960} y={1080 + lean * 60} s={1.05} flip age="kid" outfit="sunshine" expr={expr} look={[0, 0.1]} headTilt={Math.sin(f / 40) * 2} />
    {wet > 0 &&
      Array.from({ length: 8 }).map((_, i) => (
        <ellipse key={i} cx={880 + rnd(i) * 160} cy={360 + ((f * 3 + i * 40) % 160)} rx={6} ry={10} fill="#bfe8ff" opacity={wet * 0.9} />
      ))}
  </g>
);

/** 13 — Washroom: wash your face. Only four minutes since you woke up. Your brain thinks faster. */
export const S13Wash: React.FC = () => {
  const { f, c } = useScene8("washroom");
  const dip = Math.abs(Math.sin(f / 12)) * (f < c("fourMin") ? 1 : 0);
  const watch = ramp(f, c("fourMin"), c("fourMin") + 10, BACK);
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <Cam keys={[[0, 0.9, 960, 520], [c("fourMin"), 1.0, 960, 500], [c("lookUp"), 1.05, 960, 480]]}>
          <Washroom chip="left" steam={0.3} reflection={<Reflection f={f} wet={1} lean={dip} />} />
          {/* running water */}
          <path d={`M 990 700 Q ${992 + Math.sin(f) * 3} 740 990 790`} stroke="#bfe8ff" strokeWidth={14} strokeLinecap="round" opacity={0.85} />
        </Cam>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <g opacity={watch} transform={`translate(1560 380) scale(${0.45 * watch})`}>
            <Stopwatch x={0} y={0} t={4 + ((f - c("fourMin")) / 30) * 0.2} label="04:00" />
          </g>
          <Txt text="ONLY 4 MINUTES" x={1560} y={720} at={c("fourMin") + 6} size={64} color={YEL} />
          <Txt text={"BRAIN > REALITY"} x={460} y={200} at={c("faster")} size={76} color="#fff" />
        </svg>
      </SceneIn>
      <Grade vig={0.45} />
      <Sfx name="ep08/tap" at={0} vol={0.35} dur={c("lookUp")} />
      <Sfx name="tick-tock" at={c("fourMin")} vol={0.25} dur={70} />
    </AbsoluteFill>
  );
};

/** 14 — POV: look up into the mirror. Your mirror had a chip, bottom RIGHT. */
export const S14Mirror: React.FC = () => {
  const { f, c } = useScene8("lookUp");
  const toChip = kf(f, [[c("chipRight") - 4, 0], [c("chipRight") + 18, 1]], EASE);
  const z = interpolate(toChip, [0, 1], [1.15, 2.2]);
  const cx = interpolate(toChip, [0, 1], [960, 1220]);
  const cy = interpolate(toChip, [0, 1], [430, 600]);
  return (
    <AbsoluteFill>
      <Cam keys={[[0, z, cx, cy]]} drift={0.8}>
        <Washroom chip="none" reflection={<Reflection f={f} expr={toChip > 0.5 ? "curious" : "neutral"} />} />
      </Cam>
      {/* memory inset: YOUR mirror (chip bottom right) */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <CompareCard x={1440} y={520} w={600} h={520} label="YOUR MIRROR" color="#2f8f6f" p={ramp(f, c("chipRight") + 18, c("chipRight") + 32, OUT)}>
          <rect x={-220} y={-110} width={440} height={300} rx={10} fill="#bcd6e0" {...O} />
          <Chip x={202} y={172} s={1.6} ring={ramp(f, c("chipRight") + 40, c("chipRight") + 70)} />
          <text x={0} y={235} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={40} fill={INK}>
            CHIP: BOTTOM RIGHT
          </text>
        </CompareCard>
        <Txt text="YOU DID IT." x={600} y={900} at={c("nine") - 50} size={84} color={YEL} />
      </svg>
      <MemoryFX o={ramp(f, c("chipRight") + 18, c("chipRight") + 30) * 0.35} />
      <Grade vig={0.5} />
      <Sfx name="ep08/tap-off" at={0} vol={0.3} />
      <Sfx name="whoosh" at={c("chipRight") + 18} vol={0.3} />
    </AbsoluteFill>
  );
};

/** 15 — Memory: you at nine, chipping the mirror with a toothbrush. */
export const S15Nine: React.FC = () => {
  const { f } = useScene8("nine");
  const hit = kf(f, [[0, 0], [10, 1], [14, 0.6], [18, 1]], EASE);
  return (
    <AbsoluteFill>
      <Cam keys={[[0, 1.3, 1100, 560], [40, 1.2, 1060, 560]]} shakeAt={[10, 18]} shakeAmp={8}>
        <Washroom chip={f > 10 ? "right" : "none"} />
        <Kid x={1120} y={1060} s={0.72} age="kid" outfit="sunshine" expr="surprised" look={[1, -0.4]} turn={0.4} rightHand={[interpolate(hit, [0, 1], [180, 300]), interpolate(hit, [0, 1], [-430, -560])]} holding={<rect x={interpolate(hit, [0, 1], [170, 290])} y={interpolate(hit, [0, 1], [-540, -670])} width={18} height={130} rx={6} fill="#e5533d" stroke={INK} strokeWidth={4} transform={`rotate(30 ${interpolate(hit, [0, 1], [180, 300])} ${interpolate(hit, [0, 1], [-430, -560])})`} />} />
      </Cam>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <Txt text="AGE 9" x={360} y={180} at={2} size={110} color={YEL} />
      </svg>
      <MemoryFX />
      <Grade vig={0.6} />
      <Sfx name="glass-smash" at={10} vol={0.2} />
    </AbsoluteFill>
  );
};

/** 16 — Object: THIS mirror has a chip too... bottom LEFT. */
export const S16ChipLeft: React.FC = () => {
  const { f, c } = useScene8("chipLeft");
  const ring = ramp(f, c("leftCorner") - 4, c("leftCorner") + 20);
  return (
    <AbsoluteFill>
      <Cam keys={[[0, 1.2, 960, 450], [c("leftCorner") - 6, 1.25, 900, 480], [c("leftCorner") + 10, 2.4, 640, 640]]} shakeAt={[c("leftCorner")]} shakeAmp={10}>
        <Washroom chip="none" tint={0.6} reflection={<Reflection f={f} expr="surprised" />} />
        <Chip x={598} y={662} s={1} ring={ring} />
      </Cam>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <Txt text="BOTTOM LEFT." x={1320} y={320} at={c("leftCorner") + 4} size={120} color={RED} />
        <Txt text="WRONG SIDE" x={1320} y={470} at={c("leftCorner") + 16} size={80} color="#fff" />
      </svg>
      <Grade vig={0.7} tint="rgba(140,120,200,0.9)" />
      <Sfx name="sub-drop" at={c("leftCorner")} vol={0.6} />
      <Sfx name="eerie" at={2} vol={0.3} />
    </AbsoluteFill>
  );
};

/** 17 — So where am I? Not a dream. Not reality. */
export const S17Where: React.FC = () => {
  const { f } = useScene8("whereAmI");
  return (
    <AbsoluteFill>
      <SceneIn d={8} from="fade">
        <Cam keys={[[0, 1.4, 960, 380], [110, 1.6, 960, 360]]}>
          <Washroom chip="left" tint={0.8} reflection={<Reflection f={f} expr="surprised" />} />
        </Cam>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <Txt text="NOT A DREAM." x={480} y={860} at={20} size={84} color="#fff" />
          <Txt text="NOT REALITY." x={1440} y={860} at={48} size={84} color={RED} />
        </svg>
      </SceneIn>
      <Grade vig={0.75} tint="rgba(120,110,190,0.95)" />
      <Sfx name="heartbeat" at={4} vol={0.35} />
    </AbsoluteFill>
  );
};

export { Mark, kp, C };

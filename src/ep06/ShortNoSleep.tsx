import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, interpolate, staticFile, useVideoConfig } from "remotion";
import { Kid, INK } from "../demo/Kid";
import { Sfx } from "../full/scene-kit";
import { useT } from "../full/time";
import { BACK, C, OUT } from "../ep05/motion";
import * as A from "./actA";
import * as B from "./actB";
import { CUE, type CueName } from "./cues";
import { Bill, O, RED, YEL, Zzz, rnd } from "./kit6";
import { SHORT1_SEC, SHORT1_WORDS } from "./short1Words";

// Ep 6 — Short #1 (decision series, part 1). Its own script + voice (episodes/ep06-no-sleep/short1-script.md).
// Vertical 1080×1920 at 60 fps. Story beats reuse the episode's scenes, played at the moment that matches
// the Short's line; the math test and the A/B choice are new scenes made for the Short.
export const FPS_S1 = 60;
const HOLD = 1.7;
export const SHORT6_1_FRAMES = Math.round((SHORT1_SEC + HOLD) * FPS_S1);

const BAND_Y = 400; // top of the scene band
const BAND_H = 1080;

type Beat = { t0: number; t1: number; Comp: React.FC; start: CueName; a: number; fx: number; zoom?: number };
// t0/t1 = Short seconds; a = episode seconds shown at t0; fx = x of the 1920-wide scene kept in frame
const BEATS: Beat[] = [
  { t0: 0, t1: 3.0, Comp: A.S00Hook, start: "hook", a: 9.0, fx: 1040 }, // trying to stay awake for thirty days
  { t0: 3.0, t1: 5.2, Comp: B.S11Day3, start: "dayThree", a: 102.6, fx: 960 }, // only made it to day three
  { t0: 5.2, t1: 7.8, Comp: A.S06DayOne, start: "dayOne", a: 52.9, fx: 1150 }, // Day one is easy. Games. Chips.
  { t0: 7.8, t1: 9.5, Comp: A.S06DayOne, start: "dayOne", a: 56.6, fx: 1000 }, // your dog asleep on your feet
  { t0: 9.5, t1: 12.7, Comp: A.S07Hour18, start: "hour18", a: 59.9, fx: 960 }, // Day two, eyes like sandpaper
  { t0: 12.7, t1: 18.3, Comp: B.S10Pancake, start: "dayTwo", a: 92.7, fx: 960 }, // science class: "Pancake."
  { t0: 18.3, t1: 20.6, Comp: B.S11Day3, start: "dayThree", a: 100.9, fx: 960 }, // Day three. Hour sixty.
  { t0: 20.6, t1: 22.6, Comp: B.S12Hallucinate, start: "wiggle", a: 114.4, fx: 960 }, // the carpet starts crawling
  { t0: 22.6, t1: 24.9, Comp: B.S12Hallucinate, start: "wiggle", a: 117.2, fx: 1150 }, // dog told you to go to sleep
  { t0: 24.9, t1: 26.6, Comp: B.S12Hallucinate, start: "wiggle", a: 121.6, fx: 960 }, // Dogs can't talk.
  { t0: 26.6, t1: 30.9, Comp: B.S13Gardner, start: "after3", a: 141.2, fx: 960 }, // the brain starts seeing things
  { t0: 34.6, t1: 37.7, Comp: A.S02Bet, start: "bet", a: 22.6, fx: 1150 }, // Leo bet you ten dollars
];

// day / hours awake shown in the HUD, per Short second
const HUD: [number, number, number][] = [
  [0, 3, 60],
  [5.2, 1, 16],
  [9.5, 2, 34],
  [18.3, 3, 60],
  [30.9, 3, 64],
  [37.7, 3, 66],
];

const font = "Inter Display";

/** One episode scene, shown at episode time `a` from Short time t0, cropped to the vertical band. */
const BeatView: React.FC<{ b: Beat }> = ({ b }) => {
  const f = useT();
  const len = (b.t1 - b.t0) * 30;
  const z = (b.zoom ?? 1) * interpolate(f, [0, len], [1.0, 1.07], C);
  const pin = interpolate(f, [0, 6], [1.04, 1], { ...C, easing: OUT });
  const left = 540 - b.fx;
  return (
    <div style={{ position: "absolute", left: 0, top: BAND_Y, width: 1080, height: BAND_H, overflow: "hidden", background: "#000" }}>
      <div style={{ position: "absolute", left, top: 0, width: 1920, height: 1080, transform: `scale(${z * pin})`, transformOrigin: `${b.fx}px 540px` }}>
        <Shifted b={b} />
      </div>
    </div>
  );
};

const Shifted: React.FC<{ b: Beat }> = ({ b }) => {
  const k = useVideoConfig().fps / 30;
  const off = Math.round((b.a - CUE[b.start] / 30) * 30 * k);
  const Comp = b.Comp;
  return (
    <Sequence from={-off} layout="none">
      <AbsoluteFill>
        <Comp />
      </AbsoluteFill>
    </Sequence>
  );
};

/** NEW: "And tomorrow at eight, you have the biggest math test of the year." (local 30-fps frames) */
const MathTest: React.FC = () => {
  const f = useT();
  const s = (sec: number) => (sec - 30.9) * 30;
  const clock = interpolate(f, [s(31.6), s(31.6) + 9], [0, 1], { ...C, easing: BACK });
  const paper = interpolate(f, [s(32.6), s(32.6) + 12], [0, 1], { ...C, easing: OUT });
  const stamp = interpolate(f, [s(33.9), s(33.9) + 7], [2.4, 1], { ...C, easing: OUT });
  const sweat = f > s(33.2);
  return (
    <div style={{ position: "absolute", left: 0, top: BAND_Y, width: 1080, height: BAND_H, overflow: "hidden" }}>
      <svg width={1080} height={1080} viewBox="0 0 1080 1080">
        <rect width={1080} height={1080} fill="#2b3a66" />
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={i} x={i * 130} y={0} width={40} height={1080} fill="rgba(255,255,255,0.05)" />
        ))}
        <rect y={860} width={1080} height={220} fill="#7a5638" />
        <rect y={840} width={1080} height={26} fill="#6b4226" {...O} />
        {/* window with the moon: it's still night */}
        <rect x={700} y={80} width={300} height={260} rx={10} fill="#16204a" {...O} strokeWidth={8} />
        <circle cx={900} cy={160} r={40} fill="#fff3c4" />
        <path d="M 850 80 V 340 M 700 210 H 1000" stroke={INK} strokeWidth={8} />
        {/* the kid, tired */}
        <g transform={`translate(260 ${900 + Math.sin(f / 9) * 4})`}>
          <Kid x={0} y={0} s={0.72} expr={sweat ? "surprised" : "neutral"} tired={0.8} look={[0.7, -0.2]} leftHand={[-110, -230]} rightHand={[110, -230]} />
          {sweat && [0, 1].map((i) => <path key={i} d={`M ${-70 + i * 150} ${-470 + ((f * 3 + i * 20) % 50)} q 10 16 0 24 q -10 -8 0 -24`} fill="#9fe0ff" stroke={INK} strokeWidth={3} />)}
        </g>
        {/* alarm clock: 8:00 */}
        <g transform={`translate(830 560) scale(${clock}) rotate(${f > s(31.6) && f < s(31.6) + 30 ? Math.sin(f * 2.5) * 8 : 0})`}>
          <circle cx={-70} cy={-110} r={30} fill={RED} {...O} strokeWidth={6} />
          <circle cx={70} cy={-110} r={30} fill={RED} {...O} strokeWidth={6} />
          <rect x={-130} y={-90} width={260} height={170} rx={30} fill="#fff8ea" {...O} strokeWidth={8} />
          <rect x={-104} y={-62} width={208} height={110} rx={12} fill="#1b1b2a" />
          <text y={22} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={84} fill="#ff6b5a">
            8:00
          </text>
        </g>
        {/* the test paper slides in */}
        <g transform={`translate(${640 - 0 * paper} ${-500 + 1180 * paper}) rotate(${-6 + 4 * paper})`} opacity={paper > 0 ? 1 : 0}>
          <rect x={-200} y={-250} width={400} height={500} rx={14} fill="#fff" {...O} strokeWidth={8} />
          <text y={-176} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={62} fill={INK}>
            MATH TEST
          </text>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <text x={-160} y={-90 + i * 66} fontFamily={font} fontWeight={800} fontSize={36} fill="#55607a">
                {["7 × 8 =", "√144 =", "3x + 5 = 20", "48 ÷ 6 =", "12² ="][i]}
              </text>
              <path d={`M 40 ${-80 + i * 66} H 160`} stroke="#c3c9d6" strokeWidth={5} />
            </g>
          ))}
        </g>
        {f > s(33.9) && (
          <g transform={`translate(560 640) rotate(-12) scale(${stamp})`} opacity={Math.min(1, (f - s(33.9)) / 3)}>
            <rect x={-250} y={-58} width={500} height={116} rx={14} fill="rgba(255,255,255,0.85)" stroke={RED} strokeWidth={12} />
            <text y={-6} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={44} fill={RED}>
              BIGGEST TEST
            </text>
            <text y={40} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={36} fill={RED}>
              OF THE YEAR
            </text>
          </g>
        )}
      </svg>
      <Sfx name="ring-soft" at={s(31.6)} vol={0.35} dur={30} />
      <Sfx name="paper-slide" at={s(32.6)} vol={0.6} />
      <Sfx name="stamp" at={s(33.9)} vol={0.6} />
    </div>
  );
};

const Row: React.FC<{ x: number; y: number; at: number; text: string; color: string; mark?: string; wob?: boolean }> = ({ x, y, at, text, color, mark, wob }) => {
  const f = useT();
  if (f < at) return null;
  const p = interpolate(f, [at, at + 8], [0, 1], { ...C, easing: BACK });
  const w = wob ? Math.sin(f / 3) * 4 : 0;
  return (
    <g transform={`translate(${x + w} ${y}) scale(${p})`}>
      {mark && (
        <text x={-200} y={14} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={46} fill={color} stroke={INK} strokeWidth={8} paintOrder="stroke">
          {mark}
        </text>
      )}
      <text x={-160} y={14} fontFamily={font} fontWeight={900} fontSize={40} fill={color} stroke={INK} strokeWidth={9} paintOrder="stroke">
        {text}
      </text>
    </g>
  );
};

/** NEW: "So what do you do? A … B … Comment A or B. The winner decides day four." */
const Choice: React.FC = () => {
  const f = useT();
  const s = (sec: number) => (sec - 37.7) * 30;
  const pa = interpolate(f, [s(38.9), s(38.9) + 10], [0, 1], { ...C, easing: BACK });
  const pb = interpolate(f, [s(43.0), s(43.0) + 10], [0, 1], { ...C, easing: BACK });
  const q = interpolate(f, [0, 10, s(38.7), s(38.9)], [0, 1, 1, 0], C);
  const focusA = f >= s(38.9) && f < s(43.0);
  const focusB = f >= s(43.0) && f < s(48.1);
  const both = f >= s(48.1);
  const dimA = focusB ? 0.45 : 1;
  const dimB = focusA ? 0.45 : 1;
  const pulse = both ? 1 + 0.04 * Math.sin(f / 4) : 1;
  const banner = interpolate(f, [s(48.1), s(48.1) + 10], [0, 1], { ...C, easing: BACK });
  const day4 = interpolate(f, [s(49.6), s(49.6) + 10], [0, 1], { ...C, easing: BACK });
  return (
    <div style={{ position: "absolute", left: 0, top: BAND_Y, width: 1080, height: BAND_H, overflow: "hidden" }}>
      <svg width={1080} height={1080} viewBox="0 0 1080 1080">
        <rect width={1080} height={1080} fill="#151229" />
        {Array.from({ length: 30 }).map((_, i) => (
          <circle key={i} cx={rnd(i) * 1080} cy={(rnd(i + 40) * 1080 + f * (0.5 + rnd(i + 9))) % 1080} r={2 + rnd(i + 3) * 3} fill="#fff" opacity={0.25} />
        ))}
        {/* the question */}
        {q > 0.01 && (
          <g transform={`translate(540 520) scale(${q}) rotate(${Math.sin(f / 6) * 6})`}>
            <text y={80} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={320} fill={YEL} stroke={INK} strokeWidth={24} paintOrder="stroke">
              ?
            </text>
          </g>
        )}
        {/* card A: sleep one hour */}
        <g transform={`translate(270 420) scale(${pa * (focusA ? 1.04 : 1) * (both ? pulse : 1)})`} opacity={dimA}>
          <rect x={-250} y={-400} width={500} height={760} rx={30} fill="#23305e" {...O} strokeWidth={10} />
          <rect x={-250} y={-400} width={500} height={130} rx={30} fill="#4f7fbf" {...O} strokeWidth={10} />
          <text y={-305} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={96} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">
            A
          </text>
          {/* bed + sleeping kid */}
          <g transform="translate(0 -20)">
            <rect x={-215} y={-70} width={28} height={190} rx={8} fill="#8a5a3a" {...O} strokeWidth={6} />
            <rect x={-200} y={40} width={410} height={80} rx={14} fill="#8a5a3a" {...O} strokeWidth={7} />
            <rect x={-185} y={-30} width={130} height={70} rx={30} fill="#e9eef8" {...O} strokeWidth={6} />
            <g transform={`translate(200 ${30 + Math.sin(f / 12) * 2}) rotate(-90) scale(0.5)`}>
              <Kid x={0} y={0} s={1} expr="soft" tired={0} />
            </g>
            <path d={`M -70 ${-10 + Math.sin(f / 12) * 3} Q 60 ${-40 + Math.sin(f / 12) * 4} 205 -10 L 205 60 H -70 Z`} fill="#4f7fbf" {...O} strokeWidth={7} />
            <g transform="translate(90 -70)">
              <Zzz x={0} y={0} s={0.9} />
            </g>
          </g>
          <Row x={0} y={150} at={s(39.4)} text="SLEEP 1 HOUR" color="#cfe2ff" />
          <Row x={0} y={230} at={s(40.9)} text="LOSE $10 BET" color="#ff8a7a" mark="✗" />
          <Row x={0} y={310} at={s(41.8)} text="PASS THE TEST" color="#9ef0a0" mark="✓" />
        </g>
        {/* card B: stay awake */}
        <g transform={`translate(810 420) scale(${pb * (focusB ? 1.04 : 1) * (both ? pulse : 1)})`} opacity={dimB}>
          <rect x={-250} y={-400} width={500} height={760} rx={30} fill="#3a1f3a" {...O} strokeWidth={10} />
          <rect x={-250} y={-400} width={500} height={130} rx={30} fill={RED} {...O} strokeWidth={10} />
          <text y={-305} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={96} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">
            B
          </text>
          <g transform={`translate(0 ${100 + Math.sin(f / 5) * 4}) rotate(${f > s(47.0) ? Math.sin(f / 4) * 5 : 0})`}>
            <Kid x={0} y={0} s={0.55} expr="surprised" tired={1} look={[Math.sin(f / 7), 0]} />
          </g>
          <g transform="translate(150 -170) rotate(14)">
            <Bill x={0} y={0} s={0.55} />
          </g>
          {f > s(47.0) && (
            <g opacity={Math.min(1, (f - s(47.0)) / 8)}>
              {[0, 1, 2].map((i) => (
                <g key={i} transform={`translate(${-170 + i * 60 + Math.sin(f / 5 + i) * 20} ${-150 + i * 50}) rotate(${f * 4 + i * 90})`}>
                  <path d="M -16 0 Q 0 -30 16 0 Q 0 30 -16 0" fill="#c78bff" stroke={INK} strokeWidth={4} />
                </g>
              ))}
            </g>
          )}
          <Row x={0} y={150} at={s(43.7)} text="STAY AWAKE" color="#ffd0c8" />
          <Row x={0} y={230} at={s(44.7)} text="WIN $10 BET" color="#9ef0a0" mark="✓" />
          <Row x={0} y={310} at={s(45.6)} text="TEST… SEEING" color="#d6a8ff" mark="?" wob={f > s(47.0)} />
        </g>
        {/* comment A or B + winner decides day 4 */}
        {banner > 0.01 && (
          <g transform={`translate(540 880) scale(${banner * pulse})`}>
            <rect x={-420} y={-62} width={840} height={124} rx={62} fill={YEL} {...O} strokeWidth={10} />
            <text y={22} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={64} fill={INK}>
              COMMENT A OR B
            </text>
          </g>
        )}
        {day4 > 0.01 && (
          <g transform={`translate(540 1005) scale(${day4})`}>
            <rect x={-330} y={-44} width={660} height={88} rx={44} fill={RED} {...O} strokeWidth={8} />
            <text y={16} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={46} fill="#fff">
              WINNER DECIDES DAY 4
            </text>
          </g>
        )}
      </svg>
      <Sfx name="whoosh" at={0} vol={0.4} />
      <Sfx name="text-pop" at={s(38.9)} vol={0.6} />
      <Sfx name="text-pop" at={s(43.0)} vol={0.6} />
      {[39.4, 40.9, 41.8, 43.7, 44.7, 45.6].map((t) => (
        <Sfx key={t} name="tick" at={s(t)} vol={0.35} />
      ))}
      <Sfx name="eerie" at={s(47.0)} vol={0.25} dur={60} />
      <Sfx name="ding" at={s(48.1)} vol={0.5} />
      <Sfx name="stamp" at={s(49.6)} vol={0.5} />
    </div>
  );
};

/** Header: series title + part tag + day / hours awake. */
const Header: React.FC = () => {
  const f = useT();
  const sec = f / 30;
  let cur = HUD[0];
  for (const h of HUD) if (sec >= h[0]) cur = h;
  const since = (sec - cur[0]) * 30;
  const pop = interpolate(since, [0, 8], [1.25, 1], { ...C, easing: OUT });
  const danger = cur[1] >= 3;
  return (
    <svg width={1080} height={BAND_Y} viewBox={`0 0 1080 ${BAND_Y}`} style={{ position: "absolute", left: 0, top: 0 }}>
      <text x={540} y={110} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={60} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">
        WHAT IF YOU DIDN'T
      </text>
      <text x={540} y={185} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={68} fill={YEL} stroke={INK} strokeWidth={10} paintOrder="stroke">
        SLEEP FOR 30 DAYS?
      </text>
      <g transform={`translate(540 296) scale(${pop})`}>
        <rect x={-370} y={-52} width={740} height={104} rx={52} fill={danger ? "#3a1420" : "#1d2340"} stroke={danger ? RED : "#7fa0ff"} strokeWidth={6} />
        <text x={-190} y={18} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={50} fill="#fff">
          DAY {cur[1]}
        </text>
        <path d="M 0 -32 V 32" stroke="rgba(255,255,255,0.4)" strokeWidth={4} />
        <text x={160} y={18} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={50} fill={danger ? "#ff8a7a" : YEL}>
          {cur[2]}H AWAKE
        </text>
      </g>
      <g transform="translate(980 50) rotate(8)">
        <rect x={-80} y={-28} width={160} height={56} rx={14} fill={RED} {...O} strokeWidth={5} />
        <text y={14} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={34} fill="#fff">
          PART 1
        </text>
      </g>
    </svg>
  );
};

/** Big word-by-word captions under the scene band, 3–4 words at a time. */
const Captions: React.FC = () => {
  const f = useT();
  const sec = f / 30;
  // group words into chunks that break at sentence ends or every 3 words
  const groups: number[][] = [];
  let g: number[] = [];
  SHORT1_WORDS.forEach(([w], i) => {
    g.push(i);
    if (g.length >= 3 || /[.?!,:]$/.test(w)) {
      groups.push(g);
      g = [];
    }
  });
  if (g.length) groups.push(g);
  const gi = groups.findIndex((gr, i) => sec >= SHORT1_WORDS[gr[0]][1] - 0.05 && (i + 1 >= groups.length || sec < SHORT1_WORDS[groups[i + 1][0]][1] - 0.05));
  if (gi < 0 || sec > SHORT1_SEC + 0.6) return null;
  const gr = groups[gi];
  const start = SHORT1_WORDS[gr[0]][1];
  const pop = interpolate((sec - start) * 30, [0, 6], [0.85, 1], { ...C, easing: BACK });
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: BAND_Y + BAND_H + 70, textAlign: "center", transform: `scale(${pop})` }}>
      {gr.map((i) => {
        const [w, s0] = SHORT1_WORDS[i];
        const on = sec >= s0 - 0.03;
        return (
          <span
            key={i}
            style={{
              fontFamily: font,
              fontWeight: 900,
              fontSize: 92,
              lineHeight: 1.1,
              color: on ? (i === gr[gr.length - 1] || sec < SHORT1_WORDS[i + 1]?.[1] ? YEL : "#fff") : "rgba(255,255,255,0.35)",
              WebkitTextStroke: `14px ${INK}`,
              paintOrder: "stroke fill",
              marginRight: 22,
              textTransform: "uppercase",
              display: "inline-block",
            }}
          >
            {w.replace(/["“”]/g, "")}
          </span>
        );
      })}
    </div>
  );
};

export const ShortNoSleep: React.FC = () => {
  const k = useVideoConfig().fps / 30;
  const fr = (sec: number) => Math.round(sec * 30 * k);
  return (
    <AbsoluteFill style={{ background: "#0d0b1a" }}>
      {BEATS.map((b, i) => (
        <Sequence key={i} name={`Beat ${b.t0}s`} from={fr(b.t0)} durationInFrames={fr(b.t1) - fr(b.t0)}>
          <BeatView b={b} />
        </Sequence>
      ))}
      <Sequence name="Math test (new)" from={fr(30.9)} durationInFrames={fr(34.6) - fr(30.9)}>
        <MathTest />
      </Sequence>
      <Sequence name="A or B (new)" from={fr(37.7)}>
        <Choice />
      </Sequence>
      {/* thin frame around the band */}
      <div style={{ position: "absolute", left: 0, top: BAND_Y - 6, width: 1080, height: 6, background: YEL }} />
      <div style={{ position: "absolute", left: 0, top: BAND_Y + BAND_H, width: 1080, height: 6, background: YEL }} />
      <Header />
      <Captions />
      {/* cut whooshes */}
      {BEATS.map((b, i) => (i > 0 && BEATS[i - 1].t1 === b.t0 && b.Comp !== BEATS[i - 1].Comp ? <Sfx key={i} name="whoosh" at={b.t0 * 30 - 4} vol={0.25} /> : null))}
      <Audio name="Voice" src={staticFile("ep06/short1-voice.mp3")} />
      <Audio name="Music" src={staticFile("ep06/short1-music.wav")} />
    </AbsoluteFill>
  );
};


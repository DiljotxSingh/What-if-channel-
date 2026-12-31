import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { Kid, INK } from "../demo/Kid";
import { Dog } from "../demo/Dog";
import { useT } from "../full/time";
import { BACK, C, OUT } from "../ep05/motion";
import { PrintDefs, Toon, GOLD, BRICK } from "../style2/fastkit";
import { Shot, Sign, NameTag, r01, pop, slam } from "../shorts-s1/LastGuard1";
import { ChatPhone, SmallPhone, Bedroom, wrap, Msg } from "./TextsTomorrow1";
import { Sam, BusInside, Seat } from "./TextsTomorrow2";
import { TOTAL3A, WORDS3A, CLIPS3A } from "./words3a";
import { TOTAL3B, WORDS3B, CLIPS3B } from "./words3b";

// Shorts Series 2 "Texts From Tomorrow" — Part 3 of 7, both vote outcomes of Part 2:
//   3A = Option A won (TELL SAM THE TRUTH), 3B = Option B won (LIE + DELETE EVERYTHING). Upload the winner.
// Script: episodes/shorts-s2-texts/part3-script.md. Voice: public/s2/p3{a,b}-*.wav (scripts/assemble_s2p3.py),
// mixed outside Remotion (scripts/make_audio_s2p3.py + scripts/mix_s2p3.sh). Picture only. 1080×1920, 60 fps, Style 3.
export const FPS_S2P3 = 60;
const HOLD = 1.6;
export const S2P3A_FRAMES = Math.round((TOTAL3A + HOLD) * FPS_S2P3);
export const S2P3B_FRAMES = Math.round((TOTAL3B + HOLD) * FPS_S2P3);

const W = 1080;
const H = 1920;
const font = "Inter Display, Inter, sans-serif";
const mono = "JetBrains Mono, monospace";
const RED = "#e0483a";
const GREEN = "#3fc36f";
const SAMC = "#ff9f43";
const O = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const };
type Win = [number, number];
const typed = (T: number, [a, b]: Win, text: string) => text.slice(0, Math.floor(text.length * r01(T, a, b - 0.2, (t) => t)));

// ── shared pieces ───────────────────────────────────────────────────────────
const Poll: React.FC<{ T: number; win: 0 | 1; day: number }> = ({ T, win, day }) => (
  <Shot T={T} bg="#0b0d16" vig={0.5}>
    <rect width={W} height={H} fill="#0b0d16" />
    <g transform={`translate(540 520) scale(${pop(T, 0.1)})`}>
      <text textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={96} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">
        MOST OF YOU SAID
      </text>
    </g>
    <g transform={`translate(540 960) scale(${pop(T, 0.5)})`}>
      <rect x={-460} y={-260} width={920} height={520} rx={36} fill="#f3f1ec" {...O} strokeWidth={9} />
      <text x={-410} y={-185} fontFamily={mono} fontWeight={800} fontSize={34} fill="#6b665c">
        POLL · DAY 2
      </text>
      {(
        [
          ["A · TELL SAM", RED],
          ["B · LIE + DELETE", GREEN],
        ] as const
      ).map(([label, col], i) => {
        const isWin = i === win;
        const k = r01(T, 0.9, 2.0, OUT) * (isWin ? 0.62 : 0.38);
        return (
          <g key={i} transform={`translate(-410 ${-110 + i * 190})`}>
            <rect width={820} height={130} rx={20} fill="#fff" stroke={INK} strokeWidth={5} />
            <rect width={820 * k} height={130} rx={20} fill={col} opacity={isWin ? 1 : 0.45} />
            <text x={30} y={84} fontFamily={font} fontWeight={900} fontSize={58} fill={INK}>
              {label}
            </text>
            {isWin && T > 2.0 && (
              <g transform={`translate(740 65) scale(${slam(T, 2.0)})`}>
                <circle r={46} fill={GOLD} {...O} strokeWidth={5} />
                <path d="M -20 0 L -5 16 L 22 -16" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
              </g>
            )}
          </g>
        );
      })}
    </g>
    <Sign T={T} at={day} x={540} y={1440} text={"DAY 3"} size={130} fill="#fff3c0" rot={-3} />
  </Shot>
);

/** speech bubble with a name and the line typed while it is spoken */
const Say: React.FC<{ T: number; win: Win; who: string; color: string; text: string; y?: number; out?: number }> = ({ T, win, who, color, text, y = 560, out = win[1] + 0.8 }) => {
  if (T < win[0] - 0.1 || T > out) return null;
  const lines = wrap(text, 28);
  const h = 110 + lines.length * 60;
  return (
    <g transform={`translate(540 ${y}) scale(${pop(T, win[0] - 0.1)})`}>
      <rect x={-460} y={-h / 2} width={920} height={h} rx={30} fill="#fff" {...O} />
      <text x={-420} y={-h / 2 + 50} fontFamily={mono} fontWeight={800} fontSize={30} fill={color}>
        {who}
      </text>
      {wrap(typed(T, win, text), 28).map((ln, j) => (
        <text key={j} x={-420} y={-h / 2 + 110 + j * 60} fontFamily={font} fontWeight={800} fontSize={50} fill={INK}>
          {ln}
        </text>
      ))}
    </g>
  );
};

const PhoneMe: React.FC<{ T: number; win: Win; text: string; at: number; day?: boolean; time: string; stamp: string }> = ({ T, win, text, at, day, time, stamp }) => (
  <Shot T={T} bg="#0c0f1e" vig={day ? 0.6 : 0.5}>
    <ChatPhone
      T={T}
      who="Me"
      time={time}
      date={day ? "THE DAY AFTER" : "TOMORROW"}
      battery={day ? 1 : 64}
      accent={day ? RED : undefined}
      shake={day && T > win[0] ? 5 : 0}
      buzzAt={at}
      msgs={[{ at, text: typed(T, win, text), color: day ? "#2a1418" : "#ffe1d8", ink: day ? "#ffd8d0" : undefined, stamp }]}
    />
    <NameTag T={T} at={at + 0.2} x={60} y={205} name="ME" role={day ? "THE DAY AFTER" : "TOMORROW"} color={day ? RED : "#8fd3ff"} />
  </Shot>
);

/** the photo from tomorrow: our bus at Maple Street, but the sign says 40 (Parts 1-2: Route 12) */
const BusPhoto: React.FC<{ T: number; at: number; circleAt: number; twelveAt: number; header: string }> = ({ T, at, circleAt, twelveAt, header }) => {
  const c = pop(T, circleAt, 0.3);
  return (
    <Shot T={T} bg="#141a33" vig={0.6}>
      <rect width={W} height={H} fill="#141a33" />
      <g transform={`translate(540 230) scale(${pop(T, at)})`}>
        <rect x={-380} y={-56} width={760} height={100} rx={20} fill="#0d0f17" stroke="#8fd3ff" strokeWidth={5} />
        <text y={14} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={38} fill="#cfe6ff">
          {header}
        </text>
      </g>
      <g transform={`translate(540 880) rotate(-3) scale(${pop(T, at + 0.2)})`}>
        <rect x={-420} y={-470} width={840} height={940} fill="#fff" {...O} strokeWidth={8} />
        <rect x={-380} y={-430} width={760} height={720} fill="#c9d3dd" />
        {/* stop pole */}
        <rect x={250} y={-260} width={12} height={540} fill="#555" />
        <rect x={150} y={-330} width={210} height={80} rx={8} fill="#1f7a4a" stroke={INK} strokeWidth={5} />
        <text x={255} y={-277} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={40} fill="#fff">
          MAPLE ST
        </text>
        {/* bus front */}
        <rect x={-330} y={-230} width={500} height={470} rx={40} fill="#f2c94c" {...O} strokeWidth={6} />
        <rect x={-300} y={-205} width={440} height={90} fill="#1b1b1b" />
        <text x={-80} y={-142} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={54} fill="#ffb000">
          40 · DOWNTOWN
        </text>
        <rect x={-300} y={-95} width={440} height={170} rx={14} fill="#9cc4e8" stroke={INK} strokeWidth={5} />
        <circle cx={-260} cy={150} r={26} fill="#fff7c0" stroke={INK} strokeWidth={4} />
        <circle cx={100} cy={150} r={26} fill="#fff7c0" stroke={INK} strokeWidth={4} />
        <text x={0} y={400} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={34} fill="#8a8478">
          TOMORROW · 6:40 AM
        </text>
        {c > 0 && <ellipse cx={-200} cy={-158} rx={92 * c} ry={64 * c} fill="none" stroke={RED} strokeWidth={10} />}
      </g>
      <Sign T={T} at={twelveAt} x={540} y={1500} text={"OUR BUS: 12"} size={110} fill="#ffe1d8" rot={-4} />
    </Shot>
  );
};

const ChoiceCards: React.FC<{ T: number; at: number; vote: number; a: [string, string, string]; b: [string, string, string] }> = ({ T, at, vote, a, b }) => {
  const pa = pop(T, at);
  const pb = pop(T, at + 1.3);
  const pulse = 1 + 0.03 * Math.sin(T * 6);
  const Card = ({ y, s, color, letter, l }: { y: number; s: number; color: string; letter: string; l: [string, string, string] }) => (
    <g transform={`translate(540 ${y}) scale(${s * pulse})`}>
      <rect x={-470} y={-300} width={940} height={600} rx={40} fill={INK} transform="translate(14 16)" />
      <rect x={-470} y={-300} width={940} height={600} rx={40} fill={color} {...O} strokeWidth={10} />
      <circle cx={-330} cy={-160} r={90} fill="#fff" {...O} />
      <text x={-330} y={-125} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill={color}>
        {letter}
      </text>
      <text x={40} y={-110} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={84} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">
        {l[0]}
      </text>
      <text x={0} y={40} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={104} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">
        {l[1]}
      </text>
      <text x={0} y={200} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={42} fill="#fff">
        {l[2]}
      </text>
    </g>
  );
  return (
    <Shot T={T} vig={0.5}>
      <rect width={W} height={H} fill="#0b0d16" />
      <Card y={640} s={pa} color={RED} letter="A" l={a} />
      <Card y={1320} s={pb} color={GREEN} letter="B" l={b} />
      {T > vote && (
        <g transform={`translate(540 985) scale(${slam(T, vote)}) rotate(-4)`}>
          <rect x={-200} y={-70} width={400} height={140} rx={16} fill={GOLD} {...O} strokeWidth={9} />
          <text y={42} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill={INK}>
            VOTE
          </text>
        </g>
      )}
      {T > vote + 0.7 && (
        <g transform={`translate(0 ${(1 - r01(T, vote + 0.7, vote + 1.1, OUT)) * 300})`}>
          <rect y={1700} width={W} height={220} fill={GOLD} />
          <text x={540} y={1790} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={56} fill={INK}>
            TEXTS FROM TOMORROW · PART 4
          </text>
          <text x={540} y={1870} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={46} fill={BRICK}>
            YOU DECIDE · COMMENT A OR B
          </text>
        </g>
      )}
    </Shot>
  );
};

// ── 3A: TELL SAM THE TRUTH ──────────────────────────────────────────────────
const CA = CLIPS3A;
const A1Hand: React.FC<{ T: number }> = ({ T }) => {
  const give = r01(T, 6.3, 7.4, OUT);
  const laugh = T > 9.5 && T < 10.6;
  return (
    <Shot T={T} vig={0.55}>
      <Bedroom T={T} lamp={1} />
      <Toon>
        <Kid x={330} y={1560} s={1.05} expr={T > 11 ? "sad" : "neutral"} look={[0.8, 0.2]} />
        <Sam x={760} y={1580} s={1.05} expr={T > 10.6 ? (T > CA.SAM_A1[0] ? "surprised" : "neutral") : "happy"} look={[-0.4, 0.8]} talk={laugh || (T > CA.SAM_A1[0] && T < CA.SAM_A1[1])} />
      </Toon>
      <SmallPhone x={470 + give * 200} y={1180 + give * 40} s={0.7} rot={-10 + give * 20} glow={1} T={T} label="ME" />
      <Sign T={T} at={4.3} out={6.2} x={540} y={420} text={"RULE 2: BROKEN"} size={100} fill="#ffe1d8" rot={-3} />
      {laugh && (
        <Sign T={T} at={9.5} out={10.6} x={820} y={980} text={"HA!"} size={90} fill="#fff3c0" rot={6} />
      )}
      <Say T={T} win={CA.SAM_A1} who="SAM" color={SAMC} text="It says I don't come home. Which day?" y={560} />
    </Shot>
  );
};

const A4Bus: React.FC<{ T: number }> = ({ T }) => {
  const hold = r01(T, 32.6, 33.6, OUT);
  return (
    <Shot T={T} vig={0.45} cold={false}>
      <BusInside T={T} speed={1.2} />
      <Seat x={540} y={1560} />
      <Toon>
        <Kid x={350} y={1600} s={0.95} pose="sit" expr="neutral" look={[0.7, 0.2]} />
        <Sam x={730} y={1600} s={0.95} pose="sit" expr="sad" look={[-0.3, 0.8]} />
      </Toon>
      <SmallPhone x={720 - hold * 190} y={1420 - hold * 120} s={0.55 + hold * 0.15} rot={8 - hold * 8} glow={hold} T={T} label="SAM" />
      <Sign T={T} at={29.46} out={31.3} x={540} y={420} text={"6:40 AM"} size={100} fill="#fff3c0" />
      <Sign T={T} at={31.34} x={540} y={620} text={"SAM IS QUIET."} size={90} fill="#d8e6ff" />
    </Shot>
  );
};

const A5SamPhone: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} bg="#0c0f1e" vig={0.55}>
    <ChatPhone
      T={T}
      who="Sam"
      initial="S"
      time="6:41"
      date="TOMORROW"
      accent={SAMC}
      buzzAt={34.7}
      msgs={[{ at: 34.75, text: typed(T, [34.8, CA.SAM_A2[1]], "Don't trust what their phone says."), color: "#fff0dc", stamp: "Tomorrow · 6:41 AM" }]}
    />
    <NameTag T={T} at={35.6} x={60} y={205} name="SAM'S PHONE" role="FROM SAM'S OWN NUMBER" color={SAMC} />
  </Shot>
);

const A6Confess: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} vig={0.5} cold={false}>
    <BusInside T={T} speed={1.2} />
    <Seat x={540} y={1560} />
    <Toon>
      <Kid x={350} y={1600} s={0.95} pose="sit" expr="surprised" look={[0.8, 0]} />
      <Sam x={730} y={1600} s={0.95} pose="sit" expr="sad" look={[-0.8, 0.2]} talk={T > CA.SAM_A3[0] && T < CA.SAM_A3[1]} />
    </Toon>
    <Say T={T} win={CA.SAM_A3} who="SAM" color={SAMC} text="I got mine three days ago. I didn't tell you either." y={600} />
  </Shot>
);

const A7TwoPhones: React.FC<{ T: number }> = ({ T }) => {
  const Big = ({ x, at, who, col, line }: { x: number; at: number; who: string; col: string; line: string }) => (
    <g transform={`translate(${x} 950) scale(${pop(T, at)})`}>
      <rect x={-230} y={-420} width={460} height={840} rx={56} fill="#15161c" {...O} strokeWidth={8} />
      <rect x={-205} y={-395} width={410} height={790} rx={40} fill="#f3f1ec" />
      <text y={-300} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={52} fill={col}>
        {who}
      </text>
      <text y={-250} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={28} fill="#8a8478">
        TOMORROW
      </text>
      {wrap(line, 14).map((ln, j) => (
        <text key={j} y={-120 + j * 64} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={50} fill={INK}>
          {ln}
        </text>
      ))}
    </g>
  );
  const clash = T > 48.4 ? Math.sin(T * 50) * 4 * Math.exp(-(T - 48.4) * 3) : 0;
  return (
    <Shot T={T} bg="#0c0f1e" vig={0.55}>
      <rect width={W} height={H} fill="#0c0f1e" />
      <g transform={`translate(${clash} 0)`}>
        <Big x={290} at={46.0} who="YOUR PHONE" col="#3d8bff" line="You told. Now it changes." />
        <Big x={790} at={47.14} who="SAM'S PHONE" col={SAMC} line="Don't trust their phone." />
      </g>
      <Sign T={T} at={48.37} x={540} y={1470} text={"THEY DON'T AGREE."} size={96} fill="#ffe1d8" rot={-3} />
    </Shot>
  );
};

const A8Night: React.FC<{ T: number }> = ({ T }) => {
  const clock = T < 54.2 ? "8:58" : T < 55.4 ? "9:00" : T < 56.2 ? "10:00" : "12:00";
  const msgs: Msg[] = [{ at: 50.9, text: "You okay?", color: "#dbe9ff", stamp: T > 53.2 ? "You · 8:58 PM · Not read" : "You · 8:58 PM · Delivered" }];
  return (
    <Shot T={T} bg="#0c0f1e" vig={0.6}>
      <ChatPhone T={T} who="Sam" initial="S" time={clock} date="TODAY" accent={SAMC} msgs={msgs} />
      {[
        [54.2, "9 PM"],
        [55.39, "10 PM"],
        [56.23, "MIDNIGHT"],
      ].map(([at, t], i) => (
        <Sign key={i} T={T} at={at as number} out={i < 2 ? ([55.39, 56.23][i] as number) : 57.1} x={540} y={1180} text={t as string} size={110} fill="#d8e6ff" />
      ))}
      <Sign T={T} at={57.15} x={540} y={1430} text={"SAM'S TEXTS: STOPPED"} size={76} fill="#ffe1d8" rot={-3} />
    </Shot>
  );
};

const SCENES_A: [number, React.FC<{ T: number }>][] = [
  [0, ({ T }) => <Poll T={T} win={0} day={3.06} />],
  [6.0, A1Hand],
  [17.0, ({ T }) => <PhoneMe T={T} win={CA.TM} text="You told. Now it changes." at={17.2} time="9:40" stamp="Tomorrow · 9:40 PM" />],
  [22.3, ({ T }) => <PhoneMe T={T} win={CA.DA_A} text="Ask Sam… about Sam's phone." at={22.55} day time="3:14" stamp="The day after · 3:14 AM" />],
  [29.3, A4Bus],
  [34.5, A5SamPhone],
  [41.6, A6Confess],
  [45.8, A7TwoPhones],
  [49.5, A8Night],
  [59.5, ({ T }) => <BusPhoto T={T} at={59.62} circleAt={65.95} twelveAt={66.6} header="NEW PHOTO · FROM: TOMORROW" />],
  [68.6, ({ T }) => <ChoiceCards T={T} at={68.8} vote={71.54} a={["TRUST", "SAM'S PHONE", "SAM GOT TEXTS FIRST"]} b={["TRUST", "YOUR PHONE", "IT'S BEEN RIGHT 3/3"]} />],
];
const STATUS_A: [number, string][] = [
  [0, "YOU CHOSE: THE TRUTH"],
  [4.3, "RULE 2: BROKEN"],
  [12.5, "SAM: KNOWS"],
  [17.2, "TOMORROW-YOU: FURIOUS"],
  [22.55, "BATTERY 1%"],
  [29.46, "SAM: QUIET"],
  [34.7, "SAM HAS A PHONE TOO"],
  [46.0, "TWO TOMORROWS"],
  [52.3, "SAM: NOT READ"],
  [57.15, "SAM: NO REPLY"],
  [59.6, "PHOTO: ROUTE 40?"],
];
const clockA = (T: number) => (T < 17 ? "8:1" + Math.min(9, Math.floor(T / 2)) + " PM" : T < 22.3 ? "9:40 PM" : T < 29.3 ? "3:14 AM" : T < 49.5 ? "6:4" + Math.min(9, Math.floor((T - 29.3) / 3)) + " AM" : T < 56.2 ? "8:58 PM" : "12:00 AM");

// ── 3B: LIE + DELETE EVERYTHING ─────────────────────────────────────────────
const CB = CLIPS3B;
const B1Lie: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} vig={0.55}>
    <Bedroom T={T} lamp={1} />
    <Toon>
      <Kid x={330} y={1560} s={1.05} expr={T > CB.LIE[0] && T < CB.LIE[1] ? "happy" : "squeeze"} look={[0.8, 0]} talk={T > CB.LIE[0] && T < CB.LIE[1]} />
      <Sam x={760} y={1580} s={1.05} expr={T > 11.2 ? "sad" : "neutral"} look={[-0.8, 0.1]} talk={T > CB.SAM_B1[0] && T < CB.SAM_B1[1]} />
    </Toon>
    <SmallPhone x={420} y={1250} s={0.6} rot={-12} glow={0.8} T={T} label="ME" />
    <Say T={T} win={CB.LIE} who="YOU" color="#3d8bff" text="It's a prank app. It texts you fake stuff." y={520} out={CB.SAM_B1[0] - 0.15} />
    <Say T={T} win={CB.SAM_B1} who="SAM" color={SAMC} text="…Okay. Weird app." y={520} out={11.1} />
    <Sign T={T} at={11.27} x={540} y={560} text={"SAM DOESN'T LAUGH."} size={84} fill="#d8e6ff" rot={-2} />
  </Shot>
);

const DEL: [string, number][] = [
  ["In ten seconds, the dog knocks your water off the desk.", 18.63],
  ["Mom calls. She forgot her keys.", 19.43],
  ["Tomorrow, do NOT get on the 6:40 bus.", 20.36],
  ["7th stop. Maple Street. Do NOT let Sam get off.", 21.36],
];
const B2Delete: React.FC<{ T: number }> = ({ T }) => {
  const gone = DEL.filter(([, t]) => T >= t + 0.35).length;
  const msgs: Msg[] = DEL.slice(gone).map(([text]) => ({ at: 0, text, color: "#ffe1d8", stamp: "Tomorrow" }));
  const dying = DEL.findIndex(([, t]) => T >= t && T < t + 0.35);
  const empty = T > 24.2;
  return (
    <Shot T={T} bg="#0c0f1e" vig={0.6}>
      <ChatPhone T={T} who="Me" time={T < 22.6 ? "11:58" : "11:59"} date="TOMORROW" msgs={empty ? [] : msgs}>
        {dying >= 0 && dying === gone && <rect x={-380} y={-440} width={660} height={200} rx={34} fill={RED} opacity={0.5 * (1 - (T - DEL[dying][1]) / 0.35)} />}
        {empty && (
          <text y={0} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={44} fill="#8a8478" opacity={r01(T, 24.2, 24.8)}>
            No messages
          </text>
        )}
      </ChatPhone>
      <Sign T={T} at={13.47} out={22.6} x={540} y={1530} text={"11:58 PM"} size={100} fill="#d8e6ff" />
      <Sign T={T} at={22.64} x={540} y={1530} text={"11:59 PM"} size={100} fill="#d8e6ff" />
      <NameTag T={T} at={14.77} x={60} y={205} name="RULE 3" role="DELETE EVERYTHING" color={GREEN} />
    </Shot>
  );
};

const B3Midnight: React.FC<{ T: number }> = ({ T }) => {
  if (T < 28.5) {
    return (
      <Shot T={T} bg="#05060a" vig={0.7}>
        <rect width={W} height={H} fill="#05060a" />
        <g transform={`translate(540 900) scale(${slam(T, 27.5)})`}>
          <rect x={-330} y={-120} width={660} height={240} rx={24} fill="#0c0c10" {...O} strokeWidth={8} />
          <text y={60} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={170} fill="#ff4d4d">
            12:00
          </text>
        </g>
      </Shot>
    );
  }
  const sam = T > 31.9;
  return (
    <Shot T={T} bg="#0c0f1e" vig={0.6}>
      <ChatPhone
        T={T}
        who={sam ? "Sam" : "…"}
        initial={sam ? "S" : "?"}
        time="12:00"
        date={sam ? "TOMORROW" : "UNKNOWN"}
        accent={sam ? SAMC : "#8a8478"}
        buzzAt={28.55}
        msgs={T > CB.SAM_B2[0] - 0.9 ? [{ at: CB.SAM_B2[0] - 0.9, text: typed(T, [CB.SAM_B2[0] - 0.9, CB.SAM_B2[1]], "Why did you lie to me?"), color: "#fff0dc", stamp: "Tomorrow · 12:00 AM" }] : []}
      />
      <NameTag T={T} at={32.0} x={60} y={205} name="SAM" role="DATED: TOMORROW" color={SAMC} />
    </Shot>
  );
};

const B4Scroll: React.FC<{ T: number }> = ({ T }) => {
  const scroll = r01(T, 36.9, 37.9, OUT);
  return (
    <Shot T={T} bg="#0c0f1e" vig={0.6}>
      <g transform={`translate(0 ${(1 - scroll) * -120})`}>
        <ChatPhone T={T} who="Sam" initial="S" time="12:01" date="TODAY" accent={SAMC} msgs={[{ at: 0, text: "see u at the bus 🚌", stamp: "Today · 7:02 AM" }, { at: 0, text: "ok", stamp: "Today · 9:12 PM" }]}>
          {T > 40.7 && <ellipse cx={-280} cy={-200} rx={100 * pop(T, 40.74)} ry={70 * pop(T, 40.74)} fill="none" stroke={RED} strokeWidth={10} />}
        </ChatPhone>
      </g>
      <Sign T={T} at={39.74} out={42.3} x={540} y={1450} text={"9:12 PM"} size={100} fill="#d8e6ff" />
      <Sign T={T} at={42.3} out={44.2} x={540} y={1450} text={"SINCE THEN: NOTHING"} size={80} fill="#d8e6ff" />
      <Sign T={T} at={44.2} x={540} y={1450} text={"SAM'S TEXTS: STOPPED"} size={76} fill="#ffe1d8" rot={-3} />
    </Shot>
  );
};

const B7Biscuit: React.FC<{ T: number }> = ({ T }) => {
  const walk = r01(T, 63.5, 65.3);
  const sit = T > 65.4;
  return (
    <Shot T={T} vig={0.65}>
      <rect width={W} height={H} fill="#141833" />
      {/* hallway + front door */}
      <rect y={1400} width={W} height={520} fill="#1d2140" />
      <rect x={640} y={560} width={360} height={860} rx={10} fill="#5a3b2a" {...O} strokeWidth={8} />
      <circle cx={690} cy={1010} r={18} fill={GOLD} {...O} strokeWidth={4} />
      <rect x={700} y={640} width={240} height={120} rx={10} fill="#2c3a63" {...O} strokeWidth={5} />
      <Toon>
        <Dog x={200 + walk * 420} y={1500 + (sit ? 0 : Math.abs(Math.sin(T * 9)) * -8)} s={0.95} expr="meh" headTilt={sit ? -6 : 0} look={[1, -0.3]} wag={sit ? 0.6 : 0} />
      </Toon>
      <NameTag T={T} at={63.6} x={60} y={205} name="BISCUIT" role="KNOWS SOMETHING" color={GOLD} />
    </Shot>
  );
};

const SCENES_B: [number, React.FC<{ T: number }>][] = [
  [0, ({ T }) => <Poll T={T} win={1} day={3.67} />],
  [4.6, B1Lie],
  [13.2, B2Delete],
  [27.3, B3Midnight],
  [36.7, B4Scroll],
  [46.7, ({ T }) => <PhoneMe T={T} win={CB.DA_B} text="You deleted the photo. Look at the bus number." at={46.85} day time="3:14" stamp="The day after · 3:14 AM" />],
  [53.7, ({ T }) => <BusPhoto T={T} at={53.85} circleAt={60.71} twelveAt={61.38} header="TRASH · 1 PHOTO · FROM: TOMORROW" />],
  [63.3, B7Biscuit],
  [67.0, ({ T }) => <ChoiceCards T={T} at={67.2} vote={71.31} a={["CALL", "SAM NOW", "NO RULE AGAINST IT"]} b={["TEXT", "BACK", "BREAKS RULE 1"]} />],
];
const STATUS_B: [number, string][] = [
  [0, "YOU CHOSE: THE LIE"],
  [11.27, "SAM: DOESN'T BELIEVE YOU"],
  [14.77, "RULE 3: DELETING…"],
  [24.9, "MESSAGES: 0"],
  [28.56, "UNKNOWN SENDER"],
  [32.0, "SAM: FROM TOMORROW?"],
  [44.2, "SAM: NO REPLY"],
  [46.85, "BATTERY 1%"],
  [55.26, "TRASH: 1 PHOTO"],
  [63.5, "BISCUIT: AT THE DOOR"],
];
const clockB = (T: number) => (T < 13.2 ? "9:1" + Math.min(9, 4 + Math.floor(T / 2)) + " PM" : T < 22.6 ? "11:58 PM" : T < 27.5 ? "11:59 PM" : T < 36.7 ? "12:00 AM" : T < 46.7 ? "12:01 AM" : "3:14 AM");

// ── HUD + captions ──────────────────────────────────────────────────────────
const Hud: React.FC<{ T: number; status: [number, string][]; clock: string; end: number }> = ({ T, status, clock, end }) => {
  const [lastT, st] = [...status].reverse().find(([t]) => T >= t)!;
  const bump = Math.exp(-(T - lastT) * 6);
  const danger = /NO REPLY|STOPPED|40|DOOR|1%/.test(st);
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <g transform="translate(36 40)">
        <rect x={8} y={9} width={330} height={150} rx={12} fill="#000" opacity={0.7} />
        <rect width={330} height={150} rx={12} fill="#14110f" stroke={GOLD} strokeWidth={6} />
        <circle cx={300} cy={36} r={12} fill={RED} opacity={Math.floor(T * 2) % 2 ? 1 : 0.4} />
        <text x={22} y={48} fontFamily={font} fontWeight={900} fontSize={34} letterSpacing={2} fill={GOLD}>
          PART 3 OF 7
        </text>
        <text x={22} y={118} fontFamily={mono} fontWeight={800} fontSize={54} fill="#fff">
          DAY 3
        </text>
      </g>
      <g transform="translate(704 40)">
        <rect x={8} y={9} width={340} height={150} rx={12} fill="#000" opacity={0.7} />
        <rect width={340} height={150} rx={12} fill="#14110f" stroke={danger ? RED : "#8fd3ff"} strokeWidth={6} />
        <text x={22} y={48} fontFamily={font} fontWeight={900} fontSize={26} letterSpacing={2} fill="#8fd3ff">
          TEXTS STOP IN 5 DAYS
        </text>
        <text x={22} y={118} fontFamily={mono} fontWeight={800} fontSize={52} fill="#fff">
          {clock}
        </text>
      </g>
      {T < end && (
        <g transform={`translate(540 1868) scale(${1 + 0.12 * bump})`}>
          <rect x={-330} y={-38} width={660} height={64} rx={10} fill="#0d0f17" stroke={danger ? RED : "#3b4256"} strokeWidth={4} opacity={0.92} />
          <text y={8} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={34} fill={danger ? "#ff9a8f" : "#cfe6ff"}>
            {st}
          </text>
        </g>
      )}
    </svg>
  );
};

const Captions: React.FC<{ T: number; words: [string, number, number][]; hide: [number, number][] }> = ({ T, words, hide }) => {
  if (hide.some(([a, b]) => T >= a && T < b)) return null;
  const groups: number[][] = [];
  let g: number[] = [];
  words.forEach(([w], i) => {
    g.push(i);
    if (g.length >= 3 || /[.?!,:…"]$/.test(w)) {
      groups.push(g);
      g = [];
    }
  });
  if (g.length) groups.push(g);
  const gi = groups.findIndex((gr, i) => T >= words[gr[0]][1] - 0.05 && (i + 1 >= groups.length || T < words[groups[i + 1][0]][1] - 0.05));
  if (gi < 0) return null;
  const gr = groups[gi];
  if (T > words[gr[gr.length - 1]][2] + 0.6) return null;
  const p = interpolate((T - words[gr[0]][1]) * 30, [0, 5], [0.86, 1], { ...C, easing: BACK });
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top: 1640, textAlign: "center", transform: `scale(${p})` }}>
      {gr.map((i) => {
        const [w, s0] = words[i];
        const next = words[i + 1]?.[1] ?? 999;
        const on = T >= s0 - 0.03;
        const cur = on && T < next - 0.03;
        return (
          <span
            key={i}
            style={{
              fontFamily: font,
              fontWeight: 900,
              fontSize: 84,
              lineHeight: 1.1,
              color: cur ? GOLD : on ? "#fff" : "rgba(255,255,255,0.35)",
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

const Part3: React.FC<{ scenes: [number, React.FC<{ T: number }>][]; status: [number, string][]; clock: (T: number) => string; words: [string, number, number][]; end: number }> = ({ scenes, status, clock, words, end }) => {
  const T = useT() / 30;
  let si = 0;
  scenes.forEach(([t], i) => {
    if (T >= t) si = i;
  });
  const [t0, Scene] = scenes[si];
  const flash = Math.max(0, 1 - (T - t0) / 0.12) * (si > 0 ? 1 : 0);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <PrintDefs />
      <Scene T={T} />
      {flash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: flash * 0.45 }} />}
      <Hud T={T} status={status} clock={clock(T)} end={end} />
      <Captions T={T} words={words} hide={[[0, 2.6], [end, 999]]} />
    </AbsoluteFill>
  );
};

export const TextsTomorrow3A: React.FC = () => <Part3 scenes={SCENES_A} status={STATUS_A} clock={clockA} words={WORDS3A} end={68.6} />;
export const TextsTomorrow3B: React.FC = () => <Part3 scenes={SCENES_B} status={STATUS_B} clock={clockB} words={WORDS3B} end={67.0} />;

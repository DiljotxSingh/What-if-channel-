import React from "react";
import { interpolate } from "remotion";
import { INK, Kid } from "../demo/Kid";
import { Person } from "../characters/Person";
import { Cam, EASE, OUT, kf, shake } from "../ep05/motion";
import { Say } from "../ep05/kit5";
import { Lids, Pillow, PovArm } from "../ep08/kit8";
import { BRICK, Drop, GOLD, Label, TEAL, Toon, drop, loopX } from "../style2/fastkit";
import {
  Battery,
  Bench,
  Boombox,
  Car85,
  CoffeePot,
  Cray,
  Diner,
  EmptyLot,
  Mug,
  Mutt,
  Newspaper,
  Note,
  Phone,
  PhotoCard,
  ScrCall,
  ScrMap,
  ScrMusic,
  Shot,
  StatusBar,
  Stool,
  StoreCounter,
  Street85,
  Tag,
  ramp,
  rnd,
  useScene9,
} from "./kit9";

const Y = "adult" as const;
const ME = { age: Y, outfit: "hoodie" as const };

/** Diner counter scene base: kid on a stool (left), trucker (right), waitress behind the counter. */
const DinerBase: React.FC<{ f: number; kidExpr?: "neutral" | "surprised" | "curious" | "happy" | "sad"; truckerExpr?: "neutral" | "surprised" | "curious" | "happy"; phone?: React.ReactNode; tv?: React.ReactNode; waitress?: boolean; freeze?: boolean }> = ({
  f,
  kidExpr = "neutral",
  truckerExpr = "curious",
  phone,
  tv,
  waitress = true,
  freeze,
}) => (
  <>
    <Diner tv={tv} />
    <Toon>
      {waitress && <Person who="waitress" x={1500} y={760} s={0.78} expr={freeze ? "surprised" : "neutral"} look={[-0.8, 0.1]} />}
      <Stool x={720} />
      <Stool x={1180} />
      <Kid x={720} y={980} s={0.78} {...ME} pose="sit" turn={0.3} expr={kidExpr} look={[0.8, -0.1]} leftHand={[160, -470]} rightHand={[230, -480]} />
      <Person who="trucker" x={1180} y={980} s={0.8} pose="sit" flip turn={0.3} expr={truckerExpr} look={[-0.9, 0]} leftHand={[-150, -400]} rightHand={[-170, -360]} />
      <Mug x={1040} y={548} s={0.9} />
    </Toon>
    {phone}
    {freeze && <rect x={-200} y={-200} width={2400} height={1500} fill="#fff" opacity={0.06 + 0.04 * Math.sin(f / 3)} />}
  </>
);

// 01 · hook: the waitress drops the coffee pot — because the glass rectangle lit up the diner
export const S01Hook: React.FC = () => {
  const { f, c } = useScene9("hook");
  const fall = ramp(f, 10, 34, EASE);
  const light = ramp(f, c("glass") - 6, c("glass") + 6);
  return (
    <Shot
      over={
        <>
          <Label text="1985" x={1620} y={640} at={4} size={90} band={BRICK} sub="SOMEWHERE IN AMERICA" />
          {f > 36 && f < 60 && <text x={1500} y={700} fontFamily="Inter Display" fontWeight={900} fontSize={110} fill={INK} transform="rotate(-8 1500 700)">CRASH!</text>}
        </>
      }
    >
      <Cam keys={[[0, 1.35, 1350, 560], [40, 1.35, 1300, 560], [c("glass"), 1.1, 1060, 560], [c("flash"), 1.15, 1040, 560]]} shakeAt={[34]}>
        <DinerBase f={f} kidExpr={f > c("glass") ? "happy" : "neutral"} truckerExpr="surprised" />
        <Toon>
          <CoffeePot x={1500 + fall * 60} y={540 + fall * 380} rot={fall * 120} s={0.9} />
        </Toon>
        {f > 34 && Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={1560 + (rnd(i) - 0.5) * 300 * ramp(f, 34, 46)} cy={940 - rnd(i + 3) * 140 * ramp(f, 34, 46)} r={14} fill="#5a3420" opacity={1 - ramp(f, 46, 70)} />)}
        {/* phone light */}
        <g opacity={light}>
          <path d="M 925 600 L 500 -200 L 1500 -200 Z" fill="#fff6c8" opacity={0.35} />
          <circle cx={925} cy={600} r={60} fill="#fffbe6" />
        </g>
        <Toon>
          <Phone x={925} y={610} s={0.16} rot={-12} />
        </Toon>
      </Cam>
    </Shot>
  );
};

// 02 · close-up: flashlight off / on / off — "Do that again"
export const S02Flash: React.FC = () => {
  const { f, c } = useScene9("flash");
  const t0 = c("off1");
  const on = f < t0 ? true : f < t0 + 14 ? false : f < t0 + 30 ? true : f < t0 + 44 ? false : true;
  return (
    <Shot
      bg="#1a1410"
      over={
        <>
          <Label text="A FLASHLIGHT" x={960} y={190} at={2} out={c("again") - 6} size={70} band={GOLD} />
          {f >= t0 && f < t0 + 50 && <text x={1500} y={360} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={120} fill={on ? INK : "#fff8e6"}>{on ? "ON." : "OFF."}</text>}
          <Say text={"DO THAT\nAGAIN."} x={1450} y={300} at={c("again")} size={64} tail={[1600, 560]} />
        </>
      }
    >
      <Cam keys={[[0, 1, 960, 540], [80, 1.06, 960, 540]]}>
        <Diner />
        {!on && <rect x={-200} y={-200} width={2400} height={1500} fill="#000" opacity={0.55} />}
        {on && <path d="M 900 520 L 300 -400 L 1700 -400 Z" fill="#fff6c8" opacity={0.4} />}
        <Toon>
          <PovArm kind="kid" side={-1} hand={[860, 700]} rot={-10} />
          <Phone x={900} y={560} s={0.7} rot={-8} screen="#0e1420">
            <StatusBar pct={21} />
            <circle cx={0} cy={180} r={60} fill={on ? "#fff" : "#2a3040"} />
            <text x={0} y={-60} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={40} fill="#fff">Flashlight</text>
          </Phone>
          {f >= c("again") - 10 && <Person who="trucker" x={1660} y={1240} s={0.9} flip expr="surprised" look={[-0.8, -0.2]} />}
        </Toon>
      </Cam>
    </Shot>
  );
};

// 03 · selfie camera: he sees his own face on a screen thinner than a pancake; drops his fork
export const S03Camera: React.FC = () => {
  const { f, c } = useScene9("camera");
  const flip = ramp(f, 10, 30);
  const forkF = c("fork");
  return (
    <Shot
      over={
        <>
          <Label text={"HIS OWN FACE.\nMOVING. IN COLOUR."} x={960} y={200} at={c("ownFace")} out={c("thinner") - 4} size={56} />
          <Drop x={960} y={230} at={c("thinner")}>
            <Label text="THINNER THAN A PANCAKE" x={960} y={0} at={c("thinner")} out={c("fork") - 2} size={56} band={GOLD} rot={-3} mode="slide" />
          </Drop>
          {f > forkF && f < forkF + 26 && <text x={1300} y={980} fontFamily="Inter Display" fontWeight={900} fontSize={80} fill={INK}>CLINK!</text>}
        </>
      }
    >
      <Cam keys={[[0, 1.2, 1050, 520], [c("ownFace"), 1.45, 1120, 470], [c("fork"), 1.3, 1100, 560]]}>
        <DinerBase f={f} kidExpr="happy" truckerExpr={f > c("ownFace") ? "surprised" : "curious"} />
        <Toon>
          <g transform={`translate(1010 560) rotate(${-10 + flip * 20}) scale(${0.26 * (1 - Math.abs(flip - 0.5) * 0.0)}) `}>
            <Phone x={0} y={0} s={1} screen="#2a3a4a">
              {flip > 0.5 && (
                <g transform="translate(0 260) scale(0.62)">
                  <Person who="trucker" x={0} y={0} s={1} expr={f > c("ownFace") + 10 ? "surprised" : "curious"} look={[0, 0]} />
                </g>
              )}
              <StatusBar pct={21} />
            </Phone>
          </g>
          {f > forkF && <path d={`M ${1050} ${560 + ramp(f, forkF, forkF + 14) * 400} l 10 -90 l 10 90`} stroke="#c4ccd4" strokeWidth={10} transform={`rotate(${ramp(f, forkF, forkF + 14) * 200} 1060 ${560 + ramp(f, forkF, forkF + 14) * 400})`} />}
        </Toon>
      </Cam>
    </Shot>
  );
};

// 04 · press play: a song from the future fills the diner — nobody moves
export const S04Play: React.FC = () => {
  const { f, c } = useScene9("play");
  const n1 = c("nobody1");
  const freeze = f >= n1;
  return (
    <Shot
      over={
        <>
          <Label text={"A SONG FROM\n35 YEARS IN THE FUTURE"} x={1380} y={210} at={20} out={n1 - 4} size={54} band={TEAL} />
          <Label text="NOBODY MOVES." x={960} y={200} at={n1 + 2} size={90} />
        </>
      }
    >
      <Cam keys={[[0, 1.0, 960, 540], [n1, 1.08, 960, 540], [n1 + 40, 1.12, 960, 530]]}>
        <DinerBase f={freeze ? n1 : f} kidExpr="happy" truckerExpr="surprised" freeze={freeze} />
        <Toon>
          <Person who="barista" x={260} y={1000} s={0.72} flip expr={freeze ? "surprised" : "neutral"} look={[1, 0]} />
          <Person who="patel" x={1760} y={1000} s={0.72} expr={freeze ? "surprised" : "curious"} look={[-1, 0]} />
          <Phone x={925} y={610} s={0.18} rot={-12} screen="#2a1b3d">
            <ScrMusic t={f / 300} />
          </Phone>
        </Toon>
        {!freeze &&
          Array.from({ length: 8 }).map((_, i) => {
            const t = ((f + i * 18) % 90) / 90;
            return (
              <text key={i} x={925 + Math.sin(i * 2 + t * 6) * 120 + (i - 4) * 60} y={560 - t * 420} fontSize={70} fill={i % 2 ? GOLD : "#fff"} opacity={1 - t} stroke={INK} strokeWidth={4} paintOrder="stroke">
                {i % 2 ? "♪" : "♫"}
              </text>
            );
          })}
      </Cam>
    </Shot>
  );
};

// 05 · Cray-2: fills a room, liquid bath — your phone: hundreds of times faster, cracked case
export const S05Cray: React.FC = () => {
  const { f, c } = useScene9("cray");
  const split = ramp(f, c("faster") - 6, c("faster") + 8);
  const cr = c("cracked");
  return (
    <Shot
      bg="#20242e"
      over={
        <>
          <Label text="CRAY-2 · 1985" x={960} y={150} at={4} size={66} band={GOLD} sub="FASTEST COMPUTER ON EARTH" />
          <Label text={"FILLS A ROOM\n+ A LIQUID BATH"} x={1420} y={200} at={c("fills")} out={c("faster") - 4} size={52} />
          <Label text={"HUNDREDS OF\nTIMES FASTER"} x={1440} y={200} at={c("faster") + 4} size={60} band={BRICK} />
          <Label text="(CRACKED CASE)" x={1440} y={860} at={cr + 4} size={48} rot={4} />
        </>
      }
    >
      <Cam keys={[[0, 1, 960, 540], [c("faster"), 1, 960, 540], [cr, 1.12, 1260, 560], [cr + 40, 1.2, 1300, 560]]} shakeAt={[cr + 2]}>
        <rect x={-200} y={-200} width={2400} height={1500} fill="#cfd6dc" />
        {Array.from({ length: 20 }).map((_, i) => (
          <rect key={i} x={-200 + i * 120} y={820} width={116} height={400} fill={i % 2 ? "#b8c0c8" : "#c8d0d8"} />
        ))}
        <g transform={`translate(${-split * 420} 0)`}>
          <Toon>
            <Cray x={900} y={900} s={0.95} />
            <Person who="okafor" x={1400} y={980} s={0.5} expr="happy" look={[-1, -0.4]} />
          </Toon>
        </g>
        {split > 0 && (
          <g opacity={split}>
            <path d="M 1060 -200 V 1300" stroke={INK} strokeWidth={12} />
            <Toon>
              <Phone x={1440} y={560} s={0.6} rot={6} screen="#1c2233">
                <text x={0} y={-60} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={70} fill="#fff">2026</text>
                <text x={0} y={20} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={30} fill="#9fd3ff">in your pocket</text>
                <StatusBar pct={21} />
              </Phone>
            </Toon>
          </g>
        )}
      </Cam>
    </Shot>
  );
};

// 06 · title: what if you woke up in 1985, with nothing but what's on your phone?
export const S06Title: React.FC = () => {
  const { f } = useScene9("title");
  const ph = drop(f, 50, 900);
  return (
    <Shot
      era="none"
      bg="#f1c36a"
      over={
        <>
          <Label text="WHAT IF YOU WOKE UP IN" x={960} y={170} at={4} size={72} />
          <Label text="1985" x={600} y={520} at={22} size={210} band={BRICK} mode="drop" rot={-5} />
          <Label text={"WITH ONLY\nYOUR PHONE?"} x={1380} y={840} at={70} size={74} band={TEAL} rot={3} />
        </>
      }
    >
      <rect x={-200} y={-200} width={2400} height={1500} fill="#f1c36a" />
      {Array.from({ length: 16 }).map((_, i) => (
        <path key={i} d={`M 960 540 L ${960 + Math.cos(i * 0.4 + f / 80) * 2000} ${540 + Math.sin(i * 0.4 + f / 80) * 2000}`} stroke="#f7d58a" strokeWidth={90} />
      ))}
      {f >= 50 && (
        <g transform={`translate(1380 ${470 + ph.y}) scale(${ph.sx} ${ph.sy})`}>
          <Toon>
            <Phone x={0} y={0} s={0.62} rot={8} screen="#16204a">
              <text x={0} y={-80} textAnchor="middle" fontFamily="Inter Display" fontWeight={300} fontSize={110} fill="#fff">9:41</text>
              <text x={0} y={0} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={28} fill="#ff8a7a">No Service</text>
              <StatusBar pct={21} />
            </Phone>
          </Toon>
        </g>
      )}
    </Shot>
  );
};

// 07 · six hours earlier: you wake up on a bus bench — something is very, very wrong
export const S07Bench: React.FC = () => {
  const { f, c } = useScene9("earlier");
  const open = ramp(f, c("wrong") - 30, c("wrong") - 6);
  const awake = f > c("wrong") - 10;
  return (
    <Shot
      over={
        <>
          <Label text="6 HOURS EARLIER" x={960} y={170} at={2} out={c("wrong") - 4} size={80} band={GOLD} />
          <Label text="SOMETHING IS VERY WRONG." x={960} y={170} at={c("wrong") + 6} size={64} band={BRICK} />
        </>
      }
    >
      <Cam keys={[[0, 1.0, 960, 540], [c("wrong"), 1.0, 960, 540], [c("wrong") + 30, 1.35, 900, 560]]}>
        <Street85 dawn />
        <Toon>
          <Bench x={900} y={900} s={1.1} />
          {awake ? (
            <Kid x={900} y={920} s={0.82} {...ME} pose="sit" expr="surprised" look={[0.6, -0.3]} leftHand={[-170, -330]} rightHand={[170, -330]} />
          ) : (
            <g transform="translate(900 720) rotate(-82)">
              <Kid x={0} y={0} s={0.8} {...ME} expr="neutral" eyesShut />
            </g>
          )}
        </Toon>
        {!awake && <text x={1100} y={560 - (f % 40)} fontFamily="Inter Display" fontWeight={900} fontSize={60} fill={INK} opacity={1 - (f % 40) / 40}>z</text>}
      </Cam>
      {!awake && f > c("wrong") - 34 && <Lids open={open} />}
    </Shot>
  );
};

// 08 · five minutes ago: in bed, scrolling, 2026
export const S08Bed: React.FC = () => {
  const { f } = useScene9("bed");
  return (
    <Shot era="26" bg="#141a2e" over={<Label text="5 MINUTES AGO" x={1400} y={190} at={4} size={70} band={TEAL} sub="IN BED · SCROLLING · 2026" />}>
      <Cam keys={[[0, 1.0, 960, 560], [120, 1.08, 960, 560]]}>
        <rect x={-200} y={-200} width={2400} height={1500} fill="#232c4a" />
        <rect x={-200} y={760} width={2400} height={600} fill="#2e3550" />
        <Toon>
          <rect x={300} y={640} width={1400} height={200} rx={30} fill="#d8d2c4" stroke={INK} strokeWidth={8} />
          <Pillow x={520} y={600} s={0.8} />
          <g transform="translate(1100 640) rotate(-90)">
            <Kid x={0} y={0} s={0.8} {...ME} expr="neutral" look={[0.6, -1]} leftHand={[60, -560]} rightHand={[110, -560]} />
          </g>
          <rect x={720} y={560} width={980} height={200} rx={40} fill="#4f6fbf" stroke={INK} strokeWidth={8} />
          <Phone x={620} y={420} s={0.16} rot={-70} screen="#3b4a8a" glow={1}>
            <rect x={-160} y={-300 + ((f * 8) % 200)} width={320} height={160} rx={16} fill="#6a7ac8" />
            <rect x={-160} y={-80 + ((f * 8) % 200)} width={320} height={160} rx={16} fill="#8a6ac8" />
          </Phone>
        </Toon>
      </Cam>
    </Shot>
  );
};

/** Looping 1985 traffic. */
const Traffic: React.FC<{ f: number; y?: number }> = ({ f, y = 1000 }) => (
  <>
    <Car85 x={loopX(f, 0, 9, 3400, 600)} y={y} s={0.75} color="#b8452f" dist={f * 9} />
    <Car85 x={loopX(f, 1500, 7, 3400, 600)} y={y} s={0.75} color="#3a6a9a" dist={f * 7} wagon />
    <Car85 x={loopX(f, 2600, 11, 3400, 600)} y={y} s={0.75} color="#c8a04a" dist={f * 11} />
  </>
);

// 09 · daylight: gasoline + hairspray; every car looks like a museum
export const S09Street: React.FC = () => {
  const { f, c } = useScene9("daylight");
  return (
    <Shot
      over={
        <>
          <Label text={"GASOLINE\n+ HAIRSPRAY"} x={960} y={210} at={30} out={c("cars") - 4} size={60} />
          <Label text="EVERY CAR = A MUSEUM" x={1380} y={180} at={c("cars") + 4} size={60} band={GOLD} />
        </>
      }
    >
      <Cam keys={[[0, 1, 960, 520], [200, 1.05, 1100, 520]]}>
        <Street85 />
        <Toon>
          <Bench x={500} y={760} s={0.8} />
          <Kid x={500} y={780} s={0.62} {...ME} expr="surprised" look={[f > 60 ? 0.9 : -0.9, 0]} />
          <Traffic f={f} />
        </Toon>
      </Cam>
    </Shot>
  );
};

// 10 · heart pounding: call Mom — no service; call 911 — no service
export const S10Calls: React.FC = () => {
  const { f, c } = useScene9("pounding");
  const beat = 1 + Math.max(0, Math.sin(f / 4)) * 0.04;
  const onPhone = f >= c("callMom") - 4;
  const who = f < c("call911") ? "Mom" : "911";
  const failed = (f >= c("noService1") && f < c("call911")) || f >= c("noService2");
  return (
    <Shot
      bg="#1a1410"
      over={
        <>
          {!onPhone && <Label text="♥ POUNDING" x={1440} y={200} at={6} size={60} band={BRICK} />}
          {failed && <Label text="NO SERVICE" x={1400} y={540} at={who === "Mom" ? c("noService1") : c("noService2")} size={80} band={BRICK} rot={-4} />}
        </>
      }
    >
      {!onPhone ? (
        <Cam keys={[[0, 1.9, 960, 320], [70, 2.0, 960, 320]]}>
          <Street85 />
          <g transform={`translate(960 900) scale(${beat}) translate(-960 -900)`}>
            <Toon>
              <Kid x={960} y={980} s={0.85} {...ME} expr="surprised" look={[0, 0.4]} />
            </Toon>
          </g>
        </Cam>
      ) : (
        <Cam keys={[[c("callMom"), 1, 960, 540], [c("maps"), 1.05, 960, 540]]} shakeAt={[c("noService1"), c("noService2")]}>
          <Street85 />
          <rect x={-200} y={-200} width={2400} height={1500} fill="#000" opacity={0.35} />
          <Toon>
            <PovArm kind="kid" side={1} hand={[1080, 820]} rot={10} />
            <Phone x={960} y={540} s={0.78} rot={-3}>
              <ScrCall who={who} failed={failed} />
            </Phone>
          </Toon>
        </Cam>
      )}
    </Shot>
  );
};

// 11 · Maps: a grey grid and a blue dot floating on nothing
export const S11Maps: React.FC = () => {
  const { f, c } = useScene9("maps");
  return (
    <Shot bg="#1a1410" over={<Label text={"A BLUE DOT\nON NOTHING"} x={1440} y={260} at={c("dot")} size={64} band={TEAL} />}>
      <Cam keys={[[0, 1, 960, 540], [c("dot"), 1.35, 960, 560]]}>
        <rect x={-200} y={-200} width={2400} height={1500} fill="#2a2420" />
        <Toon>
          <PovArm kind="kid" side={1} hand={[1080, 820]} rot={10} />
          <Phone x={960} y={540} s={0.78} rot={-3}>
            <ScrMap dot={ramp(f, 10, 20)} float={1} />
          </Phone>
        </Toon>
      </Cam>
    </Shot>
  );
};

// 12 · a man with a suitcase-sized radio looks at your hoodie, your shoes, crosses the street
export const S12Boombox: React.FC = () => {
  const { f, c } = useScene9("radio");
  const walkIn = kf(f, [[0, 2300], [c("hoodie") - 10, 1250]], OUT);
  const away = c("crosses");
  const mx = f < away ? walkIn : kf(f, [[away, 1250], [away + 50, 2400]], EASE);
  const my = f < away ? 900 : kf(f, [[away, 900], [away + 40, 1040]], EASE);
  const lookAt = f < c("hoodie") ? [-1, 0] : f < c("hoodie") + 40 ? [-1, 0.2] : [-1, 0.8];
  return (
    <Shot
      over={
        <>
          <Label text="RADIO = SUITCASE" x={1480} y={170} at={20} out={c("hoodie") - 4} size={56} band={GOLD} />
          <Label text="YOUR HOODIE?" x={960} y={200} at={c("hoodie")} out={c("hoodie") + 34} size={56} />
          <Label text="YOUR SHOES??" x={960} y={200} at={c("hoodie") + 38} out={away - 2} size={56} />
          <Label text="NOPE." x={1500} y={220} at={away + 6} size={90} fill={BRICK} />
        </>
      }
    >
      <Cam keys={[[0, 1.05, 960, 520], [away, 1.05, 1000, 520]]}>
        <Street85 />
        <Toon>
          <Kid x={700} y={900} s={0.78} {...ME} expr="curious" look={[1, 0]} />
          <g>
            <Person who="boomboxMan" x={mx} y={my} s={0.78} flip={f < away} pose={f < c("hoodie") - 10 || f > away ? "walk" : "stand"} expr={f > c("hoodie") ? "surprised" : "neutral"} look={lookAt as [number, number]} leftHand={[-120, -560]} />
            <Boombox x={mx + (f < away ? -70 : 70)} y={my - 590} s={0.45} rot={f < away ? -8 : 8} />
          </g>
        </Toon>
      </Cam>
    </Shot>
  );
};

// 13 · newspaper blows into your leg: MONDAY, APRIL 22nd, 1985
export const S13Paper: React.FC = () => {
  const { f, c } = useScene9("paper");
  const fly = ramp(f, 0, 30, OUT);
  const close = f >= c("date") - 8;
  return (
    <Shot
      over={
        <>
          {close && <Label text="1985" x={1580} y={260} at={c("date") + 30} size={110} band={BRICK} rot={6} />}
        </>
      }
    >
      {!close ? (
        <Cam keys={[[0, 1.4, 960, 700], [60, 1.6, 900, 780]]}>
          <Street85 />
          <Toon>
            <Kid x={900} y={980} s={0.9} {...ME} expr="curious" look={[0.2, 1]} leftHand={[-100, -420]} />
            <g transform={`translate(${interpolate(fly, [0, 1], [1900, 880])} ${interpolate(fly, [0, 1], [500, 860])}) rotate(${(1 - fly) * 360})`}>
              <Newspaper x={0} y={0} s={0.28} headline="NEWS" />
            </g>
          </Toon>
        </Cam>
      ) : (
        <Cam keys={[[c("date") - 8, 1.2, 960, 560], [c("prank"), 1.05, 960, 520]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#4a4d57" />
          <Toon>
            <Newspaper x={960} y={600} s={1.05} rot={-3} headline="CITY PREPARES FOR SPRING" date="MONDAY, APRIL 22, 1985" />
          </Toon>
          {f > c("date") && <rect x={720} y={302} width={480} height={50} fill="none" stroke={BRICK} strokeWidth={8} rx={12} transform="rotate(-3 960 330)" />}
        </Cam>
      )}
    </Shot>
  );
};

// 14 · you laugh: it's a prank
export const S14Prank: React.FC = () => {
  const { f } = useScene9("prank");
  return (
    <Shot over={<Label text="A PRANK?" x={1360} y={260} at={10} size={110} band={GOLD} rot={-4} />}>
      <Cam keys={[[0, 1.7, 960, 360], [80, 1.8, 960, 350]]}>
        <Street85 />
        <Toon>
          <Kid x={960} y={980} s={0.85} {...ME} expr={f % 20 < 10 ? "happy" : "squeeze"} look={[0, 0]} headTilt={Math.sin(f / 3) * 4} leftHand={[-130, -520]} />
        </Toon>
      </Cam>
    </Shot>
  );
};

// 15 · you run: eleven blocks, to your street, to your house
export const S15Run: React.FC = () => {
  const { f } = useScene9("run");
  const block = Math.min(11, 1 + Math.floor(f / 8));
  const camX = 400 + f * 24;
  return (
    <Shot over={<Label text={`BLOCK ${block} / 11`} x={1450} y={180} at={2} size={70} band={BRICK} />}>
      <Cam keys={[[0, 0.95, camX, 520]]} drift={2}>
        <g transform={`translate(${Math.floor(camX / 2400) * 2400} 0)`}>
          <Street85 />
        </g>
        <g transform={`translate(${(Math.floor(camX / 2400) + 1) * 2400} 0)`}>
          <Street85 />
        </g>
        <Toon>
          <Kid x={camX} y={930} s={0.78} {...ME} pose="walk" expr="surprised" look={[1, 0]} leftHand={[-200, -420]} rightHand={[200, -460]} />
        </Toon>
        {Array.from({ length: 5 }).map((_, i) => (
          <path key={i} d={`M ${camX - 180 - i * 40} ${600 + i * 50} h -140`} stroke={INK} strokeWidth={8} opacity={0.4} strokeLinecap="round" />
        ))}
      </Cam>
    </Shot>
  );
};

// 16 · your house isn't there: empty lot, FOR SALE, a dog barks like you're a ghost
export const S16Lot: React.FC = () => {
  const { f, c } = useScene9("house");
  const bark = f > c("dog") ? Math.abs(Math.sin((f - c("dog")) / 3)) : 0;
  return (
    <Shot
      over={
        <>
          <Label text={"YOUR HOUSE\nISN'T THERE."} x={820} y={220} at={4} out={c("lot") + 40} size={64} band={BRICK} />
          <Label text="JUST AN EMPTY LOT" x={820} y={190} at={c("lot") + 44} out={c("dog") - 2} size={56} />
        </>
      }
    >
      <Cam keys={[[0, 1.25, 900, 520], [c("lot"), 1, 960, 540], [c("dog"), 1.1, 1100, 600]]} shakeAt={[2]}>
        <EmptyLot />
        <Toon>
          <Kid x={500} y={1000} s={0.85} {...ME} expr={f > c("dog") ? "surprised" : "sad"} look={[1, 0]} />
          {f > c("dog") - 10 && <Mutt x={kf(f, [[c("dog") - 10, 2100], [c("dog") + 10, 1500]], OUT)} y={1000} s={0.9} bark={bark} flip />}
        </Toon>
      </Cam>
    </Shot>
  );
};

// 17 · curb: you cry; everyone you know is a kid or not born; parents haven't met; nobody knows your name
export const S17Curb: React.FC = () => {
  const { f, c } = useScene9("curb");
  const k = c("kidOr");
  const nm = c("name");
  const wide = f >= nm - 4;
  return (
    <Shot
      era={f >= k && f < nm - 4 ? "26" : "85"}
      over={
        <>
          {f >= c("cry") && f < k && <Label text="…YOU CRY." x={1400} y={220} at={c("cry")} size={64} />}
          {f >= k && f < nm - 4 && (
            <>
              <Label text="EVERYONE YOU KNOW" x={960} y={140} at={k} size={60} band={GOLD} />
              <Label text="PARENTS: HAVEN'T MET" x={960} y={950} at={c("parents")} size={56} band={BRICK} />
            </>
          )}
          {wide && <Label text={"NOBODY KNOWS\nYOUR NAME."} x={960} y={220} at={nm + 2} size={74} />}
        </>
      }
    >
      {f < k ? (
        <Cam keys={[[0, 1.3, 960, 720], [c("cry"), 1.55, 980, 680]]}>
          <EmptyLot />
          <Toon>
            <Kid x={960} y={1010} s={0.85} {...ME} pose="sit" expr="sad" look={[0, 0.6]} headTilt={-6} leftHand={[-90, -380]} rightHand={[90, -380]} />
          </Toon>
          {f > c("cry") && [0, 1].map((i) => <ellipse key={i} cx={960 + (i ? 40 : -40)} cy={560 + ((f + i * 12) % 40) * 4} rx={8} ry={14} fill="#9fd3ff" opacity={0.85} />)}
        </Cam>
      ) : f < nm - 4 ? (
        <Cam keys={[[k, 1, 960, 540]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#d9d2c4" />
          <Toon>
            {[
              ["MOM: 10", "mom"],
              ["BEST FRIEND: —", "leo"],
              ["YOU: —", "girl"],
            ].map(([lab, who], i) =>
              f > k + i * 8 ? (
                <PhotoCard key={i} x={480 + i * 480} y={520} s={0.95} rot={(i - 1) * 5} label={lab} color={i === 1 ? "#e8e2d6" : "#cfe6f0"}>
                  {i === 0 && <Person who="girl" x={0} y={290} s={0.5} expr="happy" />}
                  {i === 1 && <text x={0} y={40} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={140} fill="#9a9a9a">?</text>}
                  {i === 2 && <text x={0} y={40} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={70} fill="#9a9a9a">NOT BORN</text>}
                </PhotoCard>
              ) : null,
            )}
          </Toon>
        </Cam>
      ) : (
        <Cam keys={[[nm - 4, 1.0, 960, 560], [nm + 90, 0.85, 960, 560]]}>
          <EmptyLot />
          <Toon>
            <Kid x={960} y={1000} s={0.42} {...ME} pose="sit" expr="sad" look={[0, 0.5]} />
          </Toon>
        </Cam>
      )}
    </Shot>
  );
};

// 18 · store: a 2017 $20 held to the light — Monopoly money? — counterfeit — leave
export const S18Store: React.FC = () => {
  const { f, c } = useScene9("soda");
  const L = c("light");
  const pr = c("printed");
  const po = c("police");
  const lv = c("leave");
  return (
    <Shot
      over={
        <>
          <Say text={"MONOPOLY\nMONEY?"} x={1320} y={220} at={c("monopoly")} out={pr - 4} size={60} tail={[1240, 420]} />
          {f >= pr && f < lv && (
            <>
              <Label text="2017" x={520} y={880} at={pr} size={70} band={TEAL} sub="TO YOU: REAL" />
              <Label text="1985" x={1400} y={880} at={pr + 10} size={70} band={GOLD} sub="TO HER: FAKE" />
              <Label text="COUNTERFEIT" x={960} y={200} at={po} size={90} fill={BRICK} rot={-5} />
            </>
          )}
        </>
      }
    >
      {f < pr || f >= lv ? (
        <Cam keys={[[0, 1.05, 900, 520], [L, 1.3, 1100, 460], [pr, 1.3, 1100, 460], [lv, 1, 900, 540]]}>
          <StoreCounter />
          <Toon>
            <Person who="cashier" x={1200} y={980} s={0.85} flip expr={f > c("monopoly") ? "surprised" : "curious"} look={[-0.4, -0.6]} leftHand={[-60, -640]} rightHand={[60, -640]} />
            {f >= lv ? (
              <Kid x={kf(f, [[lv, 600], [lv + 60, -200]], EASE)} y={1000} s={0.85} {...ME} pose="walk" flip expr="surprised" look={[-1, 0]} />
            ) : (
              <Kid x={600} y={1000} s={0.85} {...ME} expr="neutral" look={[1, -0.2]} rightHand={f < L ? [230, -520] : [170, -330]} />
            )}
            {f < L && f < lv && <Note x={820} y={560} s={0.3} kind="2017" />}
            {f >= L && f < lv && <Note x={1200} y={340} s={0.42} kind="2017" light={1} rot={-4} />}
            {f >= po && <rect x={-200} y={-200} width={2400} height={1500} fill={Math.floor(f / 6) % 2 ? "#ff2a2a" : "#2a5aff"} opacity={0.12} />}
          </Toon>
        </Cam>
      ) : (
        <Cam keys={[[pr, 1, 960, 560]]} shakeAt={[po]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#e8dcc0" />
          <path d="M 960 -200 V 1300" stroke={INK} strokeWidth={10} />
          <Toon>
            <Note x={500} y={560} s={0.72} kind="2017" />
            <Note x={1420} y={560} s={0.72} kind="1985" />
          </Toon>
          {f >= po && <rect x={-200} y={-200} width={2400} height={1500} fill={Math.floor(f / 6) % 2 ? "#ff2a2a" : "#2a5aff"} opacity={0.14} />}
        </Cam>
      )}
    </Shot>
  );
};

// 19 · here's what you've got: no family, no home, no money — just a phone, no signal/internet/cloud
export const S19Inventory: React.FC = () => {
  const { f, c } = useScene9("got");
  const nf = c("noFamily");
  const jp = c("justPhone");
  const ph = drop(f, jp, 900);
  return (
    <Shot era="none" bg="#e9dfc8" over={<Label text="WHAT YOU'VE GOT" x={960} y={120} at={2} size={66} band={GOLD} />}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#e9dfc8" />
      {Array.from({ length: 30 }).map((_, i) => (
        <path key={i} d={`M ${i * 80} -10 V 1100`} stroke="#ded2b8" strokeWidth={3} />
      ))}
      <g transform={`translate(${f >= jp ? -ramp(f, jp, jp + 12) * 520 : 0} 0)`}>
        <Tag x={960} y={360} text="FAMILY" at={nf} f={f} cross={nf + 10} />
        <Tag x={960} y={520} text="HOME" at={nf + 14} f={f} cross={nf + 24} />
        <Tag x={960} y={680} text="MONEY" at={nf + 30} f={f} cross={nf + 42} />
      </g>
      {f >= jp && (
        <>
          <g transform={`translate(1200 ${560 + ph.y}) scale(${ph.sx} ${ph.sy})`}>
            <Toon>
              <Phone x={0} y={0} s={0.62} rot={6}>
                <text x={0} y={-60} textAnchor="middle" fontFamily="Inter Display" fontWeight={300} fontSize={110} fill="#fff">9:41</text>
                <StatusBar pct={23} />
              </Phone>
            </Toon>
          </g>
          <Tag x={1640} y={330} text="NO SIGNAL" at={jp + 24} f={f} color="#ffd6cc" />
          <Tag x={1640} y={480} text="NO INTERNET" at={jp + 40} f={f} color="#ffd6cc" />
          <Tag x={1640} y={630} text="NO CLOUD" at={jp + 56} f={f} color="#ffd6cc" />
          <Tag x={1600} y={820} text="ONLY WHAT'S SAVED" at={jp + 80} f={f} color="#ffe680" />
        </>
      )}
    </Shot>
  );
};

// 20 · battery 23% — USB-C — USB in 1996 — no plug fits
export const S20Battery: React.FC = () => {
  const { f, c } = useScene9("battery");
  const uc = c("usbc");
  const np = c("noPlug");
  const wiggle = f >= np ? Math.sin(f * 1.2) * 14 * Math.exp(-(f - np) / 30) : 0;
  return (
    <Shot
      era="none"
      bg="#1d1a24"
      over={
        <>
          {f >= uc && f < c("usb") && <Label text="YOUR CHARGER: USB-C" x={960} y={160} at={uc} size={60} band={TEAL} />}
          {f >= c("usb") && <Label text="USB IS INVENTED IN 1996" x={960} y={160} at={c("usb")} size={60} band={GOLD} sub="11 YEARS FROM NOW" />}
          <Label text="NOTHING FITS." x={960} y={930} at={np + 6} size={74} fill={BRICK} />
        </>
      }
    >
      <rect x={-200} y={-200} width={2400} height={1500} fill="#2a2433" />
      {f < uc ? (
        <Cam keys={[[0, 1.3, 960, 540], [70, 1.1, 960, 540]]}>
          <Battery x={960} y={540} s={1.3} pct={23} blink={f > 30} />
        </Cam>
      ) : (
        <Cam keys={[[uc, 1, 960, 560]]}>
          {/* 1985 wall outlet */}
          <Toon>
            <rect x={1080} y={340} width={300} height={420} rx={24} fill="#f4ead0" stroke={INK} strokeWidth={8} />
            {[460, 620].map((y) => (
              <g key={y}>
                <rect x={1170} y={y - 40} width={18} height={60} rx={4} fill={INK} />
                <rect x={1270} y={y - 40} width={18} height={60} rx={4} fill={INK} />
              </g>
            ))}
            {/* USB-C cable */}
            <g transform={`translate(${kf(f, [[uc, 300], [np, 900]], EASE) + wiggle} 500)`}>
              <path d="M -900 60 Q -400 160 0 0" stroke="#f4f1ea" strokeWidth={26} fill="none" />
              <rect x={-20} y={-40} width={140} height={80} rx={18} fill="#f4f1ea" stroke={INK} strokeWidth={6} />
              <rect x={120} y={-14} width={60} height={28} rx={14} fill="#c4ccd4" stroke={INK} strokeWidth={5} />
            </g>
          </Toon>
        </Cam>
      )}
    </Shot>
  );
};

// 21 · the rules: 1 · 2 · 3
export const S21Rules: React.FC = () => {
  const { f, c } = useScene9("rules");
  const rules: [string, string, number, string][] = [
    ["1", "IT HAS TO BE\nIN ITS MEMORY", c("one"), "#fbf1dc"],
    ["2", "SCREEN ON =\nBATTERY GONE", c("two"), "#fbf1dc"],
    ["3", "ZERO =\nTOTALLY ALONE", c("three"), "#ffd6cc"],
  ];
  return (
    <Shot era="none" bg={TEAL} over={<Label text="THE RULES" x={960} y={140} at={2} size={80} band={GOLD} />}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#2f7f78" />
      {Array.from({ length: 14 }).map((_, i) => (
        <path key={i} d={`M ${-300 + i * 180} 1200 L ${200 + i * 180} -200`} stroke="rgba(0,0,0,0.08)" strokeWidth={60} />
      ))}
      {rules.map(([n, t, at, col], i) =>
        f >= at ? (
          <Drop key={n} x={400 + i * 560} y={600} at={at}>
            <Toon>
              <rect x={-240} y={-230} width={480} height={480} rx={20} fill={col} stroke={INK} strokeWidth={10} />
            </Toon>
            <text x={0} y={-60} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={170} fill={i === 2 ? BRICK : INK}>
              {n}
            </text>
            {t.split("\n").map((ln, k) => (
              <text key={k} x={0} y={70 + k * 64} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={50} fill={INK}>
                {ln}
              </text>
            ))}
          </Drop>
        ) : null,
      )}
    </Shot>
  );
};

// 22 · you turn it off. you breathe. you start thinking.
export const S22Off: React.FC = () => {
  const { f } = useScene9("off2");
  const off = f > 12;
  return (
    <Shot over={<Label text="OFF. BREATHE. THINK." x={1300} y={200} at={20} size={60} />}>
      <Cam keys={[[0, 1.5, 960, 740], [100, 1.6, 960, 730]]}>
        <EmptyLot />
        <Toon>
          <Kid x={960} y={1010} s={0.85} {...ME} pose="sit" expr={f > 50 ? "curious" : "neutral"} eyesShut={f > 20 && f < 50} look={[0.4, -0.4]} leftHand={[-90, -420]} rightHand={[90, -420]} />
          <Phone x={960} y={640} s={0.12} screen={off ? "#05070a" : "#16204a"} />
        </Toon>
      </Cam>
    </Shot>
  );
};

export { shake };

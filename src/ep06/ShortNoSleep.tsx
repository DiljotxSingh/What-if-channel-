import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { Kid, INK } from "../demo/Kid";
import { Dog } from "../demo/Dog";
import { Sfx } from "../full/scene-kit";
import { useT } from "../full/time";
import { BACK, C, OUT } from "../ep05/motion";
import { Bill, O, RED, YEL, Zzz, rnd } from "./kit6";
import { SHORT1_SEC, SHORT1_WORDS } from "./short1Words";

// Ep 6 — Short #1 v2 (decision series, part 1). Its own story (night 3, 3 a.m.), none of it from the episode.
// Script: episodes/ep06-no-sleep/short1-script-v2.md. Vertical-first: every scene is drawn for 1080×1920.
// No camera moves at all: the frame stays still, the characters and props do the moving. A new picture every ~2 s.
export const FPS_S1 = 60;
const HOLD = 1.6;
export const SHORT6_1_FRAMES = Math.round((SHORT1_SEC + HOLD) * FPS_S1);

const W = 1080;
const H = 1920;
const font = "Inter Display";
const pop = (T: number, at: number, d = 0.3) => interpolate(T, [at, at + d], [0, 1], { ...C, easing: BACK });
const fade = (T: number, a: number, b: number) => interpolate(T, [a, b], [0, 1], C);

const Label: React.FC<{ x: number; y: number; T: number; at: number; text: string; size?: number; color?: string; rot?: number; wob?: boolean }> = ({ x, y, T, at, text, size = 80, color = YEL, rot = 0, wob }) => {
  if (T < at) return null;
  const p = pop(T, at);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot + (wob ? Math.sin(T * 9) * 3 : 0)}) scale(${p})`}>
      <text textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={size} fill={color} stroke={INK} strokeWidth={size / 6} paintOrder="stroke">
        {text}
      </text>
    </g>
  );
};

/** dark night room: wall + floor */
const Night: React.FC<{ wall?: string; floor?: string; floorY?: number }> = ({ wall = "#1c2448", floor = "#3b2a22", floorY = 1440 }) => (
  <g>
    <rect width={W} height={H} fill={wall} />
    {Array.from({ length: 9 }).map((_, i) => (
      <rect key={i} x={i * 130} y={0} width={40} height={floorY} fill="rgba(255,255,255,0.035)" />
    ))}
    <rect y={floorY} width={W} height={H - floorY} fill={floor} />
    <rect y={floorY - 14} width={W} height={20} fill="#2a1d16" {...O} strokeWidth={4} />
  </g>
);

const Blanket: React.FC<{ d: string; fill: string; stripe?: string }> = ({ d, fill, stripe }) => (
  <g>
    <path d={d} fill={fill} {...O} strokeWidth={8} strokeLinejoin="round" />
    {stripe && <path d={d} fill="none" stroke={stripe} strokeWidth={14} strokeDasharray="10 40" opacity={0.5} />}
  </g>
);

const AlarmClock: React.FC<{ x: number; y: number; s?: number; ring?: boolean; T: number; label?: string }> = ({ x, y, s = 1, ring, T, label = "" }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${ring ? Math.sin(T * 60) * 7 : 0})`}>
    <circle cx={-46} cy={-70} r={22} fill={RED} {...O} strokeWidth={5} />
    <circle cx={46} cy={-70} r={22} fill={RED} {...O} strokeWidth={5} />
    <circle r={70} fill="#fff8ea" {...O} strokeWidth={7} />
    <path d="M 0 0 V -44 M 0 0 L 30 14" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    {label && (
      <text y={112} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={34} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">
        {label}
      </text>
    )}
  </g>
);

/** the microwave, with whatever is in its glass as children (clipped) */
const Microwave: React.FC<{ x: number; y: number; w: number; h: number; T: number; glow?: number; children?: React.ReactNode }> = ({ x, y, w, h, T, glow = 0, children }) => {
  const gx = x + 40;
  const gy = y + 40;
  const gw = w * 0.68;
  const gh = h - 80;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={34} fill="#d9dde6" {...O} strokeWidth={10} />
      <clipPath id={`mw${x}${y}`}>
        <rect x={gx} y={gy} width={gw} height={gh} rx={20} />
      </clipPath>
      <rect x={gx} y={gy} width={gw} height={gh} rx={20} fill="#0f1a16" />
      <g clipPath={`url(#mw${x}${y})`}>
        {children}
        <rect x={gx} y={gy} width={gw} height={gh} fill={`rgba(60,255,160,${0.08 + glow * 0.18})`} />
        <path d={`M ${gx - 40} ${gy + gh} L ${gx + gw * 0.5} ${gy - 40}`} stroke="rgba(255,255,255,0.12)" strokeWidth={60} />
      </g>
      <rect x={gx} y={gy} width={gw} height={gh} rx={20} fill="none" stroke={INK} strokeWidth={8} />
      {/* control panel */}
      <rect x={x + w * 0.76} y={y + 50} width={w * 0.18} height={80} rx={10} fill="#10161f" {...O} strokeWidth={5} />
      <text x={x + w * 0.85} y={y + 108} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={46} fill="#5dff9e" opacity={Math.sin(T * 6) > 0 ? 1 : 0.6}>
        3:00
      </text>
      {Array.from({ length: 6 }).map((_, i) => (
        <rect key={i} x={x + w * 0.775 + (i % 2) * w * 0.09} y={y + 160 + Math.floor(i / 2) * 70} width={w * 0.07} height={48} rx={8} fill="#b9bfcc" {...O} strokeWidth={4} />
      ))}
    </g>
  );
};

/** A big close-up of the kid's face: Kid drawn large and positioned so its head sits at (cx, cy). */
const Face: React.FC<{ cx: number; cy: number; s: number; shut?: boolean; tired?: number; expr?: "neutral" | "surprised" | "squeeze" | "soft"; talk?: boolean; look?: [number, number] }> = ({ cx, cy, s, shut, tired = 0.8, expr = "neutral", talk, look = [0, 0] }) => (
  <Kid x={cx} y={cy + 575 * s} s={s} expr={expr} tired={tired} eyesShut={shut} talk={talk} look={look} />
);

// ── scenes (T = Short seconds) ─────────────────────────────────────────────

const S1Clock: React.FC<{ T: number }> = ({ T }) => {
  const colon = Math.floor(T * 2) % 2 === 0;
  const p = interpolate(T, [0, 0.35], [1.25, 1], { ...C, easing: OUT });
  return (
    <g>
      <rect width={W} height={H} fill="#06060c" />
      <circle cx={540} cy={860} r={520} fill="rgba(255,60,60,0.10)" />
      <g transform={`translate(540 860) scale(${p})`}>
        <rect x={-430} y={-200} width={860} height={400} rx={40} fill="#12121c" {...O} strokeWidth={12} />
        <text x={-40} y={110} textAnchor="end" fontFamily={font} fontWeight={900} fontSize={300} fill="#ff4b3e">
          3
        </text>
        <text x={0} y={90} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={260} fill="#ff4b3e" opacity={colon ? 1 : 0.15}>
          :
        </text>
        <text x={40} y={110} fontFamily={font} fontWeight={900} fontSize={300} fill="#ff4b3e">
          00
        </text>
        <text x={330} y={170} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={60} fill="#ff4b3e">
          AM
        </text>
      </g>
    </g>
  );
};

const S2Sixty: React.FC<{ T: number }> = ({ T }) => {
  const n = Math.round(interpolate(T, [1.8, 3.3], [0, 60], { ...C, easing: OUT }));
  const sway = Math.sin(T * 2.2) * 3;
  return (
    <g>
      <Night />
      {/* hallway doors */}
      {[150, 930].map((x) => (
        <g key={x}>
          <rect x={x - 110} y={760} width={220} height={680} rx={8} fill="#2b2140" {...O} strokeWidth={8} />
          <circle cx={x + (x < 540 ? 70 : -70)} cy={1120} r={14} fill="#c9a45a" {...O} strokeWidth={4} />
        </g>
      ))}
      <g transform={`rotate(${sway} 540 1500)`}>
        <Kid x={540} y={1500} s={1.1} expr="neutral" tired={0.85} look={[0, 0.1]} />
      </g>
      <Label x={540} y={500} T={T} at={1.75} text={`${n} HOURS`} size={170} color={YEL} />
      <Label x={540} y={610} T={T} at={2.3} text="NO SLEEP" size={80} color="#fff" />
    </g>
  );
};

const S3House: React.FC<{ T: number }> = ({ T }) => {
  const floors = [
    { y: 540, label: "MOM" },
    { y: 840, label: "DOG" },
    { y: 1140, label: "YOU" },
  ];
  const flick = 0.85 + 0.15 * Math.sin(T * 23) * Math.sin(T * 7);
  return (
    <g>
      <rect width={W} height={H} fill="#0b1030" />
      {Array.from({ length: 40 }).map((_, i) => (
        <circle key={i} cx={rnd(i) * W} cy={rnd(i + 7) * 520} r={2 + rnd(i + 3) * 3} fill="#fff" opacity={0.5 + 0.5 * Math.sin(T * 3 + i)} />
      ))}
      <circle cx={880} cy={200} r={70} fill="#fff3c4" />
      {/* roof */}
      <path d="M 100 545 L 540 330 L 980 545 Z" fill="#7a3b33" {...O} strokeWidth={10} strokeLinejoin="round" />
      <rect x={130} y={540} width={820} height={900} fill="#3a3354" {...O} strokeWidth={10} />
      {floors.map((fl, i) => {
        const me = i === 2;
        return (
          <g key={fl.label}>
            <rect x={150} y={fl.y + 15} width={780} height={270} fill={me ? `rgba(255,214,110,${0.9 * flick})` : "#141629"} />
            {i < 2 && <rect x={130} y={fl.y + 290} width={820} height={20} fill="#2a2440" {...O} strokeWidth={5} />}
            {/* bed */}
            {i === 0 && (
              <g>
                <rect x={260} y={fl.y + 190} width={420} height={70} rx={12} fill="#3d4a7a" {...O} strokeWidth={6} />
                <ellipse cx={460} cy={fl.y + 180} rx={170} ry={44} fill="#4f5d94" {...O} strokeWidth={6} />
                <circle cx={300} cy={fl.y + 170} r={36} fill="#7a4a2e" {...O} strokeWidth={5} />
                <Zzz x={330} y={fl.y + 90} s={0.8} />
              </g>
            )}
            {i === 1 && (
              <g>
                <ellipse cx={540} cy={fl.y + 250} rx={170} ry={40} fill="#8a5a3a" {...O} strokeWidth={6} />
                <Dog x={540} y={fl.y + 250} s={0.32} asleep />
                <Zzz x={620} y={fl.y + 90} s={0.8} />
              </g>
            )}
            {me && (
              <g>
                <Kid x={540} y={fl.y + 285} s={0.38} expr="surprised" tired={0.9} look={[Math.sin(T * 1.5), 0]} />
              </g>
            )}
            <text x={880} y={fl.y + 70} textAnchor="end" fontFamily={font} fontWeight={900} fontSize={44} fill={me ? INK : "#6b7099"}>
              {fl.label}
            </text>
          </g>
        );
      })}
    </g>
  );
};

const S4Phone: React.FC<{ T: number }> = ({ T }) => {
  const msgs: { at: number; text: string[]; me?: boolean }[] = [
    { at: 6.75, text: ["bet u $10"] },
    { at: 8.3, text: ["u cant stay awake", "for 30 DAYS lol"] },
    { at: 9.9, text: ["deal."], me: true },
  ];
  let y = 620;
  return (
    <g>
      <rect width={W} height={H} fill="#151229" />
      <rect x={150} y={360} width={780} height={1220} rx={80} fill="#111" {...O} strokeWidth={12} />
      <rect x={185} y={395} width={710} height={1150} rx={56} fill="#f2f4f8" />
      <rect x={185} y={395} width={710} height={140} rx={56} fill="#e3e7ef" />
      <circle cx={280} cy={470} r={38} fill="#2f9e5a" {...O} strokeWidth={5} />
      <text x={280} y={486} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={40} fill="#fff">
        L
      </text>
      <text x={340} y={485} fontFamily={font} fontWeight={900} fontSize={46} fill={INK}>
        Leo
      </text>
      {msgs.map((m, i) => {
        if (T < m.at) return null;
        const p = pop(T, m.at, 0.25);
        const h = 40 + m.text.length * 62;
        const w = Math.max(...m.text.map((t) => t.length)) * 27 + 60;
        const x = m.me ? 860 - w : 220;
        const yy = y;
        y += h + 40;
        return (
          <g key={i} transform={`translate(${x + (m.me ? w : 0)} ${yy}) scale(${p}) translate(${m.me ? -w : 0} 0)`}>
            <rect width={w} height={h} rx={34} fill={m.me ? "#2f7cf6" : "#ffffff"} stroke={m.me ? "none" : "#cfd5e0"} strokeWidth={3} />
            {m.text.map((t, j) => (
              <text key={j} x={30} y={72 + j * 62} fontFamily={font} fontWeight={800} fontSize={48} fill={m.me ? "#fff" : INK}>
                {t}
              </text>
            ))}
          </g>
        );
      })}
    </g>
  );
};

const S5Nap: React.FC<{ T: number }> = ({ T }) => {
  const glow = 0.5 + 0.5 * Math.sin(T * 4);
  const lose = T >= 11.65;
  const billY = lose ? interpolate(T, [11.65, 12.4], [0, -700], { ...C, easing: OUT }) : 0;
  return (
    <g>
      <Night wall="#1a1f3f" />
      <circle cx={540} cy={1080} r={420} fill={`rgba(255,240,190,${0.12 + 0.1 * glow})`} />
      {/* the bed, inviting */}
      <rect x={140} y={1180} width={800} height={130} rx={20} fill="#8a5a3a" {...O} strokeWidth={9} />
      <rect x={140} y={900} width={60} height={540} rx={12} fill="#8a5a3a" {...O} strokeWidth={8} />
      <rect x={880} y={1040} width={60} height={400} rx={12} fill="#8a5a3a" {...O} strokeWidth={8} />
      <rect x={200} y={1060} width={680} height={150} rx={30} fill="#4f7fbf" {...O} strokeWidth={9} />
      <g transform={`translate(330 1030) scale(${1 + 0.04 * glow})`}>
        <rect x={-120} y={-60} width={240} height={120} rx={50} fill="#f3f5fb" {...O} strokeWidth={8} />
      </g>
      <g transform={`translate(${720} ${700 + billY}) rotate(${lose ? -20 : -8})`}>
        <Bill x={0} y={0} s={1.3} />
      </g>
      <Label x={540} y={540} T={T} at={10.6} text="ONE NAP" size={140} color="#fff" />
      {lose && (
        <g transform={`translate(540 1110) scale(${interpolate(T, [11.65, 11.85], [2.2, 1], { ...C, easing: OUT })}) rotate(-8)`}>
          <path d="M -260 -200 L 260 200 M 260 -200 L -260 200" stroke={RED} strokeWidth={60} strokeLinecap="round" />
          <text y={-260} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill={RED} stroke={INK} strokeWidth={16} paintOrder="stroke">
            YOU LOSE
          </text>
        </g>
      )}
    </g>
  );
};

const S6Asleep: React.FC<{ T: number }> = ({ T }) => {
  if (T < 14.0) {
    // closed doors, Zzz drifting out from under them
    return (
      <g>
        <Night wall="#171c38" />
        {[220, 540, 860].map((x, i) => (
          <g key={x}>
            <rect x={x - 130} y={620} width={260} height={820} rx={8} fill="#2b2140" {...O} strokeWidth={8} />
            <circle cx={x + 80} cy={1060} r={14} fill="#c9a45a" {...O} strokeWidth={4} />
            <Zzz x={x - 30} y={560 - ((T * 60 + i * 40) % 80)} s={0.9} />
          </g>
        ))}
      </g>
    );
  }
  const breathe = 1 + 0.03 * Math.sin(T * 3);
  return (
    <g>
      <Night wall="#1b2040" />
      <ellipse cx={540} cy={1330} rx={420} ry={100} fill="#8a5a3a" {...O} strokeWidth={9} />
      <ellipse cx={540} cy={1300} rx={360} ry={70} fill="#c9584a" {...O} strokeWidth={7} />
      <g transform={`translate(540 1320) scale(1 ${breathe}) translate(-540 -1320)`}>
        <Dog x={540} y={1320} s={1.0} asleep />
      </g>
      <Zzz x={720} y={640} s={1.6} />
    </g>
  );
};

const S7Fridge: React.FC<{ T: number }> = ({ T }) => {
  const sh = Math.sin(T * 90) * 3;
  const jet = interpolate(T, [16.3, 17.3], [-300, 1400], C);
  return (
    <g>
      <rect width={W} height={H} fill="#0d1226" />
      <rect y={1440} width={W} height={480} fill="#2a2f3e" />
      <path d="M 0 1440 H 1080" stroke={INK} strokeWidth={8} />
      {/* sound waves */}
      {[0, 1, 2, 3].map((i) => {
        const r = ((T * 220 + i * 120) % 480) + 300;
        return <ellipse key={i} cx={470} cy={900} rx={r} ry={r * 1.3} fill="none" stroke="#7fd8ff" strokeWidth={8} opacity={Math.max(0, 1 - (r - 300) / 480) * 0.6} />;
      })}
      <g transform={`translate(${sh} 0)`}>
        <rect x={230} y={360} width={480} height={1090} rx={30} fill="#e8ecf2" {...O} strokeWidth={10} />
        <path d="M 230 760 H 710" stroke={INK} strokeWidth={8} />
        <rect x={640} y={430} width={22} height={240} rx={10} fill="#9aa3b5" {...O} strokeWidth={4} />
        <rect x={640} y={830} width={22} height={320} rx={10} fill="#9aa3b5" {...O} strokeWidth={4} />
        {/* light leaking from the door gap */}
        <rect x={706} y={380} width={10} height={1050} fill="#fff7c8" opacity={0.8} />
      </g>
      <Label x={470} y={1250} T={T} at={15.75} text="HUMMMM" size={96} color="#7fd8ff" wob />
      {/* the jet */}
      {T > 16.3 && (
        <g transform={`translate(${jet} 520) rotate(-6)`}>
          <path d="M -160 0 Q -80 -34 140 -14 Q 180 0 140 14 Q -80 34 -160 0 Z" fill="#fff" {...O} strokeWidth={7} />
          <path d="M -20 -10 L -90 -110 L -40 -110 L 50 -12 Z" fill="#d9dde6" {...O} strokeWidth={6} />
          <path d="M -130 -6 L -170 -70 L -140 -70 L -100 -8 Z" fill="#d9dde6" {...O} strokeWidth={6} />
          <path d="M -170 0 H -420" stroke="#fff" strokeWidth={10} opacity={0.4} strokeLinecap="round" />
        </g>
      )}
      <g transform="translate(965 1520)">
        <Kid x={0} y={0} s={0.5} expr="squeeze" tired={0.8} />
      </g>
    </g>
  );
};

const S8Freeze: React.FC<{ T: number }> = ({ T }) => {
  const snow = Array.from({ length: 50 }).map((_, i) => (
    <circle key={i} cx={(rnd(i) * W + Math.sin(T + i) * 30) % W} cy={(rnd(i + 20) * H + T * 140 * (0.5 + rnd(i + 5))) % H} r={4 + rnd(i + 9) * 6} fill="#e8f6ff" opacity={0.7} />
  ));
  if (T < 19.9) {
    const shiv = Math.sin(T * 70) * 5;
    const puff = (T * 1.2) % 1;
    return (
      <g>
        <Night wall="#1d2b4f" />
        {snow}
        <g transform={`translate(${shiv} 0)`}>
          <Kid x={540} y={1560} s={1.25} expr="squeeze" tired={0.8} />
          {/* two blankets, only the head sticks out */}
          <Blanket d="M 210 1000 Q 540 860 870 1000 L 930 1560 L 150 1560 Z" fill="#c9584a" stripe="#fff" />
          <Blanket d="M 250 1110 Q 540 980 830 1110 L 900 1560 L 180 1560 Z" fill="#4f7fbf" stripe="#bfe3ff" />
        </g>
        <g opacity={1 - puff} transform={`translate(${620 + puff * 80} ${880 - puff * 60}) scale(${0.6 + puff})`}>
          <circle r={30} fill="#fff" opacity={0.7} />
          <circle cx={30} cy={-10} r={24} fill="#fff" opacity={0.7} />
        </g>
        <Label x={540} y={470} T={T} at={18.55} text="2 BLANKETS" size={110} color="#bfe3ff" />
      </g>
    );
  }
  // thermometer
  const lvl = interpolate(T, [20.9, 22.2], [0.62, 0.34], { ...C, easing: OUT });
  const top = 500;
  const bot = 1260;
  const hgt = (bot - top) * lvl;
  return (
    <g>
      <rect width={W} height={H} fill="#11203d" />
      {snow}
      <rect x={470} y={top - 20} width={140} height={bot - top + 40} rx={70} fill="#fff" {...O} strokeWidth={10} />
      <circle cx={540} cy={bot + 80} r={110} fill={RED} {...O} strokeWidth={10} />
      <rect x={505} y={bot - hgt} width={70} height={hgt + 40} rx={30} fill={RED} />
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={i} d={`M 610 ${top + 40 + i * 90} h 40`} stroke={INK} strokeWidth={6} />
      ))}
      <Label x={540} y={430} T={T} at={20.0} text="BODY TEMP" size={96} color="#fff" />
      {T > 21.75 && (
        <g transform={`translate(830 ${760 + Math.sin(T * 8) * 10}) scale(${pop(T, 21.75)})`}>
          <path d="M -50 -160 H 50 V 20 H 110 L 0 160 L -110 20 H -50 Z" fill="#7fd8ff" {...O} strokeWidth={10} strokeLinejoin="round" />
        </g>
      )}
    </g>
  );
};

const S9Cereal: React.FC<{ T: number }> = ({ T }) => {
  if (T < 26.0) {
    const tip = interpolate(T, [22.7, 23.3], [0, 1], { ...C, easing: OUT });
    const growl = T > 24.7;
    return (
      <g>
        <Night wall="#232a4f" floorY={1500} />
        <Kid x={540} y={1640} s={1.35} expr={growl ? "sad" : "neutral"} tired={0.75} look={[0, -0.6]} leftHand={[-120, -560]} rightHand={[130, -640]} />
        {/* cereal box over the mouth */}
        <g transform={`translate(${700 - tip * 60} ${560 - tip * 120}) rotate(${-10 - tip * 120})`}>
          <rect x={-90} y={-150} width={180} height={300} rx={10} fill="#ffd23f" {...O} strokeWidth={8} />
          <rect x={-70} y={-120} width={140} height={70} rx={8} fill={RED} {...O} strokeWidth={5} />
          <text y={-72} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={34} fill="#fff">
            O's
          </text>
          <circle cx={0} cy={40} r={40} fill="#f5a524" {...O} strokeWidth={5} />
        </g>
        {tip > 0.6 &&
          Array.from({ length: 14 }).map((_, i) => {
            const k = ((T - 23.2) * 2.4 + rnd(i)) % 1;
            return <circle key={i} cx={560 + rnd(i + 3) * 60 - k * 60} cy={560 + k * 240} r={13} fill="none" stroke="#f5a524" strokeWidth={9} opacity={1 - k * 0.6} />;
          })}
        {growl && (
          <g>
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M ${380 - i * 30} ${1120 + i * 40} q -30 -20 0 -40 q 30 -20 0 -40`} stroke="#fff" strokeWidth={7} fill="none" opacity={0.5 + 0.5 * Math.sin(T * 12 + i)} />
            ))}
            <Label x={540} y={1450} T={T} at={24.85} text="STILL STARVING" size={92} color="#fff" wob />
          </g>
        )}
      </g>
    );
  }
  const fill = interpolate(T, [26.3, 27.9], [0.25, 1], { ...C, easing: OUT });
  const top = 500;
  const bot = 1380;
  return (
    <g>
      <rect width={W} height={H} fill="#1a1030" />
      <rect x={390} y={top} width={300} height={bot - top} rx={40} fill="#2a1f40" {...O} strokeWidth={10} />
      <rect x={410} y={bot - 20 - (bot - top - 40) * fill} width={260} height={(bot - top - 40) * fill} rx={28} fill={fill > 0.85 ? RED : "#f5a524"} />
      {[0.25, 0.5, 0.75].map((k) => (
        <path key={k} d={`M 390 ${bot - (bot - top) * k} h 50`} stroke={INK} strokeWidth={6} />
      ))}
      <Label x={540} y={430} T={T} at={26.1} text="HUNGER HORMONE" size={86} color="#fff" />
      {fill > 0.95 && <Label x={540} y={top + 120} T={T} at={27.85} text="MAX" size={120} color="#fff" wob />}
      {[0, 1, 2].map((i) => (
        <g key={i} opacity={fill > 0.3 + i * 0.2 ? 1 : 0.25}>
          <path d={`M 200 ${1000 - i * 200} l 60 -80 l 60 80 h -30 v 70 h -60 v -70 Z`} fill={RED} {...O} strokeWidth={7} />
          <path d={`M 760 ${1000 - i * 200} l 60 -80 l 60 80 h -30 v 70 h -60 v -70 Z`} fill={RED} {...O} strokeWidth={7} />
        </g>
      ))}
    </g>
  );
};

const S10Ceiling: React.FC<{ T: number }> = ({ T }) => {
  const cols = 18;
  const rows = 23;
  const count = Math.round(interpolate(T, [28.8, 31.9], [0, 412], C));
  const shown = Math.min(count, cols * rows);
  return (
    <g>
      <rect width={W} height={H} fill="#d8d4c8" />
      <rect width={W} height={H} fill="rgba(10,14,40,0.55)" />
      {Array.from({ length: rows * cols }).map((_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const on = i < shown;
        return <circle key={i} cx={75 + c * 55 + (r % 2) * 14} cy={360 + r * 42} r={on ? 9 : 6} fill={on ? YEL : "#6d6a63"} opacity={on ? 1 : 0.7} />;
      })}
      <g transform={`translate(540 ${1380})`}>
        <rect x={-260} y={-110} width={520} height={190} rx={40} fill="#111" {...O} strokeWidth={10} />
        <text y={52} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={160} fill={count >= 412 ? YEL : "#fff"}>
          {count}
        </text>
      </g>
      {/* the kid on the floor, looking up */}
      <g transform="translate(990 1830) rotate(-90)">
        <Kid x={0} y={0} s={0.55} expr="neutral" tired={0.9} look={[0, -1]} />
      </g>
    </g>
  );
};

const S11Microwave: React.FC<{ T: number }> = ({ T }) => {
  const realShut = T >= 36.1 && T < 36.4;
  const reflShut = T >= 37.1 && T < 37.4;
  const late = T >= 37.45;
  return (
    <g>
      <rect width={W} height={H} fill="#0c1222" />
      <rect y={1000} width={W} height={60} fill="#5a4636" {...O} strokeWidth={6} />
      <Microwave x={110} y={360} w={860} h={640} T={T} glow={late ? 0.6 + 0.4 * Math.sin(T * 10) : 0}>
        <g opacity={0.7}>
          <Face cx={402} cy={690} s={1.2} shut={reflShut} tired={0.9} look={[0, 0]} />
        </g>
      </Microwave>
      {/* you, in front of it */}
      <rect y={1060} width={W} height={860} fill="#161c33" />
      <Face cx={540} cy={1330} s={1.25} shut={realShut} tired={0.9} look={[0, -0.7]} />
      <text x={70} y={1110} fontFamily={font} fontWeight={900} fontSize={48} fill="#9aa5c8">
        YOU
      </text>
      <text x={150} y={420} fontFamily={font} fontWeight={900} fontSize={40} fill="#7dffb6" opacity={0.85}>
        REFLECTION
      </text>
      {late && <Label x={540} y={960} T={T} at={37.45} text="1 SECOND LATE" size={92} color="#7dffb6" />}
    </g>
  );
};

const S12Whisper: React.FC<{ T: number }> = ({ T }) => {
  const fl = Math.sin(T * 31) > 0.7 ? 0.4 : 1;
  return (
    <g>
      <rect width={W} height={H} fill="#050a08" />
      <Microwave x={-200} y={240} w={1700} h={1300} T={T} glow={0.9}>
        <g opacity={0.8 * fl}>
          <Face cx={530} cy={930} s={2.3} tired={0} expr="neutral" talk={T > 39.3 && T < 40.8} look={[0, 0]} />
        </g>
      </Microwave>
      {T > 39.3 && (
        <g transform={`translate(540 1690) rotate(${Math.sin(T * 5) * 3})`} opacity={fade(T, 39.3, 39.7)}>
          <text textAnchor="middle" fontFamily={font} fontStyle="italic" fontWeight={900} fontSize={96} fill="#7dffb6" stroke="#02130b" strokeWidth={14} paintOrder="stroke">
            just lie down…
          </text>
        </g>
      )}
    </g>
  );
};

const Choice: React.FC<{ T: number }> = ({ T }) => {
  const pa = pop(T, 41.35, 0.35);
  const pb = pop(T, 46.85, 0.35);
  const focusA = T >= 41.35 && T < 46.85;
  const focusB = T >= 46.85 && T < 52.45;
  const both = T >= 52.45;
  const pulse = both ? 1 + 0.025 * Math.sin(T * 8) : 1;
  const lights = (i: number) => T >= 47.5 + i * 0.12;
  const rows = (items: [number, string, string][], x: number, y: number) =>
    items.map(([at, txt, col], i) =>
      T >= at ? (
        <g key={i} transform={`translate(${x} ${y + i * 74}) scale(${pop(T, at, 0.25)})`}>
          <text fontFamily={font} fontWeight={900} fontSize={54} fill={col} stroke={INK} strokeWidth={10} paintOrder="stroke">
            {txt}
          </text>
        </g>
      ) : null,
    );
  const ringing = T > 43.4 && T < 44.5;
  return (
    <g>
      <rect width={W} height={H} fill="#120f24" />
      {/* A — top card */}
      <g transform={`translate(540 640) scale(${pa * (focusA ? 1.02 : 1) * pulse}) translate(-540 -640)`} opacity={focusB ? 0.4 : 1}>
        <rect x={30} y={330} width={1020} height={600} rx={40} fill="#1f2c5c" {...O} strokeWidth={10} />
        <rect x={30} y={330} width={1020} height={110} rx={40} fill="#4f7fbf" {...O} strokeWidth={10} />
        <text x={540} y={412} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={76} fill="#fff" stroke={INK} strokeWidth={12} paintOrder="stroke">
          A · NAP
        </text>
        {/* three alarm clocks above the bed */}
        {[0, 1, 2].map((i) => (
          <AlarmClock key={i} x={150 + i * 150} y={i === 1 ? 560 : 590} s={0.62} T={T} ring={ringing} />
        ))}
        {/* bed + the kid asleep under the blanket */}
        <rect x={100} y={720} width={170} height={90} rx={36} fill="#eef2fa" {...O} strokeWidth={6} />
        <clipPath id="bedClip">
          <rect x={60} y={560} width={600} height={240} />
        </clipPath>
        <g clipPath="url(#bedClip)">
          <Face cx={190} cy={735} s={0.5} shut tired={0} expr="soft" />
        </g>
        <rect x={60} y={800} width={520} height={80} rx={14} fill="#8a5a3a" {...O} strokeWidth={7} />
        <rect x={60} y={700} width={36} height={180} rx={10} fill="#8a5a3a" {...O} strokeWidth={6} />
        <Blanket d={`M 245 ${760 + Math.sin(T * 3) * 4} Q 400 ${700 + Math.sin(T * 3) * 6} 575 760 L 575 830 L 245 830 Z`} fill="#4f7fbf" />
        <Zzz x={300} y={700} s={0.9} />
        {rows(
          [
            [42.0, "20 MINUTES", "#cfe2ff"],
            [43.4, "3 ALARMS", "#cfe2ff"],
            [44.6, "OVERSLEEP?", "#fff"],
            [45.75, "LOSE $10", "#ff8a7a"],
          ],
          630,
          560,
        )}
      </g>
      {/* B — bottom card */}
      <g transform={`translate(540 1270) scale(${pb * (focusB ? 1.02 : 1) * pulse}) translate(-540 -1270)`} opacity={focusA ? 0.4 : 1}>
        <rect x={30} y={970} width={1020} height={600} rx={40} fill={lights(0) ? "#4a3a28" : "#3a1f3a"} {...O} strokeWidth={10} />
        <rect x={30} y={970} width={1020} height={110} rx={40} fill={RED} {...O} strokeWidth={10} />
        <text x={540} y={1052} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={76} fill="#fff" stroke={INK} strokeWidth={12} paintOrder="stroke">
          B · STAY UP
        </text>
        {/* bulbs */}
        {[110, 260, 410].map((x, i) => (
          <g key={x} transform={`translate(${x} 1140)`}>
            <path d="M 0 -60 V -26" stroke={INK} strokeWidth={5} />
            {lights(i) && <circle r={64} fill="rgba(255,230,120,0.35)" />}
            <circle r={26} fill={lights(i) ? "#fff3a0" : "#6b6680"} {...O} strokeWidth={5} />
          </g>
        ))}
        <Kid x={170} y={1550} s={0.5} expr="surprised" tired={1} look={[1, 0]} />
        {/* the microwave, watching */}
        <g transform="translate(330 1330)">
          <rect x={0} y={0} width={260} height={180} rx={18} fill="#d9dde6" {...O} strokeWidth={7} />
          <rect x={18} y={18} width={170} height={144} rx={12} fill="#0f1a16" {...O} strokeWidth={5} />
          {T > 50.0 && (
            <g opacity={0.6 + 0.4 * Math.sin(T * 9)}>
              <circle cx={75} cy={90} r={14} fill="#7dffb6" />
              <circle cx={130} cy={90} r={14} fill="#7dffb6" />
            </g>
          )}
        </g>
        {rows(
          [
            [47.45, "ALL LIGHTS", "#fff3a0"],
            [48.95, "KEEP GOING", "#9ef0a0"],
            [50.4, "IT'S STILL", "#7dffb6"],
            [51.0, "THERE…", "#7dffb6"],
          ],
          630,
          1200,
        )}
      </g>
      {both && (
        <g transform={`translate(540 1680) scale(${pop(T, 52.45) * pulse})`}>
          <rect x={-450} y={-70} width={900} height={140} rx={70} fill={YEL} {...O} strokeWidth={10} />
          <text y={26} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={76} fill={INK}>
            COMMENT A OR B
          </text>
        </g>
      )}
      {T >= 53.85 && (
        <g transform={`translate(540 1830) scale(${pop(T, 53.85)})`}>
          <rect x={-380} y={-50} width={760} height={100} rx={50} fill={RED} {...O} strokeWidth={8} />
          <text y={18} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={52} fill="#fff">
            WINNER DECIDES NIGHT 4
          </text>
        </g>
      )}
    </g>
  );
};

/** top strip: series title + PART 1 + the 3 a.m. clock ticking + hours awake */
const Header: React.FC<{ T: number }> = ({ T }) => {
  const min = Math.min(59, Math.floor(T / 1.4));
  const since = T - min * 1.4;
  const tick = interpolate(since, [0, 0.15], [1.12, 1], { ...C, easing: OUT });
  return (
    <g>
      <rect width={W} height={320} fill="url(#hdr)" />
      <defs>
        <linearGradient id="hdr" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity={0.85} />
          <stop offset="1" stopColor="#000" stopOpacity={0} />
        </linearGradient>
      </defs>
      <text x={540} y={92} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={54} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">
        WHAT IF YOU DIDN'T
      </text>
      <text x={540} y={160} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={62} fill={YEL} stroke={INK} strokeWidth={10} paintOrder="stroke">
        SLEEP FOR 30 DAYS?
      </text>
      <g transform="translate(540 246)">
        <rect x={-330} y={-44} width={660} height={88} rx={44} fill="#2a1420" stroke={RED} strokeWidth={5} />
        <g transform={`translate(-170 16) scale(${tick})`}>
          <text textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={46} fill="#ff6b5a">
            3:{String(min).padStart(2, "0")} AM
          </text>
        </g>
        <path d="M 0 -26 V 26" stroke="rgba(255,255,255,0.4)" strokeWidth={4} />
        <text x={160} y={16} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={46} fill={YEL}>
          60H AWAKE
        </text>
      </g>
      <g transform="translate(985 46) rotate(8)">
        <rect x={-75} y={-26} width={150} height={52} rx={14} fill={RED} {...O} strokeWidth={5} />
        <text y={13} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={32} fill="#fff">
          PART 1
        </text>
      </g>
    </g>
  );
};

/** word-by-word captions in the lower third (hidden over the A/B cards' own text) */
const Captions: React.FC<{ T: number }> = ({ T }) => {
  if (T > 41.2 || (T > 39.3 && T < 41.2)) return null;
  const groups: number[][] = [];
  let g: number[] = [];
  SHORT1_WORDS.forEach(([w], i) => {
    g.push(i);
    if (g.length >= 3 || /[.?!,:]$/.test(w) || /\.\.\.$/.test(w)) {
      groups.push(g);
      g = [];
    }
  });
  if (g.length) groups.push(g);
  const gi = groups.findIndex((gr, i) => T >= SHORT1_WORDS[gr[0]][1] - 0.05 && (i + 1 >= groups.length || T < SHORT1_WORDS[groups[i + 1][0]][1] - 0.05));
  if (gi < 0) return null;
  const gr = groups[gi];
  const p = interpolate((T - SHORT1_WORDS[gr[0]][1]) * 30, [0, 5], [0.86, 1], { ...C, easing: BACK });
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top: 1560, textAlign: "center", transform: `scale(${p})` }}>
      {gr.map((i) => {
        const [w, s0] = SHORT1_WORDS[i];
        const next = SHORT1_WORDS[i + 1]?.[1] ?? 99;
        const on = T >= s0 - 0.03;
        const cur = on && T < next - 0.03;
        return (
          <span
            key={i}
            style={{
              fontFamily: font,
              fontWeight: 900,
              fontSize: 96,
              lineHeight: 1.1,
              color: cur ? YEL : on ? "#fff" : "rgba(255,255,255,0.35)",
              WebkitTextStroke: `16px ${INK}`,
              paintOrder: "stroke fill",
              marginRight: 24,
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

const SCENES: [number, React.FC<{ T: number }>][] = [
  [0, S1Clock],
  [1.7, S2Sixty],
  [4.05, S3House],
  [6.6, S4Phone],
  [10.5, S5Nap],
  [12.55, S6Asleep],
  [15.2, S7Fridge],
  [17.3, S8Freeze],
  [22.5, S9Cereal],
  [28.5, S10Ceiling],
  [32.75, S11Microwave],
  [38.5, S12Whisper],
  [41.25, Choice],
];

// sound effects (in 30-fps frames via Sfx)
const SFX: [string, number, number, number?][] = [
  ["tick-tock", 0.0, 0.5, 50],
  ["heartbeat", 1.7, 0.45, 70],
  ["page-flip", 4.05, 0.3],
  ["notify-pop", 6.75, 0.6],
  ["notify-pop", 8.3, 0.6],
  ["text-pop", 9.9, 0.6],
  ["whoosh", 10.5, 0.3],
  ["stamp", 11.65, 0.6],
  ["whoosh", 12.55, 0.25],
  ["neon-hum", 15.2, 0.45, 63],
  ["whoosh", 16.3, 0.5],
  ["city-wind", 17.3, 0.3, 150],
  ["chomp", 23.3, 0.55],
  ["chomp", 23.9, 0.45],
  ["growl", 24.8, 0.25],
  ["spring", 26.3, 0.35],
  ["ding", 31.9, 0.5],
  ["eerie", 32.75, 0.35, 180],
  ["flicker", 37.1, 0.5],
  ["reverse-suck", 39.1, 0.5],
  ["text-pop", 41.35, 0.6],
  ["ring-soft", 43.4, 0.3, 30],
  ["text-pop", 46.85, 0.6],
  ["neon-zap", 47.5, 0.4],
  ["ding", 52.45, 0.5],
  ["stamp", 53.85, 0.5],
];

export const ShortNoSleep: React.FC = () => {
  const T = useT() / 30;
  let Scene = SCENES[0][1];
  for (const [t, S] of SCENES) if (T >= t) Scene = S;
  const sinceCut = T - Math.max(...SCENES.map(([t]) => t).filter((t) => t <= T));
  const flash = interpolate(sinceCut, [0, 0.12], [0.35, 0], C);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute" }}>
        <Scene T={T} />
        <rect width={W} height={H} fill="#fff" opacity={flash} />
        <Header T={T} />
      </svg>
      <Captions T={T} />
      {/* tick of the ceiling count */}
      {Array.from({ length: 14 }).map((_, i) => (
        <Sfx key={`c${i}`} name="tick" at={(28.8 + i * 0.22) * 30} vol={0.25} />
      ))}
      {SFX.map(([n, at, v, d], i) => (
        <Sfx key={i} name={n} at={at * 30} vol={v} dur={d} />
      ))}
      <Audio name="Voice" src={staticFile("ep06/short1v2-voice.mp3")} />
      <Audio name="Music" src={staticFile("ep06/short1-music.wav")} />
    </AbsoluteFill>
  );
};

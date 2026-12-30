import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { Kid, INK } from "../demo/Kid";
import { Dog } from "../demo/Dog";
import { Person } from "../characters/Person";
import { useT } from "../full/time";
import { BACK, C, OUT } from "../ep05/motion";
import { PrintDefs, Toon, GOLD, BRICK, PAPER } from "../style2/fastkit";
import { Shot, Sign, NameTag, r01, pop, slam, rnd } from "../shorts-s1/LastGuard1";
import { TOTAL3, WORDS3 } from "./words1";

// Shorts Series 3 "The Three Rules" — Part 1 of 7 (stickfields-style "You Decide" series, bible §5).
// Script: episodes/shorts-s3-housesit/part1-script.md. Voice: public/s3/p1-*.wav (narrator + basement voice + phone voice),
// mixed outside Remotion (scripts/make_audio_s3p1.py + scripts/mix_s3p1.sh). Picture only. 1080×1920, 60 fps, Style 3.
export const FPS_S3P1 = 60;
const HOLD = 1.6;
export const S3P1_FRAMES = Math.round((TOTAL3 + HOLD) * FPS_S3P1);

const W = 1080;
const H = 1920;
const font = "Inter Display, Inter, sans-serif";
const mono = "JetBrains Mono, monospace";
const hand = "Caveat, Comic Sans MS, cursive";
const RED = "#e0483a";
const GREEN = "#3fc36f";
const BRASS = "#d4a843";
const WALL = "#3a3346";
const WALLD = "#211d2b";
const O = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const };

const BAS: [number, number] = [42.15, 50.81];
const PHN: [number, number] = [62.61, 68.46];
const typed = (T: number, [a, b]: [number, number], text: string) => text.slice(0, Math.floor(text.length * r01(T, a, b - 0.2, (t) => t)));
const wrap = (t: string, n: number) => {
  const out: string[] = [];
  let cur = "";
  t.split(" ").forEach((w) => {
    if ((cur + " " + w).trim().length > n) {
      out.push(cur.trim());
      cur = w;
    } else cur += " " + w;
  });
  if (cur.trim()) out.push(cur.trim());
  return out;
};

// ── props ───────────────────────────────────────────────────────────────────
const Cat: React.FC<{ x: number; y: number; s?: number; eat?: number; look?: number; collar?: boolean }> = ({ x, y, s = 1, eat = 0, look = 0, collar = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 60 -40 C 160 -60 170 -170 120 -190" stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" />
    <path d="M 60 -40 C 160 -60 170 -170 120 -190" stroke="#f1efe9" strokeWidth={16} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={-70} rx={110} ry={80} fill="#f1efe9" {...O} />
    <g transform={`translate(${-80 + eat * -20} ${-150 + eat * 70}) rotate(${look * 10})`}>
      <path d="M -70 -40 L -60 -120 L -15 -70 Z M 70 -40 L 60 -120 L 15 -70 Z" fill="#f1efe9" {...O} strokeWidth={6} />
      <path d="M -55 -60 L -52 -100 L -28 -72 Z M 55 -60 L 52 -100 L 28 -72 Z" fill="#f3b0b8" />
      <circle r={75} fill="#f1efe9" {...O} />
      <ellipse cx={-28 + look * 10} cy={-6} rx={12} ry={eat > 0.5 ? 3 : 16} fill="#4a8a3a" stroke={INK} strokeWidth={4} />
      <ellipse cx={28 + look * 10} cy={-6} rx={12} ry={eat > 0.5 ? 3 : 16} fill="#4a8a3a" stroke={INK} strokeWidth={4} />
      <path d="M -8 22 L 8 22 L 0 32 Z" fill="#e88a9a" />
      <path d="M -90 22 H -40 M -90 38 L -40 30 M 90 22 H 40 M 90 38 L 40 30" stroke={INK} strokeWidth={3} />
      {collar && (
        <g>
          <path d="M -55 55 Q 0 85 55 55" stroke={RED} strokeWidth={14} fill="none" />
          <circle cx={0} cy={80} r={16} fill={BRASS} stroke={INK} strokeWidth={4} />
        </g>
      )}
    </g>
  </g>
);

const BasementDoor: React.FC<{ T: number; knocks?: number[]; shadow?: number; bolt?: number }> = ({ T, knocks = [], shadow = 0, bolt = 0 }) => {
  const k = knocks.reduce((a, t) => a + (T > t && T < t + 0.18 ? Math.sin((T - t) * 90) * 6 * (1 - (T - t) / 0.18) : 0), 0);
  return (
    <g>
      <rect width={W} height={H} fill={WALL} />
      <rect width={W} height={H} fill="url(#none)" />
      <rect y={1560} width={W} height={360} fill="#2a2018" />
      {Array.from({ length: 6 }).map((_, i) => (
        <path key={i} d={`M 0 ${1600 + i * 55} H ${W}`} stroke={INK} strokeWidth={3} opacity={0.4} />
      ))}
      <g transform={`translate(${k} 0)`}>
        <rect x={250} y={420} width={580} height={1140} fill="#5b3e2c" {...O} strokeWidth={10} />
        <rect x={300} y={480} width={480} height={460} fill="#6b4a34" {...O} strokeWidth={5} />
        <rect x={300} y={1000} width={480} height={500} fill="#6b4a34" {...O} strokeWidth={5} />
        <circle cx={760} cy={1000} r={26} fill={BRASS} {...O} strokeWidth={5} />
        {/* brass bolt */}
        <g transform="translate(700 820)">
          <rect x={-10} y={-36} width={180} height={72} rx={8} fill="#b8902f" {...O} strokeWidth={5} />
          <rect x={-60 + bolt * 120} y={-14} width={150} height={28} rx={10} fill={BRASS} stroke={INK} strokeWidth={4} />
          <circle cx={30 + bolt * 120} cy={-28} r={14} fill={BRASS} stroke={INK} strokeWidth={4} />
        </g>
      </g>
      {/* light under the door + shadow of feet */}
      <rect x={260} y={1548} width={560} height={14} fill="#ffcf7a" opacity={0.5 + 0.2 * Math.sin(T * 3)} />
      {shadow > 0 && (
        <g opacity={shadow}>
          <rect x={430} y={1548} width={70} height={14} fill={INK} />
          <rect x={560} y={1548} width={70} height={14} fill={INK} />
        </g>
      )}
    </g>
  );
};

const WallPhone: React.FC<{ T: number; ring: boolean; screen?: string; machine?: number }> = ({ T, ring, screen, machine = 0 }) => {
  const sh = ring ? Math.sin(T * 70) * 5 : 0;
  return (
    <g>
      <rect width={W} height={H} fill="#4a4036" />
      <rect y={1400} width={W} height={520} fill="#2e2620" />
      <path d={`M 0 1400 H ${W}`} stroke={INK} strokeWidth={8} />
      {/* phone on the wall */}
      <g transform={`translate(${540 + sh} 760)`}>
        <rect x={-210} y={-330} width={420} height={660} rx={40} fill="#d9cfb8" {...O} strokeWidth={9} />
        <rect x={-160} y={-280} width={320} height={110} rx={12} fill={screen ? "#bfe8a6" : "#5f6b55"} {...O} strokeWidth={5} />
        {screen && (
          <text y={-205} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={50} fill={INK}>
            {screen}
          </text>
        )}
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={-130 + (i % 3) * 95} y={-130 + Math.floor(i / 3) * 80} width={70} height={56} rx={10} fill="#efe8d8" stroke={INK} strokeWidth={4} />
        ))}
        <g transform={`rotate(${ring ? Math.sin(T * 60) * 3 : 0})`}>
          <rect x={-250} y={-380} width={500} height={90} rx={45} fill="#c9bea4" {...O} strokeWidth={8} />
        </g>
        <path d="M 210 200 C 330 260 260 420 380 480 C 480 530 420 640 520 700" stroke={INK} strokeWidth={10} fill="none" />
      </g>
      {/* answering machine on the counter */}
      <g transform="translate(540 1330)">
        <rect x={-200} y={-80} width={400} height={120} rx={14} fill="#2a2a30" {...O} strokeWidth={7} />
        <rect x={-150} y={-55} width={150} height={70} rx={8} fill="#1a1a1e" stroke={INK} strokeWidth={3} />
        <circle cx={-110} cy={-20} r={18} fill="#444" />
        <circle cx={-40} cy={-20} r={18} fill="#444" />
        <circle cx={140} cy={-20} r={20} fill={machine > 0 && Math.floor(T * 3) % 2 ? "#ff3b30" : "#4a1a1a"} stroke={INK} strokeWidth={4} />
        <text x={60} y={-12} fontFamily={mono} fontWeight={800} fontSize={24} fill="#aaa">
          REC
        </text>
      </g>
    </g>
  );
};

const Note: React.FC<{ T: number }> = ({ T }) => {
  const lines: [number, string, string?][] = [
    [9.32, "1. FEED THE CAT AT 8.", "NEVER LATE."],
    [13.24, "2. NEVER OPEN THE", "BASEMENT DOOR."],
    [17.97, "3. IF I CALL...", "DON'T ANSWER."],
  ];
  return (
    <g transform="translate(540 1000) rotate(-2)">
      <rect x={-440} y={-620} width={880} height={1160} fill="#000" opacity={0.5} transform="translate(18 20)" />
      <rect x={-440} y={-620} width={880} height={1160} fill={PAPER} {...O} strokeWidth={8} />
      {Array.from({ length: 16 }).map((_, i) => (
        <path key={i} d={`M -400 ${-470 + i * 66} H 400`} stroke="#9fb4d8" strokeWidth={2} opacity={0.5} />
      ))}
      <path d="M -330 -620 V 540" stroke="#e08a8a" strokeWidth={3} opacity={0.6} />
      <text x={-300} y={-510} fontFamily={hand} fontWeight={700} fontSize={84} fill={INK} transform="skewX(-12)">
        THE RULES
      </text>
      {lines.map(([at, a, b], i) => {
        if (T < at) return null;
        const k = r01(T, at, at + 1.6, (t) => t);
        return (
          <g key={i} transform={`translate(-300 ${-360 + i * 260}) skewX(-12)`}>
            <text fontFamily={hand} fontWeight={700} fontSize={74} fill={INK}>
              {a.slice(0, Math.ceil(a.length * Math.min(1, k * 1.6)))}
            </text>
            <text y={86} fontFamily={hand} fontWeight={700} fontSize={74} fill={i === 1 ? BRICK : INK}>
              {(b ?? "").slice(0, Math.ceil((b ?? "").length * Math.max(0, k * 1.6 - 0.6)))}
            </text>
          </g>
        );
      })}
      {T > 21.87 && (
        <text x={-280} y={460} fontFamily={hand} fontWeight={700} fontSize={66} fill={BRICK} transform="skewX(-12)" opacity={r01(T, 21.87, 22.4)}>
          I won't be calling.
        </text>
      )}
    </g>
  );
};

const Snow: React.FC<{ T: number; n?: number }> = ({ T, n = 40 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = (rnd(i) * W + Math.sin(T + i) * 20) % W;
      const y = (rnd(i + 9) * H + T * (60 + rnd(i + 3) * 60)) % H;
      return <circle key={i} cx={x} cy={y} r={4 + rnd(i + 2) * 5} fill="#fff" opacity={0.7} />;
    })}
  </g>
);

const House: React.FC<{ porchLight?: number }> = ({ porchLight = 1 }) => (
  <g>
    <rect x={60} y={500} width={960} height={980} fill="#6e5a6a" {...O} strokeWidth={9} />
    <path d="M 20 520 L 540 180 L 1060 520 Z" fill="#3b2f3a" {...O} strokeWidth={9} />
    <rect x={120} y={640} width={220} height={260} fill="#2b3550" {...O} />
    <rect x={740} y={640} width={220} height={260} fill="#2b3550" {...O} />
    <rect x={420} y={980} width={240} height={500} fill="#4a2f22" {...O} />
    <circle cx={630} cy={1240} r={12} fill={BRASS} />
    {porchLight > 0 && <circle cx={540} cy={940} r={220} fill="#ffd98a" opacity={0.25 * porchLight} />}
    <rect x={500} y={910} width={80} height={50} rx={10} fill="#ffe7a8" {...O} strokeWidth={4} />
    <rect x={0} y={1480} width={W} height={60} fill="#7a6a5a" {...O} />
  </g>
);

// ── scenes ──────────────────────────────────────────────────────────────────
const S1Offer: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} bg="#1c2236" vig={0.55}>
    <rect width={W} height={H} fill="#24304d" />
    <House />
    <rect y={1540} width={W} height={380} fill="#e8eef6" />
    <Snow T={T} />
    <Toon>
      <Person who="hale" x={700} y={1720} s={1.0} expr="happy" look={[-0.8, 0]} talk={T > 0.2 && T < 6} rightHand={T > 1.6 ? [-150, -560] : undefined} />
      <Kid x={290} y={1740} s={0.95} expr={T > 2.3 ? "surprised" : "neutral"} look={[0.8, -0.2]} />
    </Toon>
    {T > 1.6 && (
      <g transform={`translate(540 1180) rotate(-6) scale(${pop(T, 1.6)})`}>
        <rect x={-110} y={-70} width={220} height={140} rx={8} fill="#f4ead5" {...O} strokeWidth={6} />
        <path d="M -110 -70 L 0 10 L 110 -70" stroke={INK} strokeWidth={5} fill="none" />
        <text y={52} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={44} fill={GREEN}>
          $500
        </text>
      </g>
    )}
    <NameTag T={T} at={0.5} x={60} y={250} name="MRS. HALE" role="NEIGHBOUR" color="#7fc49a" />
    <NameTag T={T} at={2.8} x={60} y={350} name="YOU" role="HOUSE-SITTER" />
    <Sign T={T} at={3.66} x={540} y={540} text={"7 NIGHTS."} size={110} fill="#fff3c0" rot={-3} sub="JUST FEED THE CAT" />
  </Shot>
);

const S2Keys: React.FC<{ T: number }> = ({ T }) => {
  const k = r01(T, 6.3, 7.1, BACK);
  const n = r01(T, 8.1, 8.8, BACK);
  return (
    <Shot T={T} bg="#1c2236" vig={0.6}>
      <rect width={W} height={H} fill="#2b2433" />
      {/* hand (her cardigan sleeve) offering */}
      <g transform={`translate(${1200 - 560 * k} 760)`}>
        <rect x={0} y={-90} width={500} height={180} rx={60} fill="#3f6b4f" {...O} />
        <circle cx={0} cy={0} r={95} fill="#efc6a8" {...O} />
        {/* keys */}
        <g transform="translate(-70 70) rotate(20)">
          <circle r={46} fill="none" stroke={BRASS} strokeWidth={12} />
          <path d="M 30 30 L 150 150 M 110 110 L 130 90 M 135 135 L 155 115" stroke={BRASS} strokeWidth={18} strokeLinecap="round" />
          <path d="M 30 30 L 150 150" stroke={INK} strokeWidth={4} opacity={0.4} />
          <path d="M -30 30 L -110 170 M -90 135 L -115 120" stroke="#c8c8c8" strokeWidth={16} strokeLinecap="round" />
        </g>
      </g>
      {T > 8.1 && (
        <g transform={`translate(${1250 - 700 * n} 1300) rotate(${-14 + n * 8})`}>
          <rect x={-200} y={-140} width={400} height={280} fill={PAPER} {...O} />
          <path d="M -200 0 H 200" stroke={INK} strokeWidth={3} opacity={0.5} />
          <text y={-40} textAnchor="middle" fontFamily={hand} fontWeight={700} fontSize={56} fill={INK}>
            For the sitter
          </text>
        </g>
      )}
      <Sign T={T} at={8.2} x={540} y={400} text={"...AND A NOTE."} size={100} fill="#fff3c0" />
    </Shot>
  );
};

const S3Note: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} bg="#2b2433" vig={0.55}>
    <rect width={W} height={H} fill="#2b2433" />
    <Note T={T} />
    {[9.32, 13.24, 17.97].map((at, i) =>
      T > at ? (
        <g key={i} transform={`translate(${150} ${600 + i * 260}) scale(${slam(T, at)})`}>
          <circle r={56} fill={i === 1 ? RED : GOLD} {...O} strokeWidth={6} />
          <text y={24} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={66} fill={INK}>
            {i + 1}
          </text>
        </g>
      ) : null
    )}
  </Shot>
);

const S4Drive: React.FC<{ T: number }> = ({ T }) => {
  const d = r01(T, 23.3, 25.0, (t) => t * t);
  return (
    <Shot T={T} bg="#24304d" vig={0.55}>
      <rect width={W} height={H} fill="#24304d" />
      <rect y={1100} width={W} height={820} fill="#e8eef6" />
      <path d="M 0 1300 H 1080" stroke="#9aa6b8" strokeWidth={120} />
      <g transform={`translate(${400 + d * 900} 1260)`}>
        <rect x={-220} y={-110} width={440} height={130} rx={30} fill="#7a2f2f" {...O} />
        <path d="M -140 -110 L -90 -190 H 90 L 140 -110 Z" fill="#9cc4e8" {...O} />
        <circle cx={-130} cy={30} r={44} fill="#222" {...O} strokeWidth={5} />
        <circle cx={130} cy={30} r={44} fill="#222" {...O} strokeWidth={5} />
        <rect x={-232} y={-80} width={28} height={40} fill="#ff3b30" />
        <circle cx={-260} cy={-60} r={60} fill="#ff3b30" opacity={0.25} />
      </g>
      <Snow T={T} n={30} />
      <Toon>
        <Kid x={220} y={1560} s={0.9} expr="neutral" look={[1, 0]} rightHand={[90, -330]} />
      </Toon>
      <Sign T={T} at={23.3} x={540} y={420} text={"8:10 AM"} size={90} fill="#fff3c0" />
    </Shot>
  );
};

const S5Porch: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} bg="#141a2e" vig={0.7}>
    <rect width={W} height={H} fill="#141a2e" />
    <House porchLight={1} />
    <rect y={1540} width={W} height={380} fill="#c9d2e0" />
    <Snow T={T} n={30} />
    <Toon>
      <Dog x={330} y={1560} s={0.85} expr="meh" headDown={0.3} look={[0.6, -0.3]} />
    </Toon>
    <NameTag T={T} at={26.2} x={60} y={250} name="BISCUIT" role="HAS A BAD FEELING" color="#3aa39a" />
    <g transform={`translate(540 520) scale(${pop(T, 25.07)})`}>
      <rect x={-300} y={-90} width={600} height={180} rx={14} fill="#0d0f17" stroke={GOLD} strokeWidth={8} />
      <text y={36} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill={GOLD}>
        NIGHT 1
      </text>
    </g>
  </Shot>
);

const S6Cat: React.FC<{ T: number }> = ({ T }) => {
  const zoom = T > 31.95;
  return (
    <Shot T={T} bg="#3a3028" vig={0.5} cold={false}>
      {!zoom ? (
        <g>
          <rect width={W} height={H} fill="#5a4a3c" />
          <rect y={1300} width={W} height={620} fill="#8a6e52" />
          <path d={`M 0 1300 H ${W}`} stroke={INK} strokeWidth={8} />
          <ellipse cx={720} cy={1560} rx={120} ry={34} fill="#c0392b" {...O} strokeWidth={6} />
          <Cat x={640} y={1600} s={0.9} eat={r01(T, 30.6, 31.0)} />
          <Toon>
            <Kid x={300} y={1720} s={0.95} expr="neutral" look={[0.8, 0.4]} />
          </Toon>
          <NameTag T={T} at={30.0} x={60} y={250} name="SALT" role="THE CAT" color="#e8e4f0" />
          <Sign T={T} at={29.6} x={540} y={560} text={"8:00 PM"} size={100} fill="#fff3c0" />
        </g>
      ) : (
        <g>
          <rect width={W} height={H} fill="#2b2433" />
          <Cat x={620} y={1500} s={2.6} look={0.3} />
          <g transform={`translate(540 1180) rotate(-6) scale(${pop(T, 32.4)})`}>
            <circle r={120} fill={BRASS} {...O} strokeWidth={9} />
            <text y={30} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={84} fill={INK}>
              SALT
            </text>
          </g>
        </g>
      )}
    </Shot>
  );
};

const S7Quiet: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} bg="#0e0c14" vig={0.85}>
    <rect width={W} height={H} fill={WALLD} />
    {/* long hallway in perspective */}
    <path d="M 0 0 L 380 700 L 380 1300 L 0 1920 Z" fill="#2c2638" {...O} />
    <path d="M 1080 0 L 700 700 L 700 1300 L 1080 1920 Z" fill="#2c2638" {...O} />
    <rect x={380} y={700} width={320} height={600} fill="#120f18" {...O} />
    <path d="M 0 1920 L 380 1300 H 700 L 1080 1920 Z" fill="#3a2c22" {...O} />
    {/* grandfather clock */}
    <g transform="translate(860 1000)">
      <rect x={-70} y={-300} width={140} height={600} fill="#5b3e2c" {...O} />
      <circle cy={-200} r={52} fill="#efe8d8" {...O} strokeWidth={5} />
      <path d={`M 0 -200 L 0 -238 M 0 -200 L ${Math.sin(Math.PI * 2 * (11 / 12)) * 28} ${-200 - Math.cos(Math.PI * 2 * (11 / 12)) * 28}`} stroke={INK} strokeWidth={6} />
      <path d={`M 0 -100 L ${Math.sin(T * 4) * 40} 120`} stroke={BRASS} strokeWidth={6} />
      <circle cx={Math.sin(T * 4) * 40} cy={120} r={22} fill={BRASS} stroke={INK} strokeWidth={4} />
    </g>
    <Toon>
      <g opacity={0.9}>
        <Kid x={300} y={1700} s={0.9} expr="neutral" look={[0.6, -0.4]} tired={0.4} />
      </g>
    </Toon>
    <Sign T={T} at={34.09} out={37.0} x={540} y={420} text={"11:00 PM"} size={100} fill="#d8e6ff" />
    <Sign T={T} at={37.07} x={540} y={420} text={"TOO QUIET."} size={100} fill="#d8e6ff" />
  </Shot>
);

const KNOCKS = [38.95, 39.27, 39.6];
const BASTEXT = "Hello? It's me. Mrs. Hale. I fell... and the door locked. Please. Let me out.";
const S8Knocks: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} bg="#0e0c14" vig={0.75}>
    <BasementDoor T={T} knocks={KNOCKS} shadow={r01(T, 40.0, 41.0)} />
    {KNOCKS.map((t, i) =>
      T > t ? (
        <g key={i} transform={`translate(${280 + i * 260} ${560 + (i % 2) * 80}) rotate(${-8 + i * 8}) scale(${slam(T, t)})`} opacity={T > 41.9 ? 0 : 1}>
          <text textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={96} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">
            KNOCK
          </text>
        </g>
      ) : null
    )}
    <NameTag T={T} at={40.4} x={60} y={250} name="???" role="BASEMENT" color={RED} />
    {T > BAS[0] - 0.1 && (
      <g transform={`translate(540 1300) scale(${pop(T, BAS[0] - 0.1)})`}>
        <rect x={-460} y={-200} width={920} height={330} rx={36} fill="#1b1410" stroke="#ffcf7a" strokeWidth={6} />
        <path d="M -40 130 L 0 190 L 40 130 Z" fill="#1b1410" stroke="#ffcf7a" strokeWidth={6} />
        <text x={-420} y={-140} fontFamily={mono} fontWeight={800} fontSize={30} fill="#ffcf7a">
          FROM BEHIND THE DOOR
        </text>
        {wrap(typed(T, BAS, BASTEXT), 26).map((ln, j) => (
          <text key={j} x={-420} y={-70 + j * 64} fontFamily={font} fontWeight={800} fontSize={52} fill="#fff1dc">
            {ln}
          </text>
        ))}
      </g>
    )}
  </Shot>
);

const S9Heart: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} bg="#120e16" vig={0.8}>
    <rect width={W} height={H} fill={WALLD} />
    <Toon>
      <Kid x={540} y={1900} s={1.6} expr="surprised" look={[0, -0.2]} />
    </Toon>
    {T > 53.03 && (
      <g transform={`translate(780 560) rotate(6) scale(${pop(T, 53.03)})`}>
        <rect x={-230} y={-200} width={460} height={420} fill="#fff" {...O} />
        <rect x={-200} y={-170} width={400} height={290} fill="#9cb4d4" />
        <rect x={-200} y={30} width={400} height={90} fill="#e8eef6" />
        <rect x={-40} y={-30} width={170} height={60} rx={16} fill="#7a2f2f" stroke={INK} strokeWidth={4} />
        <text y={190} textAnchor="middle" fontFamily={hand} fontWeight={700} fontSize={54} fill={INK}>
          this morning
        </text>
      </g>
    )}
    <Sign T={T} at={51.59} out={53.0} x={540} y={420} text={"BA-DUM."} size={110} fill="#ffe1d8" />
  </Shot>
);

const PHTEXT = "Did you feed Pepper? Good. Whatever you hear tonight... don't open that door.";
const S10Phone: React.FC<{ T: number }> = ({ T }) => {
  const ring = T > 55.9 && T < 60.9 && Math.floor((T - 55.9) * 1.2) % 2 === 0;
  return (
    <Shot T={T} bg="#2e2620" vig={0.6} cold={false}>
      <WallPhone T={T} ring={ring} screen={T > 57.34 ? "HALE, M." : undefined} machine={T > 60.94 ? 1 : 0} />
      <NameTag T={T} at={57.6} x={60} y={250} name="MRS. HALE?" role="CALLING" color="#7fc49a" />
      {T > PHN[0] - 0.1 && (
        <g transform={`translate(540 1640) scale(${pop(T, PHN[0] - 0.1)})`}>
          <rect x={-470} y={-150} width={940} height={270} rx={30} fill="#fff" {...O} />
          <text x={-430} y={-95} fontFamily={mono} fontWeight={800} fontSize={30} fill={RED}>
            ● ANSWERING MACHINE
          </text>
          {wrap(typed(T, PHN, PHTEXT), 28).map((ln, j) => (
            <text key={j} x={-430} y={-30 + j * 60} fontFamily={font} fontWeight={800} fontSize={50} fill={INK}>
              {ln}
            </text>
          ))}
        </g>
      )}
    </Shot>
  );
};

const S11Pepper: React.FC<{ T: number }> = ({ T }) => (
  <Shot T={T} bg="#1b1620" vig={0.6}>
    <rect width={W} height={H} fill="#1b1620" />
    <g transform={`translate(300 700) rotate(-6) scale(${pop(T, 69.2)})`}>
      <rect x={-230} y={-110} width={460} height={220} rx={20} fill="#fff" {...O} />
      <text y={30} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={96} fill={INK}>
        PEPPER?
      </text>
    </g>
    {T > 70.2 && (
      <g transform={`translate(780 900) rotate(5) scale(${pop(T, 70.2)})`}>
        <circle r={150} fill={BRASS} {...O} strokeWidth={9} />
        <text y={34} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={96} fill={INK}>
          SALT
        </text>
      </g>
    )}
    {T > 70.9 && (
      <g transform={`translate(300 700) scale(${slam(T, 70.9)})`}>
        <path d="M -200 -120 L 200 120 M 200 -120 L -200 120" stroke={RED} strokeWidth={26} strokeLinecap="round" />
      </g>
    )}
    {T > 71.96 && (
      <g transform="translate(540 1330)">
        <rect x={-200} y={-80} width={400} height={120} rx={14} fill="#2a2a30" {...O} strokeWidth={7} />
        <circle cx={140} cy={-20} r={22} fill={Math.floor(T * 3) % 2 ? "#ff3b30" : "#4a1a1a"} stroke={INK} strokeWidth={4} />
        <text x={-160} y={-8} fontFamily={mono} fontWeight={800} fontSize={34} fill="#ff8a80">
          LINE OPEN
        </text>
      </g>
    )}
  </Shot>
);

const S12Wag: React.FC<{ T: number }> = ({ T }) => {
  const walk = r01(T, 74.2, 77.6);
  const wagOn = T > 78.6;
  return (
    <Shot T={T} bg="#0e0c14" vig={0.7}>
      <BasementDoor T={T} shadow={0.6} />
      <Toon>
        <Dog x={-120 + walk * 640} y={1640} s={0.95} expr={wagOn ? "happy" : "neutral"} wag={wagOn ? Math.sin(T * 30) : Math.sin(T * 6) * 0.2} headDown={walk > 0.95 ? 0.4 : 0} look={[1, 0.3]} />
      </Toon>
      {wagOn &&
        [0, 1].map((i) => (
          <path key={i} d={`M ${300 + i * 30} ${1420 - i * 20} q -20 -20 0 -40`} stroke={GOLD} strokeWidth={8} fill="none" opacity={0.5 + 0.5 * Math.sin(T * 20 + i)} />
        ))}
      <Sign T={T} at={78.7} x={540} y={420} text={"*WAG WAG*"} size={100} fill="#e0ffe8" rot={-4} />
    </Shot>
  );
};

const Choice: React.FC<{ T: number }> = ({ T }) => {
  const a = pop(T, 80.4);
  const b = pop(T, 81.4);
  const pulse = 1 + 0.03 * Math.sin(T * 6);
  const Card = ({ y, s, color, letter, l1, l2, sub }: { y: number; s: number; color: string; letter: string; l1: string; l2: string; sub: string }) => (
    <g transform={`translate(540 ${y}) scale(${s * pulse})`}>
      <rect x={-470} y={-300} width={940} height={600} rx={40} fill={INK} transform="translate(14 16)" />
      <rect x={-470} y={-300} width={940} height={600} rx={40} fill={color} {...O} strokeWidth={10} />
      <circle cx={-330} cy={-160} r={90} fill="#fff" {...O} />
      <text x={-330} y={-125} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill={color}>
        {letter}
      </text>
      <text x={40} y={-110} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={88} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">
        {l1}
      </text>
      <text x={0} y={40} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">
        {l2}
      </text>
      <text x={0} y={200} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={42} fill="#fff">
        {sub}
      </text>
    </g>
  );
  return (
    <Shot T={T} vig={0.5}>
      <rect width={W} height={H} fill="#0b0d16" />
      <Card y={640} s={a} color={RED} letter="A" l1="OPEN THE" l2="BASEMENT" sub="BREAKS RULE 2" />
      <Card y={1320} s={b} color={GREEN} letter="B" l1="PICK UP" l2="THE PHONE" sub="BREAKS RULE 3" />
      {T > 82.82 && (
        <g transform={`translate(540 985) scale(${slam(T, 82.82)}) rotate(-4)`}>
          <rect x={-200} y={-70} width={400} height={140} rx={16} fill={GOLD} {...O} strokeWidth={9} />
          <text y={42} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={110} fill={INK}>
            VOTE
          </text>
        </g>
      )}
      {T > 83.5 && (
        <g transform={`translate(0 ${(1 - r01(T, 83.5, 83.9, OUT)) * 300})`}>
          <rect y={1700} width={W} height={220} fill={GOLD} />
          <text x={540} y={1790} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={60} fill={INK}>
            THE THREE RULES · PART 2
          </text>
          <text x={540} y={1870} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={46} fill={BRICK}>
            YOU DECIDE · COMMENT A OR B
          </text>
        </g>
      )}
    </Shot>
  );
};

const SCENES: [number, React.FC<{ T: number }>][] = [
  [0, S1Offer],
  [6.2, S2Keys],
  [9.2, S3Note],
  [23.2, S4Drive],
  [25.0, S5Porch],
  [29.5, S6Cat],
  [34.0, S7Quiet],
  [38.2, S8Knocks],
  [51.5, S9Heart],
  [55.6, S10Phone],
  [69.1, S11Pepper],
  [74.0, S12Wag],
  [80.0, Choice],
];

const clockAt = (T: number) => {
  if (T < 25) return "8:0" + Math.min(9, Math.floor(T / 3)) + " AM";
  if (T < 29.5) return "7:58 PM";
  if (T < 34) return "8:0" + Math.min(4, Math.floor((T - 29.5) / 1)) + " PM";
  return "11:" + String(Math.min(59, Math.floor((T - 34) / 1.5))).padStart(2, "0") + " PM";
};
const STATUS: [number, string][] = [
  [0, "THE DEAL: FEED THE CAT"],
  [9.32, "RULES: 3"],
  [25.07, "BISCUIT: WON'T COME IN"],
  [31.0, "CAT: FED"],
  [38.95, "KNOCKS: 3"],
  [42.15, "BASEMENT: SOMEONE INSIDE"],
  [55.9, "INCOMING CALL: MRS. HALE"],
  [60.94, "MACHINE: RECORDING"],
  [70.2, "WRONG CAT NAME"],
  [78.6, "BISCUIT: WAGGING"],
];

const Hud: React.FC<{ T: number }> = ({ T }) => {
  const [lastT, status] = [...STATUS].reverse().find(([t]) => T >= t)!;
  const bump = Math.exp(-(T - lastT) * 6);
  const danger = T > 38.9;
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <g transform="translate(36 40)">
        <rect x={8} y={9} width={330} height={150} rx={12} fill="#000" opacity={0.7} />
        <rect width={330} height={150} rx={12} fill="#14110f" stroke={GOLD} strokeWidth={6} />
        <circle cx={300} cy={36} r={12} fill={RED} opacity={Math.floor(T * 2) % 2 ? 1 : 0.4} />
        <text x={22} y={48} fontFamily={font} fontWeight={900} fontSize={34} letterSpacing={2} fill={GOLD}>
          PART 1 OF 7
        </text>
        <text x={22} y={118} fontFamily={mono} fontWeight={800} fontSize={54} fill="#fff">
          {T < 25 ? "DAY 1" : "NIGHT 1"}
        </text>
      </g>
      <g transform="translate(704 40)">
        <rect x={8} y={9} width={340} height={150} rx={12} fill="#000" opacity={0.7} />
        <rect width={340} height={150} rx={12} fill="#14110f" stroke={danger ? RED : "#7fc49a"} strokeWidth={6} />
        <text x={22} y={48} fontFamily={font} fontWeight={900} fontSize={28} letterSpacing={2} fill="#7fc49a">
          $500 · 7 NIGHTS
        </text>
        <text x={22} y={118} fontFamily={mono} fontWeight={800} fontSize={56} fill="#fff">
          {clockAt(T)}
        </text>
      </g>
      {T < 80.0 && (
        <g transform={`translate(540 1868) scale(${1 + 0.12 * bump})`}>
          <rect x={-330} y={-38} width={660} height={64} rx={10} fill="#0d0f17" stroke={danger ? RED : "#3b4256"} strokeWidth={4} opacity={0.92} />
          <text y={8} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={34} fill={danger ? "#ff9a8f" : "#cfe6ff"}>
            {status}
          </text>
        </g>
      )}
    </svg>
  );
};

// captions: narrator only; hidden over the note (it carries the words), the basement/phone bubbles and the A/B cards
const HIDE: [number, number][] = [
  [9.2, 23.2],
  [80.0, 99],
];
const Captions: React.FC<{ T: number }> = ({ T }) => {
  if (HIDE.some(([a, b]) => T >= a && T < b)) return null;
  const groups: number[][] = [];
  let g: number[] = [];
  WORDS3.forEach(([w], i) => {
    g.push(i);
    if (g.length >= 3 || /[.?!,:…"]$/.test(w)) {
      groups.push(g);
      g = [];
    }
  });
  if (g.length) groups.push(g);
  const gi = groups.findIndex((gr, i) => T >= WORDS3[gr[0]][1] - 0.05 && (i + 1 >= groups.length || T < WORDS3[groups[i + 1][0]][1] - 0.05));
  if (gi < 0) return null;
  const gr = groups[gi];
  if (T > WORDS3[gr[gr.length - 1]][2] + 0.6) return null;
  const p = interpolate((T - WORDS3[gr[0]][1]) * 30, [0, 5], [0.86, 1], { ...C, easing: BACK });
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top: 1640, textAlign: "center", transform: `scale(${p})` }}>
      {gr.map((i) => {
        const [w, s0] = WORDS3[i];
        const next = WORDS3[i + 1]?.[1] ?? 999;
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

export const ThreeRules1: React.FC = () => {
  const T = useT() / 30;
  let si = 0;
  SCENES.forEach(([t], i) => {
    if (T >= t) si = i;
  });
  const [t0, Scene] = SCENES[si];
  const flash = Math.max(0, 1 - (T - t0) / 0.12) * (si > 0 ? 1 : 0);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <PrintDefs />
      <Scene T={T} />
      {flash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: flash * 0.45 }} />}
      <Hud T={T} />
      <Captions T={T} />
    </AbsoluteFill>
  );
};

import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, Sequence, Track, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Bowl, Dog } from "./Dog";
import { BeanCan, INK, Kid } from "./Kid";

// Demo: the "day four / Biscuit" section of voiceover.mp3 (228.1 s - 253.55 s).
// All frame numbers below are frames of this clip (30 fps); word timings from voiceover.words.json.
export const DEMO_START_FRAME = 6843; // 228.1 s into the voiceover
export const DEMO_FRAMES = 764;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const out = Easing.bezier(0.16, 1, 0.3, 1);
const lerp = (f: number, i: [number, number], o: [number, number], e = out) =>
  interpolate(f, i, o, { ...clamp, easing: e });

/** Bold outlined headline word(s) that pop in. */
const BigText: React.FC<{
  text: string;
  x: number;
  y: number;
  appear: number;
  exit?: number;
  size?: number;
  color?: string;
  rot?: number;
  shake?: boolean;
}> = ({ text, x, y, appear, exit, size = 140, color = "#ffffff", rot = 0, shake = false }) => {
  const f = useCurrentFrame();
  if (f < appear || (exit !== undefined && f >= exit)) return null;
  const pop = interpolate(f, [appear, appear + 9], [0.2, 1], { ...clamp, easing: Easing.bezier(0.34, 1.7, 0.64, 1) });
  const jx = shake ? Math.sin(f * 2.7) * 4 : 0;
  const jy = shake ? Math.cos(f * 3.1) * 3 : 0;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: `calc(-50% + ${jx}px) calc(-50% + ${jy}px)`,
        scale: String(pop),
        rotate: `${rot}deg`,
        fontFamily: "Inter Display",
        fontWeight: 900,
        fontSize: size,
        lineHeight: 1,
        letterSpacing: -2,
        color,
        WebkitTextStroke: `${Math.round(size * 0.1)}px ${INK}`,
        paintOrder: "stroke fill",
        textShadow: `0 ${Math.round(size * 0.07)}px 0 ${INK}`,
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
};

/** SVG stage with a simple camera: zoom `s` centred on (cx, cy). */
const Stage: React.FC<{ s: number; cx: number; cy: number; children: React.ReactNode }> = ({ s, cx, cy, children }) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
    <g transform={`translate(960 540) scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>
  </svg>
);

const Vignette: React.FC<{ strength?: number }> = ({ strength = 0.55 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at center, transparent 50%, rgba(10,5,2,${strength}) 100%)`, pointerEvents: "none" }} />
);

const Heart: React.FC<{ x: number; y: number; start: number; s?: number }> = ({ x, y, start, s = 1 }) => {
  const f = useCurrentFrame();
  if (f < start || f > start + 45) return null;
  const t = f - start;
  return (
    <g transform={`translate(${x + Math.sin(t / 5) * 12} ${y - t * 4}) scale(${s * lerp(t, [0, 8], [0.3, 1])})`} opacity={lerp(t, [30, 45], [1, 0])}>
      <path d="M 0 30 C -60 -10, -40 -60, 0 -30 C 40 -60, 60 -10, 0 30 Z" fill="#ff4f6d" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <ellipse cx={-18} cy={-26} rx={8} ry={5} fill="#fff" opacity={0.7} />
    </g>
  );
};

// ---------------- Scene 1: hallway, "On day four, you hear scratching at a door down the hall." ----------------
export const SceneHallway = () => {
  const f = useCurrentFrame();
  const scratching = f >= 43 && f < 100;
  const doorJ = scratching ? Math.sin(f * 2.3) * 3 : 0;
  const walking = f < 36;
  const kx = lerp(f, [0, 36], [-260, 560], Easing.linear);
  const hop = f >= 43 && f < 52 ? -Math.sin(((f - 43) / 9) * Math.PI) * 26 : 0;
  const startled = f >= 43;
  const cam = lerp(f, [45, 108], [1, 1.12], Easing.bezier(0.45, 0, 0.55, 1));
  const planks = Array.from({ length: 13 }, (_, i) => i - 6);
  return (
    <AbsoluteFill style={{ backgroundColor: "#1a2a36" }}>
      <Stage s={cam} cx={900} cy={580}>
        <defs>
          <radialGradient id="h-sconce">
            <stop offset="0%" stopColor="#ffd27a" stopOpacity={0.75} />
            <stop offset="100%" stopColor="#ffd27a" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="h-pool">
            <stop offset="0%" stopColor="#ffcf86" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#ffcf86" stopOpacity={0} />
          </radialGradient>
        </defs>
        <polygon points="0,0 1920,0 1160,300 760,300" fill="#1f3242" />
        <polygon points="0,0 760,300 760,760 0,1080" fill="#2c4a5f" />
        <polygon points="1920,0 1160,300 1160,760 1920,1080" fill="#27445a" />
        <rect x={760} y={300} width={400} height={460} fill="#34536a" />
        <polygon points="0,1080 1920,1080 1160,760 760,760" fill="#6d4a30" />
        {planks.map((i) => (
          <line key={i} x1={960 + i * 33} y1={760} x2={960 + i * 160} y2={1080} stroke="#5a3c26" strokeWidth={4} />
        ))}
        <ellipse cx={960} cy={900} rx={520} ry={120} fill="url(#h-pool)" />
        {/* side doors */}
        <polygon points="220,267 380,304 380,920 220,987" fill="#7d4f30" stroke={INK} strokeWidth={6} />
        <circle cx={355} cy={620} r={9} fill="#f2c14e" stroke={INK} strokeWidth={3} />
        <polygon points="1700,267 1540,304 1540,920 1700,987" fill="#744a2c" stroke={INK} strokeWidth={6} />
        <circle cx={1565} cy={620} r={9} fill="#f2c14e" stroke={INK} strokeWidth={3} />
        {/* sconces */}
        {[560, 1360].map((sx) => (
          <g key={sx}>
            <circle cx={sx} cy={360} r={150} fill="url(#h-sconce)" />
            <path d={`M ${sx - 22} 340 H ${sx + 22} L ${sx + 14} 385 H ${sx - 14} Z`} fill="#ffe2a6" stroke={INK} strokeWidth={4} />
          </g>
        ))}
        {/* the end door with light underneath */}
        <g transform={`translate(${doorJ} 0)`}>
          <rect x={872} y={452} width={176} height={310} fill="#5e3a22" stroke={INK} strokeWidth={6} />
          <rect x={890} y={468} width={140} height={292} fill="#9a6238" stroke={INK} strokeWidth={5} />
          <rect x={906} y={490} width={108} height={110} rx={6} fill="none" stroke="#7d4f30" strokeWidth={5} />
          <rect x={906} y={620} width={108} height={110} rx={6} fill="none" stroke="#7d4f30" strokeWidth={5} />
          <circle cx={1010} cy={620} r={8} fill="#f2c14e" stroke={INK} strokeWidth={3} />
        </g>
        <rect x={890} y={756} width={140} height={8} fill="#ffd27a" style={{ filter: "drop-shadow(0 0 10px #ffb347)" }} />
        {scratching && (
          <g stroke="#ffe2a6" strokeWidth={4} strokeLinecap="round" opacity={Math.floor(f / 3) % 2 ? 1 : 0.4}>
            <path d="M 1050 690 l 22 -10 M 1052 712 l 26 -6 M 1050 734 l 22 -12" />
          </g>
        )}
        <Kid
          x={kx}
          y={1060 + hop}
          s={0.86}
          pose={walking ? "walk" : "stand"}
          expr={startled ? (f < 75 ? "surprised" : "curious") : "neutral"}
          look={startled ? [1, -0.4] : [1, 0]}
          turn={startled ? 0.5 : 0.3}
          headTilt={f >= 75 ? -8 : 0}
          leftHand={[8, -292]}
          rightHand={[98, -302]}
          holding={<BeanCan x={52} y={-322} s={0.8} />}
        />
      </Stage>
      <Vignette />
      <BigText text="DAY 4" x={330} y={170} appear={6} exit={96} size={150} rot={-4} />
      <BigText text="SCRATCH… SCRATCH…" x={1240} y={360} appear={45} exit={104} size={62} color="#ffd23f" rot={4} shake />
      <BigText text="?" x={800} y={380} appear={50} size={180} color="#ffd23f" rot={10} />
    </AbsoluteFill>
  );
};

// ---------------- Scene 2: door opens, "Behind it is a dog. A small brown mutt with one ear that won't stand up." ----------------
export const SceneDoor = () => {
  const f = useCurrentFrame();
  const open = lerp(f, [0, 14], [1, 0.08], Easing.bezier(0.5, 0, 0.2, 1));
  const cam = lerp(f, [58, 100], [1, 1.42], Easing.bezier(0.45, 0, 0.55, 1));
  const camY = lerp(f, [58, 100], [540, 620], Easing.bezier(0.45, 0, 0.55, 1));
  const t = f - 112;
  const flop = t > 0 ? Math.sin(t * 0.7) * 34 * Math.exp(-t / 14) : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#34536a" }}>
      <Stage s={cam} cx={960} cy={camY}>
        <defs>
          <linearGradient id="d-room" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffd9a0" />
            <stop offset="100%" stopColor="#e08a3c" />
          </linearGradient>
        </defs>
        <rect x={-400} y={-200} width={2720} height={1500} fill="#34536a" />
        <rect x={-400} y={640} width={2720} height={230} fill="#2c4a5f" />
        <rect x={-400} y={860} width={2720} height={500} fill="#6d4a30" />
        {/* warm room inside the doorway */}
        <rect x={715} y={135} width={490} height={735} fill="url(#d-room)" />
        <rect x={715} y={700} width={490} height={170} fill="#b9773e" />
        <path d="M 1080 700 V 470 M 1040 470 H 1120 L 1100 420 H 1060 Z" stroke="#a75d2a" strokeWidth={8} fill="#ffe8b8" />
        <rect x={740} y={560} width={250} height={140} rx={30} fill="#c76b3c" opacity={0.8} />
        <Dog x={960} y={880} s={1.2} expr={f < 60 ? "neutral" : "happy"} look={[-0.7, -0.3]} headTilt={f >= 60 ? 10 : 0} earFlop={flop} wag={2} />
        {/* door panel, hinged on the left */}
        <g transform={`translate(715 0) scale(${open} 1) translate(-715 0)`}>
          <rect x={715} y={135} width={490} height={735} fill="#9a6238" stroke={INK} strokeWidth={6} />
          <rect x={760} y={190} width={400} height={260} rx={10} fill="none" stroke="#7d4f30" strokeWidth={8} />
          <rect x={760} y={500} width={400} height={300} rx={10} fill="none" stroke="#7d4f30" strokeWidth={8} />
          <circle cx={1160} cy={500} r={14} fill="#f2c14e" stroke={INK} strokeWidth={4} />
        </g>
        <path d="M 700 880 V 120 H 1220 V 880" fill="none" stroke="#5e3a22" strokeWidth={34} />
        <path d="M 683 880 V 103 H 1237 V 880" fill="none" stroke={INK} strokeWidth={6} />
        <Kid x={300} y={1130} s={1.18} expr={f < 62 ? "surprised" : "soft"} look={[1, 0.2]} turn={0.55} leftHand={[8, -292]} rightHand={[98, -302]} holding={<BeanCan x={52} y={-322} s={0.8} />} />
      </Stage>
      <Vignette strength={0.45} />
      <BigText text="A DOG?!" x={1470} y={250} appear={31} exit={100} size={150} color="#ffd23f" rot={5} />
      <BigText text="WON'T STAND UP." x={1480} y={230} appear={124} size={96} rot={-3} />
    </AbsoluteFill>
  );
};

// ---------------- Scene 3: "His bowl is empty. His leash is hanging by the door, like someone was about to take him for a walk." ----------------
export const SceneBowl = () => {
  const f = useCurrentFrame();
  const nudge = f >= 4 && f < 16 ? Math.sin(((f - 4) / 12) * Math.PI) : 0;
  const bowlX = 1430 + lerp(f, [7, 12], [0, 26]);
  const cam = lerp(f, [45, 78], [1.38, 1.0], Easing.bezier(0.45, 0, 0.55, 1));
  const cx = lerp(f, [45, 78], [1300, 1520], Easing.bezier(0.45, 0, 0.55, 1));
  const cy = lerp(f, [45, 78], [720, 560], Easing.bezier(0.45, 0, 0.55, 1));
  const lookingAtLeash = f >= 50 && f < 125;
  const swing = Math.sin(f / 13) * 6;
  return (
    <AbsoluteFill style={{ backgroundColor: "#e7b77e" }}>
      <Stage s={cam} cx={cx} cy={cy}>
        <defs>
          <radialGradient id="b-lamp">
            <stop offset="0%" stopColor="#fff2c8" stopOpacity={0.7} />
            <stop offset="100%" stopColor="#fff2c8" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect x={0} y={-100} width={2800} height={1000} fill="#e2ae73" />
        {Array.from({ length: 28 }).map((_, i) => (
          <rect key={i} x={i * 100} y={-100} width={40} height={940} fill="#d9a066" opacity={0.5} />
        ))}
        <circle cx={700} cy={250} r={600} fill="url(#b-lamp)" />
        <rect x={0} y={820} width={2800} height={50} fill="#8a5a3a" stroke={INK} strokeWidth={5} />
        <rect x={0} y={868} width={2800} height={400} fill="#b9773e" />
        {[930, 1010, 1110].map((ly) => (
          <line key={ly} x1={0} y1={ly} x2={2800} y2={ly} stroke="#a5672f" strokeWidth={5} />
        ))}
        {/* front door + hook + leash */}
        <rect x={2050} y={170} width={420} height={700} fill="#9a6238" stroke={INK} strokeWidth={6} />
        <path d="M 2035 870 V 155 H 2485 V 870" fill="none" stroke="#5e3a22" strokeWidth={28} />
        <circle cx={2420} cy={540} r={14} fill="#f2c14e" stroke={INK} strokeWidth={4} />
        <g transform={`rotate(${swing} 1880 400)`}>
          <path d="M 1880 400 C 1840 520, 1920 600, 1880 720 C 1860 790, 1900 820, 1880 860" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
          <path d="M 1880 400 C 1840 520, 1920 600, 1880 720 C 1860 790, 1900 820, 1880 860" stroke="#d8352a" strokeWidth={12} fill="none" strokeLinecap="round" />
          <ellipse cx={1880} cy={440} rx={34} ry={50} fill="none" stroke={INK} strokeWidth={20} />
          <ellipse cx={1880} cy={440} rx={34} ry={50} fill="none" stroke="#d8352a" strokeWidth={10} />
          <rect x={1868} y={850} width={24} height={34} rx={6} fill="#b8c0c8" stroke={INK} strokeWidth={4} />
        </g>
        <rect x={1855} y={385} width={50} height={24} rx={8} fill="#c9a24a" stroke={INK} strokeWidth={4} />
        <Bowl x={bowlX} y={905} />
        <Dog
          x={1160}
          y={905}
          s={1.08}
          expr={f < 50 ? "sad" : f < 125 ? "neutral" : "sad"}
          look={f < 50 ? [0.8, 0.9] : lookingAtLeash ? [1, -0.8] : [0, 0.1]}
          headDown={f < 50 ? 0.45 + nudge * 0.35 : 0}
          headTilt={lookingAtLeash ? 8 : 0}
          wag={f < 125 ? 0.6 : 0}
        />
      </Stage>
      <Vignette strength={0.4} />
      <BigText text="EMPTY." x={760} y={210} appear={25} exit={62} size={160} rot={-4} />
    </AbsoluteFill>
  );
};

// ---------------- Scene 4: "His name tag says Biscuit." ----------------
export const SceneTag = () => {
  const f = useCurrentFrame();
  const swing = Math.sin(f * 0.33) * 22 * Math.exp(-f / 28);
  const cam = lerp(f, [0, 66], [1, 1.06], Easing.linear);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #6b3c22 0%, #1c0f0a 80%)" }}>
      {[
        [220, 260, 90, "#ffb347"],
        [1650, 200, 120, "#ffd27a"],
        [1500, 820, 70, "#ff8a4c"],
        [300, 850, 110, "#ffcf86"],
      ].map(([x, y, r, c], i) => (
        <div key={i} style={{ position: "absolute", left: (x as number) - (r as number), top: (y as number) - (r as number), width: (r as number) * 2, height: (r as number) * 2, borderRadius: "50%", background: c as string, opacity: 0.25, filter: "blur(18px)" }} />
      ))}
      <Stage s={cam} cx={960} cy={540}>
        <Dog x={960} y={1390} s={3.3} expr="happy" headTilt={5} tagText="BISCUIT" tagScale={2.0} tagSwing={swing} wag={0} />
      </Stage>
      <Vignette strength={0.5} />
      <BigText text="BISCUIT." x={1500} y={290} appear={37} size={160} color="#ffd23f" rot={5} />
    </AbsoluteFill>
  );
};

// ---------------- Scene 5: "Biscuit doesn't care that the world ended. He cares that you have beans." ----------------
export const SceneBeans = () => {
  const f = useCurrentFrame();
  const excited = f >= 74;
  const sway = excited ? Math.sin((f - 74) * 0.22) : 0;
  const handX = 235 + sway * 110;
  const handY = -455 + Math.abs(sway) * 30;
  return (
    <AbsoluteFill style={{ backgroundColor: "#3d5c6e" }}>
      <Stage s={lerp(f, [0, 145], [1, 1.07], Easing.linear)} cx={980} cy={560}>
        <defs>
          <radialGradient id="s-lamp">
            <stop offset="0%" stopColor="#ffd27a" stopOpacity={0.6} />
            <stop offset="100%" stopColor="#ffd27a" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#3d5c6e" />
        <circle cx={260} cy={380} r={520} fill="url(#s-lamp)" />
        {/* window: the empty city at night, every light off */}
        <rect x={1240} y={150} width={520} height={420} fill="#0d1b2a" stroke="#f3e9d2" strokeWidth={22} />
        {[[1300, 210], [1420, 260], [1560, 190], [1690, 240], [1350, 300], [1630, 320]].map(([sx, sy], i) => (
          <circle key={i} cx={sx} cy={sy} r={3 + (i % 2)} fill="#fff" opacity={0.85} />
        ))}
        <path d="M 1251 560 V 450 H 1320 V 400 H 1390 V 470 H 1460 V 380 H 1540 V 440 H 1620 V 410 H 1700 V 470 H 1749 V 560 Z" fill="#14263a" />
        <path d="M 1500 150 V 570 M 1240 360 H 1760" stroke="#f3e9d2" strokeWidth={12} />
        {/* lamp + couch */}
        <path d="M 260 840 V 420" stroke={INK} strokeWidth={10} />
        <path d="M 190 420 H 330 L 300 330 H 220 Z" fill="#ffe2a6" stroke={INK} strokeWidth={6} />
        <rect x={-60} y={600} width={560} height={260} rx={50} fill="#8a3f52" stroke={INK} strokeWidth={6} />
        <rect x={-60} y={520} width={560} height={140} rx={50} fill="#9c4a5e" stroke={INK} strokeWidth={6} />
        <rect x={-100} y={850} width={2200} height={400} fill="#6d4a30" />
        <ellipse cx={980} cy={1000} rx={720} ry={90} fill="#a3473a" stroke={INK} strokeWidth={6} />
        <Dog
          x={700}
          y={1010}
          s={1.18}
          expr={excited ? "excited" : "meh"}
          look={excited ? [1, -1] : [-0.6, 0]}
          headTilt={excited ? 6 + sway * 14 : -8}
          wag={excited ? 4.5 : 0}
        />
        <Kid
          x={1240}
          y={1010}
          s={1.02}
          expr={excited ? "happy" : "soft"}
          look={[-1, 0.3]}
          turn={-0.45}
          rightHand={[handX, handY]}
          holding={<BeanCan x={handX} y={handY - 40} s={0.85} r={sway * 10} />}
        />
      </Stage>
      <Vignette strength={0.45} />
      <BigText text="WORLD ENDED?" x={720} y={230} appear={8} exit={70} size={120} rot={-3} />
      {!excited && f >= 24 && <BigText text="…MEH." x={520} y={400} appear={24} exit={70} size={90} color="#ffd23f" rot={4} />}
      <BigText text="BEANS!" x={1010} y={210} appear={118} size={180} color="#ffd23f" rot={-3} />
    </AbsoluteFill>
  );
};

// ---------------- Scene 6: "You share. From now on, you always share." ----------------
export const SceneShare = () => {
  const f = useCurrentFrame();
  const spoonOut = lerp(f, [3, 14], [0, 1]) - lerp(f, [26, 36], [0, 1]);
  const rh: [number, number] = [60 + spoonOut * 170, -330 + spoonOut * 150];
  const eating = f >= 16;
  return (
    <AbsoluteFill style={{ backgroundColor: "#c9824a" }}>
      <Stage s={lerp(f, [0, 106], [1, 1.08], Easing.linear)} cx={1000} cy={620}>
        <defs>
          <radialGradient id="sh-lamp">
            <stop offset="0%" stopColor="#ffe6b0" stopOpacity={0.8} />
            <stop offset="100%" stopColor="#ffe6b0" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#c47a44" />
        <circle cx={1500} cy={300} r={700} fill="url(#sh-lamp)" />
        <rect x={1500} y={300} width={300} height={220} fill="#f3e9d2" stroke={INK} strokeWidth={10} />
        <path d="M 1530 490 L 1620 400 L 1680 450 L 1730 380 L 1780 490 Z" fill="#2a7f7a" />
        <circle cx={1560} cy={350} r={22} fill="#f2c14e" />
        <rect x={-100} y={640} width={2200} height={60} fill="#8a5a3a" stroke={INK} strokeWidth={5} />
        <rect x={-100} y={698} width={2200} height={600} fill="#a8683a" />
        <Bowl x={1310} y={1000} food />
        <Dog
          x={1200}
          y={1000}
          s={1.12}
          expr={eating ? "happy" : "excited"}
          look={[-0.8, 0]}
          headDown={eating ? 0.55 + Math.sin(f * 0.55) * 0.08 : 0}
          wag={3.5}
        />
        <Kid
          x={760}
          y={1000}
          s={1.02}
          pose="sit"
          expr="happy"
          turn={0.4}
          leftHand={[-30, -310]}
          rightHand={rh}
          holding={
            <g>
              <BeanCan x={-40} y={-340} s={0.8} />
              <path d={`M ${rh[0]} ${rh[1]} l 60 30`} stroke="#b8c0c8" strokeWidth={10} strokeLinecap="round" />
              <ellipse cx={rh[0] + 66} cy={rh[1] + 33} rx={16} ry={10} fill="#a3561f" stroke={INK} strokeWidth={4} />
            </g>
          }
        />
        <Heart x={1240} y={560} start={10} />
        <Heart x={760} y={340} start={22} s={0.8} />
        <Heart x={1000} y={420} start={70} s={1.2} />
        <Heart x={1280} y={520} start={78} />
      </Stage>
      <Vignette strength={0.4} />
      <BigText text="YOU SHARE." x={960} y={190} appear={4} exit={68} size={150} rot={-3} />
      <BigText text="ALWAYS." x={960} y={190} appear={72} size={190} color="#ffd23f" rot={3} />
    </AbsoluteFill>
  );
};

export const BiscuitDemo: React.FC = () => (
  <>
    <Track name="Scenes">
      <Sequence name="Hallway" durationInFrames={108}>
        <SceneHallway />
      </Sequence>
      <Sequence name="Door opens" from={108} durationInFrames={162}>
        <SceneDoor />
      </Sequence>
      <Sequence name="Bowl and leash" from={270} durationInFrames={177}>
        <SceneBowl />
      </Sequence>
      <Sequence name="Name tag" from={447} durationInFrames={66}>
        <SceneTag />
      </Sequence>
      <Sequence name="Beans" from={513} durationInFrames={145}>
        <SceneBeans />
      </Sequence>
      <Sequence name="Share" from={658} durationInFrames={106}>
        <SceneShare />
      </Sequence>
    </Track>
    <Audio name="Voiceover" src={staticFile("voiceover.mp3")} trimBefore={DEMO_START_FRAME} durationInFrames={DEMO_FRAMES} />
    <Audio name="Room tone" src={staticFile("sfx/room-tone.wav")} durationInFrames={DEMO_FRAMES} volume={0.6} />
    {/* scene 1 */}
    <Audio name="Step 1" src={staticFile("sfx/footstep.wav")} from={4} volume={0.7} />
    <Audio name="Step 2" src={staticFile("sfx/footstep.wav")} from={11} volume={0.7} />
    <Audio name="Step 3" src={staticFile("sfx/footstep.wav")} from={18} volume={0.7} />
    <Audio name="Step 4" src={staticFile("sfx/footstep.wav")} from={25} volume={0.7} />
    <Audio name="Step 5" src={staticFile("sfx/footstep.wav")} from={32} volume={0.6} />
    <Audio name="Day 4 pop" src={staticFile("sfx/text-pop.wav")} from={6} volume={0.6} />
    <Audio name="Scratching" src={staticFile("sfx/door-scratch.wav")} from={43} durationInFrames={58} volume={0.7} />
    <Audio name="Question pop" src={staticFile("sfx/boing.wav")} from={50} volume={0.35} />
    {/* scene 2 */}
    <Audio name="Door creak" src={staticFile("sfx/door-creak.wav")} from={108} volume={0.7} />
    <Audio name="A dog pop" src={staticFile("sfx/text-pop.wav")} from={139} volume={0.6} />
    <Audio name="Happy whine" src={staticFile("sfx/dog-whine.wav")} from={170} volume={0.45} />
    <Audio name="Ear boing" src={staticFile("sfx/boing.wav")} from={220} volume={0.6} />
    <Audio name="Won't stand up pop" src={staticFile("sfx/text-pop.wav")} from={232} volume={0.5} />
    {/* scene 3 */}
    <Audio name="Bowl nudge" src={staticFile("sfx/bowl-clink.wav")} from={277} volume={0.6} />
    <Audio name="Empty pop" src={staticFile("sfx/text-pop.wav")} from={295} volume={0.6} />
    <Audio name="Leash jingle" src={staticFile("sfx/jingle.wav")} from={322} volume={0.5} />
    <Audio name="Sad whine" src={staticFile("sfx/dog-whine.wav")} from={398} volume={0.45} playbackRate={0.85} />
    {/* scene 4 */}
    <Audio name="Tag jingle" src={staticFile("sfx/jingle.wav")} from={448} volume={0.6} />
    <Audio name="Biscuit pop" src={staticFile("sfx/text-pop.wav")} from={484} volume={0.6} />
    <Audio name="Biscuit sparkle" src={staticFile("sfx/sparkle.wav")} from={485} volume={0.5} />
    {/* scene 5 */}
    <Audio name="World ended pop" src={staticFile("sfx/text-pop.wav")} from={521} volume={0.5} />
    <Audio name="Excited sparkle" src={staticFile("sfx/sparkle.wav")} from={587} volume={0.5} />
    <Audio name="Thump 1" src={staticFile("sfx/tail-thump.wav")} from={594} volume={0.6} />
    <Audio name="Thump 2" src={staticFile("sfx/tail-thump.wav")} from={601} volume={0.6} />
    <Audio name="Thump 3" src={staticFile("sfx/tail-thump.wav")} from={608} volume={0.6} />
    <Audio name="Thump 4" src={staticFile("sfx/tail-thump.wav")} from={615} volume={0.6} />
    <Audio name="Beans pop" src={staticFile("sfx/text-pop.wav")} from={631} volume={0.6} />
    {/* scene 6 */}
    <Audio name="Share pop" src={staticFile("sfx/text-pop.wav")} from={662} volume={0.5} />
    <Audio name="Hearts" src={staticFile("sfx/sparkle.wav")} from={668} volume={0.45} />
    <Audio name="Spoon on bowl" src={staticFile("sfx/bowl-clink.wav")} from={672} volume={0.35} />
    {[676, 684, 692, 700, 708, 716, 724, 738, 746, 754].map((fr) => (
      <Audio key={fr} name={`Chomp ${fr}`} src={staticFile("sfx/chomp.wav")} from={fr} volume={0.45} />
    ))}
    <Audio name="Always pop" src={staticFile("sfx/text-pop.wav")} from={730} volume={0.6} />
    <Audio name="Always sparkle" src={staticFile("sfx/sparkle.wav")} from={731} volume={0.45} />
  </>
);

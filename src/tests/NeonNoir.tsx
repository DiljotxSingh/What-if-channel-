import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, Track, staticFile, useCurrentFrame } from "remotion";
import { BEAT, CLIP_FRAMES, Grain, ease } from "./common";

// Style C: neon noir. Black silhouettes, glowing neon tubes, letterbox bars, grain, slow push-ins.
const N = {
  bg: "#07060d",
  cyan: "#3ef0ff",
  magenta: "#ff3fb4",
  red: "#ff2d55",
  amber: "#ffb347",
  sil: "#030207",
};

const glow = (c: string, k = 1) =>
  `drop-shadow(0 0 ${4 * k}px ${c}) drop-shadow(0 0 ${14 * k}px ${c}) drop-shadow(0 0 ${36 * k}px ${c})`;

/** Neon tube switch-on: a few stutters, then steady (with a faint idle shimmer). */
const flick = (f: number, start: number) => {
  if (f < start) return 0;
  const pattern = [1, 0.1, 0.9, 0, 0.2, 1, 0.6, 1];
  const i = f - start;
  return i < pattern.length ? pattern[i] : 0.93 + 0.07 * Math.sin(f * 1.7);
};

const NeonText: React.FC<{
  text: string;
  x: number;
  y: number;
  start: number;
  color: string;
  size: number;
  anchor?: "start" | "middle" | "end";
  weight?: number;
  spacing?: number;
}> = ({ text, x, y, start, color, size, anchor = "middle", weight = 800, spacing = 8 }) => {
  const f = useCurrentFrame();
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontFamily="Inter Display"
      fontWeight={weight}
      fontSize={size}
      letterSpacing={spacing}
      fill="none"
      stroke={color}
      strokeWidth={Math.max(3, size / 22)}
      style={{ filter: glow(color), opacity: flick(f, start) }}
    >
      {text}
    </text>
  );
};

/** Shared cinematic frame: content + vignette + grain + letterbox. */
const Cinema: React.FC<{ children: React.ReactNode; push?: [number, number]; dur: number }> = ({
  children,
  push = [1, 1.06],
  dur,
}) => {
  const f = useCurrentFrame();
  const cut = f < 2 ? 0.35 : 1; // brief flash-dim on every hard cut
  return (
    <AbsoluteFill style={{ backgroundColor: N.bg }}>
      <AbsoluteFill style={{ scale: String(ease(f, [0, dur], push)), opacity: cut }}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {children}
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.85) 100%)" }} />
      <Grain id="neon-grain" opacity={0.13} seed={f % 12} blend="screen" />
      <AbsoluteFill>
        <div style={{ height: 110, background: "#000" }} />
        <div style={{ flex: 1 }} />
        <div style={{ height: 110, background: "#000" }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Dark bedroom: blinds window, bed with sleeper silhouette, nightstand + clock. */
const Bedroom: React.FC<{ clockOn: boolean; clockDim?: boolean; pulse: number }> = ({ clockOn, clockDim, pulse }) => (
  <>
    <defs>
      <linearGradient id="win" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#6a38c8" />
        <stop offset="100%" stopColor="#2a1c70" />
      </linearGradient>
      <radialGradient id="redlight" cx="72%" cy="62%" r="55%">
        <stop offset="0%" stopColor={N.red} stopOpacity={0.45 * pulse} />
        <stop offset="100%" stopColor={N.red} stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={1920} height={1080} fill="#151230" />
    <rect x={300} y={170} width={620} height={480} fill="url(#win)" />
    {Array.from({ length: 12 }).map((_, i) => (
      <rect key={i} x={300} y={170 + i * 40} width={620} height={22} fill={N.sil} opacity={0.85} />
    ))}
    <rect width={1920} height={1080} fill="url(#redlight)" />
    {/* bed + sleeper */}
    <path d="M 120 760 H 1180 V 980 H 120 Z" fill={N.sil} />
    <path d="M 140 760 Q 300 640 520 700 Q 760 640 1000 720 Q 1120 740 1160 760 Z" fill="#0d0b16" stroke="#8a5cff" strokeWidth={3} style={{ filter: glow("#8a5cff", 0.5) }} />
    <ellipse cx={260} cy={705} rx={90} ry={60} fill="#0d0b16" stroke="#8a5cff" strokeWidth={3} style={{ filter: glow("#8a5cff", 0.5) }} />
    {/* nightstand */}
    <rect x={1260} y={700} width={420} height={300} fill={N.sil} stroke="#3a2a6a" strokeWidth={3} />
    <rect x={1300} y={600} width={340} height={110} rx={14} fill="#0e0c16" stroke="#1d1a2a" strokeWidth={4} />
    <text
      x={1470}
      y={690}
      textAnchor="middle"
      fontFamily="JetBrains Mono"
      fontWeight={800}
      fontSize={96}
      fill={N.red}
      style={{ filter: glow(N.red, clockDim ? 0.4 : 1), opacity: clockOn ? (clockDim ? 0.45 : 1) : 0.3 }}
    >
      07:00
    </text>
  </>
);

const SceneAlarm = () => {
  const f = useCurrentFrame();
  const ringing = f >= 8;
  const on = !ringing || Math.floor(f / 7) % 2 === 0;
  return (
    <Cinema dur={63} push={[1.0, 1.05]}>
      <Bedroom clockOn={on} pulse={ringing && on ? 1 : 0.15} />
    </Cinema>
  );
};

const SceneSnooze = () => {
  const f = useCurrentFrame();
  const hit = 12;
  const armX = f < hit ? ease(f, [0, hit], [700, 0]) : ease(f, [hit + 14, hit + 26], [0, 800]);
  const ringing = f < hit;
  const on = !ringing || Math.floor(f / 7) % 2 === 0;
  return (
    <Cinema dur={42} push={[1.35, 1.42]}>
      <g transform="translate(-560 -300)">
        <Bedroom clockOn={on} clockDim={!ringing} pulse={ringing && on ? 1 : 0.1} />
        <g transform={`translate(${armX} 0)`}>
          <path
            d="M 2100 380 L 1560 520 Q 1500 540 1480 600 L 1460 640 Q 1450 680 1500 680 L 1620 660 Q 1660 650 1680 620 L 2100 560 Z"
            fill={N.sil}
            stroke={N.cyan}
            strokeWidth={3}
            style={{ filter: glow(N.cyan, 0.5) }}
          />
        </g>
        <NeonText text="SNOOZE" x={1470} y={820} start={hit + 1} color={N.magenta} size={64} />
      </g>
    </Cinema>
  );
};

const Icon: React.FC<{ kind: "call" | "text"; x: number; y: number; start: number }> = ({ kind, x, y, start }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`} style={{ opacity: flick(f, start), filter: glow(N.cyan, 0.8) }}>
      <circle r={120} fill="none" stroke={N.cyan} strokeWidth={6} />
      {kind === "call" ? (
        <path d="M -45 -50 C -45 30, 30 55, 50 45" stroke={N.cyan} strokeWidth={22} fill="none" strokeLinecap="round" />
      ) : (
        <>
          <rect x={-60} y={-45} width={120} height={80} rx={20} fill="none" stroke={N.cyan} strokeWidth={8} />
          <path d="M -30 35 L -45 65 L 0 35" fill="none" stroke={N.cyan} strokeWidth={8} strokeLinejoin="round" />
        </>
      )}
      <text x={170} y={45} fontFamily="Inter Display" fontWeight={800} fontSize={130} fill="none" stroke={N.magenta} strokeWidth={6} style={{ filter: glow(N.magenta, 0.8) }}>
        0
      </text>
    </g>
  );
};

const SceneNobody = () => (
  <Cinema dur={75} push={[1.0, 1.05]}>
    <rect width={1920} height={1080} fill="#08070f" />
    <rect x={0} y={760} width={1920} height={320} fill={N.sil} />
    <g transform="translate(560 640) rotate(-10)">
      <rect x={-150} y={-280} width={300} height={560} rx={40} fill="#0c0b14" stroke="#24304a" strokeWidth={4} />
      <rect x={-130} y={-250} width={260} height={500} rx={22} fill="#061418" style={{ filter: glow(N.cyan, 0.25) }} />
    </g>
    <Icon kind="call" x={1100} y={360} start={13} />
    <Icon kind="text" x={1100} y={720} start={52} />
  </Cinema>
);

const SceneZero = () => (
  <Cinema dur={153} push={[1.0, 1.12]}>
    <defs>
      <radialGradient id="screen" cx="50%" cy="45%" r="60%">
        <stop offset="0%" stopColor="#0b2a30" />
        <stop offset="100%" stopColor="#05080c" />
      </radialGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#screen)" />
    <NeonText text="0" x={960} y={700} start={30} color={N.cyan} size={560} spacing={0} weight={700} />
    <NeonText text="NOTIFICATIONS" x={960} y={830} start={45} color={N.cyan} size={64} weight={600} spacing={18} />
    <NeonText text="FIRST TIME." x={1500} y={300} start={85} color={N.magenta} size={90} />
  </Cinema>
);

const SceneCoffee = () => {
  const f = useCurrentFrame();
  return (
    <Cinema dur={39} push={[1.0, 1.04]}>
      <defs>
        <linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#10234a" />
          <stop offset="100%" stopColor="#3a2a5c" />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="#06050c" />
      <rect x={1100} y={150} width={600} height={520} fill="url(#dawn)" />
      <rect x={1390} y={150} width={20} height={520} fill={N.sil} />
      <rect x={0} y={760} width={1920} height={320} fill={N.sil} />
      {/* mug silhouette with amber rim light */}
      <g style={{ filter: glow(N.amber, 0.5) }}>
        <path d="M 760 500 V 740 Q 760 770 790 770 H 990 Q 1020 770 1020 740 V 500 Z" fill={N.sil} stroke={N.amber} strokeWidth={4} />
        <path d="M 1020 560 Q 1100 560 1100 630 Q 1100 700 1020 700" fill="none" stroke={N.amber} strokeWidth={4} />
      </g>
      {f < 26 && (
        <rect x={880} y={130} width={18} height={380} rx={9} fill={N.amber} style={{ filter: glow(N.amber, 0.8), opacity: ease(f, [0, 4], [0, 1]) }} />
      )}
      {[840, 900, 960].map((x, i) => (
        <path
          key={x}
          d={`M ${x} 470 q 25 -40 0 -80 q -25 -40 0 -80`}
          fill="none"
          stroke={N.amber}
          strokeWidth={4}
          strokeLinecap="round"
          style={{ filter: glow(N.amber, 0.6), opacity: ease(f, [20 + i * 3, 30 + i * 3], [0, 0.8]), translate: `0px ${-((f * 2 + i * 20) % 40)}px` }}
        />
      ))}
    </Cinema>
  );
};

const SceneOutside = () => {
  const f = useCurrentFrame();
  const busX = ease(f, [12, 36], [2500, 960]);
  return (
    <Cinema dur={96} push={[1.0, 1.07]}>
      <defs>
        <linearGradient id="nightsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a0820" />
          <stop offset="100%" stopColor="#24124a" />
        </linearGradient>
        <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5a3d8a" stopOpacity={0} />
          <stop offset="100%" stopColor="#5a3d8a" stopOpacity={0.45} />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#nightsky)" />
      {[
        [80, 360, 300],
        [420, 250, 220],
        [1350, 300, 260],
        [1650, 420, 240],
      ].map(([x, h, w], i) => (
        <g key={i}>
          <rect x={x} y={700 - h} width={w} height={h} fill={N.sil} />
          {[0, 1, 2].map((r) => (
            <rect key={r} x={x + 40 + r * 60} y={740 - h + r * 70} width={30} height={40} fill={N.amber} opacity={0.5} />
          ))}
        </g>
      ))}
      <path d="M 0 700 H 1920 V 1080 H 0 Z" fill="#0b0912" />
      <path d="M 0 840 H 1920" stroke="#24203a" strokeWidth={6} strokeDasharray="90 70" />
      {[300, 1620].map((x) => (
        <g key={x}>
          <rect x={x} y={340} width={12} height={360} fill={N.sil} />
          <rect x={x - 60} y={330} width={90} height={14} fill={N.magenta} style={{ filter: glow(N.magenta) }} />
        </g>
      ))}
      {/* empty bus, interior lights still on */}
      <g transform={`translate(${busX} 700)`}>
        <rect x={-420} y={-250} width={840} height={260} rx={36} fill={N.sil} stroke="#1f1a33" strokeWidth={4} />
        {[-360, -230, -100, 30, 160].map((x) => (
          <rect key={x} x={x} y={-210} width={110} height={100} rx={10} fill={N.cyan} opacity={0.75} style={{ filter: glow(N.cyan, 0.4) }} />
        ))}
        <rect x={300} y={-210} width={80} height={200} rx={8} fill={N.cyan} opacity={0.55} />
        <circle cx={410} cy={-40} r={18} fill="#fff6d0" style={{ filter: glow("#fff6d0") }} />
        <circle cx={-260} cy={10} r={55} fill="#000" />
        <circle cx={260} cy={10} r={55} fill="#000" />
      </g>
      <rect width={1920} height={1080} fill="url(#fog)" />
      <NeonText text="EMPTY." x={960} y={290} start={70} color={N.magenta} size={150} />
    </Cinema>
  );
};

export const NeonNoir: React.FC = () => (
  <>
    <Track name="Scenes">
      <Sequence name="Alarm" durationInFrames={BEAT.snooze}>
        <SceneAlarm />
      </Sequence>
      <Sequence name="Snooze" from={BEAT.snooze} durationInFrames={BEAT.nobody - BEAT.snooze}>
        <SceneSnooze />
      </Sequence>
      <Sequence name="Nobody calls" from={BEAT.nobody} durationInFrames={BEAT.zero - BEAT.nobody}>
        <SceneNobody />
      </Sequence>
      <Sequence name="Zero notifications" from={BEAT.zero} durationInFrames={BEAT.coffee - BEAT.zero}>
        <SceneZero />
      </Sequence>
      <Sequence name="Coffee" from={BEAT.coffee} durationInFrames={BEAT.outside - BEAT.coffee}>
        <SceneCoffee />
      </Sequence>
      <Sequence name="Outside" from={BEAT.outside} durationInFrames={CLIP_FRAMES - BEAT.outside}>
        <SceneOutside />
      </Sequence>
    </Track>
    <Audio name="Voiceover" src={staticFile("voiceover.mp3")} durationInFrames={CLIP_FRAMES} />
    <Audio name="Neon hum" src={staticFile("sfx/neon-hum.wav")} durationInFrames={CLIP_FRAMES} volume={0.35} />
    <Audio name="Digital alarm" src={staticFile("sfx/alarm-digital.wav")} from={8} durationInFrames={67} volume={0.35} />
    <Audio name="Snooze click" src={staticFile("sfx/snooze-click.wav")} from={75} volume={0.9} />
    <Audio name="Snooze sign" src={staticFile("sfx/neon-zap.wav")} from={76} volume={0.5} />
    <Audio name="Calls sign" src={staticFile("sfx/neon-zap.wav")} from={118} volume={0.5} />
    <Audio name="Texts sign" src={staticFile("sfx/neon-zap.wav")} from={157} volume={0.5} />
    <Audio name="Zero sign" src={staticFile("sfx/neon-zap.wav")} from={210} volume={0.55} />
    <Audio name="Zero boom" src={staticFile("sfx/low-boom.wav")} from={211} volume={0.5} />
    <Audio name="First time sign" src={staticFile("sfx/neon-zap.wav")} from={265} volume={0.5} />
    <Audio name="Pour" src={staticFile("sfx/coffee-pour.wav")} from={333} durationInFrames={30} volume={0.45} />
    <Audio name="Mug clink" src={staticFile("sfx/mug-clink.wav")} from={366} volume={0.35} />
    <Audio name="Wind" src={staticFile("sfx/city-wind.wav")} from={372} volume={0.5} />
    <Audio name="Bus arrives" src={staticFile("sfx/whoosh.wav")} from={382} volume={0.4} />
    <Audio name="Bus idle" src={staticFile("sfx/bus-idle.wav")} from={405} durationInFrames={63} volume={0.5} />
    <Audio name="Empty sign" src={staticFile("sfx/neon-zap.wav")} from={442} volume={0.5} />
  </>
);

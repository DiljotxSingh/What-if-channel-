import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Sequence,
  Track,
  random,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { BEAT, CLIP_FRAMES, Grain, ease, pop } from "./common";

// Style A: paper cut-out stop-motion. Muted retro paper colours, 10 fps stepping, hand-moved jitter.
const P = {
  kraft: "#cfb48b",
  cream: "#f3e9d2",
  teal: "#2a7f7a",
  mustard: "#e3a72f",
  brick: "#c4462d",
  ink: "#2a2622",
  sky: "#9cc9d6",
  stone: "#8d8a83",
  coffee: "#5a3a22",
};

/** Stop-motion frame: holds every 3rd frame (10 fps feel). */
const useStep = () => Math.floor(useCurrentFrame() / 3) * 3;

/** Rough paper edges, defined once per scene SVG. */
const PaperDefs = () => (
  <defs>
    <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale="7" />
    </filter>
  </defs>
);

/** A paper piece: drop shadow + per-step jitter, like it is moved by hand between frames. */
const Piece: React.FC<{
  seed: string;
  x: number;
  y: number;
  r?: number;
  s?: number;
  jitter?: number;
  children: React.ReactNode;
}> = ({ seed, x, y, r = 0, s = 1, jitter = 1.4, children }) => {
  const step = Math.floor(useCurrentFrame() / 3);
  const j = (k: string) => (random(`${seed}-${k}-${step}`) - 0.5) * jitter;
  return (
    <g
      transform={`translate(${x + j("x") * 2} ${y + j("y") * 2}) rotate(${r + j("r")}) scale(${s})`}
      style={{ filter: "drop-shadow(6px 8px 0 rgba(70,45,20,0.3))" }}
    >
      <g filter="url(#rough)">{children}</g>
    </g>
  );
};

/** Label-maker tape: the on-screen text for this style. */
const Tape: React.FC<{
  text: string;
  x: number;
  y: number;
  r: number;
  appear: number;
  size?: number;
  bg?: string;
}> = ({ text, x, y, r, appear, size = 64, bg = "#1d1b19" }) => {
  const f = useStep();
  if (f < appear) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        rotate: `${r}deg`,
        translate: `${ease(f, [appear, appear + 6], [-60, 0])}px 0px`,
        background: bg,
        color: "#f4f1ea",
        fontFamily: "JetBrains Mono",
        fontWeight: 800,
        fontSize: size,
        letterSpacing: size * 0.12,
        padding: `${size * 0.14}px ${size * 0.4}px`,
        borderRadius: 6,
        boxShadow: "5px 7px 0 rgba(70,45,20,0.3)",
        textShadow: "0 -2px 0 rgba(0,0,0,0.7), 0 2px 0 rgba(255,255,255,0.18)",
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
};

const Backdrop: React.FC<{ color?: string; children: React.ReactNode }> = ({
  color = P.kraft,
  children,
}) => (
  <AbsoluteFill style={{ backgroundColor: color }}>
    {children}
    <Grain id="paper-grain" opacity={0.22} />
  </AbsoluteFill>
);

const Stage: React.FC<{ children: React.ReactNode; scale?: number }> = ({ children, scale = 1 }) => (
  <svg
    viewBox="0 0 1920 1080"
    width={1920}
    height={1080}
    style={{ position: "absolute", scale: String(scale) }}
  >
    <PaperDefs />
    {children}
  </svg>
);

/** Twin-bell alarm clock showing 7:00. */
const Clock: React.FC<{ shaking: boolean; squash?: number }> = ({ shaking, squash = 1 }) => {
  const step = Math.floor(useCurrentFrame() / 2);
  const rot = shaking ? (step % 2 === 0 ? -7 : 7) : 0;
  return (
    <g transform={`rotate(${rot}) scale(1 ${squash})`}>
      <rect x={-150} y={150} width={40} height={90} rx={12} fill={P.ink} transform="rotate(20 -130 150)" />
      <rect x={110} y={150} width={40} height={90} rx={12} fill={P.ink} transform="rotate(-20 130 150)" />
      <circle cx={-125} cy={-175} r={78} fill={P.mustard} />
      <circle cx={125} cy={-175} r={78} fill={P.mustard} />
      <rect x={-14} y={-260} width={28} height={70} fill={P.ink} />
      <circle cx={0} cy={0} r={205} fill={P.teal} />
      <circle cx={0} cy={0} r={160} fill={P.cream} />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={-6} y={-145} width={12} height={i % 3 === 0 ? 34 : 20} fill={P.ink} transform={`rotate(${i * 30})`} />
      ))}
      <rect x={-11} y={-120} width={22} height={120} rx={8} fill={P.ink} />
      <rect x={-14} y={-85} width={28} height={85} rx={8} fill={P.ink} transform="rotate(210)" />
      <circle cx={0} cy={0} r={22} fill={P.brick} />
    </g>
  );
};

const SceneAlarm = () => {
  const f = useStep();
  const ringing = useCurrentFrame() >= 8;
  return (
    <Backdrop>
      <Stage>
        <Piece seed="stand" x={960} y={930} jitter={0.6}>
          <rect x={-560} y={-50} width={1120} height={260} rx={12} fill={P.brick} />
        </Piece>
        <Piece seed="clock" x={960} y={ease(f, [0, 9], [1300, 590])}>
          <Clock shaking={ringing} />
        </Piece>
        {ringing && Math.floor(f / 3) % 2 === 0 && (
          <Piece seed="ring" x={960} y={560}>
            {[-1, 1].map((d) => (
              <path key={d} d={`M ${d * 300} -230 l ${d * 50} -30 l ${d * -10} 50 l ${d * 60} -20`} stroke={P.ink} strokeWidth={14} fill="none" strokeLinecap="round" />
            ))}
          </Piece>
        )}
      </Stage>
      <Tape text="07:00" x={170} y={150} r={-4} appear={9} size={96} />
    </Backdrop>
  );
};

const SceneSnooze = () => {
  const f = useStep();
  const hit = 12; // "snooze" at frame 75 overall
  const armY = f < hit ? ease(f, [0, hit], [-900, -330]) : ease(f, [hit + 16, hit + 26], [-330, -1000]);
  const squash = f >= hit && f < hit + 6 ? 0.88 : 1;
  return (
    <Backdrop>
      <Stage>
        <Piece seed="stand2" x={960} y={930} jitter={0.6}>
          <rect x={-560} y={-50} width={1120} height={260} rx={12} fill={P.brick} />
        </Piece>
        <Piece seed="clock2" x={960} y={590}>
          <Clock shaking={f < hit} squash={squash} />
        </Piece>
        <Piece seed="arm" x={960} y={armY}>
          <rect x={-95} y={-760} width={190} height={760} fill={P.mustard} />
          <rect x={-95} y={-140} width={190} height={34} fill={P.brick} />
          <rect x={-115} y={-20} width={230} height={170} rx={70} fill={P.cream} />
        </Piece>
      </Stage>
      <Tape text="SNOOZE." x={1260} y={250} r={5} appear={hit + 1} size={84} />
    </Backdrop>
  );
};

const Badge: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={52} fill={P.brick} />
    <text y={24} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={70} fill={P.cream}>
      0
    </text>
  </g>
);

const SceneNobody = () => {
  const f = useStep();
  return (
    <Backdrop>
      <Stage>
        <Piece seed="stand3" x={960} y={1010} jitter={0.6}>
          <rect x={-900} y={-120} width={1800} height={300} rx={12} fill={P.brick} />
        </Piece>
        <Piece seed="phone" x={720} y={ease(f, [0, 9], [1300, 560])} r={-8}>
          <rect x={-170} y={-320} width={340} height={640} rx={46} fill={P.ink} />
          <rect x={-145} y={-280} width={290} height={560} rx={24} fill="#284746" />
          <rect x={-40} y={-305} width={80} height={12} rx={6} fill="#4a4540" />
        </Piece>
        <Piece seed="call" x={1290} y={370} s={pop(f, 13)}>
          <circle r={130} fill={P.cream} />
          <path d="M -50 -45 C -45 40, 40 60, 55 45" stroke={P.ink} strokeWidth={40} fill="none" strokeLinecap="round" />
          <Badge x={95} y={-90} />
        </Piece>
        <Piece seed="text" x={1290} y={720} s={pop(f, 51)}>
          <circle r={130} fill={P.cream} />
          <rect x={-70} y={-50} width={140} height={95} rx={24} fill={P.teal} />
          <path d="M -40 40 l -20 40 l 50 -30 z" fill={P.teal} />
          {[-35, 0, 35].map((dx) => (
            <circle key={dx} cx={dx} cy={-3} r={10} fill={P.cream} />
          ))}
          <Badge x={95} y={-90} />
        </Piece>
      </Stage>
      <Tape text="0 CALLS" x={1460} y={330} r={3} appear={14} />
      <Tape text="0 TEXTS" x={1460} y={680} r={-3} appear={52} />
    </Backdrop>
  );
};

const SceneZero = () => {
  const f = useStep();
  return (
    <Backdrop color="#284746">
      <Stage scale={ease(f, [0, 150], [1, 1.08])}>
        <Piece seed="card" x={960} y={500} jitter={0.8}>
          <rect x={-560} y={-330} width={1120} height={660} rx={40} fill={P.cream} />
        </Piece>
        <Piece seed="zero" x={960} y={560} s={pop(f, 30, 9)}>
          <text y={170} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={560} fill={P.brick}>
            0
          </text>
        </Piece>
      </Stage>
      <Tape text="NOTIFICATIONS" x={560} y={120} r={-2} appear={42} size={58} bg={P.teal} />
      <Tape text="FIRST TIME. EVER." x={660} y={880} r={-3} appear={84} size={70} />
    </Backdrop>
  );
};

const SceneCoffee = () => {
  const f = useStep();
  const tilt = ease(f, [0, 6], [0, -38]);
  const pouring = f >= 5 && f < 30;
  return (
    <Backdrop>
      <Stage>
        <Piece seed="counter" x={960} y={980} jitter={0.6}>
          <rect x={-960} y={-90} width={1920} height={240} fill={P.stone} />
        </Piece>
        {pouring && (
          <Piece seed="stream" x={0} y={0} jitter={1}>
            <rect x={968} y={360} width={26} height={330} rx={13} fill={P.coffee} />
          </Piece>
        )}
        <Piece seed="mug" x={1060} y={760}>
          <path d="M 120 -110 a 80 80 0 1 1 0 160" stroke={P.cream} strokeWidth={36} fill="none" />
          <rect x={-150} y={-180} width={290} height={330} rx={36} fill={P.cream} />
          <rect x={-150} y={20} width={290} height={50} fill={P.teal} />
          <rect x={-125} y={-160} width={240} height={ease(f, [6, 33], [0, 130])} rx={10} fill={P.coffee} />
        </Piece>
        <Piece seed="pot" x={800} y={330} r={tilt}>
          <path d="M -110 -150 L 110 -150 L 150 150 L -150 150 Z" fill={P.ink} />
          <path d="M 110 -110 L 220 -60 L 120 -40 Z" fill={P.ink} />
          <rect x={-150} y={20} width={300} height={40} fill={P.mustard} />
        </Piece>
        {f >= 30 &&
          [0, 1, 2].map((i) => (
            <Piece key={i} seed={`steam${i}`} x={1000 + i * 60} y={520 - ((f / 3 + i * 4) % 12) * 6} jitter={4}>
              <path d="M 0 0 q 20 -30 0 -60 q -20 -30 0 -60" stroke={P.cream} strokeWidth={14} fill="none" strokeLinecap="round" />
            </Piece>
          ))}
      </Stage>
      <Tape text="COFFEE." x={180} y={160} r={-5} appear={3} size={88} />
    </Backdrop>
  );
};

const SceneOutside = () => {
  const f = useStep();
  const busX = ease(f, [21, 36], [2700, 1010]);
  const bob = f >= 36 ? (Math.floor(f / 3) % 2) * 3 : 0;
  return (
    <Backdrop color={P.cream}>
      <Stage scale={ease(f, [0, 96], [1, 1.06])}>
        <Piece seed="sky" x={960} y={500} jitter={0.4}>
          <rect x={-760} y={-400} width={1520} height={800} fill={P.sky} />
        </Piece>
        {[
          [330, 260, 210, "#7d7a73"],
          [580, 180, 170, "#9b978e"],
          [1250, 220, 230, "#7d7a73"],
          [1500, 300, 160, "#9b978e"],
        ].map(([x, h, w, c], i) => (
          <Piece key={i} seed={`bld${i}`} x={x as number} y={720} jitter={0.6}>
            <rect x={-(w as number) / 2} y={-(h as number) - 160} width={w as number} height={(h as number) + 160} fill={c as string} />
          </Piece>
        ))}
        <Piece seed="road" x={960} y={790} jitter={0.4}>
          <rect x={-760} y={-110} width={1520} height={220} fill="#4a4743" />
          {[-600, -300, 0, 300, 600].map((x) => (
            <rect key={x} x={x - 60} y={-8} width={120} height={16} fill={P.mustard} />
          ))}
        </Piece>
        <Piece seed="bus" x={busX} y={650 + bob}>
          <rect x={-380} y={-160} width={760} height={300} rx={40} fill={P.mustard} />
          <rect x={-380} y={60} width={760} height={30} fill={P.brick} />
          {[-320, -200, -80, 40, 160].map((x) => (
            <rect key={x} x={x} y={-120} width={100} height={110} rx={10} fill={P.teal} />
          ))}
          <rect x={280} y={-120} width={70} height={210} rx={8} fill={P.cream} />
          <circle cx={-230} cy={140} r={55} fill={P.ink} />
          <circle cx={230} cy={140} r={55} fill={P.ink} />
        </Piece>
        <Piece seed="frame" x={960} y={540} jitter={0.5}>
          <path
            fillRule="evenodd"
            d="M -960 -540 H 960 V 540 H -960 Z M -760 -400 V 400 H 760 V -400 Z"
            fill={P.cream}
          />
          <rect x={-12} y={-400} width={24} height={800} fill={P.cream} />
          <rect x={-760} y={-12} width={1520} height={24} fill={P.cream} />
        </Piece>
        <Piece seed="curtL" x={260} y={540} r={Math.sin(f / 9) * 1.5}>
          <rect x={-90} y={-500} width={180} height={1000} fill={P.mustard} />
        </Piece>
        <Piece seed="curtR" x={1660} y={540} r={-Math.sin(f / 9) * 1.5}>
          <rect x={-90} y={-500} width={180} height={1000} fill={P.mustard} />
        </Piece>
      </Stage>
      <Tape text="EMPTY ROAD." x={620} y={900} r={-3} appear={69} size={80} />
    </Backdrop>
  );
};

export const PaperCut: React.FC = () => (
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
    <Audio name="Bell alarm" src={staticFile("sfx/alarm-bell.wav")} from={8} durationInFrames={67} volume={0.45} />
    <Audio name="Snooze click" src={staticFile("sfx/snooze-click.wav")} from={75} volume={0.9} />
    <Audio name="Slide 1" src={staticFile("sfx/paper-slide.wav")} from={63} volume={0.5} />
    <Audio name="Slide 2" src={staticFile("sfx/paper-slide.wav")} from={105} volume={0.5} />
    <Audio name="Calls tick" src={staticFile("sfx/empty-tick.wav")} from={118} volume={0.6} />
    <Audio name="Texts tick" src={staticFile("sfx/empty-tick.wav")} from={157} volume={0.6} />
    <Audio name="Slide 3" src={staticFile("sfx/paper-slide.wav")} from={180} volume={0.5} />
    <Audio name="Zero boom" src={staticFile("sfx/low-boom.wav")} from={211} volume={0.55} />
    <Audio name="Slide 4" src={staticFile("sfx/paper-slide.wav")} from={264} volume={0.4} />
    <Audio name="Slide 5" src={staticFile("sfx/paper-slide.wav")} from={333} volume={0.5} />
    <Audio name="Pour" src={staticFile("sfx/coffee-pour.wav")} from={338} durationInFrames={34} volume={0.5} />
    <Audio name="Mug clink" src={staticFile("sfx/mug-clink.wav")} from={366} volume={0.4} />
    <Audio name="Slide 6" src={staticFile("sfx/paper-slide.wav")} from={372} volume={0.5} />
    <Audio name="Wind" src={staticFile("sfx/city-wind.wav")} from={372} volume={0.5} />
    <Audio name="Bus arrives" src={staticFile("sfx/whoosh.wav")} from={391} volume={0.45} />
    <Audio name="Bus idle" src={staticFile("sfx/bus-idle.wav")} from={405} durationInFrames={63} volume={0.5} />
  </>
);

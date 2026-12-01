import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CLIP_FRAMES, clamp } from "./common";

// Style B: blueprint line drawing. One big technical sheet, a single continuous camera move,
// every object draws itself on with white strokes, labels are typed in monospace.
const INK = "#e8f1ff";
const ACCENT = "#ffd166";
const MONO = "JetBrains Mono";

const smooth = Easing.bezier(0.65, 0, 0.35, 1);

/** strokeDashoffset for a path with pathLength=1: 1 (hidden) -> 0 (fully drawn). */
const draw = (f: number, start: number, dur = 20) =>
  interpolate(f, [start, start + dur], [1, 0], { ...clamp, easing: Easing.bezier(0.33, 0, 0.2, 1) });

const Line: React.FC<{
  d: string;
  start: number;
  dur?: number;
  w?: number;
  color?: string;
}> = ({ d, start, dur = 20, w = 5, color = INK }) => {
  const f = useCurrentFrame();
  return (
    <path
      d={d}
      pathLength={1}
      strokeDasharray={1}
      strokeDashoffset={draw(f, start, dur)}
      stroke={color}
      strokeWidth={w}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
};

/** Monospace label typed out character by character. */
const Typed: React.FC<{
  text: string;
  x: number;
  y: number;
  start: number;
  size?: number;
  color?: string;
  cps?: number;
  anchor?: "start" | "middle" | "end";
  blink?: boolean;
}> = ({ text, x, y, start, size = 44, color = INK, cps = 1.4, anchor = "start", blink = false }) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.min(text.length, Math.floor((f - start) * cps)));
  if (n === 0) return null;
  const typing = n < text.length;
  const cursor = typing || (blink && Math.floor(f / 8) % 2 === 0) ? "▌" : "";
  return (
    <text x={x} y={y} fontFamily={MONO} fontWeight={700} fontSize={size} fill={color} textAnchor={anchor} letterSpacing={2}>
      {text.slice(0, n)}
      {cursor}
    </text>
  );
};

/** Corner title block, like a technical drawing. */
const TitleBlock: React.FC<{ fig: string; title: string; start: number }> = ({ fig, title, start }) => (
  <g>
    <Line d="M 1300 900 H 1800 V 1010 H 1300 Z" start={start} dur={14} w={3} />
    <Line d="M 1440 900 V 1010" start={start + 6} dur={8} w={3} />
    <Typed text={fig} x={1370} y={970} start={start + 6} size={34} anchor="middle" />
    <Typed text={title} x={1470} y={970} start={start + 10} size={34} />
  </g>
);

// Panel origins on the big sheet (each panel is one 1920x1080 screen).
const PANELS = {
  alarm: [0, 0],
  snooze: [1920, 0],
  phone: [3840, 0],
  zero: [3840, 1080],
  coffee: [1920, 1080],
  bus: [0, 1080],
} as const;

const Panel: React.FC<{ at: readonly [number, number]; children: React.ReactNode }> = ({ at, children }) => (
  <g transform={`translate(${at[0]} ${at[1]})`}>{children}</g>
);

const AlarmPanel = () => {
  const f = useCurrentFrame();
  const ringing = f >= 8 && f < 75 && Math.floor(f / 4) % 2 === 0;
  // hour hand to 7 o'clock (210deg), minute hand to 12
  return (
    <Panel at={PANELS.alarm}>
      <Line d="M 960 290 a 230 230 0 1 1 -0.1 0" start={0} dur={22} />
      <Line d="M 960 330 a 190 190 0 1 1 -0.1 0" start={4} dur={20} w={3} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI) / 6;
        const r1 = i % 3 === 0 ? 150 : 165;
        return (
          <Line
            key={i}
            d={`M ${960 + Math.sin(a) * r1} ${520 - Math.cos(a) * r1} L ${960 + Math.sin(a) * 185} ${520 - Math.cos(a) * 185}`}
            start={8 + i}
            dur={6}
            w={i % 3 === 0 ? 6 : 3}
          />
        );
      })}
      <Line d="M 960 520 L 905 615" start={18} dur={8} w={10} color={ACCENT} />
      <Line d="M 960 520 L 960 360" start={20} dur={8} w={7} color={ACCENT} />
      <Line d="M 780 340 A 100 100 0 0 1 900 270" start={14} dur={10} w={6} />
      <Line d="M 1140 340 A 100 100 0 0 0 1020 270" start={14} dur={10} w={6} />
      <Line d="M 830 720 L 790 790 M 1090 720 L 1130 790" start={16} dur={8} w={6} />
      {ringing &&
        [-1, 1].map((d) => (
          <path key={d} d={`M ${960 + d * 290} 360 q ${d * 40} 160 0 320 M ${960 + d * 330} 330 q ${d * 55} 190 0 380`} stroke={ACCENT} strokeWidth={4} fill="none" strokeLinecap="round" />
        ))}
      <Line d="M 1090 470 L 1300 300 H 1560" start={22} dur={10} w={2} />
      <Typed text="T = 07:00:00" x={1310} y={280} start={26} size={52} color={ACCENT} />
      <Typed text="STATUS: RINGING" x={1310} y={350} start={34} size={34} blink />
      <TitleBlock fig="01" title="ALARM" start={4} />
    </Panel>
  );
};

const SnoozePanel = () => {
  const f = useCurrentFrame();
  const press = interpolate(f, [72, 76], [0, 70], { ...clamp, easing: smooth });
  return (
    <Panel at={PANELS.snooze}>
      <Line d="M 660 620 H 1260 V 820 H 660 Z" start={62} dur={14} />
      <Line d="M 760 620 L 800 560 H 1120 L 1160 620" start={66} dur={10} />
      <Typed text="SNOOZE" x={960} y={605} start={70} size={40} anchor="middle" color={ACCENT} />
      <g transform={`translate(0 ${press})`}>
        <Line d="M 880 180 V 420 Q 880 470 930 480 H 1010 Q 1060 470 1060 420 V 180" start={64} dur={12} w={6} />
        <Line d="M 905 420 V 460 M 950 425 V 470 M 995 425 V 470 M 1035 420 V 455" start={68} dur={6} w={3} />
      </g>
      <Line d="M 1320 260 V 470 M 1290 430 L 1320 470 L 1350 430" start={66} dur={10} w={4} color={ACCENT} />
      <Typed text="ACTION: PRESS" x={1380} y={380} start={74} size={38} />
      <TitleBlock fig="02" title="SNOOZE" start={66} />
    </Panel>
  );
};

const PhonePanel = () => (
  <Panel at={PANELS.phone}>
    <Line d="M 460 160 H 820 Q 860 160 860 200 V 880 Q 860 920 820 920 H 460 Q 420 920 420 880 V 200 Q 420 160 460 160 Z" start={104} dur={20} />
    <Line d="M 450 230 H 830 V 850 H 450 Z" start={110} dur={16} w={3} />
    <Line d="M 600 195 H 680" start={114} dur={6} w={4} />
    <Line d="M 860 420 L 1000 330 H 1080" start={114} dur={8} w={2} />
    <Typed text="INCOMING CALLS ....... " x={1090} y={345} start={114} size={42} cps={2.2} />
    <Typed text="0" x={1700} y={345} start={124} size={64} color={ACCENT} />
    <Line d="M 860 640 L 1000 700 H 1080" start={150} dur={8} w={2} />
    <Typed text="NEW MESSAGES ......... " x={1090} y={715} start={150} size={42} cps={2.2} />
    <Typed text="0" x={1700} y={715} start={159} size={64} color={ACCENT} />
    <TitleBlock fig="03" title="PHONE" start={108} />
  </Panel>
);

const ZeroPanel = () => (
  <Panel at={PANELS.zero}>
    <Line d="M 960 230 C 1210 230 1210 770 960 770 C 710 770 710 230 960 230 Z" start={198} dur={13} w={22} color={ACCENT} />
    <Line d="M 560 860 H 1360" start={220} dur={10} w={2} />
    <Typed text="NOTIFICATIONS" x={960} y={930} start={222} size={52} anchor="middle" />
    <Line d="M 1290 180 H 1800 V 300 H 1290 Z" start={262} dur={10} w={4} color={ACCENT} />
    <Typed text="FIRST TIME" x={1545} y={225} start={266} size={36} anchor="middle" color={ACCENT} />
    <Typed text="ON RECORD" x={1545} y={275} start={272} size={36} anchor="middle" color={ACCENT} />
    <TitleBlock fig="04" title="SCREEN" start={190} />
  </Panel>
);

const CoffeePanel = () => {
  const f = useCurrentFrame();
  const fill = interpolate(f, [342, 366], [0, 7], clamp);
  return (
    <Panel at={PANELS.coffee}>
      <Line d="M 760 420 V 760 Q 760 820 820 820 H 1100 Q 1160 820 1160 760 V 420" start={334} dur={14} />
      <Line d="M 1160 500 Q 1280 500 1280 600 Q 1280 700 1160 700" start={340} dur={8} />
      {Array.from({ length: Math.floor(fill) }).map((_, i) => (
        <path key={i} d={`M 780 ${790 - i * 40} H 1140`} stroke={ACCENT} strokeWidth={3} />
      ))}
      <Line d="M 960 120 V 600" start={338} dur={6} w={3} color={ACCENT} />
      <Line d="M 880 380 q 20 -40 0 -80 q -20 -40 0 -80 M 1040 380 q 20 -40 0 -80 q -20 -40 0 -80" start={352} dur={14} w={3} />
      <Typed text="FIG. 05 — COFFEE, 1 CUP" x={160} y={180} start={336} size={42} cps={2.4} />
      <TitleBlock fig="05" title="KITCHEN" start={338} />
    </Panel>
  );
};

const BusPanel = () => (
  <Panel at={PANELS.bus}>
    <Line d="M 240 120 H 1680 V 900 H 240 Z" start={372} dur={16} />
    <Line d="M 960 120 V 900 M 240 470 H 1680" start={378} dur={12} w={3} />
    <Line d="M 240 640 H 1680" start={384} dur={10} w={2} />
    <Line d="M 240 860 L 760 640 M 1680 860 L 1160 640" start={386} dur={12} w={2} />
    <Line d="M 960 660 V 690 M 960 720 V 760 M 960 800 V 850" start={392} dur={8} w={4} color={ACCENT} />
    <Line d="M 560 520 H 1340 Q 1380 520 1380 560 V 760 H 520 V 560 Q 520 520 560 520 Z" start={398} dur={16} w={6} />
    <Line d="M 560 560 H 660 V 640 H 560 Z M 690 560 H 790 V 640 H 690 Z M 820 560 H 920 V 640 H 820 Z M 950 560 H 1050 V 640 H 950 Z M 1080 560 H 1180 V 640 H 1080 Z" start={406} dur={14} w={3} />
    <Line d="M 1230 560 H 1340 V 740 H 1230 Z" start={410} dur={8} w={3} />
    <Line d="M 690 760 a 55 55 0 1 1 -0.1 0 M 1230 760 a 55 55 0 1 1 -0.1 0" start={410} dur={10} w={5} />
    <Line d="M 1290 520 V 400 H 1320" start={418} dur={8} w={2} />
    <Typed text="BUS — STATIONARY" x={1000} y={240} start={420} size={38} />
    <Typed text="POSITION: MID-ROAD" x={1000} y={300} start={436} size={32} />
    <Typed text="OCCUPANTS: 0" x={1000} y={360} start={448} size={38} color={ACCENT} blink />
    <TitleBlock fig="06" title="STREET" start={376} />
  </Panel>
);

export const Blueprint: React.FC = () => {
  const f = useCurrentFrame();
  const frames = [0, 57, 68, 96, 108, 178, 192, 326, 338, 364, 377];
  const camX = interpolate(f, frames, [0, 0, 1920, 1920, 3840, 3840, 3840, 3840, 1920, 1920, 0], { ...clamp, easing: smooth });
  const camY = interpolate(f, frames, [0, 0, 0, 0, 0, 0, 1080, 1080, 1080, 1080, 1080], { ...clamp, easing: smooth });
  // gentle breathing zoom so held shots never feel frozen
  const zoom = 1.02 + Math.sin(f / 45) * 0.015;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0c3560", overflow: "hidden" }}>
      <svg
        width={5760}
        height={2160}
        viewBox="0 0 5760 2160"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          translate: `${-camX}px ${-camY}px`,
          scale: String(zoom),
          transformOrigin: `${camX + 960}px ${camY + 540}px`,
        }}
      >
        <defs>
          <pattern id="minor" width={40} height={40} patternUnits="userSpaceOnUse">
            <path d="M 40 0 H 0 V 40" stroke="rgba(232,241,255,0.07)" strokeWidth={1.5} fill="none" />
          </pattern>
          <pattern id="major" width={200} height={200} patternUnits="userSpaceOnUse">
            <rect width={200} height={200} fill="url(#minor)" />
            <path d="M 200 0 H 0 V 200" stroke="rgba(232,241,255,0.16)" strokeWidth={2} fill="none" />
          </pattern>
          <radialGradient id="glow" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#14508a" />
            <stop offset="100%" stopColor="#0a2d52" />
          </radialGradient>
        </defs>
        <rect width={5760} height={2160} fill="url(#glow)" />
        <rect width={5760} height={2160} fill="url(#major)" />
        <AlarmPanel />
        <SnoozePanel />
        <PhonePanel />
        <ZeroPanel />
        <CoffeePanel />
        <BusPanel />
      </svg>
      <Audio name="Voiceover" src={staticFile("voiceover.mp3")} durationInFrames={CLIP_FRAMES} />
      <Audio name="Digital alarm" src={staticFile("sfx/alarm-digital.wav")} from={8} durationInFrames={67} volume={0.35} />
      <Audio name="Draw clock" src={staticFile("sfx/pen-scratch.wav")} from={0} volume={0.5} />
      <Audio name="Pan to snooze" src={staticFile("sfx/whoosh.wav")} from={55} volume={0.35} />
      <Audio name="Snooze click" src={staticFile("sfx/snooze-click.wav")} from={75} volume={0.9} />
      <Audio name="Pan to phone" src={staticFile("sfx/whoosh.wav")} from={94} volume={0.35} />
      <Audio name="Draw phone" src={staticFile("sfx/pen-scratch.wav")} from={106} volume={0.45} />
      <Audio name="Calls tick" src={staticFile("sfx/empty-tick.wav")} from={124} volume={0.6} />
      <Audio name="Texts tick" src={staticFile("sfx/empty-tick.wav")} from={159} volume={0.6} />
      <Audio name="Pan to zero" src={staticFile("sfx/whoosh.wav")} from={176} volume={0.35} />
      <Audio name="Draw zero" src={staticFile("sfx/pen-scratch.wav")} from={198} volume={0.5} />
      <Audio name="Zero boom" src={staticFile("sfx/low-boom.wav")} from={211} volume={0.5} />
      <Audio name="Stamp" src={staticFile("sfx/snooze-click.wav")} from={264} volume={0.7} />
      <Audio name="Pan to coffee" src={staticFile("sfx/whoosh.wav")} from={324} volume={0.35} />
      <Audio name="Pour" src={staticFile("sfx/coffee-pour.wav")} from={338} durationInFrames={30} volume={0.45} />
      <Audio name="Mug clink" src={staticFile("sfx/mug-clink.wav")} from={366} volume={0.35} />
      <Audio name="Pan to street" src={staticFile("sfx/whoosh.wav")} from={362} volume={0.35} />
      <Audio name="Draw street" src={staticFile("sfx/pen-scratch.wav")} from={376} volume={0.4} />
      <Audio name="Draw bus" src={staticFile("sfx/pen-scratch.wav")} from={400} volume={0.4} />
      <Audio name="Bus idle" src={staticFile("sfx/bus-idle.wav")} from={405} durationInFrames={63} volume={0.45} />
      <Audio name="Wind" src={staticFile("sfx/city-wind.wav")} from={377} volume={0.4} />
    </AbsoluteFill>
  );
};

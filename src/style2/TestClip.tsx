import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { Kid, INK } from "../demo/Kid";
import { Person } from "../characters/Person";
import { useT } from "../full/time";
import { Sfx } from "../full/scene-kit";
import { Cam, C, EASE, OUT, kf } from "../ep05/motion";
import { Bedroom } from "../ep06/kit6";
import { FlipCal, Lids, Focus, PovArm, OfficeDesk, Suburb, XmasTree, rnd } from "../ep08/kit8";
import { BRICK, Drop, GOLD, Hud, Label, PageTurn, PaperTear, PrintDefs, PrintFinish, Shadowed, SplitWipe, TEAL, Whip, drop, loopX, r01 } from "./fastkit";

// Style-2 test: the first 35 s of Ep 8 re-cut fast (a new picture every ~3–4 s), our characters with the
// printed-paper finish. Times are in 30 fps units (useT); the composition runs at 60 fps.
export const TEST_FRAMES30 = 1050;

const SVG: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
    {children}
  </svg>
);

const Blanket = () => <path d="M 980 680 H 1840 Q 1860 680 1860 700 V 760 H 980 Z" fill="#4f7fbf" stroke={INK} strokeWidth={6} />;

// ── A: POV wake (0–72) ──
const ShotWake: React.FC = () => {
  const f = useT();
  const open = kf(f, [[0, 0], [12, 0.35], [22, 0.15], [40, 1]], EASE);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Focus blur={kf(f, [[0, 14], [45, 0]], OUT)}>
        <Cam keys={[[0, 1.25, 1100, 380], [80, 1.12, 1040, 420]]} drift={1.2}>
          <Bedroom night={0} sun={0.9} lamp={false} />
          <path d="M 700 1060 Q 960 960 1220 1060 Z" fill="#4f7fbf" stroke={INK} strokeWidth={6} />
        </Cam>
      </Focus>
      <PrintFinish era="2019" />
      <Lids open={open} />
      <SVG>
        <Label text={"YOU JUST DID\nTIME TRAVEL"} x={960} y={520} at={14} out={66} size={92} band={GOLD} />
      </SVG>
    </AbsoluteFill>
  );
};

// ── B: "...or did you?" close-up (72–125) ──
const ShotDidYou: React.FC = () => {
  const f = useT();
  return (
    <AbsoluteFill>
      <Cam keys={[[72, 1.9, 1220, 330], [125, 2.05, 1220, 320]]} shakeAt={[84]} shakeAmp={10}>
        <Bedroom night={0} sun={0.9} lamp={false} />
        <Shadowed>
          <g transform="translate(1220 700)">
            <Kid x={0} y={0} s={0.8} age="kid" outfit="sunshine" pose="sit" expr="surprised" look={[-0.6, 0.1]} leftHand={[-170, -330]} rightHand={[170, -330]} />
          </g>
        </Shadowed>
        <Blanket />
      </Cam>
      <PrintFinish era="2019" />
      <SVG>
        <Label text="...OR DID YOU?" x={600} y={760} at={78} size={84} rot={-4} fill="#fff" />
      </SVG>
      {f >= 78 && f < 84 && <AbsoluteFill style={{ background: "rgba(255,255,255,0.25)" }} />}
    </AbsoluteFill>
  );
};

// ── C: the calendar (125–252): track along the wall to the calendar, it flips 2026 → 2019 ──
const ShotCalendar: React.FC = () => {
  const f = useT();
  const yrs = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019];
  const t = kf(f, [[134, 0], [172, 7.99]], EASE);
  const idx = Math.min(7, Math.floor(t));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "#3f5a8a" }} />
      <Cam keys={[[125, 1.0, 1500, 540], [134, 1.0, 960, 520], [200, 1.04, 960, 520], [252, 1.1, 960, 560]]} shakeAt={[173]} shakeAmp={12}>
        {/* bedroom wall strip: wallpaper stripes + poster + calendar */}
        <rect x={-600} y={-300} width={3200} height={1700} fill="#6f86b8" />
        {Array.from({ length: 40 }).map((_, i) => (
          <rect key={i} x={-600 + i * 80} y={-300} width={34} height={1700} fill="#7d93c2" />
        ))}
        <rect x={-600} y={900} width={3200} height={500} fill="#a0683f" stroke={INK} strokeWidth={6} />
        <Shadowed>
          <g transform="translate(1720 300) rotate(4)">
            <rect x={-150} y={-190} width={300} height={380} fill="#e5533d" stroke={INK} strokeWidth={7} />
            <circle cx={0} cy={-20} r={90} fill={GOLD} stroke={INK} strokeWidth={6} />
          </g>
        </Shadowed>
        <Shadowed>
          <FlipCal x={960} y={460} s={1.35} month={idx < 7 ? "DEC" : "JUNE"} year={String(yrs[idx])} day={idx < 7 ? "23" : "1"} flip={idx < 7 ? t % 1 : 0} />
        </Shadowed>
      </Cam>
      <PrintFinish era="2019" />
      <SVG>
        <Label text="FIRST DAY OF SUMMER" x={960} y={940} at={196} size={60} mode="drop" band={TEAL} />
      </SVG>
    </AbsoluteFill>
  );
};

// ── D: memory, 5 minutes ago: office, Dec 23 2026 (paper tear in at 252) ──
const ShotOffice: React.FC = () => {
  const f = useT();
  const typing = Math.floor(f / 3) % 2 === 0;
  return (
    <AbsoluteFill>
      <Cam keys={[[252, 1.0, 900, 540], [355, 1.12, 960, 560]]}>
        <rect x={-400} y={-300} width={2800} height={1700} fill="#c9cfd8" />
        {Array.from({ length: 6 }).map((_, i) => (
          <g key={i}>
            <rect x={-200 + i * 380} y={90} width={300} height={420} fill="#9fb4cc" stroke={INK} strokeWidth={6} />
            {Array.from({ length: 4 }).map((__, j) => (
              <rect key={j} x={-180 + i * 380 + (j % 2) * 140} y={130 + Math.floor(j / 2) * 170} width={110} height={120} fill="#6b7f99" />
            ))}
          </g>
        ))}
        <rect x={-400} y={760} width={2800} height={700} fill="#8a8f98" stroke={INK} strokeWidth={6} />
        {/* coworkers walking past in loops */}
        {(["barista", "traveller", "nurse"] as const).map((w, i) => (
          <Person key={w} who={w} x={loopX(f, i * 800, 5 + i, 2600)} y={900} s={0.55} pose="walk" flip={false} look={[1, 0]} />
        ))}
        {/* wall clock */}
        <g transform="translate(1560 170)">
          <circle r={70} fill="#fff" stroke={INK} strokeWidth={7} />
          <path d={`M 0 0 L ${Math.sin(f / 6) * 50} ${-Math.cos(f / 6) * 50}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <path d="M 0 0 L 0 -34" stroke={BRICK} strokeWidth={8} strokeLinecap="round" />
        </g>
        <Shadowed>
          <OfficeDesk x={1200} y={760} s={1.1} />
          <Kid x={760} y={1000} s={0.9} age="adult" outfit="office" pose="sit" turn={0.35} expr="neutral" look={[0.9, 0.3]} leftHand={[190, typing ? -425 : -435]} rightHand={[290, typing ? -435 : -425]} />
        </Shadowed>
      </Cam>
      <PrintFinish era="memory" light={0.15} vig={0.6} />
      <SVG>
        <Label text="5 MINUTES AGO" x={560} y={160} at={262} size={64} sub="DEC 23 · 2026" band="#9fb4cc" />
        <Label text={"CORPORATE\nJOB"} x={1440} y={860} at={300} size={58} mode="drop" rot={3} />
      </SVG>
    </AbsoluteFill>
  );
};

// ── E: back in bed, close eyes, rub eyes, nothing adds up (page turn in at 352) ──
const ShotRub: React.FC = () => {
  const f = useT();
  const rub = f > 400 && f < 441;
  const rubT = kf(f, [[400, 0], [410, 1], [432, 1], [441, 0]], EASE);
  const w = Math.sin(f * 1.3) * 18 * rubT;
  if (rub)
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <Focus blur={6}>
          <Cam keys={[[400, 1.1, 1000, 420], [441, 1.16, 1000, 440]]} drift={1.6}>
            <Bedroom night={0} sun={0.9} lamp={false} />
          </Cam>
        </Focus>
        <SVG>
          <PovArm kind="kid" side={-1} hand={[interpolate(rubT, [0, 1], [500, 760]) + w, interpolate(rubT, [0, 1], [1100, 420])]} grip={0.6} />
          <PovArm kind="kid" side={1} hand={[interpolate(rubT, [0, 1], [1420, 1160]) - w, interpolate(rubT, [0, 1], [1100, 420])]} grip={0.6} />
        </SVG>
        <Lids open={0.55 - 0.3 * rubT} />
        <PrintFinish era="2019" />
        <SVG>
          <Label text="RUB THEM" x={960} y={900} at={404} size={70} rot={2} />
        </SVG>
      </AbsoluteFill>
    );
  return (
    <AbsoluteFill>
      <Cam keys={[[352, 1.4, 1220, 420], [470, 1.5, 1180, 420]]} drift={0.8}>
        <Bedroom night={0} sun={0.9} lamp={false} />
        <Shadowed>
          <g transform="translate(1220 700)">
            <Kid x={0} y={0} s={0.8} age="kid" outfit="sunshine" pose="sit" expr={f > 440 ? "sad" : "neutral"} eyesShut={f > 361 && f < 440} leftHand={[-170, -330]} rightHand={[170, -330]} />
          </g>
        </Shadowed>
        <Blanket />
      </Cam>
      <PrintFinish era="2019" />
      <SVG>
        <Label text="CLOSE YOUR EYES" x={560} y={190} at={362} out={398} size={64} />
        <Drop x={420} y={560} at={441}>
          <Label text="2019?" x={0} y={0} at={441} size={64} mode="slide" rot={-6} />
        </Drop>
        <Drop x={600} y={760} at={447}>
          <Label text="2026?" x={0} y={0} at={447} size={64} mode="slide" rot={5} fill="#dfe8ff" />
        </Drop>
        <Drop x={330} y={900} at={453}>
          <Label text="SUMMER?" x={0} y={0} at={453} size={50} mode="slide" rot={-3} fill="#ffe7b0" />
        </Drop>
      </SVG>
    </AbsoluteFill>
  );
};

// ── F: split: summer vacation 2019 (left) | Christmas 2026 tomorrow (right) ──
const SummerSide: React.FC = () => {
  const f = useT();
  return (
    <AbsoluteFill>
      <Cam keys={[[470, 1.0, 860, 560], [700, 1.08, 760, 560]]}>
        <Suburb dark={0} />
        {(["leo", "girl", "patel"] as const).map((w, i) => (
          <Person key={w} who={w} x={loopX(f, i * 760, 4 + i * 1.5)} y={1010} s={0.6} pose="walk" look={[1, 0]} />
        ))}
        <Shadowed>
          <Kid x={900} y={1000} s={0.75} age="kid" outfit="sunshine" expr="happy" look={[0.3, -0.2]} />
        </Shadowed>
      </Cam>
      <PrintFinish era="2019" vig={0.35} />
      <SVG>
        <Label text={"SUMMER\nVACATION"} x={760} y={230} at={482} size={62} band={GOLD} sub="TODAY · JUNE 2019" />
      </SVG>
    </AbsoluteFill>
  );
};
const XmasSide: React.FC = () => {
  const f = useT();
  return (
    <AbsoluteFill>
      <Cam keys={[[630, 1.0, 1400, 560], [700, 1.05, 1400, 560]]}>
        <Suburb night={1} />
        <rect x={-300} y={820} width={2600} height={260} fill="#eef4ff" />
        <Shadowed>
          <XmasTree x={1450} y={900} s={1.25} />
        </Shadowed>
        {Array.from({ length: 70 }).map((_, i) => (
          <circle key={i} cx={(rnd(i) * 2600 + Math.sin(f / 20 + i) * 30) % 2600} cy={((rnd(i + 9) * 1200 + f * (3 + rnd(i) * 3)) % 1200) - 100} r={3 + rnd(i + 2) * 5} fill="#fff" />
        ))}
      </Cam>
      <PrintFinish era="2026" vig={0.5} />
      <SVG>
        <Label text={"CHRISTMAS\n2026"} x={1440} y={210} at={642} size={62} band={BRICK} sub="TOMORROW" rot={2} />
      </SVG>
    </AbsoluteFill>
  );
};

// ── G: WAIT! (695–715) ──
const ShotWait: React.FC = () => {
  const f = useT();
  const up = kf(f, [[696, 0], [701, 1]], EASE);
  return (
    <AbsoluteFill>
      <Cam keys={[[695, 1.7, 1260, 360], [715, 1.55, 1260, 380]]} shakeAt={[697]} shakeAmp={24}>
        <Bedroom night={0} sun={0.9} lamp={false} />
        <Shadowed>
          <g transform={`translate(1220 ${700 - up * 30}) rotate(${(1 - up) * -60} 0 -100)`}>
            <Kid x={0} y={0} s={0.8} age="kid" outfit="sunshine" pose="sit" expr="surprised" leftHand={[-170, -330]} rightHand={[170, -330]} />
          </g>
        </Shadowed>
        <Blanket />
      </Cam>
      <PrintFinish era="2019" />
      <SVG>
        <Label text="WAIT!" x={520} y={330} at={697} size={150} fill={BRICK} ink={INK} rot={-7} />
      </SVG>
    </AbsoluteFill>
  );
};

// ── H1: dream or time travel? (715–805) ──
const ShotDream: React.FC = () => {
  const f = useT();
  return (
    <AbsoluteFill>
      <Cam keys={[[715, 1.05, 960, 540], [805, 1.12, 980, 520]]}>
        <Bedroom night={0} sun={0.9} lamp={false} />
        <Shadowed>
          <Kid x={900} y={960} s={0.85} age="kid" outfit="sunshine" expr="curious" look={[-0.6, -0.7]} headTilt={Math.sin(f / 30) * 4} rightHand={[110, -480]} />
        </Shadowed>
      </Cam>
      <PrintFinish era="2019" />
      <SVG>
        <Drop x={480} y={300} at={720}>
          <Label text="A DREAM?" x={0} y={0} at={720} size={66} mode="slide" rot={-4} fill="#efe6ff" />
        </Drop>
        <Drop x={1420} y={300} at={752}>
          <Label text="TIME TRAVEL?" x={0} y={0} at={752} size={66} mode="slide" rot={4} band={GOLD} />
        </Drop>
      </SVG>
    </AbsoluteFill>
  );
};

// ── H2: the timeline road, 2026 ← 2019: "why the past? and how?" (805–885) ──
const ShotTimeline: React.FC = () => {
  const f = useT();
  const camX = kf(f, [[805, 4300], [885, 700]], EASE);
  const years = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
  const icon = (y: number) => {
    if (y === 2019) return <circle r={60} fill={GOLD} stroke={INK} strokeWidth={6} />;
    if (y === 2020) return <path d="M -70 -30 Q 0 -60 70 -30 L 60 30 Q 0 55 -60 30 Z" fill="#9fd3ff" stroke={INK} strokeWidth={6} />;
    if (y === 2026) return <path d="M 0 -80 L 60 30 H -60 Z" fill="#2f8f6f" stroke={INK} strokeWidth={6} />;
    return <rect x={-50} y={-60} width={100} height={120} rx={10} fill={["#e5533d", "#7fd0f0", "#ffcf5a", "#8f6fbf", "#2f8f86"][y % 5]} stroke={INK} strokeWidth={6} />;
  };
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #8fc6e8 0%, #f6d79a 100%)" }} />
      <Cam keys={[[805, 1.0, camX, 560]]}>
        <rect x={-500} y={760} width={6000} height={120} fill="#55585f" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 60 }).map((_, i) => (
          <rect key={i} x={-500 + i * 100} y={812} width={50} height={14} fill="#f4e9c8" />
        ))}
        {years.map((y, i) => (
          <g key={y} transform={`translate(${700 + i * 520} 0)`}>
            <Shadowed sm>
              <g transform="translate(0 420)">{icon(y)}</g>
              <rect x={-110} y={560} width={220} height={90} rx={10} fill={y === 2019 ? GOLD : "#fffaf0"} stroke={INK} strokeWidth={7} />
            </Shadowed>
            <text x={0} y={624} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight={800} fontSize={56} fill={INK}>
              {y}
            </text>
            <rect x={-8} y={650} width={16} height={120} fill={INK} />
          </g>
        ))}
        <Shadowed>
          <Kid x={camX + 120} y={900} s={0.7} age="kid" outfit="sunshine" pose="walk" flip expr="curious" look={[-1, 0]} />
        </Shadowed>
      </Cam>
      <PrintFinish era="2019" vig={0.35} />
      <SVG>
        <Label text="WHY THE PAST?" x={960} y={170} at={812} out={852} size={70} band={GOLD} />
        <Label text="AND HOW?" x={960} y={170} at={858} size={80} fill="#fff" rot={3} />
      </SVG>
    </AbsoluteFill>
  );
};

// ── I: 7 years of memories stack up (885–1050) ──
const ShotMemories: React.FC = () => {
  const f = useT();
  const yrs = [2020, 2021, 2022, 2023, 2024, 2025, 2026];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #f7e3b5 0%, #e0a95c 70%, #9a5a2e 100%)" }} />
      <SVG>
        {Array.from({ length: 16 }).map((_, i) => (
          <path key={i} d={`M 960 520 L ${960 + Math.cos(i / 2.55) * 1600} ${520 + Math.sin(i / 2.55) * 1600} L ${960 + Math.cos((i + 0.5) / 2.55) * 1600} ${520 + Math.sin((i + 0.5) / 2.55) * 1600} Z`} fill="#fff6dc" opacity={0.18} transform={`rotate(${f * 0.3} 960 520)`} />
        ))}
        {yrs.map((y, i) => {
          const at = 897 + i * 13;
          const d = drop(f, at, 900);
          if (f < at) return null;
          return (
            <g key={y} transform={`translate(${960 + (i % 2 ? 26 : -26) + (i - 3) * 8} ${880 - i * 64 + d.y}) scale(${d.sx} ${d.sy}) rotate(${(rnd(i) - 0.5) * 14})`}>
              <Shadowed>
                <rect x={-230} y={-60} width={460} height={120} rx={8} fill="#fffaf0" stroke={INK} strokeWidth={6} />
                <rect x={-210} y={-44} width={140} height={88} fill={["#7fd0f0", "#ffcf5a", "#e5533d", "#8f6fbf", "#2f8f86", "#f08a5d", "#4f7fbf"][i]} stroke={INK} strokeWidth={4} />
              </Shadowed>
              <text x={60} y={20} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight={800} fontSize={58} fill={INK}>
                {y}
              </text>
            </g>
          );
        })}
        <Label text="YOU REMEMBER EVERYTHING" x={1180} y={150} at={890} size={60} band={GOLD} />
      </SVG>
      <PrintFinish era="2019" vig={0.4} />
    </AbsoluteFill>
  );
};

/** HUD state over time. */
const TestHud: React.FC = () => {
  const f = useT();
  if (f < 20) return null;
  const roll = Math.round(interpolate(f, [134, 172], [2026, 2019], { ...C, easing: EASE }));
  const ticks = Array.from({ length: 7 }).map((_, i) => Math.round(134 + (i + 1) * (38 / 7)));
  let rows: { label: string; value: string; color?: string }[] = [{ label: "YEAR", value: String(roll), color: roll === 2019 ? GOLD : "#fff" }];
  if (f >= 252 && f < 352) rows = [{ label: "5 MIN AGO", value: "2026", color: "#9fb4cc" }];
  if (f >= 639 && f < 885) rows = [...rows, { label: "TOMORROW", value: "XMAS 2026", color: "#ff7a6a" }];
  if (f >= 885) {
    const n = Math.min(7, Math.max(0, Math.floor((f - 897) / 13) + 1));
    rows = [
      { label: "BODY", value: "2019", color: GOLD },
      { label: "BRAIN", value: "2026", color: "#9fd3ff" },
      { label: "MEMORIES", value: `${n} YEARS`, color: "#fff" },
    ];
  }
  return <Hud rows={rows} bumpAt={[20, ...ticks, 252, 352, 639, 885, ...Array.from({ length: 7 }).map((_, i) => 897 + i * 13)]} o={r01(f, 20, 26)} />;
};

export const Style2Test: React.FC = () => {
  const f = useT();
  let shot: React.ReactNode;
  if (f < 72) shot = <ShotWake />;
  else if (f < 82) shot = <Whip p={r01(f, 72, 82)} from={<ShotWake />} to={<ShotDidYou />} />;
  else if (f < 125) shot = <ShotDidYou />;
  else if (f < 252) shot = <ShotCalendar />;
  else if (f < 266) shot = <PaperTear p={r01(f, 252, 266)} from={<ShotCalendar />} to={<ShotOffice />} seed={3} />;
  else if (f < 352) shot = <ShotOffice />;
  else if (f < 368) shot = <PageTurn p={r01(f, 352, 368)} from={<ShotOffice />} to={<ShotRub />} />;
  else if (f < 470) shot = <ShotRub />;
  else if (f < 632) shot = <SummerSide />;
  else if (f < 695) shot = <SplitWipe p={r01(f, 632, 648)} left={<SummerSide />} right={<XmasSide />} />;
  else if (f < 715) shot = <ShotWait />;
  else if (f < 805) shot = <ShotDream />;
  else if (f < 815) shot = <Whip p={r01(f, 805, 815)} from={<ShotDream />} to={<ShotTimeline />} dir={-1} />;
  else if (f < 885) shot = <ShotTimeline />;
  else if (f < 897) shot = <PaperTear p={r01(f, 885, 897)} from={<ShotTimeline />} to={<ShotMemories />} seed={7} />;
  else shot = <ShotMemories />;
  const fadeOut = r01(f, TEST_FRAMES30 - 14, TEST_FRAMES30);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <PrintDefs />
      {shot}
      <TestHud />
      <AbsoluteFill style={{ background: "#000", opacity: fadeOut }} />
      <Audio name="Voiceover" src={staticFile("ep08/voice.mp3")} />
      <Audio name="Music" src={staticFile("ep08/music.wav")} volume={(fr) => interpolate(fr, [TEST_FRAMES30 * 2 - 40, TEST_FRAMES30 * 2], [1, 0], C)} />
      <Sfx name="ep08/breath-wake" at={4} vol={0.5} />
      <Sfx name="stamp" at={14} vol={0.4} />
      <Sfx name="whoosh" at={72} vol={0.45} />
      <Sfx name="stamp" at={78} vol={0.4} />
      <Sfx name="whoosh" at={125} vol={0.3} />
      {Array.from({ length: 7 }).map((_, i) => (
        <Sfx key={i} name="page-flip" at={Math.round(134 + i * (38 / 7))} vol={0.28} />
      ))}
      <Sfx name="thud" at={173} vol={0.45} />
      <Sfx name="thud" at={205} vol={0.35} />
      <Sfx name="style2/paper-tear" at={252} vol={0.5} />
      <Sfx name="ep08/keyboard" at={268} vol={0.25} dur={80} />
      <Sfx name="stamp" at={262} vol={0.35} />
      <Sfx name="thud" at={309} vol={0.35} />
      <Sfx name="page-flip" at={352} vol={0.5} />
      <Sfx name="ep08/rub" at={404} vol={0.4} />
      {[441, 447, 453].map((t) => (
        <Sfx key={t} name="thud" at={t + 9} vol={0.3} />
      ))}
      <Sfx name="ep08/birds" at={470} vol={0.18} dur={160} />
      <Sfx name="stamp" at={482} vol={0.35} />
      <Sfx name="whoosh" at={632} vol={0.4} />
      <Sfx name="jingle" at={642} vol={0.18} />
      <Sfx name="smash-hit" at={696} vol={0.4} />
      <Sfx name="thud" at={729} vol={0.3} />
      <Sfx name="thud" at={761} vol={0.3} />
      <Sfx name="whoosh" at={805} vol={0.45} />
      <Sfx name="stamp" at={812} vol={0.35} />
      <Sfx name="stamp" at={858} vol={0.35} />
      <Sfx name="style2/paper-tear" at={885} vol={0.45} />
      {Array.from({ length: 7 }).map((_, i) => (
        <Sfx key={i} name="thud" at={897 + i * 13 + 9} vol={0.3} />
      ))}
    </AbsoluteFill>
  );
};

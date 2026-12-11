import { AbsoluteFill, interpolate } from "remotion";
import { Kid, INK, type KidExpression, type Pt } from "../demo/Kid";
import { Person } from "../characters/Person";
import { Sfx } from "../full/scene-kit";
import { Act, C, Cam, EASE, OUT, hop, kf, sp } from "./motion";
import { Ball, BusStop, Counter, O, Panel, RED, RewindFX, Rings, Say, SceneIn, Shadow, Sketchbook, Street, Txt, YEL, tmap, useScene5 } from "./kit5";
import { StreetSet, busX, noraAt } from "./actA";

// Pencil-sketch filter (for drawings inside Nora's sketchbook).
const SketchDefs: React.FC = () => (
  <defs>
    <filter id="pencil">
      <feColorMatrix type="matrix" values="0.33 0.33 0.33 0 0.1  0.33 0.33 0.33 0 0.1  0.33 0.33 0.33 0 0.12  0 0 0 0.9 0" />
    </filter>
    <filter id="ghost">
      <feColorMatrix type="matrix" values="0.3 0.3 0.3 0 0.15  0.3 0.3 0.3 0 0.2  0.3 0.3 0.3 0 0.28  0 0 0 0.85 0" />
    </filter>
  </defs>
);

const HeldPhones: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -60 20 Q -64 -70 0 -72 Q 64 -70 60 20" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
    <path d="M -60 20 Q -64 -70 0 -72 Q 64 -70 60 20" fill="none" stroke={YEL} strokeWidth={14} strokeLinecap="round" />
    <rect x={-80} y={0} width={40} height={64} rx={18} fill={YEL} {...O} strokeWidth={5} />
    <rect x={40} y={0} width={40} height={64} rx={18} fill={YEL} {...O} strokeWidth={5} />
    <path d="M 60 64 q 20 60 -10 110" fill="none" stroke={INK} strokeWidth={5} />
  </g>
);

// ─────────────────────────────────────────────────────────────────────────────
// F16 — Day three: Nora crossing; the bus isn't stopping; shout; rewind; run (140 m vs 60 m); rewind ×3; 46; the scream.
// ─────────────────────────────────────────────────────────────────────────────
export const F16Climax: React.FC = () => {
  const { f, c } = useScene5("dayThree");
  const RW1: [number, number] = [c("rwBus1") - 4, c("rwBus1") + 20];
  const RR: [number, number][] = [
    [c("rwRwRw") - 2, c("rwRwRw") + 18],
    [c("rwRwRw") + 26, c("rwRwRw") + 44],
    [c("rwRwRw") + 52, c("rwRwRw") + 70],
    [c("rwRwRw") + 78, c("scream") - 6],
  ];
  const t = tmap(f, [
    [0, 20],
    [c("crossing"), 40],
    [c("busNot") - 10, 80],
    [c("shout"), 100],
    [RW1[0], 114],
    [RW1[1], 20],
    [c("run"), 20],
    [c("busMath") + 10, 50],
    [c("sixty") + 20, 70],
    [c("notEnough") + 10, 112],
    [RR[0][0], 114],
    [RR[0][1], 20],
    [RR[0][1] + 2, 60],
    [RR[1][0], 110],
    [RR[1][1], 20],
    [RR[1][1] + 2, 70],
    [RR[2][0], 112],
    [RR[2][1], 20],
    [RR[2][1] + 2, 80],
    [RR[3][0], 112],
    [RR[3][1], 20],
    [c("try47"), 22],
  ]);
  const running = f >= c("run") && f < c("notEnough") + 10;
  const kx = running ? interpolate(f, [c("run"), c("notEnough") + 10], [330, 900], { ...C, easing: EASE }) : f >= c("notEnough") + 10 && f < RR[0][1] ? 900 : 330;
  const shouting = (f >= c("shout") && f < c("shout") + 30) || (f >= c("scream") && f < c("try47") - 6);
  const rewinding = (f >= RW1[0] && f < RW1[1]) || RR.some(([a, b]) => f >= a && f < b);
  const kidExpr: KidExpression = rewinding ? "squeeze" : f >= c("scream") ? "squeeze" : shouting || f >= c("busNot") ? "surprised" : "neutral";
  const tint = t > 96 ? (t - 96) / 18 : 0;
  const scream = f >= c("scream") ? kf(f, [[c("scream"), 0], [c("scream") + 12, 1]]) : 0;
  const mathOn = f >= c("busMath") - 2 && f < c("notEnough") + 24;
  const cam: [number, number, number, number][] = [
    [0, 1.0, 960, 520],
    [c("crossing"), 1.35, 1390, 560],
    [c("drawingWalks") + 10, 1.6, 1390, 520],
    [c("busNot") - 6, 1.0, 960, 560],
    [c("busNot") + 20, 1.3, 600, 700],
    [c("shout"), 1.15, 700, 640],
    [RW1[1], 1.0, 960, 560],
    [c("busMath"), 0.95, 960, 560],
    [c("notEnough"), 1.0, 960, 560],
    [c("fortySix2"), 1.0, 960, 560],
    [c("scream"), 1.25, 420, 620],
    [c("try47") - 4, 1.7, 420, 520],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn from="fade" d={12}>
        <Cam keys={cam} shakeAt={[c("busNot") + 6, c("shout"), c("scream"), c("scream") + 20]} shakeAmp={12}>
          <StreetSet
            t={t}
            tint={tint + scream * 0.8}
            kid={
              <Act x={kx} y={1190} sway={0.8}>
                <Kid x={0} y={0} s={0.95} pose={running ? "walk" : "stand"} expr={kidExpr} look={[1, -0.2]} turn={0.6} talk={shouting} rightHand={shouting ? [360, -580] : undefined} leftHand={f >= c("scream") ? [-60, -640] : undefined} />
              </Act>
            }
          />
          <Rings x={kx + 0.95 * 128} y={1190 + 0.95 * -560} k={f >= c("fortySix2") ? 1.2 + scream * 1.3 : rewinding ? 0.6 : 0} />
          {f >= c("scream") && <Rings x={kx + 0.95 * 128} y={1190 + 0.95 * -560} k={2.2 * scream} full color="#ff7a7a" />}
          <Txt text="HEY!!" x={560} y={430} at={c("shout")} out={c("shout") + 26} size={110} color={YEL} wob />
          <Txt text="SHE CAN'T HEAR YOU" x={1390} y={300} at={c("cantHear")} out={RW1[0]} size={60} color="#fff" />
        </Cam>
      </SceneIn>
      {/* bus vs you in 10 seconds */}
      {mathOn && (
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <Panel x={960} y={250} w={1500} h={330} p={sp(f, c("busMath") - 2, 13)} color="#fff8ea">
            <text x={-690} y={-90} fontFamily="Inter Display" fontWeight={900} fontSize={44} fill={INK}>IN 10 SECONDS</text>
            <text x={-690} y={10} fontFamily="Inter Display" fontWeight={900} fontSize={50} fill={INK}>🚌 50 km/h</text>
            <rect x={-330} y={-26} width={980 * interpolate(f, [c("busMath") + 6, c("busMath") + 70], [0, 1], { ...C, easing: OUT })} height={50} rx={14} fill={RED} {...O} strokeWidth={5} />
            <text x={-330 + 980 * interpolate(f, [c("busMath") + 6, c("busMath") + 70], [0, 1], C) - 20} y={14} textAnchor="end" fontFamily="Inter Display" fontWeight={900} fontSize={36} fill="#fff">140 m</text>
            <text x={-690} y={110} fontFamily="Inter Display" fontWeight={900} fontSize={50} fill={INK}>🏃 YOU</text>
            <rect x={-330} y={74} width={420 * interpolate(f, [c("sixty") - 4, c("sixty") + 40], [0, 1], { ...C, easing: OUT })} height={50} rx={14} fill={YEL} {...O} strokeWidth={5} />
            <text x={-330 + 420 * interpolate(f, [c("sixty") - 4, c("sixty") + 40], [0, 1], C) + 20} y={114} fontFamily="Inter Display" fontWeight={900} fontSize={36} fill={INK} opacity={sp(f, c("sixty"))}>60 m</text>
          </Panel>
          <Txt text="NOT ENOUGH" x={1180} y={480} at={c("notEnough")} size={90} color={RED} rot={-6} />
        </svg>
      )}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <Txt text="46 TRIES" x={960} y={170} at={c("fortySix2")} out={c("scream") - 4} size={130} color={RED} />
        <Txt text="IT'S A SCREAM" x={960} y={170} at={c("scream") + 6} out={c("try47") - 4} size={110} color="#fff" wob />
      </svg>
      <RewindFX spans={[RW1, ...RR]} />
      <Counter keys={[[0, 265], [RW1[1], 265], [RW1[1] + 3, 266], [RR[0][0], 266], [c("fortySix2") + 10, 311]]} red={f >= c("fortySix2") ? 1 : 0.4} />
      <Sfx name="city-wind" at={0} vol={0.12} dur={c("busNot")} />
      <Sfx name="pen-scratch" at={c("drawingWalks")} vol={0.25} />
      <Sfx name="engine-rev" at={c("busNot") - 10} vol={0.5} />
      <Sfx name="bus-horn" at={c("busNot") + 4} vol={0.5} />
      <Sfx name="rewind-tape" at={RW1[0] - 2} vol={0.6} />
      <Sfx name="footstep" at={c("run")} vol={0.4} loop dur={c("notEnough") - c("run")} rate={1.6} />
      <Sfx name="bus-pass" at={c("notEnough") - 30} vol={0.45} />
      {RR.map(([a], i) => (
        <Sfx key={i} name="rewind-short" at={a - 2} vol={0.5} />
      ))}
      <Sfx name="ring-mid" at={c("fortySix2")} vol={0.3} />
      <Sfx name="ring-loud" at={c("scream")} vol={0.45} />
      <Sfx name="tension-riser" at={c("scream") - 30} vol={0.35} />
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// F17 — Try 47: don't run. Read the moment. Kick the ball → sketchbook knocked → she bends → the bus roars past.
// ─────────────────────────────────────────────────────────────────────────────
export const F17Try47: React.FC = () => {
  const { f, c } = useScene5("try47");
  const KICK = c("kick") + 8;
  const HIT = c("knocks") - 4;
  const t = tmap(f, [
    [0, 20],
    [KICK, 42],
    [HIT, 48],
    [c("roars") - 20, 108],
    [c("roars") + 20, 150],
    [c("oneStep"), 230],
    [c("oneStep") + 40, 300],
  ]);
  const NX = 1390;
  const NY = 690;
  const NS = 0.62;
  const book0: Pt = [NX, NY - NS * 330];
  const bend = kf(f, [[c("bends") - 6, 0], [c("bends") + 12, 1]]);
  // ball flies in an arc from the kid's foot to the sketchbook, then bounces away
  const bu = interpolate(f, [KICK, HIT], [0, 1], C);
  const ballP: Pt =
    f < HIT
      ? [interpolate(bu, [0, 1], [420, book0[0]]), interpolate(bu, [0, 1], [1150, book0[1]]) - Math.sin(bu * Math.PI) * 420]
      : [book0[0] + (f - HIT) * 9, book0[1] + hop(f, HIT, 30, 160) + Math.min(1, (f - HIT) / 30) * (NY - book0[1] + 20)];
  // the knocked sketchbook spins down onto the sidewalk
  const fall = interpolate(f, [HIT, HIT + 20], [0, 1], { ...C, easing: (u) => u * u });
  const bookP: Pt = [book0[0] - 140 * fall, book0[1] + (NY - 10 - book0[1]) * fall - Math.sin(fall * Math.PI) * 80];
  const slow = f >= c("readMoment") - 6 && f < KICK + 4;
  const roar = f >= c("roars") - 20 && f < c("oneStep") + 10;
  const cam: [number, number, number, number][] = [
    [0, 1.7, 420, 520],
    [c("dontRun") + 4, 1.5, 420, 560],
    [c("readMoment") - 4, 1.0, 960, 560],
    [c("readMoment") + 30, 1.12, 960, 560],
    [KICK - 4, 1.2, 600, 700],
    [HIT, 1.35, NX - 60, 520],
    [c("sheStops"), 1.55, NX - 60, 540],
    [c("always") + 10, 1.5, NX - 60, 560],
    [c("roars") - 10, 1.0, 1100, 620],
    [c("oneStep") + 30, 1.25, NX - 40, 560],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn d={8}>
        <AbsoluteFill style={{ filter: slow ? "saturate(0.55) contrast(1.05)" : undefined }}>
          <Cam keys={cam} shakeAt={[c("roars"), c("roars") + 12]} shakeAmp={roar ? 16 : 0}>
            <StreetSet
              t={t}
              nora={
                <g>
                  <Act x={NX} y={NY + bend * 26} rot={bend * 10} sway={0.4}>
                    <Person
                      who="nora"
                      x={0}
                      y={0}
                      s={NS}
                      expr={f >= HIT ? "surprised" : "neutral"}
                      look={f >= HIT ? [-1, 0.8] : [0, 0.8]}
                      leftHand={f < HIT ? [-60, -300] : [-140, -120 + bend * 60]}
                      rightHand={f < HIT ? [60, -300] : [40, -120 + bend * 60]}
                      holding={f < HIT ? <Sketchbook x={0} y={-330} s={0.45} rot={-8} open={1} /> : undefined}
                    />
                  </Act>
                  {f >= HIT && <Sketchbook x={bookP[0]} y={bookP[1]} s={0.3} rot={fall * 260} open={0} />}
                </g>
              }
              kid={
                <Act x={330} y={1190} sway={0.6}>
                  <Kid
                    x={0}
                    y={0}
                    s={0.95}
                    expr={f < c("dontRun") ? "squeeze" : f < KICK ? "neutral" : f < c("roars") ? "surprised" : "sad"}
                    look={[1, -0.3]}
                    turn={0.6}
                    leftHand={f >= KICK - 10 && f < KICK + 12 ? [-220, -360] : undefined}
                  />
                </Act>
              }
              extra={
                <g>
                  {(f < KICK || f > HIT + 40) && f < c("roars") - 20 && <Ball x={f < KICK ? 430 : ballP[0]} y={f < KICK ? 1150 : ballP[1]} s={0.55} rot={f * 4} />}
                  {f >= KICK && f <= HIT + 40 && <Ball x={ballP[0]} y={ballP[1]} s={0.55} rot={f * 22} />}
                  {f >= KICK && f < HIT && <path d={`M 420 1150 Q ${(420 + ballP[0]) / 2} ${Math.min(ballP[1], 1150) - 200} ${ballP[0]} ${ballP[1]}`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.3} strokeDasharray="20 18" />}
                </g>
              }
            />
            {/* reading the moment: targets */}
            {slow && (
              <g opacity={sp(f, c("readMoment") - 6)}>
                <circle cx={book0[0]} cy={book0[1]} r={80 + Math.sin(f / 4) * 6} fill="none" stroke={YEL} strokeWidth={8} strokeDasharray="22 14" />
                <circle cx={430} cy={1150} r={70 + Math.sin(f / 4) * 6} fill="none" stroke={YEL} strokeWidth={8} strokeDasharray="22 14" />
                <path d={`M 470 1100 Q 900 400 ${book0[0] - 80} ${book0[1]}`} stroke={YEL} strokeWidth={6} fill="none" strokeDasharray="10 16" opacity={0.8} />
              </g>
            )}
            {f >= HIT && f < HIT + 10 && <circle cx={book0[0]} cy={book0[1]} r={40 + (f - HIT) * 16} fill="none" stroke="#fff" strokeWidth={10} opacity={1 - (f - HIT) / 10} />}
          </Cam>
        </AbsoluteFill>
      </SceneIn>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <Txt text="TRY #47" x={960} y={150} at={0} out={c("dontRun") - 4} size={110} color={YEL} />
        <Txt text="DON'T RUN." x={960} y={150} at={c("dontRun")} out={c("readMoment") - 6} size={110} color="#fff" />
        <Txt text="READ THE MOMENT" x={960} y={150} at={c("readMoment")} out={KICK} size={100} color={YEL} />
        <Txt text="LIKE SHE ALWAYS DOES" x={960} y={150} at={c("always")} out={c("roars") - 16} size={84} color="#fff" />
      </svg>
      <Counter keys={[[0, 311], [4, 312]]} red={1} />
      <Sfx name="ring-loud" at={0} vol={0.25} dur={c("dontRun") - 6} />
      <Sfx name="heartbeat" at={c("readMoment") - 10} vol={0.45} />
      <Sfx name="kick" at={KICK} vol={0.7} />
      <Sfx name="whoosh" at={KICK + 4} vol={0.4} />
      <Sfx name="thud" at={HIT} vol={0.55} />
      <Sfx name="page-flip" at={HIT + 4} vol={0.35} />
      <Sfx name="engine-rev" at={c("roars") - 40} vol={0.5} />
      <Sfx name="bus-pass" at={c("roars") - 24} vol={0.95} />
      <Sfx name="bus-horn" at={c("roars") - 6} vol={0.55} />
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// F18 — Silence. Nora looks up, pulls off her headphones. "Forty-seven. That's a new record." She hears the rings too.
// ─────────────────────────────────────────────────────────────────────────────
export const F18Reveal: React.FC = () => {
  const { f, c } = useScene5("silence");
  const off = f >= c("pullsOff") + 6;
  const NX = 760;
  const KX = 1260;
  const Y = 1180;
  const S = 1.0;
  const noraTalk = (f >= c("said47") && f < c("heardThem") - 10) || (f >= c("rings312") && f < c("goRed") - 6);
  const airK = f >= c("inTheAir") ? kf(f, [[c("inTheAir"), 0], [c("inTheAir") + 20, 1]]) : 0;
  const cam: [number, number, number, number][] = [
    [0, 1.0, 1010, 560],
    [c("looksUp"), 1.15, NX, 520],
    [c("pullsOff") + 20, 1.3, NX, 440],
    [c("record") + 30, 1.15, 1010, 500],
    [c("inTheAir"), 0.95, 1010, 540],
    [c("hearsToo"), 1.3, NX, 420],
    [c("whyHp") + 40, 1.3, NX, 440],
    [c("rings312"), 1.1, 1010, 500],
    [c("goRed"), 1.4, KX, 420],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn from="fade" d={20}>
        <Cam keys={cam} drift={0.6}>
          <g filter="url(#softbg)">
            <defs>
              <filter id="softbg">
                <feGaussianBlur stdDeviation={5} />
              </filter>
            </defs>
            <g transform="translate(0 -180) scale(1.25)">
              <Street />
              <BusStop x={560} y={690} s={0.8} />
            </g>
          </g>
          <rect x={-400} y={-400} width={2800} height={1900} fill="rgba(255,240,220,0.12)" />
          {/* ringing in the air everywhere */}
          {airK > 0 &&
            [
              [300, 300],
              [1600, 260],
              [1100, 160],
              [500, 700],
              [1750, 640],
            ].map(([x, y], i) => <Rings key={i} x={x} y={y} k={0.7 * airK} full color="#9fe8ff" />)}
          <Act x={NX} y={Y} sway={0.5} seed={3}>
            <Person
              who={off ? "noraBare" : "nora"}
              x={0}
              y={0}
              s={S}
              expr={f < c("looksUp") ? "sad" : f >= c("rings312") ? "curious" : "soft"}
              look={f < c("looksUp") ? [0, 0.8] : [1, -0.1]}
              turn={0.5}
              talk={noraTalk}
              leftHand={[-150, -280]}
              rightHand={f >= c("pullsOff") - 8 && f < c("pullsOff") + 6 ? [150, -600] : [190, -300]}
              holding={off ? <HeldPhones x={190} y={-330} s={0.8} /> : <Sketchbook x={-120} y={-300} s={0.4} open={0} />}
            />
          </Act>
          {f >= c("hearsToo") && <Rings x={NX + 128} y={Y - 560} k={0.9} />}
          <Act x={KX} y={Y} sway={0.6}>
            <Kid
              x={0}
              y={0}
              s={S}
              expr={f < c("heardThem") ? "neutral" : f < c("goRed") ? "surprised" : "squeeze"}
              look={[-1, 0]}
              turn={-0.5}
              blush={f >= c("goRed") ? kf(f, [[c("goRed"), 0], [c("goRed") + 10, 1]]) : 0}
              talk={f >= c("nothing") && f < c("nothing") + 24}
            />
          </Act>
          <Say text="Forty-seven." x={NX - 40} y={240} at={c("said47")} out={c("record") - 2} tail={[NX + 20, 380]} />
          <Say text="That's a new record." x={NX - 40} y={240} at={c("record")} out={c("heardThem") + 10} tail={[NX + 20, 380]} />
          <Say text={"312 rings in 3 days."} x={NX + 40} y={220} at={c("rings312") - 2} out={c("nineLunch") - 2} tail={[NX + 20, 380]} />
          <Say text={"Nine at lunch yesterday.\nWhat was that?"} x={NX + 60} y={220} at={c("nineLunch")} out={c("goRed") + 10} size={44} tail={[NX + 20, 380]} />
          <Say text="...Nothing." x={KX + 40} y={260} at={c("nothing")} size={48} tail={[KX - 20, 400]} />
        </Cam>
      </SceneIn>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <Txt text="SHE HEARD EVERY REWIND" x={960} y={140} at={c("heardThem")} out={c("inTheAir") - 4} size={88} color={YEL} />
        <Txt text="IT'S IN THE AIR" x={960} y={140} at={c("inTheAir") + 4} out={c("hearsToo") - 4} size={100} color="#9fe8ff" />
        <Txt text="SHE HEARS IT TOO" x={960} y={140} at={c("hearsToo")} out={c("whyHp") - 2} size={100} color={YEL} />
        <Txt text="THAT'S WHY THE HEADPHONES" x={960} y={140} at={c("whyHp")} out={c("rings312") - 6} size={80} color="#fff" />
      </svg>
      <Counter keys={[[0, 312]]} />
      <Sfx name="whoosh" at={c("pullsOff") - 4} vol={0.3} />
      <Sfx name="sub-drop" at={c("heardThem")} vol={0.55} />
      <Sfx name="ring-soft" at={c("inTheAir")} vol={0.25} />
      <Sfx name="ring-soft" at={c("hearsToo")} vol={0.2} />
      <Sfx name="tick" at={c("rings312") + 6} vol={0.35} />
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// F19 — The sketchbook: a drawing of you. Finally. Turn the page: her brother, same headphones, 1000.
// "The ringing stops. And so does he."
// ─────────────────────────────────────────────────────────────────────────────
export const F19Book: React.FC = () => {
  const { f, c } = useScene5("opensBook");
  const talkOn = f >= c("brother") - 4;
  const flip = interpolate(f, [c("turnsPage") - 2, c("turnsPage") + 16], [0, 1], C);
  const pg2 = flip >= 0.5;
  const thousand = sp(f, c("number"), 12);
  const red = f >= c("oneThousand");
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #3a3048, #120e18 80%)" }}>
      <SceneIn>
        {!talkOn ? (
          <Cam keys={[[0, 0.9, 960, 560], [c("drawingOfYou"), 1.0, 960, 540], [c("turnsPage") - 4, 1.05, 960, 540], [c("boy"), 1.1, 1030, 520], [c("number") + 20, 1.2, 1030, 600]]} drift={0.5}>
            <SketchDefs />
            <g transform={`translate(960 560) scale(${2.0 * sp(f, 0, 13)})`}>
              <Sketchbook
                x={0}
                y={0}
                open={1}
                flip={flip}
                right={
                  pg2 ? (
                    <g>
                      <g filter="url(#pencil)" opacity={sp(f, c("boy") - 6)}>
                        <Person who="noraBrother" x={0} y={110} s={0.36} expr="soft" />
                      </g>
                      {f >= c("sameHp") && <circle cx={0} cy={110 - 0.36 * 575} r={70 * sp(f, c("sameHp"))} fill="none" stroke={YEL} strokeWidth={6} />}
                      <text y={168} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={48 * thousand} fill={red ? RED : "#4a4a5a"}>
                        1000
                      </text>
                    </g>
                  ) : (
                    <g filter="url(#pencil)" opacity={sp(f, c("drawingOfYou") - 6)}>
                      <Kid x={0} y={130} s={0.38} expr="happy" />
                    </g>
                  )
                }
              >
                {pg2 ? (
                  <g filter="url(#pencil)">
                    <Kid x={0} y={130} s={0.38} expr="happy" />
                  </g>
                ) : (
                  <g stroke="#7a7a8a" strokeWidth={3} fill="none" opacity={0.6}>
                    <circle cx={-40} cy={-60} r={30} />
                    <path d="M -80 40 Q -40 -20 0 40" />
                    <circle cx={60} cy={40} r={26} />
                  </g>
                )}
              </Sketchbook>
            </g>
          </Cam>
        ) : (
          <Cam keys={[[c("brother") - 4, 1.2, 860, 460], [c("whatHappens") - 4, 1.15, 960, 460], [c("stops"), 1.35, 760, 400], [c("soDoesHe") + 30, 1.6, 760, 380]]}>
            <g filter="url(#softbg2)">
              <defs>
                <filter id="softbg2">
                  <feGaussianBlur stdDeviation={6} />
                </filter>
              </defs>
              <g transform="translate(0 -180) scale(1.25)">
                <Street />
              </g>
            </g>
            <Act x={760} y={1180} sway={0.4}>
              <Person who="noraBare" x={0} y={0} s={1} expr={f >= c("stops") ? "sad" : "soft"} look={[1, 0]} turn={0.5} talk={(f >= c("brother") && f < c("whatHappens") - 6) || (f >= c("stops") && f < c("soDoesHe") + 30)} leftHand={[-150, -280]} rightHand={[160, -330]} holding={<Sketchbook x={190} y={-360} s={0.4} open={0} />} />
            </Act>
            <Act x={1260} y={1180} sway={0.6}>
              <Kid x={0} y={0} s={1} expr={f >= c("soDoesHe") ? "sad" : "surprised"} look={[-1, 0]} turn={-0.5} talk={f >= c("whatHappens") && f < c("stops") - 4} />
            </Act>
            <Say text="My brother could rewind too." x={760} y={220} at={c("brother")} out={c("everyoneGets") - 2} size={46} tail={[780, 380]} />
            <Say text={"Everyone who can, gets a thousand.\nHe counted."} x={800} y={210} at={c("everyoneGets")} out={c("whatHappens") - 2} size={42} tail={[780, 380]} />
            <Say text="What happens at a thousand?" x={1240} y={240} at={c("whatHappens")} out={c("stops") - 2} size={44} tail={[1260, 390]} />
            <Say text="The ringing stops." x={760} y={220} at={c("stops")} out={c("soDoesHe") - 2} size={48} tail={[780, 380]} />
            <Say text="And so does he." x={760} y={220} at={c("soDoesHe")} size={48} tail={[780, 380]} />
          </Cam>
        )}
      </SceneIn>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <Txt text="FINALLY." x={960} y={130} at={c("finally")} out={c("toldYou") + 10} size={100} color={YEL} />
        <Txt text="SAME HEADPHONES" x={960} y={130} at={c("sameHp")} out={c("number") - 2} size={84} color={YEL} />
      </svg>
      {!talkOn && <Say text={"I told you. I was saving\nyou for later."} x={960} y={970} at={c("toldYou")} out={c("turnsPage") - 4} size={44} />}
      <Counter keys={[[0, 312]]} showMax={c("oneThousand") + 4} red={red ? 0.6 : 0} />
      <Sfx name="page-flip" at={0} vol={0.45} />
      <Sfx name="pen-scratch" at={c("drawingOfYou") - 6} vol={0.3} />
      <Sfx name="sparkle" at={c("finally")} vol={0.3} />
      <Sfx name="page-flip" at={c("turnsPage") - 2} vol={0.5} />
      <Sfx name="eerie" at={c("boy")} vol={0.3} />
      <Sfx name="stamp" at={c("oneThousand")} vol={0.4} />
      <Sfx name="low-boom" at={c("soDoesHe")} vol={0.55} />
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// F20 — The frozen boy across the street, ten seconds behind. A ring. You didn't rewind. "That wasn't you." Someone else.
// ─────────────────────────────────────────────────────────────────────────────
export const F20Frozen: React.FC = () => {
  const { f, c } = useScene5("points2");
  const BX = 1180;
  const BY = 690;
  const ringK = f >= c("ring") ? kf(f, [[c("ring"), 0], [c("ring") + 10, 1.4], [c("didntRewind") + 20, 0.6]]) : 0;
  const pale = kf(f, [[c("pale") - 4, 0], [c("pale") + 14, 1]]);
  const shadowP = sp(f, c("someoneElse") - 4, 16);
  const cam: [number, number, number, number][] = [
    [0, 1.0, 960, 560],
    [c("stillBoy") - 4, 1.0, 960, 560],
    [c("perfectlyStill"), 1.7, BX, 440],
    [c("behind") + 60, 1.8, BX, 440],
    [c("ring") - 4, 1.05, 960, 560],
    [c("wasntYou") - 6, 1.3, 760, 620],
    [c("someoneElse") - 6, 1.0, 960, 540],
    [c("someoneElse") + 40, 1.3, 1720, 420],
  ];
  // pedestrians move around the frozen boy
  const walkers = [0, 1, 2].map((i) => ({ x: ((f * (3 + i) + i * 700) % 2600) - 400, who: (["oldMan", "catLady", "traveller"] as const)[i] }));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn>
        <Cam keys={cam} shakeAt={[c("ring"), c("someoneElse")]} shakeAmp={10}>
          <SketchDefs />
          <Street />
          <BusStop x={980} y={680} s={0.8} />
          {walkers.map((w, i) => (
            <Act key={i} x={w.x} y={BY + 10} sway={0.4}>
              <Person who={w.who} x={0} y={0} s={0.55} pose="walk" />
            </Act>
          ))}
          {/* the frozen boy: grey, still, with a faint 10 s echo trail */}
          <g filter="url(#ghost)">
            <g transform={`translate(${BX} ${BY}) scale(0.55)`}>
              <Person who="noraBrother" x={0} y={0} expr="neutral" look={[0, 0]} blinkSeed={9999} />
            </g>
          </g>
          {f >= c("behind") && (
            <g opacity={0.35 * sp(f, c("behind"))}>
              {[1, 2].map((k) => (
                <g key={k} transform={`translate(${BX + k * 40 * Math.sin(f / 9)} ${BY}) scale(0.55)`} filter="url(#ghost)">
                  <Person who="noraBrother" x={0} y={0} />
                </g>
              ))}
            </g>
          )}
          <Rings x={BX} y={BY - 300} k={ringK} full color="#ff9f9f" />
          {/* you and Nora in the foreground */}
          <Act x={520} y={1260} sway={0.5}>
            <Person who="noraBare" x={0} y={0} s={0.95} expr={f >= c("pale") ? "surprised" : "sad"} look={f >= c("ring") ? [-0.5, -0.5] : [1, -0.4]} turn={0.4} talk={f >= c("wasntYou") && f < c("someoneElse") - 6} rightHand={f < c("ring") ? [380, -560] : [150, -300]} leftHand={[-150, -280]} />
          </Act>
          {pale > 0 && <ellipse cx={520} cy={1260 - 0.95 * 575} rx={140} ry={150} fill="#dfe8ef" opacity={pale * 0.35} />}
          <Act x={880} y={1280} sway={0.6}>
            <Kid x={0} y={0} s={0.95} expr={f >= c("ring") ? "surprised" : "curious"} look={f >= c("didntRewind") && f < c("wasntYou") ? [Math.sin(f / 6), -0.3] : [1, -0.5]} turn={0.5} />
          </Act>
          <Shadow x={1720} y={690} s={0.55 * shadowP} o={shadowP} />
          <Say text="That wasn't you." x={600} y={430} at={c("wasntYou")} out={c("someoneElse") + 30} size={50} tail={[540, 560]} />
        </Cam>
      </SceneIn>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <Txt text="PERFECTLY STILL" x={960} y={140} at={c("perfectlyStill")} out={c("behind") - 4} size={90} color="#fff" />
        <Txt text="10 SECONDS BEHIND" x={960} y={140} at={c("behind")} out={c("ring") - 4} size={90} color={YEL} />
        <Txt text="YOU DIDN'T REWIND" x={960} y={140} at={c("didntRewind")} out={c("wasntYou") - 4} size={90} color={RED} />
        <Txt text="SOMEONE ELSE DID" x={960} y={140} at={c("someoneElse") + 6} size={100} color={RED} />
      </svg>
      <Counter keys={[[0, 312]]} showMax={0} />
      <Sfx name="city-wind" at={0} vol={0.12} dur={c("ring")} />
      <Sfx name="eerie" at={c("perfectlyStill")} vol={0.3} />
      <Sfx name="ring-loud" at={c("ring")} vol={0.4} />
      <Sfx name="sub-drop" at={c("wasntYou") - 2} vol={0.5} />
      <Sfx name="low-boom" at={c("someoneElse")} vol={0.6} />
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// F21 — Choice: A) spend your last 688 rewinds to bring him back; B) find whoever rewound. Vote.
// ─────────────────────────────────────────────────────────────────────────────
export const F21Choice: React.FC = () => {
  const { f, c } = useScene5("whatDo");
  const pA = sp(f, c("optA") - 4, 13);
  const pB = sp(f, c("optB") - 4, 13);
  const vote = f >= c("vote");
  const left = Math.round(interpolate(f, [c("optA") + 20, c("optA") + 70], [688, 0], { ...C, easing: EASE }));
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #2a2050, #0b0816 80%)" }}>
      <SceneIn>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <SketchDefs />
          <Txt text="WHAT DO YOU DO?" x={960} y={120} at={0} size={96} color="#fff" />
          <Panel x={500} y={590} w={800} h={720} p={pA} color="#e6f6ff">
            <circle cx={-300} cy={-290} r={60} fill="#4f9abf" {...O} />
            <text x={-300} y={-268} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={70} fill="#fff">A</text>
            <g transform="translate(-130 120) scale(0.5)" filter={f < c("optA") + 70 ? "url(#ghost)" : undefined}>
              <Person who="noraBrother" x={0} y={0} expr={f >= c("optA") + 70 ? "happy" : "neutral"} />
            </g>
            <text x={160} y={-60} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={110} fill={RED}>{left}</text>
            <text x={160} y={0} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={36} fill={INK}>REWINDS LEFT</text>
            <text y={220} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={44} fill={INK}>SPEND YOUR LAST 688</text>
            <text y={280} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={44} fill={INK}>TO BRING HIM BACK</text>
          </Panel>
          <Panel x={1420} y={590} w={800} h={720} p={pB} color="#ffe6e6">
            <circle cx={-300} cy={-290} r={60} fill={RED} {...O} />
            <text x={-300} y={-268} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={70} fill="#fff">B</text>
            <Shadow x={0} y={150} s={0.5} />
            <g transform={`translate(0 -140) scale(${1 + 0.1 * Math.sin(f / 5)})`}>
              <circle r={110} fill="none" stroke={INK} strokeWidth={14} />
              <path d="M 78 78 L 150 150" stroke={INK} strokeWidth={22} strokeLinecap="round" />
            </g>
            <text y={220} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={44} fill={INK}>FIND WHO REWOUND...</text>
            <text y={280} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={44} fill={RED}>BEFORE THEY FIND YOU</text>
          </Panel>
          {vote && (
            <g transform={`translate(960 1010) scale(${sp(f, c("vote"), 11)})`}>
              <rect x={-560} y={-56} width={1120} height={112} rx={56} fill={YEL} {...O} strokeWidth={8} />
              <text y={22} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={58} fill={INK}>VOTE A OR B 👇 WINNER = PART 2</text>
            </g>
          )}
        </svg>
      </SceneIn>
      <Sfx name="whoosh" at={c("optA") - 4} vol={0.4} />
      <Sfx name="rewind-tape" at={c("optA") + 20} vol={0.35} />
      <Sfx name="whoosh" at={c("optB") - 4} vol={0.4} />
      <Sfx name="eerie" at={c("optB") + 10} vol={0.25} />
      <Sfx name="ding" at={c("vote")} vol={0.4} />
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// F22 — Outro: like if you'd have saved Nora on the first try. Spoiler... you wouldn't.
// ─────────────────────────────────────────────────────────────────────────────
export const F22Outro: React.FC = () => {
  const { f, c } = useScene5("like");
  const thumb = sp(f, 6, 10);
  const press = f >= 30 && f < 40 ? 0.9 : 1;
  const tries = Math.min(47, Math.floor(interpolate(f, [c("spoiler"), c("spoiler") + 40], [1, 47], C)));
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #3a2a7a, #0b0a1a 80%)" }}>
      <SceneIn>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <g transform={`translate(700 520) scale(${thumb * press}) rotate(${-8 + Math.sin(f / 8) * 4})`}>
            <rect x={-180} y={-180} width={360} height={360} rx={70} fill={f >= 32 ? "#ff3b3b" : "#3a3d45"} {...O} strokeWidth={10} />
            <path d="M -90 110 V -10 H -40 L 10 -110 Q 40 -120 40 -80 L 30 -20 H 100 Q 130 -15 120 20 L 95 100 Q 88 115 70 115 Z" fill="#fff" {...O} strokeWidth={8} />
          </g>
          <Act x={1300} y={1000} sway={0.8}>
            <Kid x={0} y={0} s={0.9} expr={f >= c("spoiler") ? "squeeze" : "happy"} look={[-1, -0.3]} turn={-0.4} />
          </Act>
          <Txt text="SAVED HER ON TRY #1?" x={960} y={140} at={4} out={c("spoiler") - 4} size={84} color="#fff" />
          <Txt text={`SPOILER: TRY #${tries}`} x={960} y={140} at={c("spoiler")} size={96} color={YEL} />
        </svg>
      </SceneIn>
      {f >= c("spoiler") && f < c("spoiler") + 40 && <RewindFX spans={[[c("spoiler"), c("spoiler") + 36]]} label="◀◀ ◀◀" />}
      <Sfx name="text-pop" at={30} vol={0.5} />
      <Sfx name="rewind-tape" at={c("spoiler")} vol={0.4} />
      <Sfx name="ring-soft" at={c("spoiler") + 38} vol={0.25} />
    </AbsoluteFill>
  );
};

export { noraAt, busX };

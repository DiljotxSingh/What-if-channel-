import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Kid, INK, type KidExpression, type Pt } from "../demo/Kid";
import { Dog } from "../demo/Dog";
import { Person } from "../characters/Person";
import { Table } from "../ep04/props4";
import { Act, BACK, C, Cam, EASE, OUT, at, hop, kf, kp, shake, sp, squash } from "./motion";
import {
  Ball,
  BeatHeart,
  CityBus,
  Counter,
  EarthLight,
  Kitchen,
  O,
  Panel,
  RED,
  RewindFX,
  Rings,
  Say,
  SceneIn,
  Sketchbook,
  Street,
  TimeCard,
  Txt,
  YEL,
  tmap,
  useScene5,
} from "./kit5";
import { Sfx } from "../full/scene-kit";

// ─────────────────────────────────────────────────────────────────────────────
// Shared: the breakfast set. t = story time of the knock (0 = bowl on table, 60 = milk everywhere).
// ─────────────────────────────────────────────────────────────────────────────
const TABLE_Y = 700;
const BOWL0: Pt = [1060, TABLE_Y];

const bowlAt = (t: number) => {
  // slide to the edge (0-18), tip and fall (18-36), rest on floor
  const x = kf(t, [[0, BOWL0[0]], [18, 1170], [36, 1235]], EASE);
  const y = kf(t, [[0, TABLE_Y], [18, TABLE_Y], [36, 900]], (u) => u * u);
  const r = kf(t, [[0, 0], [16, 4], [36, 150]], EASE);
  return { x, y, r };
};

const Milk: React.FC<{ t: number }> = ({ t }) => {
  // drops flying out after the bowl tips, then a puddle on the floor
  const drops = Array.from({ length: 12 }).map((_, i) => {
    const a = (i / 12) * Math.PI - Math.PI;
    const life = Math.max(0, Math.min(1, (t - 22 - (i % 4)) / 20));
    const x = 1180 + Math.cos(a) * 130 * life + i * 6;
    const y = 760 + Math.sin(a) * 90 * life + 260 * life * life;
    return { x, y, life };
  });
  const puddle = interpolate(t, [34, 60], [0, 1], { ...C, easing: OUT });
  return (
    <g>
      {puddle > 0 && <ellipse cx={1250} cy={905} rx={200 * puddle} ry={34 * puddle} fill="#fbfbf6" {...O} strokeWidth={5} />}
      {drops.map((d, i) => d.life > 0 && d.life < 1 && <ellipse key={i} cx={d.x} cy={d.y} rx={14} ry={18} fill="#fbfbf6" stroke={INK} strokeWidth={4} />)}
      {t > 18 && t < 34 && <path d={`M 1150 ${TABLE_Y - 20} q 40 30 60 ${60 + (t - 18) * 8}`} stroke="#fbfbf6" strokeWidth={26} fill="none" strokeLinecap="round" />}
    </g>
  );
};

const BowlProp: React.FC<{ t: number }> = ({ t }) => {
  const b = bowlAt(t);
  const full = t < 20;
  return (
    <g transform={`translate(${b.x} ${b.y}) rotate(${b.r})`}>
      {full && <ellipse cx={0} cy={-70} rx={80} ry={18} fill="#fbfbf6" {...O} strokeWidth={4} />}
      {full &&
        [-50, -20, 10, 40, -35, 25].map((cx, i) => (
          <circle key={i} cx={cx} cy={-76 - (i % 2) * 8} r={13} fill="#e8a33d" stroke={INK} strokeWidth={4} />
        ))}
      <path d="M -95 -70 Q -90 0 0 4 Q 90 0 95 -70 Z" fill="#4f9abf" {...O} />
      <path d="M -60 -40 Q 0 -30 60 -40" stroke="#fff" strokeWidth={8} opacity={0.5} fill="none" />
    </g>
  );
};

const spoonAt = (t: number): { p: Pt; r: number; inHand: boolean } => {
  if (t < 6) return { p: [0, 0], r: 0, inHand: true };
  const u = Math.min(1, (t - 6) / 26);
  return { p: [960 + 300 * u, 600 - 160 * Math.sin(u * Math.PI) + 300 * u * u], r: u * 540, inHand: false };
};

/** The breakfast set at story time t. kidExpr etc. passed in. */
export const BreakfastSet: React.FC<{ t: number; expr: KidExpression; look?: Pt; ringK?: number; dog?: React.ReactNode; mom?: React.ReactNode; clock?: string }> = ({ t, expr, look = [0.5, 0.2], ringK = 0, dog, mom, clock = "7:42" }) => {
  // the kid's right hand sweeps out to knock the bowl at t≈0..6
  const sweep = kf(t, [[-12, 0], [0, 1], [10, 0.4], [40, 0.1]], EASE);
  const sp = spoonAt(t);
  const rHand: Pt = [150 + sweep * 220, -250 - sweep * 30];
  const lHand: Pt = [-150, -250];
  return (
    <g>
      <Kitchen clock={clock} />
      {mom}
      <Act x={760} y={900} sway={0.6}>
        <Kid
          x={0}
          y={0}
          s={0.85}
          pose="sit"
          expr={expr}
          look={look}
          turn={0.25}
          rightHand={rHand}
          leftHand={lHand}
          holding={
            sp.inHand ? (
              <g transform={`translate(${rHand[0] + 20} ${rHand[1] - 30}) rotate(-30)`}>
                <rect x={-8} y={-90} width={16} height={100} rx={8} fill="#d9dde2" stroke={INK} strokeWidth={4} />
                <ellipse cx={0} cy={-100} rx={22} ry={30} fill="#d9dde2" stroke={INK} strokeWidth={4} />
              </g>
            ) : undefined
          }
        />
      </Act>
      <Table x={860} y={TABLE_Y} w={640} />
      <BowlProp t={t} />
      <Milk t={t} />
      {!sp.inHand && (
        <g transform={`translate(${sp.p[0]} ${sp.p[1]}) rotate(${sp.r})`}>
          <rect x={-8} y={-50} width={16} height={100} rx={8} fill="#d9dde2" stroke={INK} strokeWidth={4} />
          <ellipse cx={0} cy={-60} rx={22} ry={30} fill="#d9dde2" stroke={INK} strokeWidth={4} />
        </g>
      )}
      {dog}
      <Rings x={760 + 0.85 * 128} y={900 + 0.85 * (-400 + 15)} k={ringK} />
    </g>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// F00 — Opening: "You can rewind time by exactly ten seconds." over a real rewind, then black + SMASH.
// ─────────────────────────────────────────────────────────────────────────────
export const F00Open: React.FC = () => {
  const f = useCurrentFrame();
  const BLACK = 122; // 4.05 s
  const t = tmap(f, [[0, 60], [14, 60], [100, 0], [112, 0]]);
  const expr: KidExpression = f < 12 ? "surprised" : f < 100 ? "squeeze" : "happy";
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {f < BLACK && (
        <AbsoluteFill>
          <Cam keys={[[0, 1.25, 1000, 640], [100, 1.12, 960, 600], [122, 1.18, 900, 560]]} shakeAt={[100]} shakeAmp={8}>
            <BreakfastSet t={t} expr={expr} look={[0.6, 0.4]} ringK={f > 100 ? 0.8 : 0} clock={f < 100 ? "7:42" : "7:42"} />
          </Cam>
          <RewindFX spans={[[14, 100]]} />
          <Counter keys={[[0, 0], [100, 0], [104, 1]]} />
        </AbsoluteFill>
      )}
      <Sfx name="rewind-tape" at={12} vol={0.55} />
      <Sfx name="reverse-suck" at={70} vol={0.45} />
      <Sfx name="ring-soft" at={102} vol={0.25} />
      <Sfx name="smash-hit" at={BLACK} vol={1} />
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// The street (cold open and climax share it). t = story time: bus far left (0) → about to hit (118).
// ─────────────────────────────────────────────────────────────────────────────
export const busX = (t: number) => -1100 + t * 16;
export const noraAt = (t: number) => {
  const y = kf(t, [[50, 690], [110, 830]], EASE);
  return { x: 1390, y, walking: t > 50 && t < 110 };
};

export const StreetSet: React.FC<{
  t: number;
  kid?: React.ReactNode;
  nora?: React.ReactNode;
  tint?: number;
  extra?: React.ReactNode;
}> = ({ t, kid, nora, tint = 0, extra }) => {
  const n = noraAt(t);
  return (
    <g>
      <Street tint={tint} />
      {nora ?? (
        <Act x={n.x} y={n.y} sway={0.5}>
          <Person
            who="nora"
            x={0}
            y={0}
            s={0.62}
            pose={n.walking ? "walk" : "stand"}
            expr="neutral"
            look={[0, 0.8]}
            leftHand={[-60, -300]}
            rightHand={[60, -300]}
            holding={<Sketchbook x={0} y={-330} s={0.45} rot={-8} open={1} />}
          />
        </Act>
      )}
      <CityBus x={busX(t)} y={935} s={0.95} />
      {extra}
      {kid}
    </g>
  );
};

// F01 — Hook: bus, shout, rewind; "46 times"; same street/bus/girl; rewind again; "Okay. Try forty-seven."
export const F01Hook: React.FC = () => {
  const { f, c } = useScene5("busHook");
  const rw1: [number, number] = [c("rewHook") - 4, c("nowHook") + 8];
  const rw2: [number, number] = [c("stillSteps") + 4, c("tryCold") - 2];
  const t = tmap(f, [
    [0, 72],
    [rw1[0], 116],
    [rw1[1], 20],
    [c("stepping"), 70],
    [rw2[0], 116],
    [rw2[1], 20],
  ]);
  const close = f >= c("tryCold");
  const shouting = f >= c("shoutHook") && f < c("shoutHook") + 40;
  const kidExpr: KidExpression = f >= rw1[0] && f < rw1[1] ? "squeeze" : f >= rw2[0] && f < rw2[1] ? "squeeze" : shouting ? "surprised" : "surprised";
  const reach = shouting ? 1 : 0.3;
  const cam: [number, number, number, number][] = [
    [0, 1.05, 900, 560],
    [c("notStopHook"), 1.2, 1100, 640],
    [c("shoutHook"), 1.05, 820, 620],
    [rw1[0], 1.0, 960, 560],
    [c("sameStreet"), 0.98, 960, 540],
    [c("sameBus") - 4, 0.98, 960, 540],
    [c("sameBus") + 10, 1.55, busX(tmap(c("sameBus") + 10, [[rw1[1], 20], [c("stepping"), 70]])) + 200, 700],
    [c("sameGirl") + 8, 1.9, 1390, 560],
    [c("stepping") + 10, 1.35, 1180, 640],
    [rw2[0], 1.2, 1100, 620],
    [rw2[1], 1.0, 960, 560],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn d={6}>
        {!close ? (
          <Cam keys={cam} shakeAt={[c("notStopHook"), c("shoutHook"), c("stillSteps")]} shakeAmp={12}>
            <StreetSet
              t={t}
              tint={t > 100 ? (t - 100) / 16 : 0}
              kid={
                <Act x={330} y={1190} sway={0.8}>
                  <Kid x={0} y={0} s={0.95} expr={kidExpr} look={[1, -0.2]} turn={0.6} rightHand={[220 * reach + 140, -420 - 160 * reach]} leftHand={[-120, -260]} talk={shouting} />
                </Act>
              }
            />
            {shouting && <Txt text="HEY!!" x={560} y={430} at={c("shoutHook")} out={c("shoutHook") + 30} size={110} color={YEL} wob />}
          </Cam>
        ) : (
          <Cam keys={[[c("tryCold"), 1.0, 960, 560], [c("tryCold") + 70, 1.12, 960, 540]]}>
            <g filter="url(#blurBg)">
              <defs>
                <filter id="blurBg">
                  <feGaussianBlur stdDeviation={6} />
                </filter>
              </defs>
              <g transform="translate(960 540) scale(1.4) translate(-1200 -620)">
                <StreetSet t={20} />
              </g>
            </g>
            <rect x={-200} y={-200} width={2400} height={1500} fill="rgba(10,20,40,0.35)" />
            <Act x={960} y={1420} sway={0.5}>
              <Kid x={0} y={0} s={1.65} expr={f < c("tryCold") + 22 ? "squeeze" : "neutral"} look={[0, -0.1]} />
            </Act>
            <Rings x={960 + 1.65 * 128} y={1420 + 1.65 * (-560)} k={1.4} />
            <Txt text="TRY #47" x={960} y={150} at={c("tryCold") + 26} size={110} color={YEL} />
          </Cam>
        )}
      </SceneIn>
      <RewindFX spans={[rw1, rw2]} />
      {f >= c("nowHook") && <Counter keys={[[c("nowHook"), 0], [c("fortySix") + 14, 46]]} red={0.4} />}
      <Sfx name="bus-pass" at={-10} vol={0.6} />
      <Sfx name="bus-horn" at={c("notStopHook") - 4} vol={0.55} />
      <Sfx name="rewind-tape" at={rw1[0] - 2} vol={0.6} />
      <Sfx name="ring-mid" at={rw1[1]} vol={0.22} />
      <Sfx name="bus-pass" at={c("stepping") + 10} vol={0.5} />
      <Sfx name="bus-horn" at={c("stillSteps") - 6} vol={0.45} />
      <Sfx name="rewind-tape" at={rw2[0] - 2} vol={0.6} />
      <Sfx name="ring-mid" at={rw2[1] + 2} vol={0.3} />
      <Sfx name="whip" at={c("sameBus") + 4} vol={0.35} />
      <Sfx name="whip" at={c("sameGirl") + 2} vol={0.35} />
    </AbsoluteFill>
  );
};

// F02 — "Three days earlier."
export const F02Earlier: React.FC = () => (
  <AbsoluteFill>
    <TimeCard text="3 DAYS EARLIER" />
    <Sfx name="rewind-short" at={0} vol={0.45} />
    <Sfx name="tick" at={10} vol={0.4} />
    <Sfx name="tick" at={25} vol={0.4} />
  </AbsoluteFill>
);

// F03 — Breakfast: knock, splash, first rewind; Biscuit growls; second rewind; bark; Mom; "It's not nothing."
export const F03Breakfast: React.FC = () => {
  const { f, c } = useScene5("breakfast");
  const R1: [number, number] = [c("milkJumps") - 4, c("spoonFlips") + 26];
  const R2: [number, number] = [c("fliesBack") - 4, c("fliesBack") + 34];
  const t = tmap(f, [
    [0, -12],
    [c("knock"), 0],
    [c("knock") + 60, 60],
    [R1[0], 60],
    [c("bowlHops"), 34],
    [c("spoonFlips"), 8],
    [R1[1], 0],
    [c("doAgain") + 4, 0],
    [c("doAgain") + 36, 60],
    [R2[0], 60],
    [R2[1], 0],
  ]);
  const expr: KidExpression =
    f < c("knock") ? "happy" : f < c("squeeze") ? "surprised" : f < R1[1] ? "squeeze" : f < c("growls") ? "happy" : f < c("doAgain") ? "curious" : f < c("fliesBack") - 4 ? "surprised" : f < R2[1] ? "squeeze" : f < c("notNothing") ? "surprised" : "curious";
  const growl = f >= c("growls") && f < c("doAgain");
  const bark = f >= c("barks") && f < c("momUp") + 20;
  const dogLook: Pt = f >= c("growls") ? [-1, -0.3] : [0, 0];
  const dogHop = hop(f, c("barks"), 14, 40) + hop(f, c("barks") + 16, 14, 30);
  const momTurn = kf(f, [[c("momUp") - 6, -0.9], [c("momUp") + 8, 0.6]]);
  const ringK = f >= c("notNothing") ? kf(f, [[c("notNothing"), 0], [c("notNothing") + 15, 1]]) : f >= R1[1] && f < R1[1] + 40 ? 0.6 : 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneIn>
        <Cam
          keys={[
            [0, 1.1, 900, 560],
            [c("knock"), 1.2, 960, 600],
            [c("milkEverywhere"), 1.25, 1080, 680],
            [c("squeeze") + 10, 1.5, 780, 520],
            [R1[0] + 10, 1.15, 960, 600],
            [c("growls") - 6, 1.1, 1100, 640],
            [c("growls") + 20, 1.45, 1360, 700],
            [c("doAgain") - 4, 1.1, 960, 600],
            [c("barks") + 4, 1.35, 1350, 680],
            [c("momUp") + 6, 1.1, 1300, 560],
            [c("notNothing") - 4, 1.1, 1100, 560],
            [c("notNothing") + 30, 2.0, 820, 520],
          ]}
          shakeAt={[c("knock") + 36, c("barks")]}
          shakeAmp={9}
        >
          <BreakfastSet
            t={t}
            expr={expr}
            look={f >= c("growls") && f < c("momUp") ? [1, 0.6] : f >= c("momUp") && f < c("notNothing") ? [1, -0.3] : [0.5, 0.3]}
            ringK={ringK}
            mom={
              <Act x={1690} y={880} sway={0.7}>
                <Person who="mom" x={0} y={0} s={0.78} flip={momTurn < 0} turn={Math.abs(momTurn)} expr={f >= c("why") ? "curious" : "neutral"} talk={f >= c("why") && f < c("notNothing") - 10} leftHand={[-150, -280]} rightHand={f >= c("why") && f < c("notNothing") ? [-260, -480] : [150, -260]} />
              </Act>
            }
            dog={
              <Act x={1460} y={910 + dogHop} sx={squash(f, c("barks") + 14)[0]} sy={squash(f, c("barks") + 14)[1]} sway={0.4}>
                <Dog x={0} y={0} s={0.62} flip expr={bark ? "excited" : growl ? "meh" : "neutral"} look={dogLook} headDown={growl ? 0.4 : 0} wag={growl ? 0 : 1.5} earFlop={growl ? 0.8 : 0} />
              </Act>
            }
          />
          <Txt text="SPLASH!" x={1260} y={760} at={c("knock") + 36} out={c("squeeze")} size={70} color="#fff" rot={-8} />
          <Txt text="grrr…" x={1480} y={560} at={c("growls")} out={c("doAgain") - 2} size={72} color={RED} italic wob />
          <Txt text="WOOF! WOOF!" x={1460} y={520} at={c("barks")} out={c("momUp") + 18} size={80} color={YEL} wob />
          <Say text={"Why is that dog\nbarking at nothing?"} x={1480} y={210} at={c("why")} out={c("notNothing") - 2} size={44} tail={[1650, 330]} />
          <Txt text="NOT NOTHING." x={820} y={160} at={c("notNothing") + 12} size={72} color={RED} />
        </Cam>
      </SceneIn>
      <RewindFX spans={[R1, R2]} />
      <Counter keys={[[0, 0], [R1[1] - 6, 0], [R1[1], 1], [R2[1] - 6, 1], [R2[1], 2]]} />
      <Sfx name="hand-whoosh" at={c("knock") - 2} vol={0.4} />
      <Sfx name="bowl-clatter" at={c("knock") + 34} vol={0.55} />
      <Sfx name="milk-splash" at={c("knock") + 36} vol={0.6} />
      <Sfx name="spoon-clink" at={c("knock") + 30} vol={0.35} />
      <Sfx name="rewind-tape" at={R1[0] - 2} vol={0.55} dur={90} />
      <Sfx name="reverse-suck" at={c("bowlHops") - 18} vol={0.4} />
      <Sfx name="spoon-clink" at={c("spoonFlips") + 6} vol={0.3} />
      <Sfx name="ring-soft" at={R1[1]} vol={0.2} />
      <Sfx name="growl" at={c("growls")} vol={0.5} />
      <Sfx name="bowl-clatter" at={c("doAgain") + 32} vol={0.45} />
      <Sfx name="milk-splash" at={c("doAgain") + 34} vol={0.45} />
      <Sfx name="rewind-short" at={R2[0] - 2} vol={0.55} />
      <Sfx name="ring-soft" at={R2[1]} vol={0.22} />
      <Sfx name="bark" at={c("barks")} vol={0.55} />
      <Sfx name="bark" at={c("barks") + 16} vol={0.5} />
      <Sfx name="ring-soft" at={c("notNothing") + 4} vol={0.35} />
    </AbsoluteFill>
  );
};

// F04 — One try vs as many as you want.
export const F04Normal: React.FC = () => {
  const { f, c } = useScene5("normal");
  const pL = sp(f, 4, 12);
  const pR = sp(f, c("justTwo") - 6, 12);
  const loopAng = f * 6;
  const walkX = (f * 3) % 300;
  const back = f > c("asMany") ? Math.sin(f / 6) * 60 : 0; // kid steps back and forth (rewinding)
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #2a3a66, #0e1222 80%)" }}>
      <SceneIn>
        <Cam keys={[[0, 1, 960, 540], [c("asMany") + 30, 1.06, 960, 540]]}>
          <Panel x={500} y={560} w={760} h={760} p={pL} color="#f4efe2">
            <text x={0} y={-290} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={56} fill={INK}>NORMAL PEOPLE</text>
            <path d="M -320 150 H 320" stroke={INK} strokeWidth={10} strokeLinecap="round" />
            <path d="M 300 130 L 330 150 L 300 170" fill="none" stroke={INK} strokeWidth={10} />
            <g transform={`translate(${-260 + walkX * 1.6} 150)`}>
              <Person who="traveller" x={0} y={0} s={0.36} pose="walk" />
            </g>
            <text x={0} y={300} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={92} fill={INK}>1 TRY</text>
          </Panel>
          <Panel x={1420} y={560} w={760} h={760} p={pR} color="#fff3c4">
            <text x={0} y={-290} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={56} fill={INK}>YOU</text>
            <g transform={`translate(0 20) rotate(${-loopAng})`}>
              <path d="M 0 -170 A 170 170 0 1 1 -120 -120" fill="none" stroke="#4f9abf" strokeWidth={16} strokeLinecap="round" />
              <path d="M -150 -150 l 40 -10 l -6 40 z" fill="#4f9abf" stroke={INK} strokeWidth={4} />
            </g>
            <g transform={`translate(${back} 150)`}>
              <Kid x={0} y={0} s={0.36} pose="walk" expr="happy" />
            </g>
            <text x={0} y={300} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={92} fill={INK}>
              {f < c("asMany") ? "2 TRIES" : "∞ TRIES"}
            </text>
          </Panel>
        </Cam>
      </SceneIn>
      <Sfx name="whip" at={2} vol={0.35} />
      <Sfx name="whip" at={c("justTwo") - 6} vol={0.35} />
      <Sfx name="shimmer" at={c("asMany")} vol={0.4} />
    </AbsoluteFill>
  );
};

// F05 — Title.
export const F05Title: React.FC = () => {
  const f = useCurrentFrame();
  const p = sp(f, 0, 10);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #3a2a7a, #0b0a1a 80%)" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <g transform={`translate(960 560) rotate(${-f * 3}) scale(${0.6 + p * 0.5})`} opacity={0.25}>
          {Array.from({ length: 12 }).map((_, i) => (
            <rect key={i} x={-8} y={-520} width={16} height={60} fill="#9fe8ff" transform={`rotate(${i * 30})`} />
          ))}
        </g>
        <g transform={`translate(960 600) scale(${p})`}>
          <path d="M -40 -110 L -160 0 L -40 110 Z M 120 -110 L 0 0 L 120 110 Z" fill="#9fe8ff" stroke={INK} strokeWidth={10} strokeLinejoin="round" opacity={0.25} transform="scale(2.2)" />
        </g>
        <Txt text="WHAT IF YOU COULD" x={960} y={300} at={0} size={84} color="#fff" />
        <Txt text="REWIND TIME" x={960} y={500} at={6} size={190} color={YEL} />
        <Txt text="BY 10 SECONDS?" x={960} y={730} at={14} size={120} color="#fff" />
      </svg>
      <Sfx name="rewind-short" at={0} vol={0.5} />
      <Sfx name="smash-hit" at={6} vol={0.35} />
    </AbsoluteFill>
  );
};

// F06 — Rules 1-2-3.
export const F06Rules: React.FC = () => {
  const { f, c } = useScene5("howWorks");
  const p1 = sp(f, c("one") - 4, 12);
  const p2 = sp(f, c("two") - 4, 12);
  const p3 = sp(f, c("three") - 4, 12);
  // panel 2: a ball thrown up, then the world runs backwards (the ball drops back into the hand)
  const bt = tmap(f, [[c("two"), 0], [c("two") + 40, 40], [c("backwards"), 40], [c("backwards") + 50, 0]]);
  const ballY = -60 - Math.sin(Math.min(1, bt / 40) * Math.PI * 0.9) * 210;
  const clockRot = f < c("backwards") ? (f - c("two")) * 6 : (c("backwards") - c("two")) * 6 - (f - c("backwards")) * 18;
  const ten = f >= c("exactlyTen") ? Math.max(0, 10 - Math.floor((f - c("exactlyTen")) / 3)) : 10;
  return (
    <AbsoluteFill style={{ background: "#202a48" }}>
      <SceneIn>
        <Cam keys={[[0, 1.0, 960, 540], [c("two"), 1.02, 960, 540], [c("exceptYou"), 1.06, 1300, 560]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#202a48" />
          {/* 1 */}
          <Panel x={360} y={560} w={540} h={760} p={p1} color="#f4efe2">
            <text x={0} y={-300} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={110} fill={RED} stroke={INK} strokeWidth={8} paintOrder="stroke">1</text>
            <Kid x={0} y={270} s={0.62} expr={f > c("one") + 10 ? "squeeze" : "neutral"} leftHand={[-80, -540]} rightHand={[80, -540]} />
            <text x={0} y={340} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={40} fill={INK}>EYES SHUT + HOLD BREATH</text>
          </Panel>
          {/* 2 */}
          <Panel x={960} y={560} w={540} h={760} p={p2} color="#e8f4ff">
            <text x={0} y={-300} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={110} fill={RED} stroke={INK} strokeWidth={8} paintOrder="stroke">2</text>
            <g transform="translate(0 -80)">
              <circle r={110} fill="#fff" {...O} />
              <path d="M 0 0 V -80" stroke={INK} strokeWidth={12} strokeLinecap="round" transform={`rotate(${clockRot})`} />
              <circle r={10} fill={INK} />
            </g>
            <g transform="translate(-120 230)">
              <Ball x={0} y={ballY} s={0.7} rot={bt * 9} />
              <circle cx={0} cy={-20} r={24} fill="#c98d62" {...O} />
            </g>
            <text x={60} y={180} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={150} fill={ten <= 3 ? RED : INK}>{ten}</text>
            <text x={0} y={340} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={40} fill={INK}>WORLD RUNS BACK 10 s</text>
          </Panel>
          {/* 3 */}
          <Panel x={1560} y={560} w={540} h={760} p={p3} color="#f4efe2">
            <text x={0} y={-300} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={110} fill={RED} stroke={INK} strokeWidth={8} paintOrder="stroke">3</text>
            <Person who="leo" x={-150} y={200} s={0.4} expr="curious" look={[0.6, -0.4]} />
            <Person who="mom" x={150} y={200} s={0.4} expr="curious" look={[-0.6, -0.4]} flip />
            <Txt text="?" x={-150} y={-160} at={c("three") + 6} size={90} color={YEL} wob />
            <Txt text="?" x={150} y={-160} at={c("three") + 10} size={90} color={YEL} wob />
            {f >= c("exceptYou") && (
              <g transform={`scale(${sp(f, c("exceptYou"), 10)})`}>
                <circle cx={0} cy={120} r={190} fill={YEL} opacity={0.35} />
                <Kid x={0} y={290} s={0.42} expr="happy" />
                <Txt text="YOU REMEMBER" x={0} y={-40} at={c("exceptYou") + 4} size={48} color="#fff" />
              </g>
            )}
            <text x={0} y={340} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={40} fill={INK}>EVERYONE FORGETS</text>
          </Panel>
        </Cam>
      </SceneIn>
      <RewindFX spans={[[c("backwards"), c("backwards") + 50]]} label="◀◀" />
      <Sfx name="whip" at={c("one") - 4} vol={0.35} />
      <Sfx name="whip" at={c("two") - 4} vol={0.35} />
      <Sfx name="rewind-short" at={c("backwards")} vol={0.5} />
      {Array.from({ length: 10 }).map((_, i) => (
        <Sfx key={i} name="tick" at={c("exactlyTen") + i * 3} vol={0.35} />
      ))}
      <Sfx name="whip" at={c("three") - 4} vol={0.35} />
      <Sfx name="shimmer" at={c("exceptYou")} vol={0.45} />
    </AbsoluteFill>
  );
};

// F07 — The limit: 10 yes, 11 never. A cup tips at 11 s → FOREVER.
export const F07Limit: React.FC = () => {
  const { f, c } = useScene5("limit");
  const fill = interpolate(f, [8, c("neverEleven")], [0, 10], { ...C, easing: EASE });
  const eleven = f >= c("neverEleven") ? sp(f, c("neverEleven"), 10) : 0;
  const cupR = kf(f, [[c("tooLate") + 10, 0], [c("tooLate") + 30, 95]], BACK);
  const stamp = f >= c("forever") ? sp(f, c("forever"), 8) : 0;
  return (
    <AbsoluteFill style={{ background: "#f3e3c4" }}>
      <SceneIn>
        <Cam keys={[[0, 1, 960, 540], [c("tooLate"), 1.05, 960, 560], [c("forever"), 1.12, 1100, 560]]} shakeAt={[c("forever")]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#f3e3c4" />
          <g transform="translate(260 300)">
            {Array.from({ length: 11 }).map((_, i) => {
              const on = i < 10 ? Math.max(0, Math.min(1, fill - i)) : eleven;
              const red = i === 10;
              return (
                <g key={i} transform={`translate(${i * 128} 0)`}>
                  <rect x={0} y={0} width={110} height={110} rx={18} fill={red ? (on > 0 ? RED : "#e9d9bf") : on > 0 ? "#7fd07a" : "#e9d9bf"} {...O} transform={`translate(55 55) scale(${0.8 + 0.2 * on}) translate(-55 -55)`} />
                  <text x={55} y={74} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={50} fill={INK}>{i + 1}</text>
                </g>
              );
            })}
          </g>
          <Txt text="10 s ✓" x={900} y={180} at={c("limit") + 10} size={70} color="#7fd07a" />
          {eleven > 0 && <Txt text="11 ✗" x={1600} y={180} at={c("neverEleven")} size={80} color={RED} />}
          <Table x={760} y={840} w={700} />
          <g transform={`translate(980 840) rotate(${cupR} 60 0)`}>
            <path d="M -50 -130 H 50 L 40 0 H -40 Z" fill="#e9a8c0" {...O} />
          </g>
          {cupR > 40 && <ellipse cx={1150} cy={880} rx={120 * Math.min(1, (cupR - 40) / 50)} ry={20} fill="#7a4a2a" opacity={0.8} />}
          <Act x={520} y={1060}>
            <Kid x={0} y={0} s={0.72} expr={f >= c("forever") ? "sad" : f >= c("tooLate") + 20 ? "surprised" : "neutral"} look={[1, 0.4]} turn={0.4} />
          </Act>
          {stamp > 0 && (
            <g transform={`translate(1350 650) rotate(-10) scale(${2 - stamp})`} opacity={stamp}>
              <rect x={-330} y={-90} width={660} height={180} rx={20} fill="none" stroke={RED} strokeWidth={16} />
              <text x={0} y={36} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={110} fill={RED}>FOREVER</text>
            </g>
          )}
        </Cam>
      </SceneIn>
      {Array.from({ length: 10 }).map((_, i) => (
        <Sfx key={i} name="tick" at={8 + (i * (c("neverEleven") - 8)) / 10} vol={0.3} />
      ))}
      <Sfx name="buzz-wrong" at={c("neverEleven")} vol={0.4} />
      <Sfx name="bowl-clatter" at={c("tooLate") + 26} vol={0.35} />
      <Sfx name="stamp" at={c("forever")} vol={0.7} />
    </AbsoluteFill>
  );
};

// F08 — The ringing: a mosquito-like ring by your left ear. You swat. You ignore it.
export const F08Ringing: React.FC = () => {
  const { f, c } = useScene5("oneSmall");
  const mx = 960 + 300 + Math.sin(f / 7) * 90 + Math.sin(f / 3) * 20;
  const my = 380 + Math.cos(f / 9) * 70;
  const swat = kf(f, [[c("ignore") - 8, 0], [c("ignore"), 1], [c("ignore") + 14, 0]], OUT);
  const shrug = f > c("ignore") + 16 ? kf(f, [[c("ignore") + 16, 0], [c("ignore") + 30, 1]]) : 0;
  return (
    <AbsoluteFill style={{ background: "#9fd0e8" }}>
      <SceneIn>
        <Cam keys={[[0, 1, 960, 540], [c("ringing"), 1.15, 1060, 480], [c("ignore") + 30, 1.05, 960, 520]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#bfe0ee" />
          <Act x={960} y={1500}>
            <Kid
              x={0}
              y={0}
              s={1.6}
              expr={f >= c("ignore") + 16 ? "happy" : f >= c("ringing") ? "curious" : "neutral"}
              look={f >= c("ringing") && f < c("ignore") + 10 ? [1, -0.5] : [0, 0]}
              rightHand={[140 + swat * 80, -260 - swat * 360 - shrug * 60]}
              leftHand={[-140, -260 - shrug * 60]}
            />
          </Act>
          {f >= c("ringing") && <Rings x={960 + 1.6 * 128} y={1500 - 1.6 * 560} k={0.7} />}
          {f >= c("ringing") && (
            <g transform={`translate(${mx} ${my})`}>
              <ellipse cx={0} cy={0} rx={16} ry={10} fill="#3a3d45" />
              <ellipse cx={-6} cy={-12} rx={14} ry={7} fill="#fff" opacity={0.7} transform={`rotate(${Math.sin(f * 2) * 30})`} />
              <ellipse cx={6} cy={-12} rx={14} ry={7} fill="#fff" opacity={0.7} transform={`rotate(${-Math.sin(f * 2) * 30})`} />
            </g>
          )}
          <Txt text="eeeeeee…" x={1450} y={250} at={c("ringing") + 10} out={c("ignore") + 30} size={60} color="#fff" italic wob />
          <Txt text="IGNORE IT" x={560} y={240} at={c("ignore") + 8} size={80} color={YEL} />
        </Cam>
      </SceneIn>
      <Sfx name="ring-soft" at={c("ringing")} vol={0.35} />
      <Sfx name="hand-whoosh" at={c("ignore") - 4} vol={0.4} />
    </AbsoluteFill>
  );
};

// F09 — What ten seconds is: 12 heartbeats, light around Earth 75 times, Earth moves 300 km.
export const F09TenSeconds: React.FC = () => {
  const { f, c } = useScene5("tenNot");
  const sec = Math.min(10, (f / (c("heart") - 4)) * 10);
  const beats = f >= c("heart") ? Math.min(12, Math.floor((f - c("heart")) / 5)) : 0;
  const laps = f >= c("light") ? Math.min(75, Math.floor(((f - c("light")) / 50) * 75)) : 0;
  const km = f >= c("planet") ? Math.min(300, Math.floor(((f - c("planet")) / 50) * 300)) : 0;
  const ex = interpolate(f, [c("planet"), c("planet") + 90], [0, 420], { ...C, easing: EASE });
  const show = (a: number, b: number) => (f >= a && f < b ? 1 : 0);
  return (
    <AbsoluteFill style={{ background: "#0b1026" }}>
      <SceneIn>
        <Cam keys={[[0, 1, 960, 540], [c("isALot"), 1.05, 960, 540], [c("findOut") + 40, 1.12, 960, 580]]}>
          <rect x={-300} y={-300} width={2600} height={1700} fill="#0b1026" />
          {Array.from({ length: 70 }).map((_, i) => (
            <circle key={i} cx={(i * 397) % 1920} cy={(i * 251) % 1080} r={2 + (i % 3)} fill="#fff" opacity={0.3 + 0.5 * Math.abs(Math.sin(f / 20 + i))} />
          ))}
          {/* the stopwatch */}
          <g transform={`translate(960 ${f < c("heart") ? 520 : 170}) scale(${f < c("heart") ? 1 : 0.5})`}>
            <circle r={210} fill="#f4f1ea" {...O} strokeWidth={10} />
            <rect x={-30} y={-260} width={60} height={50} rx={10} fill="#3a3d45" {...O} />
            <path d="M 0 0 V -170" stroke={RED} strokeWidth={12} strokeLinecap="round" transform={`rotate(${sec * 36})`} />
            <text x={0} y={110} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={64} fill={INK}>{sec.toFixed(1)}s</text>
          </g>
          {show(c("heart"), c("light")) > 0 && (
            <g>
              <BeatHeart x={720} y={600} s={1.6} bpm={144} />
              <Txt text={`× ${beats}`} x={1220} y={600} at={c("heart")} size={150} color="#ff8fa3" />
              <Txt text="HEARTBEATS" x={1220} y={760} at={c("heart") + 6} size={60} color="#fff" />
            </g>
          )}
          {show(c("light"), c("planet")) > 0 && (
            <g>
              <EarthLight x={720} y={620} a={c("light")} b={c("light") + 60} />
              <Txt text={`× ${laps}`} x={1280} y={600} at={c("light")} size={150} color="#fff8b0" />
              <Txt text="LAPS OF LIGHT" x={1280} y={760} at={c("light") + 6} size={60} color="#fff" />
            </g>
          )}
          {f >= c("planet") && f < c("isALot") && (
            <g>
              <path d={`M 560 640 H ${560 + ex}`} stroke="#9fe8ff" strokeWidth={10} strokeDasharray="30 20" />
              <g transform={`translate(${560 + ex} 640) rotate(${f * 2})`}>
                <circle r={120} fill="#3f8fd0" {...O} strokeWidth={8} />
                <path d="M -70 -40 q 60 -60 120 -10 q 30 40 -20 70 q -60 20 -100 -60 Z" fill="#6fbf6a" {...O} strokeWidth={5} />
              </g>
              <Txt text={`${km} KM`} x={960} y={880} at={c("planet")} size={120} color="#9fe8ff" />
            </g>
          )}
          {f >= c("isALot") && (
            <g>
              <Act x={960} y={1060}>
                <Kid x={0} y={0} s={0.85} expr={f >= c("findOut") ? "happy" : "curious"} leftHand={f >= c("findOut") ? [-60, -320 + Math.sin(f / 2) * 10] : [-130, -240]} rightHand={f >= c("findOut") ? [60, -320 - Math.sin(f / 2) * 10] : [130, -240]} />
              </Act>
              <Txt text="10 SECONDS = A LOT" x={960} y={250} at={c("isALot")} size={90} color={YEL} />
            </g>
          )}
        </Cam>
      </SceneIn>
      {Array.from({ length: 12 }).map((_, i) => (
        <Sfx key={i} name="heartbeat" at={c("heart") + i * 5} vol={0.35} dur={8} />
      ))}
      <Sfx name="whip" at={c("light")} vol={0.4} />
      <Sfx name="shimmer" at={c("light") + 6} vol={0.35} />
      <Sfx name="whip" at={c("planet")} vol={0.4} />
      <Sfx name="shimmer" at={c("isALot")} vol={0.35} />
    </AbsoluteFill>
  );
};

export { at, kp, shake, hop };

import { AbsoluteFill, interpolate } from "remotion";
import { Kid, INK } from "../demo/Kid";
import { Dog } from "../demo/Dog";
import { Sfx } from "../full/scene-kit";
import { BACK, Cam, EASE, OUT, kf } from "../ep05/motion";
import { SceneIn, Txt } from "../ep05/kit5";
import { Bedroom, Zzz } from "../ep06/kit6";
import {
  Chip,
  CompareCard,
  CYAN,
  FlipCal,
  Flash,
  Focus,
  Glitch,
  Grade,
  House,
  Lids,
  Mark,
  O,
  Pillow,
  Planet,
  PovArm,
  RED,
  ROCK_GLOW,
  Rock,
  Saucer,
  Sedan,
  ShipInterior,
  Space,
  StringLights,
  Suburb,
  XmasTree,
  YEL,
  ramp,
  rnd,
  useScene8,
} from "./kit8";

// Act C (4:19–6:20): the alien spaceship (someone's vision) → the rock in alien hands → another Earth,
// a 2026 car → grown-up you asleep → eyes snap open → wake up in 2026 → mirror + Biscuit OK →
// "or was it?" → the rock under your pillow → outro.

/** Tiny top-down street seen through the porthole: road, houses, the crater. */
const TopDown: React.FC<{ z: number; f: number }> = ({ z, f }) => (
  <g transform={`translate(960 430) scale(${z}) translate(-960 -430)`}>
    <rect x={0} y={-200} width={1920} height={1300} fill="#5f8f56" />
    <rect x={0} y={380} width={1920} height={100} fill="#55585f" />
    {Array.from({ length: 12 }).map((_, i) => (
      <rect key={i} x={i * 170} y={426} width={80} height={8} fill="#e8e2d0" />
    ))}
    {Array.from({ length: 10 }).map((_, i) => (
      <g key={`h${i}`}>
        <rect x={80 + i * 180} y={250} width={110} height={90} fill={["#8a3b2e", "#3f5a7a", "#5a3a6a", "#3a6a4a"][i % 4]} stroke={INK} strokeWidth={4} />
        <rect x={80 + i * 180} y={520} width={110} height={90} fill={["#3a6a4a", "#8a3b2e", "#3f5a7a", "#6a4a3a"][i % 4]} stroke={INK} strokeWidth={4} />
      </g>
    ))}
    <circle cx={960} cy={430} r={26} fill="#111" />
    <circle cx={960} cy={430} r={60 + 10 * Math.sin(f / 5)} fill="none" stroke={RED} strokeWidth={6} />
  </g>
);

/** 39 — POV: eyes open... in an alien spaceship. You heard that right. How did you even get here? */
export const S39Ship: React.FC = () => {
  const { f, c } = useScene8("ship");
  const open = kf(f, [[0, 0], [14, 0.4], [22, 0.2], [40, 1]], EASE);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Focus blur={kf(f, [[0, 16], [50, 1]], OUT)}>
        <Cam keys={[[0, 1.15, 960, 520], [c("vision"), 1.0, 960, 520]]} drift={1.6}>
          <ShipInterior view={<g><Space x0={560} y0={40} w={800} h={800} speed={0.4} /><Planet x={960} y={640} r={260} spin={f / 400} /></g>} alarm={ramp(f, c("heardRight"), c("heardRight") + 20) * 0.6} />
        </Cam>
      </Focus>
      <Lids open={open} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <Txt text="AN ALIEN SPACESHIP" x={960} y={950} at={40} out={c("heardRight") - 4} size={100} color={CYAN} />
        <Txt text="YOU HEARD THAT RIGHT." x={960} y={950} at={c("heardRight") + 2} out={c("howGet") - 4} size={90} color="#fff" />
        <Txt text="HOW?!" x={960} y={950} at={c("howGet")} size={150} color={YEL} wob />
      </svg>
      <Grade vig={0.7} />
      <Sfx name="ep08/ship-hum" at={0} vol={0.4} dur={c("vision") + 20} />
      <Sfx name="ep08/breath-wake" at={6} vol={0.4} />
      <Sfx name="low-boom" at={40} vol={0.4} />
      <Sfx name="neon-zap" at={c("heardRight")} vol={0.25} />
    </AbsoluteFill>
  );
};

/** 40 — Dream again? No... someone's vision. (double image, eye-shaped frame) */
export const S40Vision: React.FC = () => {
  const { f, c } = useScene8("vision");
  const eye = ramp(f, c("someones") - 10, c("someones") + 14);
  const dbl = 8 + Math.sin(f / 7) * 6;
  const scene = (
    <ShipInterior view={<g><Space x0={560} y0={40} w={800} h={800} speed={0.4} /><Planet x={960} y={640} r={260} spin={f / 400} /></g>} />
  );
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Focus blur={3}>
        <Cam keys={[[0, 1.0, 960 - dbl, 520]]} drift={2}>{scene}</Cam>
      </Focus>
      <AbsoluteFill style={{ opacity: 0.45, mixBlendMode: "screen" }}>
        <Focus blur={3}>
          <Cam keys={[[0, 1.0, 960 + dbl, 520]]} drift={2}>{scene}</Cam>
        </Focus>
      </AbsoluteFill>
      {/* eye-shaped frame closing in */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <path d={`M -100 -100 H 2020 V 1180 H -100 Z M 160 540 Q 960 ${540 - 520 + eye * 180} 1760 540 Q 960 ${540 + 520 - eye * 180} 160 540 Z`} fill="#050306" fillRule="evenodd" opacity={eye} />
        <Txt text="A DREAM?" x={960} y={180} at={6} out={c("someones") - 8} size={100} color="#fff" />
        <Txt text="SOMEONE'S VISION" x={960} y={180} at={c("someones")} size={110} color={ROCK_GLOW} />
      </svg>
      <Grade vig={0.8} tint="rgba(170,150,230,1)" />
      <Sfx name="eerie" at={0} vol={0.35} />
      <Sfx name="heartbeat" at={c("someones")} vol={0.35} />
    </AbsoluteFill>
  );
};

/** 41 — Looking down at the same spot where lightning struck... then flying away. Another Earth? Blurry. */
export const S41LookDown: React.FC = () => {
  const { f, c } = useScene8("lookDown");
  const fly = ramp(f, c("flies"), c("flies") + 70, EASE);
  const z = interpolate(fly, [0, 1], [1.2, 0.05]);
  const two = ramp(f, c("flies") + 70, c("flies") + 100, OUT);
  const blur = f > c("blurry") ? 4 + 4 * Math.abs(Math.sin(f / 9)) : 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Focus blur={blur}>
        <Cam keys={[[0, 1.0, 960, 520]]} drift={1.4}>
          <ShipInterior
            view={
              <g>
                <Space x0={560} y0={40} w={800} h={800} speed={fly * 6} />
                {fly < 0.98 && (
                  <g opacity={1 - two}>
                    <defs>
                      <clipPath id="earth-disc">
                        <circle cx={960} cy={430} r={Math.max(30, 1400 * (1 - fly) + 40)} />
                      </clipPath>
                    </defs>
                    <g clipPath="url(#earth-disc)">
                      <TopDown z={z < 0.2 ? 0.2 : z} f={f} />
                    </g>
                  </g>
                )}
                <g opacity={two}>
                  <Planet x={800} y={430} r={110} />
                  <Planet x={1130} y={460} r={90} tint="#3aa0c5" spin={0.5} />
                </g>
              </g>
            }
          />
        </Cam>
      </Focus>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <Txt text="THE SAME SPOT" x={960} y={970} at={10} out={c("flies") - 4} size={90} color={YEL} />
        <Txt text="ANOTHER EARTH?" x={960} y={970} at={c("flies") + 80} size={100} color={CYAN} />
      </svg>
      <Grade vig={0.75} />
      <Sfx name="ep08/ship-hum" at={0} vol={0.35} dur={c("holding") + 10} />
      <Sfx name="ep08/warp" at={c("flies")} vol={0.5} />
    </AbsoluteFill>
  );
};

/** 42 — POV through their eyes: alien hands, holding the black rock. Glowing now. The same rock. */
export const S42Hands: React.FC = () => {
  const { f, c } = useScene8("holding");
  const up = kf(f, [[0, 0], [30, 1]], OUT);
  const glow = 0.3 + 0.7 * ramp(f, c("glowing"), c("glowing") + 20);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Focus blur={2}>
        <Cam keys={[[0, 1.0, 960, 520], [c("kidnap"), 1.08, 960, 500]]} drift={1.4}>
          <ShipInterior view={<g><Space x0={560} y0={40} w={800} h={800} speed={2} /></g>} />
        </Cam>
      </Focus>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 60%, rgba(166,107,255,${0.35 * glow}) 0%, rgba(0,0,0,0) 50%)` }} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <g transform={`translate(0 ${(1 - up) * 500})`}>
          <Rock x={960} y={640} s={1.9} glow={glow} />
          <PovArm kind="alien" side={-1} hand={[790, 700]} grip={0.3} rot={20} />
          <PovArm kind="alien" side={1} hand={[1130, 700]} grip={0.3} rot={-20} />
        </g>
        <Txt text="THE SAME ROCK" x={960} y={170} at={c("glowing") + 30} size={110} color={ROCK_GLOW} />
      </svg>
      <Grade vig={0.75} />
      <Sfx name="ep08/rock-hum" at={c("glowing")} vol={0.4} dur={c("kidnap") - c("glowing") + 10} />
      <Sfx name="low-boom" at={c("glowing") + 30} vol={0.4} />
    </AbsoluteFill>
  );
};

/** 43 — Exterior: the saucer streaking across space. Did someone kidnap you? */
export const S43Kidnap: React.FC = () => {
  const { f } = useScene8("kidnap");
  const x = kf(f, [[0, -300], [70, 2200]], EASE);
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <Space x0={0} y0={0} w={1920} h={1080} speed={10} />
          <Planet x={1500} y={900} r={420} tint="#3aa0c5" spin={f / 300} />
          <Saucer x={x} y={380 + Math.sin(f / 10) * 30} s={0.6} rot={-8} />
          {Array.from({ length: 10 }).map((_, i) => (
            <path key={i} d={`M ${x - 200 - i * 60} ${380 + (rnd(i) - 0.5) * 80} h -${100 + rnd(i) * 200}`} stroke={CYAN} strokeWidth={4} opacity={0.5} />
          ))}
          <Txt text="KIDNAPPED?" x={700} y={850} at={6} size={130} color={YEL} rot={-4} />
        </svg>
      </SceneIn>
      <Grade vig={0.55} />
      <Sfx name="ep08/warp" at={4} vol={0.4} />
    </AbsoluteFill>
  );
};

/** 44 — You land on the other Earth. A 2026 car drives past. It's not 2019 anymore. */
export const S44Land: React.FC = () => {
  const { f, c } = useScene8("land");
  const down = kf(f, [[0, -300], [50, 380]], OUT);
  const carX = kf(f, [[c("accord") - 30, -700], [c("accord") + 60, 2600]], EASE);
  const zoomCar = ramp(f, c("accord") + 4, c("accord") + 20);
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <Cam keys={[[0, 1.0, 960, 540], [c("accord"), 1.0, 960, 560], [c("accord") + 20, 1.3, 960, 640], [c("present"), 1.0, 960, 560]]}>
          <Suburb night={0.35} />
          <Saucer x={1500} y={down} s={0.55} tractor={ramp(f, 40, 60)} />
          <Sedan x={carX} y={1000} s={0.85} color="#8a2a2a" dist={carX} />
        </Cam>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <g opacity={zoomCar}>
            <rect x={660} y={110} width={600} height={140} rx={24} fill="#f4f1ea" {...O} strokeWidth={8} />
            <text x={960} y={208} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={96} fill={INK}>
              2026
            </text>
          </g>
          <Txt text="BACK IN THE PRESENT" x={960} y={950} at={c("present")} size={96} color={YEL} />
        </svg>
      </SceneIn>
      <Grade vig={0.55} tint="rgba(200,200,240,1)" />
      <Sfx name="ep08/land" at={30} vol={0.4} />
      <Sfx name="bus-pass" at={c("accord") - 10} vol={0.35} />
      <Sfx name="stamp" at={c("accord") + 8} vol={0.35} />
    </AbsoluteFill>
  );
};

/** Grown-up you asleep in bed, seen through a window. */
const AdultInBed: React.FC<{ open?: boolean; f: number }> = ({ open = false }) => (
  <g>
    <g transform="translate(1590 650) rotate(-90)">
      <Kid x={0} y={0} s={0.62} age="adult" eyesShut={!open} expr={open ? "surprised" : "soft"} look={[0, -1]} />
    </g>
    <path d="M 1080 640 H 1860 Q 1880 640 1880 660 V 780 H 1080 Z" fill="#3a4a6a" stroke={INK} strokeWidth={6} />
  </g>
);

/** 45 — POV walk down your street to your house. Through the window: you. Grown-up you. */
export const S45Window: React.FC = () => {
  const { f, c } = useScene8("walkRoad");
  const walkZ = kf(f, [[0, 0.7], [c("asleep") - 10, 1.3]], EASE);
  const inWin = ramp(f, c("asleep") - 10, c("asleep") + 14);
  const bob = Math.sin(f / 5) * 10 * (1 - inWin);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ opacity: 1 - inWin }}>
        <Cam keys={[[0, walkZ, 960, 520 + bob]]} drift={1.2}>
          <Suburb night={0.6} houses={false} />
          <House x={960} y={690} s={1.4} wall="#f0d0a0" roof="#8a3b2e" lit={0.8} />
        </Cam>
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: inWin }}>
        <Cam keys={[[0, 1.15, 1350, 520], [c("press"), 1.3, 1400, 560]]} drift={0.8}>
          <Bedroom night={1} lamp={false} wall="#3a4466" />
          <AdultInBed f={f} />
          {/* window frame + glass reflections (we look in from outside) */}
          <path d="M -400 -400 H 2320 V 1480 H -400 Z M 820 100 V 960 H 1900 V 100 Z" fill="#2a2030" fillRule="evenodd" />
          <rect x={820} y={100} width={1080} height={860} fill="none" stroke="#f4f1ea" strokeWidth={30} />
          <path d="M 1360 100 V 960" stroke="#f4f1ea" strokeWidth={18} />
          <path d="M 900 160 L 1100 160 L 900 420 Z" fill="#fff" opacity={0.08} />
        </Cam>
      </AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <Txt text="YOUR STREET" x={960} y={180} at={8} out={c("asleep") - 14} size={90} color="#fff" />
        <Txt text="GROWN-UP YOU" x={520} y={200} at={c("grownUp") + 6} size={96} color={YEL} rot={-4} />
        <Txt text="(THE CORPORATE ONE)" x={520} y={310} at={c("grownUp") + 40} size={52} color="#fff" />
      </svg>
      <Grade vig={0.75} tint="rgba(170,170,230,1)" />
      {[6, 22, 38, 54, 70, 86].map((t) => (
        <Sfx key={t} name="footstep" at={t} vol={0.25} />
      ))}
      <Sfx name="ep08/crickets" at={0} vol={0.2} dur={c("press")} />
      <Sfx name="eerie" at={c("grownUp")} vol={0.35} />
    </AbsoluteFill>
  );
};

/** 46 — POV: a (green) hand pressed on the glass... and the eyes in that bed SNAP open. */
export const S46Snap: React.FC = () => {
  const { f, c } = useScene8("press");
  const press = kf(f, [[0, 0], [24, 1]], OUT);
  const snap = c("snap");
  const close = f >= snap - 2;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {!close ? (
        <Cam keys={[[0, 1.3, 1400, 560], [snap, 1.6, 1300, 520]]} drift={0.6}>
          <Bedroom night={1} lamp={false} wall="#3a4466" />
          <AdultInBed f={f} />
          <path d="M -400 -400 H 2320 V 1480 H -400 Z M 820 100 V 960 H 1900 V 100 Z" fill="#2a2030" fillRule="evenodd" />
          <rect x={820} y={100} width={1080} height={860} fill="none" stroke="#f4f1ea" strokeWidth={30} />
        </Cam>
      ) : (
        <Cam keys={[[snap - 2, 3.4, 1190, 650], [snap + 40, 3.0, 1190, 650]]} shakeAt={[snap]} shakeAmp={20}>
          <rect x={-400} y={-400} width={2720} height={1880} fill="#1a2040" />
          <ellipse cx={1150} cy={660} rx={300} ry={160} fill="#fff" />
          <g transform="translate(1590 650) rotate(-90)">
            <Kid x={0} y={0} s={0.62} age="adult" expr="surprised" look={[0, -1]} />
          </g>
        </Cam>
      )}
      {!close && (
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <g opacity={press} transform={`translate(0 ${(1 - press) * 400})`}>
            <PovArm kind="alien" side={-1} hand={[840, 560]} rot={-10} />
            {/* fog print on the glass */}
            <ellipse cx={840} cy={500} rx={120} ry={150} fill="#fff" opacity={0.08 * press} />
          </g>
        </svg>
      )}
      <Flash at={[snap]} d={6} color="#fff" />
      <Grade vig={0.8} tint="rgba(170,170,230,1)" />
      <Sfx name="ep08/glass-touch" at={18} vol={0.4} />
      <Sfx name="tension-riser" at={snap - 70} vol={0.35} />
      <Sfx name="smash-hit" at={snap} vol={0.6} />
      <Sfx name="sub-drop" at={snap} vol={0.5} />
    </AbsoluteFill>
  );
};

/** 47 — It wasn't a dream. You're scared. You run — it doesn't help. You try to wake up — it doesn't help. */
export const S47Run: React.FC = () => {
  const { f, c } = useScene8("wasntDream");
  const slow = f > c("getOn");
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #3a2a66 0%, #08060f 80%)" }} />
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          {/* endless corridor of clocks and doors flying past */}
          {Array.from({ length: 12 }).map((_, i) => {
            const t = ((f * (slow ? 0.004 : 0.012) + i / 12) % 1);
            const s = 0.1 + t * 2.4;
            const x = 960 + (i % 2 ? 1 : -1) * t * 1100;
            return (
              <g key={i} transform={`translate(${x} ${540 + (rnd(i) - 0.5) * 200 * t}) scale(${s})`} opacity={Math.min(1, t * 3) * (1 - t)}>
                <circle r={60} fill="#f4f1ea" {...O} />
                <path d={`M 0 0 V -44`} stroke={INK} strokeWidth={8} transform={`rotate(${f * 12 + i * 40})`} strokeLinecap="round" />
                <path d={`M 0 0 V -30`} stroke={RED} strokeWidth={8} transform={`rotate(${-f * 4})`} strokeLinecap="round" />
              </g>
            );
          })}
          <Kid x={960} y={1040} s={0.8} age="kid" outfit="sunshine" pose={slow ? "stand" : "walk"} expr={slow ? "soft" : "surprised"} look={[0, 0]} />
          <Txt text="IT WASN'T A DREAM" x={960} y={170} at={4} out={c("scared") - 4} size={96} color="#fff" />
          <Txt text="RUN?  NO HELP." x={960} y={170} at={c("runAgain") + 4} out={c("runAgain") + 70} size={90} color={RED} />
          <Txt text="WAKE UP?  NO HELP." x={960} y={170} at={c("runAgain") + 80} out={c("getOn") - 4} size={90} color={RED} />
          <Txt text="...JUST GET ON WITH IT." x={960} y={170} at={c("getOn") + 2} size={84} color={YEL} />
        </svg>
      </SceneIn>
      <Grade vig={0.7} />
      <Sfx name="heartbeat" at={c("scared")} vol={0.4} />
      {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((t) => (
        <Sfx key={t} name="footstep" at={c("runAgain") + t} vol={0.25} />
      ))}
    </AbsoluteFill>
  );
};

/** Adult's 2026 bedroom: string lights, Christmas tree, Biscuit. */
const Room2026: React.FC<{ children?: React.ReactNode; f: number }> = ({ children, f }) => (
  <g>
    <Bedroom night={0} sun={0.25 + 0.01 * Math.sin(f / 30)} lamp={false} wall="#5a6f96" desk />
    <StringLights y={40} />
    <XmasTree x={150} y={830} s={0.95} />
    {children}
  </g>
);

/** 48 — You wake up. 2026. Your own bed. Tomorrow is Christmas. */
export const S48Wake: React.FC = () => {
  const { f, c } = useScene8("wake");
  const up = kf(f, [[0, 0], [14, 1]], BACK);
  const cal = ramp(f, c("xmas") - 6, c("xmas") + 10, OUT);
  return (
    <AbsoluteFill>
      <Flash at={[0]} d={14} />
      <Cam keys={[[0, 1.4, 1300, 420], [c("ownBed"), 1.0, 960, 540]]} shakeAt={[2]} shakeAmp={16}>
        <Room2026 f={f}>
          <g transform={`translate(1220 ${690 - up * 30}) rotate(${(1 - up) * -70} 0 -100)`}>
            <Kid x={0} y={0} s={0.72} age="adult" pose="sit" expr={f > c("ownBed") ? "soft" : "surprised"} leftHand={[-160, -360]} rightHand={[160, -360]} />
          </g>
          <path d="M 980 680 H 1840 Q 1860 680 1860 700 V 760 H 980 Z" fill="#4f7fbf" {...O} />
        </Room2026>
      </Cam>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <Txt text="2026" x={560} y={240} at={c("wake") + 40} out={c("xmas") - 6} size={180} color={YEL} />
        <g opacity={cal}>
          <FlipCal x={560} y={420} s={0.6 * (0.7 + 0.3 * cal)} month="DEC" day="24" year="2026" red />
        </g>
      </svg>
      <Grade vig={0.5} warm={0.3} />
      <Sfx name="reverse-suck" at={0} vol={0.4} />
      <Sfx name="ep08/breath-wake" at={2} vol={0.45} />
      <Sfx name="jingle" at={c("xmas")} vol={0.2} />
    </AbsoluteFill>
  );
};

/** 49 — Object: mirror chip bottom RIGHT ✓. Biscuit snoring: left ear up, right ear down ✓. */
export const S49Ok: React.FC = () => {
  const { f, c } = useScene8("mirrorOk");
  const dogCard = ramp(f, c("biscuitOk") - 4, c("biscuitOk") + 10, OUT);
  return (
    <AbsoluteFill>
      <SceneIn d={6}>
        <AbsoluteFill style={{ background: "linear-gradient(90deg, #2f8f6f 0%, #2a6f5a 100%)" }} />
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <CompareCard x={500} y={560} w={720} h={740} label="YOUR MIRROR" color="#2f8f6f" p={ramp(f, 2, 14, OUT)}>
            <rect x={-280} y={-200} width={560} height={420} rx={14} fill="#bcd6e0" {...O} />
            <path d="M -280 -200 L 0 -200 L -280 60 Z" fill="#fff" opacity={0.18} />
            <Chip x={262} y={202} s={1.8} ring={ramp(f, 14, 40)} />
            <text x={0} y={300} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={44} fill={INK}>
              BOTTOM RIGHT
            </text>
          </CompareCard>
          <Mark x={780} y={270} ok p={ramp(f, 30, 40)} />
          <CompareCard x={1420} y={560} w={720} h={740} label="BISCUIT" color="#2f8f6f" p={dogCard}>
            <Dog x={0} y={330} s={1.25} asleep expr="neutral" headDown={0.4} />
            <Zzz x={120} y={-120} s={1} />
          </CompareCard>
          <Mark x={1700} y={270} ok p={ramp(f, c("biscuitOk") + 30, c("biscuitOk") + 40)} />
          <Txt text="LEFT UP. RIGHT DOWN." x={1420} y={1000} at={c("biscuitOk") + 40} size={56} color="#fff" />
        </svg>
      </SceneIn>
      <Grade vig={0.45} warm={0.2} />
      <Sfx name="ding" at={30} vol={0.3} />
      <Sfx name="ep08/snore" at={c("biscuitOk")} vol={0.4} dur={110} />
      <Sfx name="ding" at={c("biscuitOk") + 30} vol={0.3} />
    </AbsoluteFill>
  );
};

/** 50 — It was all a dream. ...Or was it? */
export const S50OrWasIt: React.FC = () => {
  const { f, c } = useScene8("allDream");
  const push = ramp(f, c("orWasIt") - 2, c("orWasIt") + 30, EASE);
  return (
    <AbsoluteFill>
      <Glitch spans={[[c("orWasIt"), c("orWasIt") + 10]]}>
        <Cam keys={[[0, 1.1, 1100, 500], [c("orWasIt") - 2, 1.15, 1150, 480], [c("orWasIt") + 30, 2.3, 1220, 330]]}>
          <Room2026 f={f}>
            <Kid x={1220} y={690} s={0.72} age="adult" pose="sit" expr={push > 0.3 ? "curious" : "happy"} look={push > 0.3 ? [0.5, 0.6] : [0, 0]} leftHand={[-160, -300]} rightHand={[160, -300]} />
            <path d="M 980 680 H 1840 Q 1860 680 1860 700 V 760 H 980 Z" fill="#4f7fbf" {...O} />
          </Room2026>
        </Cam>
      </Glitch>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <Txt text="IT WAS ALL A DREAM." x={960} y={900} at={6} out={c("orWasIt") - 6} size={90} color="#fff" />
        <Txt text="...OR WAS IT?" x={960} y={900} at={c("orWasIt") + 2} size={140} color={ROCK_GLOW} />
      </svg>
      <AbsoluteFill style={{ background: "#120a24", opacity: push * 0.45 }} />
      <Grade vig={0.5 + push * 0.3} warm={0.3 * (1 - push)} />
      <Sfx name="sparkle" at={6} vol={0.2} />
      <Sfx name="low-boom" at={c("orWasIt")} vol={0.55} />
    </AbsoluteFill>
  );
};

/** 51 — POV: reach under the pillow for your phone... something black. Still warm. THE ROCK. */
export const S51Pillow: React.FC = () => {
  const { f, c } = useScene8("pillow");
  const reach = kf(f, [[0, 0], [40, 1]], EASE);
  const pull = kf(f, [[c("theRock") - 30, 0], [c("theRock") - 2, 1]], EASE);
  const glow = ramp(f, c("touches"), c("theRock"));
  return (
    <AbsoluteFill>
      <Cam keys={[[0, 1.0, 960, 560], [c("theRock"), 1.25, 960, 520]]} shakeAt={[c("theRock")]} shakeAmp={14} drift={0.8}>
        <rect x={-300} y={-300} width={2600} height={1700} fill="#4f7fbf" />
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={`M -300 ${-100 + i * 180} Q 960 ${-40 + i * 180} 2300 ${-100 + i * 180}`} stroke="rgba(255,255,255,0.12)" strokeWidth={30} fill="none" />
        ))}
        {/* purple light leaking from under the pillow */}
        <ellipse cx={960} cy={700} rx={500} ry={120} fill={ROCK_GLOW} opacity={0.4 * glow * (0.8 + 0.2 * Math.sin(f / 5))} />
        {pull > 0 && <Rock x={960} y={interpolate(pull, [0, 1], [700, 470])} s={1.8} glow={glow} />}
        <Pillow x={960} y={680} s={1.4} lift={reach * 0.6 + pull * 0.6} />
      </Cam>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <g transform={`translate(0 ${pull * -230})`}>
          <PovArm kind="adult" side={1} hand={[interpolate(reach, [0, 1], [1500, 1040]), interpolate(reach, [0, 1], [1200, 700])]} grip={pull > 0 ? 0.5 : 0} rot={-20} />
        </g>
        <Txt text="SOMETHING BLACK." x={960} y={170} at={c("touches") + 30} out={c("theRock") - 6} size={90} color="#fff" />
        <Txt text="STILL WARM." x={960} y={290} at={c("touches") + 70} out={c("theRock") - 6} size={90} color={RED} />
        <Txt text="THE ROCK." x={960} y={180} at={c("theRock") + 2} size={170} color={ROCK_GLOW} />
      </svg>
      <Flash at={[c("theRock")]} d={12} color="#d9b8ff" />
      <Grade vig={0.65} />
      <Sfx name="ep08/cloth" at={6} vol={0.4} />
      <Sfx name="tension-riser" at={c("touches")} vol={0.4} />
      <Sfx name="ep08/rock-hum" at={c("touches") + 20} vol={0.35} dur={c("theRock") - c("touches")} />
      <Sfx name="smash-hit" at={c("theRock")} vol={0.55} />
      <Sfx name="sub-drop" at={c("theRock")} vol={0.55} />
    </AbsoluteFill>
  );
};

/** 52 — Outro: what's the first thing you'd do? Comment. Check out the Shorts. */
export const S52Outro: React.FC = () => {
  const { f, c } = useScene8("outro");
  return (
    <AbsoluteFill>
      <SceneIn d={10} from="fade">
        <AbsoluteFill style={{ background: "linear-gradient(90deg, #ff9f43 0%, #ff9f43 50%, #1d2a5a 50%, #0b1030 100%)" }} />
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
          <Txt text="2019" x={480} y={170} at={4} size={120} color="#fff" />
          <Txt text="2026" x={1440} y={170} at={10} size={120} color={YEL} />
          <Kid x={480} y={1020} s={0.85} age="kid" outfit="sunshine" expr="happy" />
          <Kid x={1440} y={1020} s={0.8} age="adult" expr="curious" look={[-0.8, 0]} />
          <Rock x={960} y={600} s={1.2} glow={1} />
          <Txt text={"WHAT WOULD YOU\nDO FIRST?"} x={960} y={380} at={c("firstThing")} size={84} color="#fff" />
          <g opacity={ramp(f, c("shorts"), c("shorts") + 10)}>
            <rect x={660} y={820} width={600} height={120} rx={60} fill={RED} {...O} strokeWidth={8} />
            <text x={960} y={898} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={56} fill="#fff">
              ▶ WATCH THE SHORTS
            </text>
          </g>
        </svg>
      </SceneIn>
      <Grade vig={0.4} />
      <Sfx name="shimmer" at={4} vol={0.3} />
      <Sfx name="text-pop" at={c("firstThing")} vol={0.3} />
      <Sfx name="ding" at={c("shorts")} vol={0.3} />
    </AbsoluteFill>
  );
};

export { CYAN };

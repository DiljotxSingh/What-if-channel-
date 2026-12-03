import { AbsoluteFill } from "remotion";
import { Dog } from "../demo/Dog";
import { Kid } from "../demo/Kid";
import { Gerald, Person, TeaCup } from "../characters/Person";
import { BigText, Bubble, Glow, Heart, INK, Stage, Vignette, YELLOW, inOut, lerp, pop } from "../full/kit";
import { Globe, PhoneProp, StarSky } from "../full/props";
import { Card, Cross, Outdoors, Room, Sfx } from "../full/scene-kit";
import { useScene2 } from "./kit2";
import { Anchor, BigPhone, CableShip, CatTeaCozy, IndexCard, MarketShelf, MorseKey, SeabedCables, Spinner, Truck } from "./props2";

// EPISODE 2 — ACT B: the long quiet, Rosa and Gerald, the message, the phone, the choice.

/** Rosa's flat: warm wallpaper, lamp, armchair, shelf of batteries. */
const RosaRoom: React.FC<{ night?: boolean }> = ({ night = false }) => (
  <g>
    <Room wall={night ? "#3a2f4a" : "#e8b98a"} floor={night ? "#3a2a2a" : "#8a5a3a"} wainscot={night ? "#2e253c" : "#d9a674"} />
    {Array.from({ length: 22 }).map((_, i) => (
      <circle key={i} cx={-100 + (i % 11) * 220} cy={120 + Math.floor(i / 11) * 220} r={18} fill={night ? "#4a3d5e" : "#f2cfa4"} />
    ))}
    <Glow id={night ? "rr-n" : "rr-d"} x={300} y={300} r={520} color="#ffd27a" opacity={night ? 0.25 : 0.5} />
    <rect x={1460} y={200} width={360} height={30} fill="#6b4226" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 6 }).map((_, i) => (
      <g key={i} transform={`translate(${1490 + i * 55} 200)`}>
        <rect x={-18} y={-70} width={36} height={70} rx={6} fill={i % 2 ? "#2b2d36" : "#c9a24a"} stroke={INK} strokeWidth={4} />
        <rect x={-18} y={-70} width={36} height={18} rx={6} fill="#e5533d" stroke={INK} strokeWidth={3} />
      </g>
    ))}
  </g>
);

const Table: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 700 }) => (
  <g>
    <rect x={x - w / 2} y={y} width={w} height={30} rx={8} fill="#a0683f" stroke={INK} strokeWidth={6} />
    <path d={`M ${x - w / 2 + 40} ${y + 30} V ${y + 240} M ${x + w / 2 - 40} ${y + 30} V ${y + 240}`} stroke={INK} strokeWidth={16} />
  </g>
);

export const E13Market = () => {
  const { f, c } = useScene2("day2");
  const stock = lerp(f, [c("byLunch"), c("kale")], [1, 0], (t) => t);
  const trucks = f >= c("trucks") && f < c("byLunch");
  return (
    <AbsoluteFill style={{ backgroundColor: "#e9eef3" }}>
      {!trucks ? (
        <Stage s={f >= c("kale") ? lerp(f, [c("kale"), c("kale") + 25], [1, 1.6], inOut) : 1} cx={960} cy={f >= c("kale") ? 600 : 540}>
          <Room wall="#f4f6f8" floor="#cfd6dd" floorY={900} />
          <MarketShelf x={960} y={880} s={1.15} stock={stock} kale={f >= c("byLunch") + 10} />
          {f < c("kale") && <Kid x={1650} y={1060} s={0.85} expr={f >= c("byLunch") ? "surprised" : "curious"} look={[-1, -0.3]} turn={-0.4} />}
        </Stage>
      ) : (
        <Stage>
          <Outdoors top="#7fc4ec" bottom="#d9f1ff" ground="#6d7883" groundY={760} />
          {[-200, 200, 600, 1000, 1400, 1800].map((x) => (
            <rect key={x} x={x} y={900} width={150} height={16} fill="#f4f1ea" />
          ))}
          <Truck x={960 + Math.sin(f / 14) * 30} y={960} s={1.1} confused />
          <g transform="translate(1600 520)">
            <rect x={-10} y={0} width={20} height={300} fill="#5a6370" />
            <path d="M -150 -60 H 150 L 180 -30 L 150 0 H -150 Z" fill="#2a7f7a" stroke={INK} strokeWidth={5} />
            <text x={0} y={-18} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={34} fill="#fff">
              ??? →
            </text>
          </g>
        </Stage>
      )}
      <Vignette strength={0.2} />
      <BigText text="DAY 2" x={300} y={160} appear={2} exit={c("shelves")} size={140} rot={-4} />
      <BigText text="ORDERS: OFFLINE" x={960} y={160} appear={c("shelves") + 60} exit={c("trucks")} size={100} color="#ff6b6b" />
      <BigText text="BREAD. WATER. BATTERIES." x={960} y={160} appear={c("byLunch") + 30} exit={c("kale")} size={90} />
      <BigText text="…KALE SURVIVES." x={960} y={160} appear={c("kale") + 10} size={120} color={YELLOW} rot={-3} />
      <Sfx name="engine-rev" at={c("trucks")} vol={0.4} />
      <Sfx name="whoosh" at={c("byLunch")} vol={0.4} />
      <Sfx name="empty-tick" at={c("kale") + 10} vol={0.6} />
    </AbsoluteFill>
  );
};

export const E14Cables = () => {
  const { f, c } = useScene2("day3");
  const phase = f < c("cablesBottom") ? 0 : f < c("ships") ? 1 : 2;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a2240" }}>
      {phase === 0 && (
        <Stage>
          <Room wall="#3d5c6e" floor="#6d4a30" />
          <g transform="translate(960 700)">
            <rect x={-220} y={-160} width={440} height={200} rx={30} fill="#7a4a2a" stroke={INK} strokeWidth={6} />
            <rect x={-180} y={-130} width={200} height={90} rx={10} fill="#ffe2a6" stroke={INK} strokeWidth={5} />
            <circle cx={120} cy={-85} r={44} fill="#2b2d36" stroke={INK} strokeWidth={5} />
          </g>
          {[0, 1, 2].map((i) => {
            const t = ((f * 1.2 + i * 18) % 54) / 54;
            return <path key={i} d={`M ${1200 + t * 40} ${560 - t * 100} q 30 -20 0 -40`} stroke={YELLOW} strokeWidth={6} fill="none" opacity={1 - t} />;
          })}
          <Kid x={500} y={1060} s={0.9} pose="sit" expr="curious" look={[1, -0.2]} turn={0.4} />
          <Dog x={1450} y={1060} s={0.8} expr="neutral" wag={0.5} look={[-1, -0.2]} />
        </Stage>
      )}
      {phase === 1 && (
        <Stage s={f >= c("anchor") ? lerp(f, [c("anchor"), c("anchor") + 20], [1, 1.25], inOut) : 1} cx={960} cy={f >= c("anchor") ? 760 : 540}>
          <SeabedCables broken={f >= c("anchor") + 20 && f < c("anotherRoute") ? 1 : -1} />
          {f >= c("anchor") && <Anchor x={lerp(f, [c("anchor"), c("anchor") + 30], [1200, 980], inOut)} y={lerp(f, [c("anchor"), c("anchor") + 20], [500, 880], inOut)} s={0.9} />}
          {f >= c("hose") && f < c("breaks") && (
            <g transform={`translate(1450 560) scale(${pop(f, c("hose"))})`}>
              <circle r={150} fill="#fff8ea" stroke={INK} strokeWidth={8} />
              <circle r={70} fill="#2b2d36" stroke={INK} strokeWidth={6} />
              {[0, 1, 2, 3, 4, 5].map((k) => (
                <circle key={k} cx={Math.cos(k) * 30} cy={Math.sin(k) * 30} r={10} fill="#fff6c8" />
              ))}
              <circle r={110} fill="none" stroke="#c9a24a" strokeWidth={14} />
            </g>
          )}
        </Stage>
      )}
      {phase === 2 && (
        <Stage s={lerp(f, [c("winter"), c("quiet")], [1, 1.15], inOut)}>
          <defs>
            <linearGradient id="e14sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={f >= c("winter") ? "#3a4a6a" : "#7fc4ec"} />
              <stop offset="100%" stopColor={f >= c("winter") ? "#9fb0c9" : "#d9f1ff"} />
            </linearGradient>
          </defs>
          <rect x={-300} y={-300} width={2520} height={1000} fill="url(#e14sky)" />
          <rect x={-300} y={640} width={2520} height={800} fill="#1f6fa8" stroke={INK} strokeWidth={5} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M -300 ${700 + i * 120} Q 200 ${680 + i * 120 + Math.sin(f / 10 + i) * 10} 700 ${700 + i * 120} T 1700 ${700 + i * 120} T 2700 ${700 + i * 120}`} stroke="#9fd6f0" strokeWidth={8} fill="none" />
          ))}
          <CableShip x={960} y={680} s={0.9} />
          {f >= c("winter") &&
            Array.from({ length: 50 }, (_, i) => (
              <circle key={i} cx={(i * 173) % 1920} cy={((i * 97 + (f - c("winter")) * 4) % 1200) - 100} r={6 + (i % 3) * 3} fill="#fff" />
            ))}
        </Stage>
      )}
      <Vignette strength={0.35} color="0,0,0" />
      <BigText text="DAY 3" x={300} y={160} appear={2} exit={c("cablesBottom")} size={140} rot={-4} />
      <BigText text="UNDERSEA CABLES" x={960} y={150} appear={c("cablesBottom")} exit={c("cables570")} size={110} color={YELLOW} />
      <BigText text="≈ 570 OF THEM" x={960} y={150} appear={c("cables570")} exit={c("hose")} size={120} />
      <BigText text="≈ GARDEN-HOSE THICK" x={760} y={150} appear={c("hose")} exit={c("breaks")} size={96} />
      <BigText text="3–4 BREAKS A WEEK" x={960} y={150} appear={c("breaks") + 20} exit={c("anotherRoute")} size={110} color={YELLOW} />
      <BigText text="REROUTED." x={960} y={150} appear={c("anotherRoute")} exit={c("ships")} size={120} />
      <BigText text="≈ 20 REPAIR SHIPS" x={960} y={150} appear={c("ships") + 20} exit={c("month")} size={110} color={YELLOW} />
      <BigText text="1 REPAIR > 1 MONTH" x={960} y={150} appear={c("month") + 10} exit={c("winter")} size={110} />
      <BigText text="A VERY LONG WINTER." x={960} y={150} appear={c("winter") + 50} size={110} color="#bfe4ff" />
      <Sfx name="static" at={4} vol={0.2} dur={40} />
      <Sfx name="ocean" at={c("cablesBottom")} vol={0.4} loop dur={Math.max(1, c("ships") - c("cablesBottom"))} />
      <Sfx name="low-boom" at={c("anchor") + 20} vol={0.6} />
      <Sfx name="ocean" at={c("ships")} vol={0.4} loop dur={Math.max(1, c("winter") - c("ships"))} />
      <Sfx name="city-wind" at={c("winter")} vol={0.5} />
    </AbsoluteFill>
  );
};

export const E15Quiet = () => {
  const { f, c } = useScene2("quiet");
  return (
    <AbsoluteFill style={{ backgroundColor: "#141a33" }}>
      <Stage s={lerp(f, [0, c("knock4b")], [1, 1.12], inOut)} cx={900} cy={560}>
        <Room wall="#1f2a4a" floor="#2a2030" />
        <Glow id="e15c" x={700} y={620} r={260} color="#ffb347" opacity={0.6 + 0.1 * Math.sin(f / 3)} />
        <rect x={680} y={600} width={40} height={90} rx={6} fill="#f4f1ea" stroke={INK} strokeWidth={4} />
        <path d={`M 700 600 q ${6 * Math.sin(f / 4)} -20 0 -36`} fill="#ffb347" stroke="#e5533d" strokeWidth={3} />
        <rect x={420} y={690} width={560} height={26} rx={6} fill="#6b4226" stroke={INK} strokeWidth={5} />
        <Kid x={1150} y={1040} s={1.0} pose="sit" expr={f >= c("noNumber") ? "sad" : "neutral"} look={[0.6, 0.8]} turn={0.2} rightHand={[160, -320]} holding={<PhoneProp x={170} y={-340} s={0.45} r={10} screen={f >= c("noNumber") ? <g fontFamily="Inter Display" fontWeight={800} textAnchor="middle"><text x={0} y={-60} fontSize={22} fill="#9fb7cf">Contacts</text><text x={0} y={0} fontSize={18} fill="#ff6b6b">offline</text><text x={0} y={40} fontSize={30} fill="#fff">MOM: ?</text></g> : undefined} />} />
        <Dog x={1500} y={1040} s={0.8} expr="sad" wag={0} look={[-1, 0]} />
      </Stage>
      <Vignette strength={0.55} color="0,0,0" />
      <BigText text="THE QUIET." x={960} y={160} appear={6} exit={c("noNumber")} size={130} />
      <BigText text="MOM'S NUMBER: ???" x={960} y={160} appear={c("mom") - 10} size={110} color={YELLOW} />
      <Sfx name="tick-tock" at={c("noNotif")} vol={0.35} />
      <Sfx name="empty-tick" at={c("mom")} vol={0.6} />
    </AbsoluteFill>
  );
};

export const E16Rosa = () => {
  const { f, c } = useScene2("knock4b");
  const open = f >= c("rosaNever");
  const inside = f >= c("rosaIntro") - 4;
  return (
    <AbsoluteFill style={{ backgroundColor: "#34536a" }}>
      {!inside ? (
        <Stage>
          <Room wall="#34536a" floor="#6d4a30" wainscot="#2c4a5f" floorY={880} />
          <rect x={720} y={150} width={500} height={730} fill="#e8b98a" />
          <g transform={`translate(730 0) scale(${open ? lerp(f, [c("rosaNever"), c("rosaNever") + 14], [1, 0.12], inOut) : 1} 1) translate(-730 0)`}>
            <rect x={730} y={160} width={480} height={720} fill="#9a6238" stroke={INK} strokeWidth={6} />
            <text x={970} y={260} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={70} fill="#f2c14e">
              4B
            </text>
            <circle cx={1160} cy={520} r={14} fill="#f2c14e" stroke={INK} strokeWidth={4} />
          </g>
          {open && <Person who="rosa" x={960} y={890} s={0.95} expr="soft" look={[-1, 0]} turn={-0.3} />}
          <path d="M 715 890 V 140 H 1225 V 890" fill="none" stroke="#5e3a22" strokeWidth={30} />
          <Kid x={420} y={1080} s={1.05} expr={open ? "surprised" : "sad"} look={[1, -0.1]} turn={0.5} rightHand={open ? undefined : [230 + Math.abs(Math.sin(f * 0.9)) * (f < 24 ? 40 : 0), -460]} />
          <Dog x={250} y={1080} s={0.7} expr="neutral" look={[1, -0.2]} wag={1} />
        </Stage>
      ) : (
        <Stage s={f >= c("traitor") ? lerp(f, [c("traitor"), c("traitor") + 20], [1, 1.3], inOut) : 1} cx={f >= c("traitor") ? 700 : 960} cy={f >= c("traitor") ? 760 : 540}>
          <RosaRoom />
          <Table x={1350} y={700} w={600} />
          <Gerald x={1350} y={700} s={0.9} on signal={0} />
          {f >= c("teaCozy") && <CatTeaCozy x={1120} y={700} s={pop(f, c("teaCozy")) * 0.65} />}
          <rect x={360} y={560} width={420} height={340} rx={60} fill="#9c4a5e" stroke={INK} strokeWidth={6} />
          <Person who="rosa" x={570} y={900} s={0.95} pose="sit" expr={f >= c("toasters") ? "happy" : "soft"} look={[1, 0]} turn={0.3} />
          {f >= c("traitor") && <Dog x={720} y={1000} s={0.75} expr="happy" wag={0} headDown={0.4} />}
          {f >= c("traitor") + 10 && <text x={820} y={720} fontFamily="Inter Display" fontWeight={900} fontSize={60} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">z z z</text>}
          <Kid x={1750} y={1080} s={0.85} expr={f >= c("traitor") ? "curious" : "happy"} look={[-1, 0]} turn={-0.4} />
        </Stage>
      )}
      <Vignette strength={0.35} />
      <BigText text="DAY 4: APT 4B" x={600} y={160} appear={2} exit={c("rosaNever")} size={110} rot={-3} />
      <BigText text="ROSA, 81" x={420} y={170} appear={c("rosaIntro")} exit={c("gerald")} size={130} color={YELLOW} rot={-3} />
      <BigText text="MEET GERALD." x={1350} y={170} appear={c("gerald") + 4} exit={c("traitor")} size={120} color={YELLOW} rot={3} />
      <BigText text="TRAITOR." x={1250} y={180} appear={c("traitor") + 20} size={150} rot={4} />
      <Sfx name="knock" at={4} vol={0.7} />
      <Sfx name="door-creak" at={c("rosaNever")} vol={0.6} />
      <Sfx name="text-pop" at={c("rosaIntro")} vol={0.5} />
      <Sfx name="sparkle" at={c("gerald") + 4} vol={0.45} />
      <Sfx name="text-pop" at={c("traitor") + 20} vol={0.5} />
    </AbsoluteFill>
  );
};

export const E17HamRadio = () => {
  const { f, c } = useScene2("operator");
  const storm = f >= c("y1859") && f < c("talk");
  return (
    <AbsoluteFill style={{ backgroundColor: "#e8b98a" }}>
      {!storm ? (
        <Stage s={lerp(f, [0, c("y1859")], [1, 1.1], inOut)} cx={1100} cy={560}>
          <RosaRoom />
          <Table x={1250} y={700} w={700} />
          <Gerald x={1350} y={700} s={1.0} on signal={f >= c("hamRadio") ? 1 : 0} />
          <Person who="rosa" x={850} y={1060} s={0.95} expr={f >= c("talk") ? "happy" : "soft"} look={[1, -0.2]} turn={0.4} rightHand={[230, -420]} />
          <path d="M 830 1060 m -120 -680 a 120 120 0 0 1 240 0" fill="none" stroke={INK} strokeWidth={16} />
          <circle cx={710} cy={428} r={30} fill="#2b2d36" stroke={INK} strokeWidth={5} />
          <circle cx={950} cy={428} r={30} fill="#2b2d36" stroke={INK} strokeWidth={5} />
        </Stage>
      ) : (
        <Stage>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#1b2350" />
          <Glow id="e17aur" x={960} y={200} r={900} color="#5fffb0" opacity={0.35 + 0.1 * Math.sin(f / 6)} />
          <path d={`M -100 260 Q 480 ${120 + Math.sin(f / 9) * 40} 960 220 T 2020 200`} stroke="#7fffc0" strokeWidth={60} fill="none" opacity={0.35} style={{ filter: "blur(10px)" }} />
          <rect x={-100} y={760} width={2200} height={400} fill="#2a2a20" />
          {[200, 800, 1400].map((px) => (
            <g key={px}>
              <path d={`M ${px} 760 V 420 M ${px - 60} 450 H ${px + 60}`} stroke="#5a3a22" strokeWidth={16} />
              {f >= c("sparks") && Math.floor(f / 3 + px) % 2 === 0 && [0, 1, 2, 3].map((k) => <path key={k} d={`M ${px + 60} 450 l ${Math.cos(k * 1.7 + f) * 40} ${Math.sin(k * 1.7 + f) * 40}`} stroke={YELLOW} strokeWidth={6} strokeLinecap="round" />)}
            </g>
          ))}
          <path d="M -100 450 Q 500 480 800 450 T 2100 450" stroke={INK} strokeWidth={5} fill="none" />
          <g transform="translate(1100 700)">
            <rect x={-300} y={-60} width={600} height={40} fill="#6b4226" stroke={INK} strokeWidth={6} />
            <MorseKey x={0} y={-60} s={0.9} down={Math.floor(f / 7) % 3 === 0} />
          </g>
        </Stage>
      )}
      <Vignette strength={0.35} />
      <BigText text="HAM RADIO" x={420} y={160} appear={c("hamRadio")} exit={c("noInternet")} size={120} color={YELLOW} rot={-3} />
      <BigText text="NO INTERNET NEEDED." x={760} y={160} appear={c("noInternet")} exit={c("y1859")} size={96} />
      <BigText text="1859" x={960} y={170} appear={c("y1859") + 4} exit={c("unplugged")} size={180} color={YELLOW} />
      <BigText text="POWERED BY THE STORM." x={960} y={170} appear={c("unplugged") + 40} exit={c("talk")} size={96} color="#7fffc0" />
      <BigText text="PEOPLE FIND A WAY." x={960} y={170} appear={c("talk") + 6} size={110} color={YELLOW} />
      <Sfx name="static" at={c("hamRadio")} vol={0.25} dur={45} />
      <Sfx name="riser" at={c("y1859") - 10} vol={0.35} />
      <Sfx name="flicker" at={c("sparks")} vol={0.5} />
      <Sfx name="flicker" at={c("sparks") + 30} vol={0.5} />
      <Sfx name="sparkle" at={c("talk") + 6} vol={0.4} />
    </AbsoluteFill>
  );
};

export const E18Lessons = () => {
  const { f, c } = useScene2("everyNight");
  const down = Math.floor(f / 6) % 4 === 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#3a2f4a" }}>
      <Stage>
        <RosaRoom night />
        <Table x={960} y={700} w={900} />
        <Gerald x={1250} y={700} s={0.85} on />
        <MorseKey x={860} y={700} s={0.9} down={down} />
        <TeaCup x={620} y={700} s={0.8} />
        <Person who="rosa" x={1600} y={1060} s={0.9} expr={f >= c("terrible") ? "happy" : "soft"} look={[-1, 0.3]} turn={-0.4} />
        <Kid x={500} y={1060} s={0.95} expr={f >= c("terrible") ? "sad" : "curious"} look={[1, 0.6]} turn={0.4} rightHand={[360, -380 + (down ? 8 : 0)]} />
        {f >= c("snores") && (
          <g>
            <Dog x={1150} y={1060} s={0.7} expr="happy" wag={0} headDown={0.5} />
            <text x={1260} y={840 - (f % 30)} fontFamily="Inter Display" fontWeight={900} fontSize={54} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={1 - (f % 30) / 30}>
              · — · —
            </text>
          </g>
        )}
      </Stage>
      <Vignette strength={0.45} />
      <BigText text="· — · · — —" x={960} y={170} appear={c("morseLesson")} exit={c("terrible")} size={110} color={YELLOW} />
      <BigText text="TERRIBLE AT IT." x={960} y={170} appear={c("terrible") + 4} exit={c("noPhoneCheck")} size={110} />
      <BigText text="PHONE CHECKS: 0" x={960} y={170} appear={c("noPhoneCheck") + 20} size={110} color={YELLOW} />
      {Array.from({ length: 8 }).map((_, i) => (
        <Sfx key={i} name="radio-click" at={c("morseLesson") + i * 7} vol={0.35} />
      ))}
      <Sfx name="empty-tick" at={c("terrible") + 4} vol={0.5} />
    </AbsoluteFill>
  );
};

export const E19Line = () => {
  const { f, c } = useScene2("day6");
  const linePart = f >= c("lineForms");
  const cheer = f >= c("cheer");
  const card = f >= c("indexCard") && f < c("cheer");
  return (
    <AbsoluteFill style={{ backgroundColor: "#34536a" }}>
      {!linePart ? (
        <Stage>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#1b2350" />
          <Globe x={960} y={620} r={360} spin={f / 300} night />
          {[[-0.5, -0.3], [0.4, -0.5], [0.6, 0.3], [-0.3, 0.5], [0.1, -0.1]].map(([dx, dy], i) => (
            <g key={i}>
              <path d={`M 960 620 L ${960 + dx * 330} ${620 + dy * 330}`} stroke={YELLOW} strokeWidth={4} strokeDasharray="12 10" strokeDashoffset={-f * 2} />
              <circle cx={960 + dx * 330} cy={620 + dy * 330} r={12} fill={YELLOW} style={{ filter: "drop-shadow(0 0 10px #ffd23f)" }} />
            </g>
          ))}
          <circle cx={960} cy={620} r={16} fill="#ff6b6b" stroke={INK} strokeWidth={4} />
        </Stage>
      ) : (
        <Stage s={card ? 1.15 : 1} cx={card ? 1300 : 960} cy={card ? 560 : 540}>
          <Room wall="#34536a" floor="#6d4a30" wainscot="#2c4a5f" floorY={900} />
          <rect x={1300} y={140} width={460} height={760} fill="#e8b98a" stroke={INK} strokeWidth={6} />
          <text x={1530} y={230} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={64} fill="#9a6238">
            4B
          </text>
          <Person who="rosa" x={1530} y={900} s={0.85} expr={cheer ? "happy" : "soft"} look={[-1, 0]} turn={-0.4} leftHand={card ? [-180, -420] : undefined} holding={card ? <IndexCard x={-230} y={-460} s={0.55} r={-6} text="I'm OK ♥ Mom" /> : undefined} />
          <Person who="nurse" x={1060} y={1060} s={0.85} expr={cheer ? "happy" : f >= c("nurse") ? "sad" : "neutral"} look={[1, 0]} turn={0.4} leftHand={cheer ? [-200, -640] : undefined} rightHand={cheer ? [200, -640] : undefined} />
          <Person who="traveller" x={760} y={1060} s={0.85} expr={cheer ? "happy" : f >= c("lisbon") ? "curious" : "neutral"} look={[1, 0]} turn={0.4} leftHand={cheer ? [-200, -640] : undefined} rightHand={cheer ? [200, -640] : undefined} />
          <Person who="girl" x={480} y={1060} s={0.85} expr={cheer ? "happy" : f >= c("girl") ? "sad" : "neutral"} look={[1, -0.3]} turn={0.4} leftHand={cheer ? [-200, -640] : undefined} rightHand={cheer ? [200, -640] : undefined} />
          <Person who="patel" x={220} y={1060} s={0.85} expr={cheer ? "happy" : "neutral"} look={[1, 0]} turn={0.4} />
          {cheer && [600, 1000, 1400].map((hx, i) => <Heart key={hx} x={hx} y={500} start={c("cheer") + 4 + i * 6} />)}
        </Stage>
      )}
      <Vignette strength={0.3} />
      <BigText text="DAY 6" x={300} y={160} appear={2} exit={c("lineForms")} size={140} rot={-4} />
      <BigText text="ROSA = THE INTERNET NOW." x={1100} y={160} appear={c("day6") + 40} exit={c("lineForms")} size={90} color={YELLOW} />
      <BigText text="THE LINE AT 4B" x={700} y={160} appear={c("lineForms") + 6} exit={c("indexCard")} size={110} />
      <BigText text="ANSWER RECEIVED!" x={700} y={160} appear={c("cheer") + 4} exit={c("twentyMin")} size={110} color={YELLOW} rot={-3} />
      <BigText text="1 SECOND → 20 MINUTES" x={800} y={160} appear={c("twentyMin") + 20} exit={c("meansMore")} size={96} />
      <BigText text="…IT MEANS MORE." x={800} y={160} appear={c("meansMore")} size={110} color={YELLOW} />
      {Array.from({ length: 6 }).map((_, i) => (
        <Sfx key={i} name="radio-click" at={c("indexCard") + 20 + i * 8} vol={0.35} />
      ))}
      <Sfx name="sparkle" at={c("cheer") + 4} vol={0.5} />
    </AbsoluteFill>
  );
};

/** Paper with the decoded Morse lines appearing letter by letter. */
const MorsePaper: React.FC<{ lines: [string, number][] }> = ({ lines }) => {
  const { f } = useScene2("day9");
  return (
    <g transform="translate(960 560) rotate(-2)">
      <rect x={-560} y={-300} width={1120} height={600} rx={10} fill="#fffdf4" stroke={INK} strokeWidth={8} />
      {[-200, -100, 0, 100, 200].map((ly) => (
        <path key={ly} d={`M -520 ${ly + 30} H 520`} stroke="#9fc7ef" strokeWidth={3} />
      ))}
      {lines.map(([text, at], i) => {
        const n = Math.max(0, Math.min(text.length, Math.floor((f - at) * 0.9)));
        return (
          <text key={i} x={-500} y={-150 + i * 140} fontFamily="JetBrains Mono" fontWeight={800} fontSize={66} fill={i === 2 ? "#c9302c" : "#1f2a5a"}>
            {text.slice(0, n)}
          </text>
        );
      })}
    </g>
  );
};

export const E20Message = () => {
  const { f, c } = useScene2("day9");
  const paper = f >= c("msg1") - 4 && f < c("onPurpose");
  const after = f >= c("onPurpose");
  const spill = f >= c("teaSpill") && f < c("teaSpill") + 30;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0d0b18" }}>
      {!paper && !after && (
        <Stage s={lerp(f, [0, c("teaSpill")], [1, 1.2], inOut)} cx={1200} cy={600}>
          <RosaRoom night />
          <rect x={-300} y={-300} width={2600} height={1500} fill="#000" opacity={0.5} />
          <Table x={1250} y={700} w={700} />
          <Gerald x={1300} y={700} s={1.0} on signal={f >= c("crackles") ? 1 : 0} />
          <TeaCup x={950} y={700} s={0.8} />
          {spill && <path d={`M 990 640 q 60 -40 120 ${-20 + (f - c("teaSpill")) * 2}`} stroke="#b5713a" strokeWidth={14} fill="none" strokeLinecap="round" />}
          <Person who="rosa" x={800} y={1060 - (f >= c("teaSpill") ? 20 : 0)} s={0.95} expr={f >= c("teaSpill") ? "surprised" : "neutral"} look={[1, -0.2]} turn={0.4} />
          <Kid x={1750} y={1080} s={0.85} expr={f >= c("crackles") ? "surprised" : "soft"} look={[-1, 0]} turn={-0.4} />
          {f >= c("rhythm") && f < c("teaSpill") && (
            <text x={1500} y={300} fontFamily="Inter Display" fontWeight={900} fontSize={120} fill={YELLOW} stroke={INK} strokeWidth={12} paintOrder="stroke">
              {"·  —  ·".slice(0, Math.min(7, Math.floor((f - c("rhythm")) / 10) * 3 + 1))}
            </text>
          )}
        </Stage>
      )}
      {paper && (
        <Stage s={lerp(f, [c("msg1") - 4, c("onPurpose")], [1, 1.08], (t) => t)}>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#1a1410" />
          <Glow id="e20p" x={960} y={560} r={800} color="#ffcf7a" opacity={0.25} />
          <MorsePaper lines={[["IT WAS NOT AN ACCIDENT.", c("msg1")], ["IT WAS SWITCHED OFF.", c("msg2")], ["DO NOT TURN IT BACK ON.", c("msg3")]]} />
          
        </Stage>
      )}
      {after && (
        <Stage s={lerp(f, [c("onPurpose"), c("reply")], [1, 1.3], inOut)}>
          <StarSky twinkle={false} />
          <Globe x={960} y={600} r={380} spin={f / 500} night />
          <g transform="translate(960 600)">
            <rect x={-60} y={-40} width={120} height={80} rx={14} fill="#2b2d36" stroke={INK} strokeWidth={6} />
            <circle cx={0} cy={0} r={24} fill="#ff4f4f" stroke={INK} strokeWidth={5} style={{ filter: "drop-shadow(0 0 16px #ff4f4f)" }} />
          </g>
        </Stage>
      )}
      <Vignette strength={0.55} color="0,0,0" />
      <BigText text="DAY 9 · 2:00 AM" x={500} y={160} appear={2} exit={c("crackles")} size={110} rot={-3} />
      <BigText text="MORSE." x={1300} y={180} appear={c("morse")} exit={c("teaSpill")} size={150} color={YELLOW} rot={4} />
      <BigText text="SWITCHED OFF. ON PURPOSE." x={960} y={160} appear={c("onPurpose") + 6} exit={c("why")} size={96} color="#ff6b6b" />
      <BigText text="WHY?" x={960} y={950} appear={c("why")} size={190} color={YELLOW} />
      <Sfx name="static" at={c("crackles")} vol={0.4} dur={30} />
      {Array.from({ length: 3 }).map((_, i) => (
        <Sfx key={i} name="radio-click" at={c("rhythm") + 10 + i * 12} vol={0.6} />
      ))}
      <Sfx name="mug-clink" at={c("teaSpill")} vol={0.5} />
      <Sfx name="riser" at={c("msg1") - 30} vol={0.35} />
      <Sfx name="low-boom" at={c("msg2")} vol={0.5} />
      <Sfx name="low-boom" at={c("msg3")} vol={0.8} />
    </AbsoluteFill>
  );
};

export const E21Static = () => {
  const { f, c } = useScene2("reply");
  const theories = f >= c("hacker") && f < c("noSleep");
  const street = f >= c("noSleep");
  return (
    <AbsoluteFill style={{ backgroundColor: "#0d0b18" }}>
      {!theories && !street && (
        <Stage>
          <RosaRoom night />
          <rect x={-300} y={-300} width={2600} height={1500} fill="#000" opacity={0.45} />
          <Table x={1000} y={700} w={800} />
          <Gerald x={1250} y={700} s={0.9} on signal={0} />
          <MorseKey x={850} y={700} s={0.9} down={Math.floor(f / 6) % 3 === 0} />
          <Person who="rosa" x={600} y={1060} s={0.95} expr="sad" look={[1, 0.3]} turn={0.4} rightHand={[260, -390]} />
          {f >= c("static") &&
            Array.from({ length: 5 }).map((_, i) => (
              <path key={i} d={`M ${1420} ${300 + i * 30} l 20 -10 l 20 20 l 20 -20 l 20 20 l 20 -20 l 20 20`} stroke="#fff" strokeWidth={4} fill="none" opacity={(f + i) % 3 === 0 ? 0.2 : 0.9} />
            ))}
        </Stage>
      )}
      {theories && (
        <Stage>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#141a33" />
          {[
            ["A HACKER?", 480, c("hacker")],
            ["A GOVERNMENT?", 960, c("hacker") + 30],
            ["SOMEONE WHO KNEW?", 1440, c("hacker") + 60],
          ].map(([label, x, at]) => (
            <Card key={label as string} x={x as number} y={560} w={420} h={480} label={label as string} p={pop(f, at as number)}>
              <circle cx={0} cy={-70} r={70} fill="#2b2d36" stroke={INK} strokeWidth={6} />
              <path d="M -110 90 Q -110 -10 0 -10 Q 110 -10 110 90 Z" fill="#2b2d36" stroke={INK} strokeWidth={6} />
              <text x={0} y={-50} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={80} fill={YELLOW}>
                ?
              </text>
            </Card>
          ))}
        </Stage>
      )}
      {street && (
        <Stage>
          <Outdoors top="#070b1f" bottom="#1b2350" ground="#0b0f1f" groundY={860} />
          <g transform="translate(-200 0) scale(1.2 1)">
            {[
              [0, 300, 180], [170, 420, 150], [310, 340, 200], [500, 500, 160], [650, 380, 220], [860, 560, 170], [1020, 340, 190], [1200, 460, 210], [1400, 390, 160], [1550, 520, 190], [1730, 360, 200],
            ].map(([bx, bh, bw], i) => (
              <g key={i}>
                <rect x={bx} y={860 - bh} width={bw} height={bh} fill="#1e2550" stroke={INK} strokeWidth={4} />
                {Array.from({ length: Math.floor(bh / 80) }).map((_, r) =>
                  [0, 1, 2].map((cc) => ((i + r + cc) % 2 === 0 ? <rect key={`${r}-${cc}`} x={bx + 22 + cc * (bw / 3.3)} y={860 - bh + 30 + r * 80} width={24} height={34} fill="#ffb347" opacity={0.6 + 0.3 * Math.sin(f / 5 + i + r)} /> : null)),
                )}
              </g>
            ))}
          </g>
        </Stage>
      )}
      <Vignette strength={0.5} color="0,0,0" />
      <BigText text="WHO ARE YOU?" x={960} y={160} appear={4} exit={c("static")} size={120} color={YELLOW} />
      <BigText text="…STATIC." x={960} y={160} appear={c("static")} exit={c("hacker")} size={130} />
      <BigText text="NOBODY SLEEPS." x={960} y={160} appear={c("noSleep") + 10} size={120} color={YELLOW} />
      {Array.from({ length: 6 }).map((_, i) => (
        <Sfx key={i} name="radio-click" at={6 + i * 6} vol={0.45} />
      ))}
      <Sfx name="static" at={c("static")} vol={0.5} dur={Math.max(1, c("hacker") - c("static"))} />
      <Sfx name="text-pop" at={c("hacker")} />
      <Sfx name="text-pop" at={c("hacker") + 30} />
      <Sfx name="text-pop" at={c("hacker") + 60} />
    </AbsoluteFill>
  );
};

export const E22Buzz = () => {
  const { f, c } = useScene2("walkHome");
  const close = f >= c("oneBar") - 4 && f < c("window2");
  const outside = f >= c("window2") && f < c("knows");
  const ominous = f >= c("knows");
  const shake = f >= c("buzz") && f < c("buzz") + 24 ? Math.sin(f * 3) * 6 : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#2a2f5a" }}>
      {!close && !outside && !ominous && (
        <Stage s={f >= c("buzz") ? 1.25 : 1} cx={f >= c("buzz") ? 820 : 960} cy={f >= c("buzz") ? 560 : 540}>
          <Room wall="#3a4a7a" floor="#4a3a3a" wainscot="#2e3a62" floorY={900} />
          <Glow id="e22dawn" x={1700} y={200} r={600} color="#ffb07a" opacity={0.4} />
          <Kid
            x={f < c("inPocket") ? lerp(f, [0, c("inPocket")], [200, 820], (t) => t) : 820}
            y={1060}
            s={1.0}
            pose={f < c("inPocket") ? "walk" : "stand"}
            expr={f >= c("buzz") ? "surprised" : "sad"}
            look={f >= c("freeze") ? [0.3, 0.8] : [1, 0]}
            turn={0.4}
            rightHand={f >= c("freeze") ? [150, -380] : undefined}
            holding={f >= c("freeze") ? <PhoneProp x={170 + shake} y={-400} s={0.42} r={10} screen={<rect x={-60} y={-110} width={120} height={60} rx={10} fill="#fff" opacity={0.9} />} /> : undefined}
          />
          <Dog x={1150} y={1060} s={0.8} expr={f >= c("freeze") ? "excited" : "sad"} wag={0} look={[-1, -0.4]} />
          {f >= c("buzz") && f < c("buzz") + 24 && (
            <g stroke={INK} strokeWidth={6} strokeLinecap="round">
              <path d="M 1000 560 l 30 -10 M 1000 600 l 36 0 M 1000 640 l 30 10" />
            </g>
          )}
        </Stage>
      )}
      {close && (
        <Stage s={lerp(f, [c("oneBar") - 4, c("didYou") + 20], [1, 1.15], inOut)}>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#0b0d12" />
          <BigPhone x={960} y={560} s={1.45} dark>
            <text x={-130} y={-250} fontFamily="Inter Display" fontWeight={800} fontSize={20} fill="#fff">
              ▂ 1 bar
            </text>
            <text x={130} y={-250} textAnchor="end" fontFamily="Inter Display" fontWeight={800} fontSize={20} fill="#ff6b6b">
              6% ▭
            </text>
            <g transform={`scale(${pop(f, c("oneBar"))})`}>
              <rect x={-135} y={-200} width={270} height={150} rx={20} fill="#e9eef3" stroke={INK} strokeWidth={4} />
              <circle cx={-95} cy={-160} r={20} fill="#aeb7c2" />
              <text x={-65} y={-163} fontFamily="Inter Display" fontWeight={900} fontSize={18} fill={INK}>
                Unknown number
              </text>
              <text x={-115} y={-95} fontFamily="Inter Display" fontWeight={800} fontSize={30} fill={INK}>
                {f >= c("didYou") ? "Did you hear it?" : ""}
              </text>
            </g>
          </BigPhone>
        </Stage>
      )}
      {outside && (
        <Stage>
          <Outdoors top="#ff9a6a" bottom="#ffd9a0" ground="#8d969f" groundY={860} skyline="#c98a8a" />
          <Person who="patel" x={1150} y={1040} s={0.95} expr="sad" look={[0, 0.6]} rightHand={[120 + Math.sin(f * 1.2) * 30, -420]} holding={<PhoneProp x={130 + Math.sin(f * 1.2) * 30} y={-440} s={0.32} />} />
          {f >= c("justYours") && <Kid x={420} y={1080} s={1.0} expr="surprised" look={[1, -0.3]} turn={0.5} rightHand={[160, -420]} holding={<PhoneProp x={170} y={-440} s={0.4} screen={<circle cx={0} cy={0} r={40} fill="#4fd8ff" opacity={0.7} />} />} />}
          {f >= c("justYours") && <circle cx={420 + 170} cy={1080 - 440} r={70} fill="#4fd8ff" opacity={0.3} style={{ filter: "blur(10px)" }} />}
        </Stage>
      )}
      {ominous && (
        <Stage s={lerp(f, [c("knows"), c("choose")], [1, 1.3], inOut)}>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#05060c" />
          <Glow id="e22eye" x={960} y={540} r={500} color="#4fd8ff" opacity={0.2} />
          <ellipse cx={960} cy={540} rx={300} ry={130} fill="#0b0d12" stroke="#4fd8ff" strokeWidth={6} />
          <circle cx={960 + Math.sin(f / 20) * 40} cy={540} r={90} fill="#1b2b3a" stroke="#4fd8ff" strokeWidth={6} />
          <circle cx={960 + Math.sin(f / 20) * 40} cy={540} r={40} fill="#05060c" />
        </Stage>
      )}
      <Vignette strength={0.45} color="0,0,0" />
      <BigText text="BZZZT." x={1350} y={200} appear={c("buzz")} exit={c("oneBar") - 4} size={170} color={YELLOW} rot={-6} shake />
      <BigText text="JUST YOURS." x={960} y={160} appear={c("justYours")} exit={c("knows")} size={130} color={YELLOW} />
      <BigText text="SOMEONE KNOWS." x={960} y={950} appear={c("knows") + 10} size={120} color="#4fd8ff" />
      <Sfx name="footstep" at={6} vol={0.4} />
      <Sfx name="footstep" at={20} vol={0.4} />
      <Sfx name="footstep" at={34} vol={0.4} />
      <Sfx name="riser" at={c("inPocket")} vol={0.35} />
      <Sfx name="notify-pop" at={c("buzz")} vol={0.7} />
      <Sfx name="snooze-click" at={c("buzz") + 6} vol={0.6} />
      <Sfx name="snooze-click" at={c("buzz") + 12} vol={0.6} />
      <Sfx name="low-boom" at={c("didYou")} vol={0.7} />
      <Sfx name="low-boom" at={c("knows")} vol={0.6} />
    </AbsoluteFill>
  );
};

export const E23Choice = () => {
  const { f, c } = useScene2("choose");
  const aOn = f >= c("optA") && f < c("optB");
  const bOn = f >= c("optB") && f < c("cantBoth");
  const shake = f >= c("cantBoth") ? Math.sin(f * 1.6) * 3 : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#111" }}>
      <Stage>
        <defs>
          <clipPath id="e23a">
            <rect x={-100} y={-100} width={1060} height={1300} />
          </clipPath>
          <clipPath id="e23b">
            <rect x={960} y={-100} width={1100} height={1300} />
          </clipPath>
        </defs>
        <g clipPath="url(#e23a)" opacity={bOn ? 0.45 : 1} transform={`translate(${shake} 0)`}>
          <RosaRoom night />
          <Table x={480} y={700} w={700} />
          <Gerald x={560} y={700} s={0.9} on signal={1} />
          <Person who="rosa" x={220} y={1060} s={0.85} expr="soft" look={[1, -0.2]} turn={0.4} />
          <Kid x={800} y={1060} s={0.8} expr="soft" look={[-1, -0.2]} turn={-0.3} />
          <Dog x={900} y={1080} s={0.6} expr="neutral" wag={1} />
        </g>
        <g clipPath="url(#e23b)" opacity={aOn ? 0.45 : 1} transform={`translate(${-shake} 0)`}>
          <rect x={960} y={-100} width={1100} height={1300} fill="#05060c" />
          <Glow id="e23g" x={1440} y={560} r={500} color="#4fd8ff" opacity={0.3} />
          <BigPhone x={1440} y={580} s={1.05} r={6} dark>
            <rect x={-135} y={-200} width={270} height={150} rx={20} fill="#e9eef3" stroke={INK} strokeWidth={4} />
            <text x={0} y={-150} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={18} fill={INK}>
              Unknown number
            </text>
            <text x={0} y={-90} textAnchor="middle" fontFamily="Inter Display" fontWeight={800} fontSize={28} fill={INK}>
              Did you hear it?
            </text>
            <Spinner x={0} y={60} r={24} color="#4fd8ff" />
          </BigPhone>
        </g>
        <rect x={950} y={-100} width={20} height={1300} fill="#fff" stroke={INK} strokeWidth={4} />
      </Stage>
      <BigText text="A: KEEP IT OFF" x={480} y={170} appear={c("optA")} size={110} color={aOn ? YELLOW : "#fff"} rot={-3} />
      <BigText text="B: ANSWER IT" x={1440} y={170} appear={c("optB")} size={110} color={bOn ? YELLOW : "#fff"} rot={3} />
      <BigText text="CHOOSE." x={960} y={540} appear={4} exit={c("optA")} size={180} color={YELLOW} />
      <BigText text="YOU CAN'T DO BOTH." x={960} y={930} appear={c("cantBoth")} size={100} color="#ff6b6b" />
      <Sfx name="low-boom" at={4} vol={0.5} />
      <Sfx name="whoosh" at={c("optA")} vol={0.5} />
      <Sfx name="whoosh" at={c("optB")} vol={0.5} />
      <Sfx name="tick-tock" at={c("cantBoth")} vol={0.5} />
    </AbsoluteFill>
  );
};

export const E24Outro = () => {
  const { f, c } = useScene2("whatWould");
  const liked = f >= c("like") + 6;
  const subbed = f >= c("like") + 30;
  return (
    <AbsoluteFill style={{ backgroundColor: "#e8b98a" }}>
      <Stage>
        <RosaRoom />
        <rect x={500} y={560} width={920} height={300} rx={60} fill="#9c4a5e" stroke={INK} strokeWidth={6} />
        <rect x={500} y={480} width={920} height={140} rx={60} fill="#b0566c" stroke={INK} strokeWidth={6} />
        <Person who="rosa" x={720} y={960} s={0.9} pose="sit" expr="happy" look={[1, 0]} turn={0.3} />
        <Kid x={1180} y={960} s={0.9} pose="sit" expr="happy" look={[-1, 0]} turn={-0.3} />
        <Dog x={960} y={1060} s={0.75} expr="happy" wag={3} />
        <Gerald x={1650} y={900} s={0.6} on signal={0.6} />
        {f >= c("phoneNum") && f < c("like") && <Bubble x={1180} y={300} w={640} h={140} text="Mom's number is…?" start={c("phoneNum")} tail="left" size={46} />}
      </Stage>
      <BigText text="A OR B?" x={960} y={180} appear={2} exit={c("phoneNum")} size={190} color={YELLOW} rot={-3} />
      <BigText text="VOTE IN THE COMMENTS" x={960} y={360} appear={c("vote")} exit={c("phoneNum")} size={84} />
      <BigText text="PART 2 →" x={1550} y={560} appear={c("part2") + 4} exit={c("phoneNum")} size={110} color={YELLOW} rot={4} />
      {f >= c("like") && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 160, display: "flex", justifyContent: "center", gap: 40, scale: String(pop(f, c("like"))) }}>
          <div style={{ fontFamily: "Inter Display", fontWeight: 900, fontSize: 92, padding: "24px 60px", borderRadius: 60, border: `8px solid ${INK}`, background: liked ? "#3ea6ff" : "#fff", color: liked ? "#fff" : INK }}>👍 LIKE</div>
          <div style={{ fontFamily: "Inter Display", fontWeight: 900, fontSize: 92, padding: "24px 60px", borderRadius: 60, border: `8px solid ${INK}`, background: subbed ? "#555" : "#ff2d2d", color: "#fff" }}>{subbed ? "SUBSCRIBED ✓" : "SUBSCRIBE"}</div>
        </div>
      )}
      <Sfx name="text-pop" at={2} />
      <Sfx name="text-pop" at={c("vote")} />
      <Sfx name="sparkle" at={c("part2") + 4} vol={0.4} />
      <Sfx name="snooze-click" at={c("like") + 6} vol={0.7} />
      <Sfx name="snooze-click" at={c("like") + 30} vol={0.7} />
      <Sfx name="sparkle" at={c("like") + 31} vol={0.45} />
    </AbsoluteFill>
  );
};

export const _actBUnused = { Cross };

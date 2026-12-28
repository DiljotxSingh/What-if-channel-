import React from "react";
import { interpolate } from "remotion";
import { INK, Kid } from "../demo/Kid";
import { Person } from "../characters/Person";
import { Cam, EASE, OUT, kf } from "../ep05/motion";
import { Say } from "../ep05/kit5";
import { PovArm } from "../ep08/kit8";
import { Sfx } from "../full/scene-kit";
import { BRICK, Drop, GOLD, Label, PAPER, TEAL, Toon, drop } from "../style2/fastkit";
import { CUE, type CueName } from "./cues";
import {
  Battery,
  Bench,
  Briefcase,
  Kitchen85,
  Lemonade,
  Mansion,
  MotelRoom,
  Newspaper,
  Phone,
  Polaroid,
  ScrList,
  ScrMessage,
  ScrPhotos,
  ScrVoice,
  Shot,
  StatusBar,
  Street85,
  YellowHouse,
  ramp,
  rnd,
  useScene9,
} from "./kit9";

const ME = { age: "adult" as const, outfit: "hoodie" as const };

/** Front yard of #41: sidewalk + lawn. */
const Yard: React.FC<{ night?: boolean; door?: number; morning?: boolean }> = ({ night, door = 0, morning }) => (
  <g>
    <rect x={-400} y={-400} width={2800} height={1100} fill={night ? "#1d2a4a" : morning ? "#f6c88a" : "#9fd3ec"} />
    <rect x={-400} y={700} width={2800} height={700} fill="#6fa85a" />
    <rect x={-400} y={900} width={2800} height={80} fill="#cfc8bc" stroke={INK} strokeWidth={6} />
    <Toon>
      <YellowHouse x={1100} y={760} s={0.95} door={door} night={night} />
    </Toon>
  </g>
);

const SelfieScreen: React.FC<{ flash?: number }> = ({ flash = 0 }) => (
  <g>
    <rect x={-180} y={-350} width={360} height={700} fill="#f2d6a0" />
    <g transform="translate(-60 330) scale(0.42)">
      <Kid x={0} y={0} s={1} {...ME} expr="happy" look={[0.2, 0]} />
    </g>
    <g transform="translate(80 330) scale(0.42)">
      <Person who="grandma85" x={0} y={0} s={1} expr="happy" look={[-0.2, 0]} />
    </g>
    <circle cx={0} cy={270} r={38} fill="#fff" stroke="#ccc" strokeWidth={6} />
    {flash > 0 && <rect x={-180} y={-350} width={360} height={700} fill="#fff" opacity={flash} />}
    <StatusBar pct={2} />
  </g>
);

// 41 · personal: a photo of a little yellow house, #41 (2020) — grandma died that year — in 1985 she's 44
export const S41Photo: React.FC = () => {
  const { f, c } = useScene9("personal");
  const y = c("yellow");
  const d = c("died");
  const ff = c("fortyFour");
  return (
    <Shot
      era={f >= d && f < ff ? "26" : "85"}
      bg="#1a1410"
      over={
        <>
          {f < y && <Label text="AND THEN… IT GETS PERSONAL." x={960} y={150} at={6} size={58} />}
          {f >= y && f < d && <Label text="#41 · 2020" x={1440} y={200} at={y + 20} size={66} band={GOLD} sub="GRANDMA'S HOUSE · SOLD" />}
          {f >= d && f < ff && <Label text="GRANDMA · 1941–2020" x={1440} y={200} at={d + 4} size={54} band={TEAL} />}
          {f >= ff && <Label text={"1985:\nSHE'S 44."} x={1440} y={260} at={ff + 4} size={80} band={BRICK} />}
        </>
      }
    >
      {f < y ? (
        <Cam keys={[[0, 1, 960, 560]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#3a2a20" />
          <Toon>
            <PovArm kind="kid" side={1} hand={[1080, 850]} rot={10} />
            <Phone x={960} y={560} s={0.8} rot={-3} screen="#fbfbfb">
              <ScrPhotos n={4312} scroll={f * 6} pick={-1} />
            </Phone>
          </Toon>
        </Cam>
      ) : (
        <Cam keys={[[y, 1, 760, 560], [ff, 1.05, 760, 560]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#3a2a20" />
          <Drop x={700} y={560} at={y}>
            <Toon>
              <Polaroid x={0} y={0} s={1.45} rot={-4} caption={f >= ff ? "1985" : "2020"} dev={1}>
                <rect x={-150} y={-150} width={300} height={300} fill="#9fd3ec" />
                <rect x={-150} y={60} width={300} height={100} fill="#6fa85a" />
                <YellowHouse x={0} y={90} s={0.3} />
                {f >= ff && (
                  <g opacity={ramp(f, ff, ff + 14)}>
                    <Person who="grandma85" x={110} y={140} s={0.2} expr="happy" />
                  </g>
                )}
                {f >= d && f < ff && <rect x={-150} y={-150} width={300} height={300} fill="#666" opacity={0.5} />}
              </Polaroid>
            </Toon>
          </Drop>
        </Cam>
      )}
    </Shot>
  );
};

// 42 · you stand across the street for an hour — knock — she opens the door
export const S42Door: React.FC = () => {
  const { f, c } = useScene9("across");
  const kn = c("knock");
  const dr = c("door");
  const sun = interpolate(f, [0, kn], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Shot
      over={
        <>
          {f < kn && <Label text={`${Math.min(60, Math.round(sun * 60))} MINUTES…`} x={960} y={170} at={4} size={60} band={GOLD} />}
          {f >= kn && f < dr && <text x={1300} y={420} fontFamily="Inter Display" fontWeight={900} fontSize={90} fill={INK} transform="rotate(-8 1300 420)">KNOCK KNOCK</text>}
          {f >= dr + 20 && <Label text="SHE DOESN'T KNOW YOU." x={960} y={170} at={dr + 20} size={56} />}
          {f >= dr + 70 && <Label text="(YOU'RE BORN IN 16 YEARS)" x={960} y={290} at={dr + 70} size={40} rot={3} />}
        </>
      }
    >
      {f < kn ? (
        <Cam keys={[[0, 1.0, 960, 540]]}>
          <Yard />
          <circle cx={200 + sun * 1500} cy={150 - Math.sin(sun * Math.PI) * 80} r={70} fill="#ffe27a" />
          <Toon>
            <Kid x={360} y={1040} s={0.62} {...ME} expr="sad" look={[1, -0.2]} flip={false} />
          </Toon>
        </Cam>
      ) : (
        <Cam keys={[[kn, 1.4, 1100, 560], [dr + 10, 1.5, 1050, 520]]}>
          <Yard door={ramp(f, dr, dr + 14)} />
          <Toon>
            <Kid x={820} y={970} s={0.62} {...ME} turn={0.4} expr={f > dr ? "surprised" : "neutral"} look={[1, -0.2]} rightHand={f < dr ? [200, -560] : [170, -330]} />
            {f > dr + 4 && <Person who="grandma85" x={1060} y={760} s={0.6} flip expr="curious" look={[-1, 0.2]} />}
          </Toon>
        </Cam>
      )}
    </Shot>
  );
};

// 43 · "You look hungry, honey. Come in."
export const S43Honey: React.FC = () => {
  const { f } = useScene9("honey");
  return (
    <Shot over={<Say text={"YOU LOOK HUNGRY,\nHONEY. COME IN."} x={760} y={230} at={2} size={56} tail={[1060, 420]} />}>
      <Cam keys={[[0, 2.0, 1060, 360], [60, 2.1, 1060, 350]]}>
        <Yard door={1} />
        <Toon>
          <Person who="grandma85" x={1060} y={760} s={0.6} flip expr={f > 10 ? "happy" : "curious"} look={[-1, 0.2]} talk={f < 50 && f % 14 < 8} />
        </Toon>
      </Cam>
    </Shot>
  );
};

// 44 · lemonade: too much sugar — upstairs: a 12-year-old playing a video game loudly. Your dad. You can't go up.
export const S44Lemonade: React.FC = () => {
  const { f, c } = useScene9("lemonade");
  const up = c("upstairs");
  const da = c("dadWord");
  const ca = c("cant");
  const pour = ramp(f, 4, 40);
  return (
    <Shot
      over={
        <>
          {f < up && <Label text="TOO MUCH SUGAR." x={1400} y={170} at={40} size={60} band={GOLD} sub="EXACTLY LIKE ALWAYS" />}
          {f >= up && f < ca && <text x={1300 + Math.sin(f) * 6} y={240} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={70} fill={INK}>♪ BEEP · BOOP · PEW!</text>}
          {f >= da && <Label text="YOUR DAD · AGE 12" x={1300} y={400} at={da + 4} size={60} band={BRICK} />}
          {f >= ca + 30 && <Label text="YOU CAN'T." x={960} y={180} at={ca + 30} size={66} />}
        </>
      }
    >
      <Cam keys={[[0, 1.25, 900, 520], [up, 1.1, 1000, 480], [ca, 1.3, 760, 480]]} shakeAt={f >= up && f < da ? [up, up + 20, up + 40] : []} shakeAmp={4}>
        <Kitchen85 />
        {f >= up && <path d="M 1180 -200 L 1580 520 H 1880 L 1480 -200 Z" fill="#a88a6a" stroke={INK} strokeWidth={6} />}
        {f >= up && Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${1210 + i * 50} ${-150 + i * 90} h 300`} stroke={INK} strokeWidth={6} />)}
        <Toon>
          <Person who="grandma85" x={1000} y={1000} s={0.8} flip expr="happy" look={[-1, 0]} rightHand={[-200, -520]} />
          <Lemonade x={760} y={560} s={0.7} level={0.3 + pour * 0.5} />
          <Kid x={500} y={1000} s={0.8} {...ME} pose="sit" turn={0.3} expr={f >= da ? "sad" : "happy"} look={f >= up ? [1, -0.9] : [0.8, 0]} rightHand={[220, -480]} />
        </Toon>
      </Cam>
    </Shot>
  );
};

// 45 · motel at night: you turn the phone on — her voice message — battery 11%
export const S45Voicemail: React.FC = () => {
  const { f, c } = useScene9("motelNight");
  const vm = c("voiceMsg");
  const hv = c("herVoice");
  const el = c("eleven");
  return (
    <Shot
      era="night"
      over={
        <>
          {f < vm && <Label text="YOU SWORE YOU WOULDN'T." x={1380} y={170} at={60} size={52} />}
          {f >= hv && f < el && <Label text={"HER VOICE.\nFROM THE FUTURE."} x={1440} y={220} at={hv} size={56} band={TEAL} />}
          {f >= el && <Label text="BATTERY: 11%" x={1440} y={200} at={el} size={70} band={BRICK} />}
        </>
      }
    >
      {f < vm - 20 ? (
        <Cam keys={[[0, 1.1, 960, 520], [vm - 20, 1.25, 700, 600]]}>
          <MotelRoom />
          <Toon>
            <Kid x={640} y={760} s={0.66} {...ME} pose="sit" expr="sad" look={[0, 0.6]} rightHand={[90, -420]} leftHand={[-60, -420]} />
            <Phone x={680} y={500} s={0.09} glow={ramp(f, 30, 50)} screen="#3b4a8a" />
          </Toon>
        </Cam>
      ) : (
        <Cam keys={[[vm - 20, 1, 960, 560], [el, 1.08, 960, 560]]}>
          <MotelRoom lamp={0.3} />
          <rect x={-200} y={-200} width={2400} height={1500} fill="#000" opacity={0.45} />
          <Toon>
            <PovArm kind="kid" side={1} hand={[840, 860]} rot={10} />
            <Phone x={720} y={560} s={0.8} rot={-3} glow={0.6}>
              <ScrVoice t={ramp(f, vm, hv + 20, (x) => x)} />
            </Phone>
          </Toon>
          {f >= el && (
            <Drop x={1440} y={640} at={el}>
              <Battery x={0} y={0} s={0.8} pct={11} blink />
            </Drop>
          )}
        </Cam>
      )}
    </Shot>
  );
};

// 46 · the cost: a Polaroid of you with the phone — men in grey suits at the bus station
export const S46Cost: React.FC = () => {
  const { f, c } = useScene9("cost");
  const po = c("polaroid");
  const su = c("suits");
  return (
    <Shot
      era={f >= su ? "night" : "85"}
      over={
        <>
          {f < po && <Label text="BEING A PROPHET HAS A COST." x={960} y={170} at={2} size={60} band={BRICK} />}
          {f >= po && f < su && <Label text="SOMEONE TOOK A POLAROID." x={1380} y={170} at={po + 4} size={50} />}
          {f >= su && <Label text="MEN IN GREY SUITS" x={1400} y={170} at={su + 4} size={60} band={GOLD} />}
        </>
      }
    >
      {f < su ? (
        <Cam keys={[[0, 1, 960, 560], [su, 1.08, 900, 560]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#3a2a20" />
          <Drop x={760} y={560} at={8}>
            <Toon>
              <Polaroid x={0} y={0} s={1.5} rot={4} dev={ramp(f, po, po + 60)} caption="the diner, 1985">
                <rect x={-150} y={-150} width={300} height={300} fill="#8fd3c4" />
                <Kid x={0} y={260} s={0.4} {...ME} pose="sit" expr="happy" leftHand={[160, -470]} rightHand={[230, -480]} />
                <circle cx={60} cy={60} r={30} fill="#fffbe6" />
              </Polaroid>
            </Toon>
          </Drop>
        </Cam>
      ) : (
        <Cam keys={[[su, 1.05, 960, 520], [su + 100, 1.15, 960, 520]]}>
          <Street85 night />
          <Toon>
            <Bench x={960} y={780} s={0.8} />
            <Person who="agent" x={760} y={1000} s={0.85} expr="neutral" look={[1, 0]} rightHand={[160, -560]} />
            <Person who="agent2" x={1180} y={1000} s={0.85} flip expr="neutral" look={[-1, 0]} />
            <g transform="translate(900 450) rotate(6)">
              <Polaroid x={0} y={0} s={0.28} dev={1}>
                <rect x={-150} y={-150} width={300} height={300} fill="#8fd3c4" />
              </Polaroid>
            </g>
          </Toon>
        </Cam>
      )}
    </Shot>
  );
};

// 47 · they knock on your motel door: "We'd like to see the device."
export const S47Knock: React.FC = () => {
  const { f, c } = useScene9("knockMotel");
  const dv = c("device");
  return (
    <Shot
      era="night"
      over={
        <>
          {f < dv && <text x={960} y={300} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={110} fill="#fff8e6" stroke={INK} strokeWidth={8} paintOrder="stroke">KNOCK. KNOCK.</text>}
          {f >= dv && <Say text={"WE'D LIKE TO SEE\nTHE DEVICE."} x={1300} y={220} at={dv} size={56} tail={[1060, 400]} />}
        </>
      }
    >
      <Cam keys={[[0, 1.2, 960, 520], [dv, 1.45, 1000, 460]]} shakeAt={[2, 14]} shakeAmp={8}>
        <rect x={-200} y={-200} width={2400} height={1500} fill="#3a2a3a" />
        <rect x={620} y={-40} width={680} height={1100} fill="#0d1430" stroke={INK} strokeWidth={10} />
        <Toon>
          <Person who="agent" x={860} y={1100} s={0.95} expr="neutral" look={[0.4, 0.1]} />
          <Person who="agent2" x={1120} y={1100} s={0.95} flip expr="neutral" look={[-0.3, 0.1]} />
        </Toon>
        <rect x={500} y={-40} width={120} height={1100} fill="#8a6a5a" stroke={INK} strokeWidth={8} />
      </Cam>
    </Shot>
  );
};

// 48 · "Designed in California." — "Nobody in California made this."
export const S48California: React.FC = () => {
  const { f, c } = useScene9("california");
  const nc = c("nobodyCal");
  return (
    <Shot era="night" over={<>{f >= nc && <Say text={"NOBODY IN CALIFORNIA\nMADE THIS."} x={1300} y={220} at={nc} size={52} tail={[1080, 420]} />}</>}>
      {f < nc ? (
        <Cam keys={[[0, 1.0, 960, 560], [nc, 1.25, 960, 640]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#2a2433" />
          <Toon>
            <g transform={`translate(960 560) rotate(${-90 + ramp(f, 0, 30) * 90}) scale(0.85)`}>
              <rect x={-210} y={-400} width={420} height={800} rx={56} fill="#2f8f6f" stroke={INK} strokeWidth={8} />
              <rect x={-150} y={-350} width={130} height={200} rx={40} fill="#1e3a30" stroke={INK} strokeWidth={6} />
              {[-110, -60].map((cy) => <circle key={cy} cx={-85} cy={cy - 220} r={36} fill="#111" stroke="#666" strokeWidth={6} />)}
              <text x={0} y={240} textAnchor="middle" fontFamily="Inter" fontWeight={600} fontSize={30} fill="#cfe6dc">Designed in California</text>
            </g>
          </Toon>
          {f > 60 && <ellipse cx={960} cy={800} rx={260} ry={46} fill="none" stroke={BRICK} strokeWidth={10} opacity={ramp(f, 60, 70)} />}
        </Cam>
      ) : (
        <Cam keys={[[nc, 2.1, 960, 330], [nc + 60, 2.2, 960, 320]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#2a2433" />
          <Toon>
            <Person who="agent" x={960} y={1000} s={0.85} expr="neutral" look={[0, 0]} />
          </Toon>
        </Cam>
      )}
    </Shot>
  );
};

// 49 · the offer: one million dollars cash — a mansion, and that swamp — one day to decide
export const S49Offer: React.FC = () => {
  const { f, c } = useScene9("offer");
  const ma = c("mansion");
  const od = c("oneDay");
  return (
    <Shot
      era={f >= od ? "night" : "85"}
      bg="#1a1410"
      over={
        <>
          {f < ma && <Label text="$1,000,000 · CASH" x={960} y={160} at={20} size={80} band={GOLD} />}
          {f >= ma && f < od && <Label text="= A MANSION + THAT SWAMP" x={960} y={160} at={ma + 4} size={60} band={TEAL} />}
          {f >= od && <Label text="24 HOURS TO DECIDE" x={960} y={160} at={od} size={70} band={BRICK} />}
        </>
      }
    >
      {f < ma ? (
        <Cam keys={[[0, 1.1, 960, 600], [ma, 1.2, 960, 600]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#3a2a3a" />
          <rect x={-200} y={700} width={2400} height={800} fill="#5a4a3a" />
          <Toon>
            <Briefcase x={960} y={700} s={1.2} open={ramp(f, 14, 30)} />
          </Toon>
        </Cam>
      ) : f < od ? (
        <Cam keys={[[ma, 1, 960, 540]]}>
          <rect x={-200} y={-200} width={2400} height={900} fill="#9fd3ec" />
          <rect x={-200} y={700} width={2400} height={800} fill="#6fa85a" />
          <Drop x={720} y={760} at={ma}>
            <Toon>
              <Mansion x={0} y={0} s={0.8} />
            </Toon>
          </Drop>
          <ellipse cx={1560} cy={860} rx={260} ry={60} fill="#4a7a7a" stroke={INK} strokeWidth={6} />
          <text x={1560} y={760} textAnchor="middle" fontSize={80}>🪿</text>
        </Cam>
      ) : (
        <Cam keys={[[od, 1, 960, 540]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#1d1a24" />
          <g transform="translate(960 560)">
            <circle r={300} fill={PAPER} stroke={INK} strokeWidth={14} />
            <path d={`M 0 0 L ${Math.cos(f / 3) * 220} ${Math.sin(f / 3) * 220}`} stroke={BRICK} strokeWidth={14} strokeLinecap="round" />
            <path d={`M 0 0 L ${Math.cos(f / 40) * 150} ${Math.sin(f / 40) * 150}`} stroke={INK} strokeWidth={18} strokeLinecap="round" />
            <circle r={20} fill={INK} />
          </g>
        </Cam>
      )}
    </Shot>
  );
};

// 50 · one last time (4%): open the screenshot, scroll further than ever, the very last line… vanishes.
export const S50LastLine: React.FC = () => {
  const { f, c } = useScene9("lastTime");
  const os = c("openShot");
  const sc = c("scroll");
  const ll = c("lastLine");
  const va = c("vanishes");
  const scroll = kf(f, [[sc, 0], [ll, 380], [ll + 30, 420]], EASE);
  return (
    <Shot
      era="night"
      bg="#0d0f16"
      over={
        <>
          {f < os && <Label text="ONE LAST TIME." x={1440} y={180} at={6} size={60} />}
          {f >= sc && f < ll && <Label text="SCROLL… FURTHER…" x={1440} y={180} at={sc} size={56} />}
          {f >= va && <Label text="…VANISHES." x={1440} y={880} at={va} size={90} fill={BRICK} rot={-4} />}
        </>
      }
    >
      {f < os ? (
        <Cam keys={[[0, 1, 960, 540]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#0d0f16" />
          <Drop x={960} y={540} at={10}>
            <Battery x={0} y={0} s={1.2} pct={4} blink />
          </Drop>
        </Cam>
      ) : (
        <Cam keys={[[os, 1, 760, 560], [ll, 1.2, 760, 640], [va, 1.55, 760, 720]]}>
          <MotelRoom lamp={0.2} />
          <rect x={-200} y={-200} width={2400} height={1500} fill="#000" opacity={0.6} />
          <Toon>
            <PovArm kind="kid" side={1} hand={[880, 860]} rot={10} />
            <Phone x={760} y={560} s={0.82} rot={-2} glow={0.8}>
              <ScrList scroll={scroll} last={ramp(f, ll - 10, ll + 10)} pct={4} />
            </Phone>
          </Toon>
        </Cam>
      )}
    </Shot>
  );
};

// 51 · you read it three times — it was there the whole time — you didn't change history: you ARE history — about to vanish
export const S51History: React.FC = () => {
  const { f, c } = useScene9("threeTimes");
  const wt = c("wholeTime");
  const dc = c("didnt");
  const ah = c("areHistory");
  const ab = c("aboutTo");
  const fade = f >= ab ? 0.35 + 0.65 * Math.abs(Math.sin((f - ab) / 5)) : 1;
  return (
    <Shot
      era="night"
      bg="#0d0f16"
      over={
        <>
          {f < wt && <Label text="×3" x={1460} y={260} at={20} size={120} band={GOLD} />}
          {f >= wt && f < dc && <Label text="SAVED: LAST WEEK · 2026" x={1380} y={180} at={wt + 4} size={50} band={TEAL} />}
          {f >= dc && f < ah && <Label text="YOU DIDN'T CHANGE HISTORY." x={960} y={170} at={dc} size={60} />}
          {f >= ah && f < ab && <Label text="YOU ARE HISTORY." x={960} y={170} at={ah} size={90} band={BRICK} />}
          {f >= ab && <Label text="…ABOUT TO VANISH." x={960} y={170} at={ab + 6} size={70} />}
        </>
      }
    >
      {f < dc ? (
        <Cam keys={[[0, 2.0, 960, 360], [wt, 2.1, 960, 360], [wt + 4, 1, 960, 560]]}>
          {f < wt ? (
            <>
              <MotelRoom lamp={0.3} />
              <Toon>
                <Kid x={960} y={1000} s={0.85} {...ME} expr="surprised" look={[0, 0.6]} rightHand={[90, -460]} leftHand={[-90, -460]} />
              </Toon>
              <rect x={900} y={400} width={120} height={60} fill="#cfe6ff" opacity={0.2} />
            </>
          ) : (
            <>
              <rect x={-200} y={-200} width={2400} height={1500} fill="#14161c" />
              <Toon>
                <Phone x={760} y={560} s={0.8} rot={-2} screen="#fff8e6">
                  <ScrList scroll={420} last={1} pct={4} />
                </Phone>
              </Toon>
            </>
          )}
        </Cam>
      ) : f < ab ? (
        <Cam keys={[[dc, 1.1, 960, 560], [ab, 1.0, 960, 540]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#14161c" />
          <Drop x={960} y={620} at={ah - 4}>
            <Toon>
              <Newspaper x={0} y={0} s={0.95} rot={-3} headline="DINER PROPHET VANISHES" date="SEPTEMBER 1985" photo={<Kid x={0} y={300} s={0.42} {...ME} expr="neutral" />} />
            </Toon>
          </Drop>
        </Cam>
      ) : (
        <Cam keys={[[ab, 1.6, 960, 400], [ab + 80, 1.7, 960, 390]]}>
          <MotelRoom lamp={0.3} />
          <g opacity={fade}>
            <Toon>
              <Kid x={960} y={1000} s={0.85} {...ME} expr="sad" look={[0, 0.4]} />
            </Toon>
          </g>
        </Cam>
      )}
    </Shot>
  );
};

// 52 · four percent, one day: the suits want the phone — but one thing isn't in the phone's memory — a picture of you with her
export const S52Choice: React.FC = () => {
  const { f, c } = useScene9("fourDay");
  const nm = c("notInMemory");
  const wh = c("withHer");
  return (
    <Shot
      era="none"
      bg="#1d1a24"
      over={
        <>
          {f < nm && <Label text="4% · 1 DAY" x={960} y={150} at={2} size={80} band={BRICK} />}
          {f >= nm && f < wh && <Label text="NOT IN ANY PHOTO. NOT IN THE CLOUD." x={960} y={150} at={nm + 30} size={46} />}
          {f >= wh && <Label text="A PICTURE OF YOU… WITH HER." x={960} y={150} at={wh} size={60} band={GOLD} />}
        </>
      }
    >
      {f < nm ? (
        <Cam keys={[[0, 1, 960, 560]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#2a2433" />
          <path d="M 960 -200 V 1300" stroke={INK} strokeWidth={10} />
          <Toon>
            <Briefcase x={500} y={680} s={0.7} open={1} />
            <Polaroid x={1420} y={560} s={1.1} rot={4} caption="?">
              <rect x={-150} y={-150} width={300} height={300} fill="#3a3a44" />
              <text x={0} y={30} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={120} fill="#666">?</text>
            </Polaroid>
          </Toon>
          <text x={560} y={420} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={64} fill={PAPER}>$1,000,000</text>
          <text x={1420} y={250} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={70} fill={PAPER}>…OR?</text>
        </Cam>
      ) : f < wh ? (
        <Cam keys={[[nm, 1, 960, 560]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#2a2433" />
          <Toon>
            <Phone x={960} y={560} s={0.8} rot={-2} screen="#fbfbfb">
              <rect x={-180} y={-350} width={360} height={700} fill="#fbfbfb" />
              <rect x={-150} y={-280} width={300} height={56} rx={28} fill="#eee" />
              <text x={-120} y={-242} fontFamily="Inter" fontWeight={700} fontSize={26} fill="#555">🔍 me + grandma</text>
              <text x={0} y={20} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={48} fill="#999">0 results</text>
              <StatusBar pct={4} />
            </Phone>
          </Toon>
        </Cam>
      ) : (
        <Cam keys={[[wh, 1, 960, 560]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#2a2433" />
          <Toon>
            <Polaroid x={960} y={560} s={1.5} rot={-3} caption="you + her">
              <rect x={-150} y={-150} width={300} height={300} fill="#3a3a44" />
              <path d="M -110 -110 H 110 V 110 H -110 Z" fill="none" stroke="#888" strokeWidth={6} strokeDasharray="16 12" />
            </Polaroid>
          </Toon>
        </Cam>
      )}
    </Shot>
  );
};

// 53 · next morning to #41 — "With that little thing?" — two faces — click — 2%, 1% — black
export const S53Photo: React.FC = () => {
  const { f, c } = useScene9("morning");
  const lt = c("littleThing");
  const tf = c("twoFaces");
  const ck = c("click");
  const tp = c("twoPct");
  const bl = c("black");
  const flash = f >= ck && f < ck + 10 ? 1 - (f - ck) / 10 : 0;
  return (
    <Shot
      era={f >= bl ? "none" : "85"}
      bg="#000"
      over={
        <>
          {f < lt && <Label text="THE NEXT MORNING · #41" x={960} y={160} at={2} size={54} band={GOLD} />}
          {f >= lt && f < tf && <Say text={'"WITH THAT\nLITTLE THING?"'} x={1350} y={220} at={lt + 30} size={56} tail={[1150, 420]} />}
          {f >= tf && f < ck && <Label text={"HERS: YOUNGER THAN EVER.\nYOURS: OLDER THAN SHE'LL SEE."} x={960} y={150} at={tf + 50} size={44} />}
          {f >= tp && f < bl && <Label text={f < tp + 30 ? "2%" : "1%"} x={1500} y={220} at={tp} size={110} band={BRICK} />}
        </>
      }
    >
      {f < tf ? (
        <Cam keys={[[0, 1, 900, 540], [lt, 1.5, 1050, 480]]}>
          <Yard door={f >= lt - 20 ? 1 : 0} morning />
          <Toon>
            <Kid x={kf(f, [[0, 200], [lt - 10, 820]], EASE)} y={970} s={0.62} {...ME} pose={f < lt - 10 ? "walk" : "stand"} expr="happy" look={[1, -0.2]} />
            {f >= lt - 20 && <Person who="grandma85" x={1060} y={760} s={0.6} flip expr="happy" look={[-1, 0.2]} />}
          </Toon>
        </Cam>
      ) : f < bl ? (
        <Cam keys={[[tf, 1, 960, 560], [ck, 1.1, 960, 560]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#f2d6a0" />
          <Toon>
            <PovArm kind="kid" side={1} hand={[1080, 860]} rot={10} />
            <Phone x={960} y={540} s={0.82} rot={-2}>
              <SelfieScreen flash={flash} />
            </Phone>
          </Toon>
          {f >= ck && f < ck + 6 && <rect x={-200} y={-200} width={2400} height={1500} fill="#fff" opacity={0.85} />}
        </Cam>
      ) : (
        <Cam keys={[[bl, 1, 960, 560]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#000" />
          <Toon>
            <Phone x={960} y={540} s={0.82} rot={-2} screen="#000" />
          </Toon>
        </Cam>
      )}
    </Shot>
  );
};

// 54 · the suits get a dead phone — a very expensive mirror — you keep the only memory that never existed before
export const S54Mirror: React.FC = () => {
  const { f, c } = useScene9("deadPhone");
  const mi = c("mirror");
  const kp = c("keep");
  return (
    <Shot
      era={f >= kp ? "85" : "night"}
      over={
        <>
          {f < mi && <Label text="NO CHARGER. NO WAY ON." x={1400} y={170} at={20} size={54} />}
          {f >= mi && f < kp && <Label text="A VERY EXPENSIVE MIRROR." x={960} y={170} at={mi + 4} size={60} band={GOLD} />}
          {f >= kp && <Label text={"THE ONLY MEMORY\nTHAT NEVER EXISTED BEFORE."} x={1380} y={210} at={kp + 20} size={46} band={TEAL} />}
        </>
      }
    >
      {f < mi ? (
        <Cam keys={[[0, 1.1, 960, 520]]}>
          <Street85 />
          <Toon>
            <Kid x={640} y={1000} s={0.85} {...ME} expr="neutral" look={[1, 0]} rightHand={[230, -520]} />
            <Person who="agent" x={1240} y={1000} s={0.85} flip expr="neutral" look={[-1, 0.1]} leftHand={[-230, -520]} />
            <Phone x={kf(f, [[20, 840], [70, 1000]], EASE)} y={560} s={0.12} screen="#000" />
          </Toon>
        </Cam>
      ) : f < kp ? (
        <Cam keys={[[mi, 1.9, 1000, 360], [kp, 2.0, 1000, 350]]}>
          <Street85 />
          <Toon>
            <Person who="agent" x={1000} y={1000} s={0.85} expr="curious" look={[0, 0.5]} rightHand={[60, -560]} leftHand={[-60, -560]} />
          </Toon>
          <g transform="translate(1000 470)">
            <rect x={-40} y={-70} width={80} height={140} rx={12} fill="#000" stroke="#2f8f6f" strokeWidth={8} />
            <ellipse cx={0} cy={-10} rx={24} ry={30} fill="#e6c3a4" opacity={0.25} />
          </g>
        </Cam>
      ) : (
        <Cam keys={[[kp, 1, 760, 560], [kp + 120, 1.08, 760, 560]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#f2d6a0" />
          <Drop x={700} y={560} at={kp}>
            <Toon>
              <Polaroid x={0} y={0} s={1.5} rot={-4} caption="me + grandma · 1985">
                <rect x={-150} y={-150} width={300} height={300} fill="#f2d6a0" />
                <g transform="translate(-60 280) scale(0.38)">
                  <Kid x={0} y={0} s={1} {...ME} expr="happy" />
                </g>
                <g transform="translate(70 280) scale(0.38)">
                  <Person who="grandma85" x={0} y={0} s={1} expr="happy" />
                </g>
              </Polaroid>
            </Toon>
          </Drop>
        </Cam>
      )}
    </Shot>
  );
};

// 55 · that night on the bench: the dead phone buzzes — 1% — one bar — in 1985 — a message from: You
export const S55Message: React.FC = () => {
  const { f, c } = useScene9("buzz");
  const so = c("screenOn");
  const fy = c("fromYou");
  const ot = c("other");
  return (
    <Shot
      era="night"
      bg="#05070a"
      over={
        <>
          {f < so && <Label text="BZZZT." x={1400} y={240} at={30} size={90} rot={-6} />}
          {f >= so && f < fy && <Label text="1% · ONE BAR · IN 1985" x={1400} y={180} at={so + 10} size={54} band={GOLD} />}
          {f >= ot + 10 && <Label text="THE OTHER ONE?" x={1450} y={880} at={ot + 40} size={60} band={BRICK} />}
        </>
      }
    >
      {f < so - 6 ? (
        <Cam keys={[[0, 1.05, 960, 540], [so, 1.3, 960, 560]]}>
          <Street85 night />
          <Toon>
            <Bench x={960} y={900} s={1.0} />
            <Kid x={960} y={920} s={0.75} {...ME} pose="sit" expr={f > 30 ? "surprised" : "sad"} look={f > 30 ? [0.5, 0.7] : [0, 0.3]} />
          </Toon>
          {f > 26 && <circle cx={1040} cy={760} r={40 + Math.sin(f) * 8} fill="#cfe6ff" opacity={0.35} />}
        </Cam>
      ) : (
        <Cam keys={[[so - 6, 1, 760, 560], [ot, 1.15, 760, 560], [ot + 60, 1.25, 760, 520]]}>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#05070a" />
          <Toon>
            <PovArm kind="kid" side={1} hand={[880, 860]} rot={10} />
            <Phone x={760} y={540} s={0.82} rot={-2} glow={1} buzz={f < fy ? 0.6 : 0}>
              <ScrMessage show={ramp(f, c("in1985") + 10, fy)} />
            </Phone>
          </Toon>
        </Cam>
      )}
    </Shot>
  );
};

// 56 · the choice: A sell / B photo — comments — subscribe for Part 2
export const S56Question: React.FC = () => {
  const { f, c } = useScene9("question");
  const a = c("optA");
  const b = c("optB");
  const p2 = c("part2");
  return (
    <Shot era="none" bg="#2f7f78" over={<Label text="WHAT WOULD YOU DO WITH THE LAST 4%?" x={960} y={140} at={4} size={56} band={GOLD} />}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#2f7f78" />
      {Array.from({ length: 14 }).map((_, i) => (
        <path key={i} d={`M ${-300 + i * 180} 1200 L ${200 + i * 180} -200`} stroke="rgba(0,0,0,0.08)" strokeWidth={60} />
      ))}
      {[
        ["A", "SELL THE PHONE", "$1,000,000 IN 1985", a, BRICK],
        ["B", "THE PHOTO", "YOU + GRANDMA", b, TEAL],
      ].map(([L, t, s, at, col], i) =>
        f >= (at as number) ? (
          <Drop key={L as string} x={520 + i * 880} y={600} at={at as number}>
            <Toon>
              <rect x={-380} y={-260} width={760} height={520} rx={24} fill={PAPER} stroke={INK} strokeWidth={10} />
            </Toon>
            <circle cx={0} cy={-120} r={90} fill={col as string} stroke={INK} strokeWidth={8} />
            <text x={0} y={-90} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={110} fill="#fff">{L as string}</text>
            <text x={0} y={70} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={62} fill={INK}>{t as string}</text>
            <text x={0} y={150} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={36} fill={BRICK}>{s as string}</text>
          </Drop>
        ) : null,
      )}
      {f >= c("comments") && (
        <g transform={`translate(960 980) scale(${0.8 + 0.2 * ramp(f, c("comments"), c("comments") + 8)})`}>
          <rect x={-520} y={-56} width={1040} height={112} rx={56} fill={INK} />
          <text x={0} y={22} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={54} fill="#fff">
            {f >= p2 ? "SUBSCRIBE · PART 2: THE OTHER PHONE" : "TELL ME IN THE COMMENTS 👇"}
          </text>
        </g>
      )}
    </Shot>
  );
};

export const SCENES_C: [string, CueName, React.FC][] = [
  ["41 Photo: #41 / grandma", "personal", S41Photo],
  ["42 Across the street / door", "across", S42Door],
  ["43 Honey, come in", "honey", S43Honey],
  ["44 Lemonade / dad upstairs", "lemonade", S44Lemonade],
  ["45 Motel: voicemail 11%", "motelNight", S45Voicemail],
  ["46 Polaroid / suits", "cost", S46Cost],
  ["47 Knock: the device", "knockMotel", S47Knock],
  ["48 Designed in California", "california", S48California],
  ["49 Offer $1M / 24h", "offer", S49Offer],
  ["50 4%: the last line", "lastTime", S50LastLine],
  ["51 You ARE history", "threeTimes", S51History],
  ["52 Choice: $1M or her", "fourDay", S52Choice],
  ["53 The photo: click", "morning", S53Photo],
  ["54 Dead phone: mirror", "deadPhone", S54Mirror],
  ["55 Message from: You", "buzz", S55Message],
  ["56 Question A/B", "question", S56Question],
];

// ───────────── sound effects (global, 30 fps cue frames) ─────────────

const K = CUE;
export const SoundFx: React.FC = () => (
  <>
    {/* hook */}
    <Sfx name="glass-smash" at={K.hook + 34} vol={0.4} />
    <Sfx name="neon-zap" at={K.glass} vol={0.25} />
    <Sfx name="ep08/tap" at={K.off1} vol={0.4} />
    <Sfx name="ep08/tap" at={K.off1 + 14} vol={0.4} />
    <Sfx name="ep08/tap" at={K.off1 + 30} vol={0.4} />
    <Sfx name="ep08/camera" at={K.camera + 20} vol={0.35} />
    <Sfx name="spoon-clink" at={K.fork + 2} vol={0.45} />
    <Sfx name="shimmer" at={K.play} vol={0.25} />
    <Sfx name="sub-drop" at={K.nobody1} vol={0.35} />
    <Sfx name="whoosh" at={K.cray - 6} vol={0.35} />
    <Sfx name="stamp" at={K.cray + 4} vol={0.3} />
    <Sfx name="thud" at={K.cracked + 2} vol={0.4} />
    <Sfx name="low-boom" at={K.title} vol={0.45} />
    <Sfx name="stamp" at={K.title + 22} vol={0.4} />
    <Sfx name="thud" at={K.title + 59} vol={0.4} />
    {/* wake + panic */}
    <Sfx name="style2/paper-tear" at={K.earlier - 6} vol={0.45} />
    <Sfx name="ep08/breath-wake" at={K.wrong - 12} vol={0.45} />
    <Sfx name="page-flip" at={K.bed - 6} vol={0.4} />
    <Sfx name="page-flip" at={K.daylight - 6} vol={0.4} />
    <Sfx name="engine-rev" at={K.daylight + 20} vol={0.18} />
    <Sfx name="heartbeat" at={K.pounding} vol={0.5} />
    <Sfx name="buzz-wrong" at={K.noService1} vol={0.35} />
    <Sfx name="buzz-wrong" at={K.noService2} vol={0.35} />
    <Sfx name="whoosh" at={K.maps - 6} vol={0.3} />
    <Sfx name="whoosh" at={K.radio - 6} vol={0.3} />
    <Sfx name="radio-click" at={K.radio + 10} vol={0.3} />
    <Sfx name="paper-slide" at={K.paper} vol={0.45} />
    <Sfx name="stamp" at={K.date + 30} vol={0.35} />
    {Array.from({ length: 12 }).map((_, i) => (
      <Sfx key={`run${i}`} name="footstep" at={K.run + i * 8} vol={0.3} />
    ))}
    <Sfx name="style2/paper-tear" at={K.house - 6} vol={0.45} />
    <Sfx name="sub-drop" at={K.house + 2} vol={0.4} />
    <Sfx name="bark" at={K.dog + 2} vol={0.45} />
    <Sfx name="bark" at={K.dog + 22} vol={0.35} />
    <Sfx name="whoosh" at={K.soda - 6} vol={0.3} />
    <Sfx name="ep08/siren" at={K.police} vol={0.2} dur={60} />
    <Sfx name="style2/paper-tear" at={K.got - 6} vol={0.45} />
    {[0, 14, 30].map((d) => (
      <Sfx key={`x${d}`} name="pen-scratch" at={K.noFamily + d + 10} vol={0.35} />
    ))}
    <Sfx name="thud" at={K.justPhone + 9} vol={0.45} />
    <Sfx name="whoosh" at={K.battery - 6} vol={0.3} />
    <Sfx name="power-down" at={K.battery + 30} vol={0.3} />
    <Sfx name="buzz-wrong" at={K.noPlug} vol={0.35} />
    <Sfx name="page-flip" at={K.rules - 6} vol={0.4} />
    <Sfx name="thud" at={K.one + 9} vol={0.4} />
    <Sfx name="thud" at={K.two + 9} vol={0.4} />
    <Sfx name="low-boom" at={K.three + 9} vol={0.4} />
    <Sfx name="snooze-click" at={K.off2 + 12} vol={0.4} />
    {/* memory + test 1 */}
    <Sfx name="style2/paper-tear" at={K.what - 6} vol={0.45} />
    {[0, 1, 2, 3].map((i) => (
      <Sfx key={`m${i}`} name="thud" at={[K.photos, K.photos + 24, K.map1, K.notes][i] + 9} vol={0.3} />
    ))}
    <Sfx name="ep08/camera" at={K.screenshot + 4} vol={0.3} />
    <Sfx name="whoosh" at={K.coke - 6} vol={0.3} />
    <Sfx name="can-pop" at={K.coke + 15} vol={0.45} />
    <Sfx name="sub-drop" at={K.tomorrow + 4} vol={0.4} />
    <Sfx name="page-flip" at={K.test1 - 6} vol={0.4} />
    <Sfx name="stamp" at={K.test1 + 6} vol={0.45} />
    <Sfx name="style2/paper-tear" at={K.bet - 6} vol={0.4} />
    <Sfx name="bowl-clatter" at={K.lose + 6} vol={0.3} />
    <Sfx name="paper-slide" at={K.win} vol={0.35} />
    <Sfx name="mug-clink" at={K.laughs + 10} vol={0.3} />
    <Sfx name="static" at={K.tv + 40} vol={0.2} dur={30} />
    <Sfx name="whoosh" at={K.twenty - 6} vol={0.3} />
    <Sfx name="ding" at={K.twenty + 6} vol={0.3} />
    <Sfx name="neon-hum" at={K.motel} vol={0.25} dur={40} />
    <Sfx name="page-flip" at={K.double - 6} vol={0.4} />
    {Array.from({ length: 8 }).map((_, i) => (
      <Sfx key={`cal${i}`} name="page-flip" at={K.classic + i * 6} vol={0.25} />
    ))}
    <Sfx name="can-pop" at={K.classic + 59} vol={0.4} />
    <Sfx name="ding" at={K.lottery + 4} vol={0.3} />
    {/* test 2 + 3 */}
    <Sfx name="page-flip" at={K.test2 - 6} vol={0.4} />
    <Sfx name="stamp" at={K.test2 + 6} vol={0.45} />
    <Sfx name="style2/paper-tear" at={K.openMap - 6} vol={0.4} />
    <Sfx name="whoosh" at={K.highway} vol={0.3} />
    <Sfx name="whoosh" at={K.mall - 4} vol={0.3} />
    <Sfx name="whistle" at={K.goose + 4} vol={0.2} />
    <Sfx name="whoosh" at={K.future - 6} vol={0.3} />
    <Sfx name="sparkle" at={K.wizard + 40} vol={0.3} />
    <Sfx name="page-flip" at={K.test3 - 6} vol={0.4} />
    <Sfx name="stamp" at={K.test3 + 6} vol={0.45} />
    <Sfx name="style2/paper-tear" at={K.radioShow - 6} vol={0.4} />
    <Sfx name="radio-click" at={K.radioShow + 4} vol={0.35} />
    <Sfx name="ep08/tap" at={K.payphone + 10} vol={0.35} />
    <Sfx name="class-laugh" at={K.townLaughs} vol={0.35} dur={80} />
    <Sfx name="ocean" at={K.seventy} vol={0.25} dur={160} />
    <Sfx name="low-boom" at={K.found + 30} vol={0.5} />
    <Sfx name="whoosh" at={K.notLaughing - 6} vol={0.3} />
    <Sfx name="thud" at={K.prophet + 9} vol={0.45} />
    {/* grandma */}
    <Sfx name="page-flip" at={K.personal - 6} vol={0.35} />
    <Sfx name="thud" at={K.yellow + 9} vol={0.3} />
    <Sfx name="style2/paper-tear" at={K.across - 6} vol={0.35} />
    <Sfx name="ep08/birds" at={K.across} vol={0.2} dur={100} />
    <Sfx name="knock" at={K.knock} vol={0.5} />
    <Sfx name="door-creak" at={K.door} vol={0.4} />
    <Sfx name="whoosh" at={K.lemonade - 6} vol={0.25} />
    <Sfx name="coffee-pour" at={K.lemonade + 4} vol={0.35} />
    <Sfx name="spoon-clink" at={K.lemonade + 50} vol={0.3} />
    <Sfx name="jackpot" at={K.upstairs + 10} vol={0.08} dur={70} />
    <Sfx name="page-flip" at={K.motelNight - 6} vol={0.35} />
    <Sfx name="neon-hum" at={K.motelNight} vol={0.18} dur={200} />
    <Sfx name="power-down" at={K.eleven} vol={0.3} />
    {/* the cost */}
    <Sfx name="style2/paper-tear" at={K.cost - 6} vol={0.4} />
    <Sfx name="ep08/camera" at={K.polaroid} vol={0.4} />
    <Sfx name="ep08/crickets" at={K.suits} vol={0.2} dur={100} />
    <Sfx name="knock" at={K.knockMotel + 2} vol={0.6} />
    <Sfx name="knock" at={K.knockMotel + 14} vol={0.6} />
    <Sfx name="whoosh" at={K.california - 6} vol={0.3} />
    <Sfx name="sub-drop" at={K.nobodyCal} vol={0.4} />
    <Sfx name="style2/paper-tear" at={K.offer - 6} vol={0.4} />
    <Sfx name="slide-door" at={K.offer + 14} vol={0.3} />
    <Sfx name="thud" at={K.mansion + 9} vol={0.4} />
    <Sfx name="tick-tock" at={K.oneDay} vol={0.35} dur={60} />
    {/* twist */}
    <Sfx name="page-flip" at={K.lastTime - 6} vol={0.35} />
    <Sfx name="power-down" at={K.lastTime + 19} vol={0.3} />
    <Sfx name="tension-riser" at={K.scroll} vol={0.3} />
    <Sfx name="low-boom" at={K.vanishes} vol={0.5} />
    <Sfx name="thud" at={K.areHistory + 5} vol={0.45} />
    <Sfx name="eerie" at={K.aboutTo} vol={0.3} dur={90} />
    <Sfx name="style2/paper-tear" at={K.fourDay - 6} vol={0.4} />
    <Sfx name="page-flip" at={K.morning - 6} vol={0.35} />
    <Sfx name="ep08/birds" at={K.morning} vol={0.2} dur={90} />
    <Sfx name="ep08/camera" at={K.click} vol={0.55} />
    <Sfx name="power-down" at={K.black - 4} vol={0.4} />
    <Sfx name="whoosh" at={K.deadPhone - 6} vol={0.3} />
    <Sfx name="shimmer" at={K.keep + 10} vol={0.25} />
    <Sfx name="style2/paper-tear" at={K.buzz - 6} vol={0.35} />
    <Sfx name="ep08/crickets" at={K.buzz} vol={0.2} dur={120} />
    <Sfx name="ep08/phone-buzz" at={K.buzz + 26} vol={0.5} />
    <Sfx name="notify-pop" at={K.fromYou} vol={0.45} />
    <Sfx name="sub-drop" at={K.other} vol={0.5} />
    <Sfx name="page-flip" at={K.question - 6} vol={0.4} />
    <Sfx name="thud" at={K.optA + 9} vol={0.4} />
    <Sfx name="thud" at={K.optB + 9} vol={0.4} />
  </>
);

export { OUT, drop, rnd };

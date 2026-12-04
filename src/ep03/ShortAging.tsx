import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { INK, YELLOW } from "../full/kit";
import { Sfx } from "../full/scene-kit";
import { AgingScenes } from "./WhatIfAging";
import { WORDS } from "./words";

// Ep 3 vertical Short (1080×1920). Built on the "viral reel" hook rules in script-rules.md:
// cold open on the climax → "60 YEARS EARLIER" → back to "TODAY" → twist → A/B vote.
// Re-uses the recorded voiceover and the long video's scenes (no new voice credits).

const FPS = 30;
const RED = "#ff5a5a";

type Clip = { kind: "clip"; a: number; b: number; age: number };
type Card = { kind: "card"; text: string; sec: number; from: number; to: number };
const SEGS: (Clip | Card)[] = [
  { kind: "clip", a: 292.5, b: 304.98, age: 85 }, // Breaking news… It's your doctor.
  { kind: "card", text: "60 YEARS\nEARLIER", sec: 1.0, from: 85, to: 25 },
  { kind: "clip", a: 0.0, b: 8.8, age: 25 }, // You stop aging at 25… except one.
  { kind: "clip", a: 133.3, b: 139.5, age: 40 }, // Then your doctor calls… unusual.
  { kind: "clip", a: 161.2, b: 168.2, age: 40 }, // She keeps a sample… a very long time.
  { kind: "card", text: "TODAY", sec: 0.8, from: 40, to: 85 },
  { kind: "clip", a: 305.85, b: 337.6, age: 85 }, // Elena goes pale… A… B… You can't do both.
  { kind: "clip", a: 337.9, b: 341.0, age: 85 }, // What would you do? Vote A or B in the comments.
];

// Headline above the picture, keyed to voiceover seconds.
const HEADS: [number, string, string][] = [
  [292.5, "THE CURE FOR AGING…", "#fff"],
  [297.5, "…MADE FROM YOUR BLOOD", YELLOW],
  [304.3, "IT'S YOUR DOCTOR.", RED],
  [0, "YOU STOP AGING AT 25.", YELLOW],
  [4.3, "EVERYONE ELSE DOESN'T.", "#fff"],
  [133.3, "AGE 40: THE BLOOD TEST", "#fff"],
  [161.2, "SHE KEEPS A SAMPLE.", RED],
  [305.85, "ELENA: AGELESS SINCE 1921", "#fff"],
  [310.3, "THEY FIND ALL OF US.", RED],
  [313.3, "CHOOSE.", YELLOW],
  [315.5, "A: TELL THE WORLD", YELLOW],
  [326.9, "B: KEEP THE SECRET", YELLOW],
  [336.5, "YOU CAN'T DO BOTH.", RED],
  [337.9, "COMMENT A OR B 👇", YELLOW],
];

const len = (s: Clip | Card) => Math.round((s.kind === "clip" ? s.b - s.a : s.sec) * FPS);
const STARTS = SEGS.reduce<number[]>((acc, s, i) => [...acc, i === 0 ? 0 : acc[i - 1] + len(SEGS[i - 1])], []);
export const SHORT_FRAMES = STARTS[STARTS.length - 1] + len(SEGS[SEGS.length - 1]);

const stroke = (px: number) => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" as const });
const font = { fontFamily: "Inter Display", fontWeight: 900, textTransform: "uppercase" as const, letterSpacing: -2 };

/** Which segment is on screen, and the voiceover time (s) if it's a clip. */
const useNow = () => {
  const f = useCurrentFrame();
  let i = 0;
  while (i + 1 < SEGS.length && f >= STARTS[i + 1]) i++;
  const seg = SEGS[i];
  const local = f - STARTS[i];
  return { f, i, seg, local, t: seg.kind === "clip" ? seg.a + local / FPS : null };
};

/** Live counter (top): real age vs. the face you still have. */
const AgeCounter: React.FC = () => {
  const { seg, local } = useNow();
  const age =
    seg.kind === "clip"
      ? seg.age
      : Math.round(interpolate(local, [4, len(seg) - 4], [seg.from, seg.to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) }));
  const box = (label: string, value: string, color: string) => (
    <div style={{ background: "#fff8ea", border: `8px solid ${INK}`, borderRadius: 26, padding: "10px 30px", textAlign: "center", minWidth: 330 }}>
      <div style={{ ...font, fontSize: 38, color: "#6b5a48", letterSpacing: 0 }}>{label}</div>
      <div style={{ ...font, fontSize: 120, lineHeight: 1, color, fontVariantNumeric: "tabular-nums" }}>{value}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", top: 110, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 40 }}>
      {box("REAL AGE", String(age), age > 25 ? "#d43b3b" : "#2f6f4f")}
      {box("LOOKS", "25", "#2f6f4f")}
    </div>
  );
};

const Headline: React.FC = () => {
  const { t } = useNow();
  if (t === null) return null;
  const k = HEADS.reduce((best, h, idx) => (h[0] <= t + 0.001 && (best < 0 || h[0] >= HEADS[best][0]) ? idx : best), -1);
  if (k < 0) return null;
  const [at, text, color] = HEADS[k];
  const age = (t - at) * FPS;
  const pop = interpolate(age, [0, 6], [0.6, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.34, 1.7, 0.64, 1) });
  return (
    <div style={{ position: "absolute", top: 418, left: 30, right: 30, textAlign: "center", ...font, fontSize: text.length > 20 ? 72 : 88, lineHeight: 1, color, ...stroke(16), transform: `scale(${pop}) rotate(-2deg)` }}>
      {text}
    </div>
  );
};

/** Big word-by-word captions (bottom), 1–3 words at a time, current word in yellow. */
const Captions: React.FC = () => {
  const { seg, t } = useNow();
  if (seg.kind !== "clip" || t === null) return null;
  const words = WORDS.filter(([, s]) => s >= seg.a - 0.05 && s < seg.b);
  const chunks: (typeof words)[] = [];
  let cur: typeof words = [];
  for (const w of words) {
    cur.push(w);
    if (cur.length === 3 || /[.,?!…]$/.test(w[0])) {
      chunks.push(cur);
      cur = [];
    }
  }
  if (cur.length) chunks.push(cur);
  const ci = chunks.findIndex((c, i) => t >= c[0][1] - 0.05 && (i + 1 >= chunks.length || t < chunks[i + 1][0][1] - 0.05));
  if (ci < 0) return null;
  const chunk = chunks[ci];
  if (t > chunk[chunk.length - 1][2] + 0.6) return null;
  const live = chunk.reduce((last, [, s], j) => (t >= s ? j : last), -1);
  return (
    <div style={{ position: "absolute", top: 1500, left: 40, right: 40, textAlign: "center", ...font, fontSize: 96, lineHeight: 1.05, ...stroke(18) }}>
      {chunk.map(([w, s], j) => (
        <span key={j} style={{ color: t >= s ? (j === live ? YELLOW : "#fff") : "rgba(255,255,255,0.55)" }}>
          {w.replace(/[,]$/, "")}
          {j < chunk.length - 1 ? " " : ""}
        </span>
      ))}
    </div>
  );
};

/** One clip of the long video: picture window (with a punch-in every 2 s) + its stretch of voiceover. */
const ClipView: React.FC<{ seg: Clip }> = ({ seg }) => {
  const f = useCurrentFrame();
  const beat = Math.floor(f / 60);
  const into = f - beat * 60;
  const zoom = beat % 2 === 0 ? interpolate(into, [0, 6], [1.06, 1], { extrapolateRight: "clamp" }) : interpolate(into, [0, 6], [1, 1.07], { extrapolateRight: "clamp" });
  const from = Math.round(seg.a * FPS);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 560, left: 0, width: 1080, height: 900, overflow: "hidden", borderTop: `10px solid ${INK}`, borderBottom: `10px solid ${INK}` }}>
        <div style={{ position: "absolute", left: (1080 - 1920) / 2, top: (900 - 1080) / 2, width: 1920, height: 1080, transform: `scale(${0.8 * zoom})` }}>
          <Sequence trimBefore={from} name="Long-video scenes">
            <AgingScenes />
          </Sequence>
        </div>
      </div>
      <Audio name="Voiceover" src={staticFile("ep03/voiceover.mp3")} trimBefore={from} />
    </AbsoluteFill>
  );
};

const CardView: React.FC<{ seg: Card }> = ({ seg }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 7], [1.4, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#0b0f22" }}>
      <div style={{ position: "absolute", top: 760, left: 0, right: 0, textAlign: "center", whiteSpace: "pre-line", ...font, fontSize: 150, lineHeight: 0.95, color: YELLOW, ...stroke(24), transform: `scale(${s}) rotate(-3deg)` }}>
        {seg.text}
      </div>
      <Sfx name="whoosh" at={0} vol={0.7} />
    </AbsoluteFill>
  );
};

/** Music level per frame: 0.17 under the voice, 0.5 on the "YEARS EARLIER"/"TODAY" cards, fade in/out. */
const musicVolume = (f: number) => {
  const onCard = SEGS.some((seg, i) => seg.kind === "card" && f >= STARTS[i] - 3 && f < STARTS[i] + len(seg) + 3);
  const base = onCard ? 0.5 : 0.17;
  const fade = interpolate(f, [0, 8, SHORT_FRAMES - 30, SHORT_FRAMES], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return base * fade;
};

export const ShortAging: React.FC = () => {
  const f = useCurrentFrame();
  const endCard = f > SHORT_FRAMES - 75;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #26305e 0%, #0b0f22 70%)" }}>
      {SEGS.map((seg, i) => (
        <Sequence key={i} from={STARTS[i]} durationInFrames={len(seg)} name={seg.kind === "clip" ? `Clip ${seg.a}s–${seg.b}s` : `Card ${seg.text}`}>
          {seg.kind === "clip" ? <ClipView seg={seg} /> : <CardView seg={seg} />}
        </Sequence>
      ))}
      <AgeCounter />
      <Headline />
      <Captions />
      {endCard && (
        <div style={{ position: "absolute", top: 1640, left: 0, right: 0, textAlign: "center", ...font, fontSize: 56, color: "#fff", ...stroke(12) }}>
          FULL STORY ON THE CHANNEL ▶
        </div>
      )}
      <Audio name="Room tone" src={staticFile("sfx/room-tone.wav")} loop volume={0.2} />
      {/* Original suspense track (vidIQ AI music, royalty-free): ducked under the voice, louder on the time cards. */}
      <Audio name="Music" src={staticFile("music/ep03-short-suspense.mp3")} volume={musicVolume} />
    </AbsoluteFill>
  );
};

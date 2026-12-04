import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { INK, YELLOW } from "../full/kit";
import { Sfx } from "../full/scene-kit";

// Reusable vertical Short (1080×1920) built from a long episode, following the "viral reel" hook rules
// in script-rules.md: cold open on the climax → "X EARLIER" card → story beats → cliffhanger →
// (trailer) a "WATCH THE FULL VIDEO ON YOUTUBE" end card with the episode's thumbnail and a spoken call to action.
// Re-uses the recorded voiceover and the long video's scenes; only the short call-to-action line is new audio.

export const FPS = 30;
export const RED = "#ff5a5a";

/** A counter value: fixed text, or a number that rolls from → to over `secs` seconds. */
type Val = string | { from: number; to: number; secs?: number };
export type Box = { label: string; value: Val; color?: string };
export type Clip = { kind: "clip"; a: number; b: number; zoom?: number; focus?: [number, number] }; // focus = point of the 1920×1080 scene to zoom into
export type Card = { kind: "card"; text: string; sec: number; boxes: Box[] };
/** Trailer end card: thumbnail + "watch the full video on YouTube", with its own voice line (words relative to `audio`). */
export type Cta = { kind: "cta"; audio: string; sec: number; thumb: string; title: string; words: [string, number, number][] };
type Seg = Clip | Card | Cta;

export type ShortConfig = {
  Scenes: React.FC;
  voice: string; // staticFile path of the long video's voiceover
  words: [string, number, number][];
  sceneFrames: number; // length of the long video
  segs: Seg[];
  heads: [number, string, string][]; // [voiceover s, text, colour]
  counters: [number, Box[]][]; // [voiceover s, boxes] — top counter during clips
  music: string;
  musicLevel?: number;
  musicDelay?: number; // seconds of silence before the music comes in
};

const segLen = (s: Seg) => Math.round((s.kind === "clip" ? s.b - s.a : s.sec) * FPS);
export const shortFrames = (c: ShortConfig) => c.segs.reduce((n, s) => n + segLen(s), 0);
const starts = (c: ShortConfig) => c.segs.reduce<number[]>((acc, s, i) => [...acc, i === 0 ? 0 : acc[i - 1] + segLen(c.segs[i - 1])], []);

const stroke = (px: number) => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" as const });
const font = { fontFamily: "Inter Display", fontWeight: 900, textTransform: "uppercase" as const, letterSpacing: -2 };
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

const useNow = (c: ShortConfig) => {
  const f = useCurrentFrame();
  const st = starts(c);
  let i = 0;
  while (i + 1 < c.segs.length && f >= st[i + 1]) i++;
  const seg = c.segs[i];
  const local = f - st[i];
  return { f, seg, local, t: seg.kind === "clip" ? seg.a + local / FPS : null };
};

/** Latest entry whose time has come (entries are matched by voiceover time, in any order). */
const latest = <T,>(list: [number, ...T[]][], t: number) =>
  list.reduce<number>((best, e, i) => (e[0] <= t + 0.001 && (best < 0 || e[0] >= list[best][0]) ? i : best), -1);

const Counter: React.FC<{ c: ShortConfig }> = ({ c }) => {
  const { seg, local, t } = useNow(c);
  let boxes: Box[] = [];
  let since = 0; // seconds since these boxes appeared
  if (seg.kind === "cta") return null;
  if (seg.kind === "card") {
    boxes = seg.boxes;
    since = local / FPS;
  } else if (t !== null) {
    const k = latest(c.counters as [number, Box[]][], t);
    if (k < 0) return null;
    boxes = c.counters[k][1];
    since = t - c.counters[k][0];
  }
  const show = (v: Val) => {
    if (typeof v === "string") return v;
    const secs = v.secs ?? (seg.kind === "card" ? seg.sec * 0.8 : 1.5);
    return fmt(interpolate(since, [0.1, secs], [v.from, v.to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) }));
  };
  return (
    <div style={{ position: "absolute", top: 110, left: 30, right: 30, display: "flex", justifyContent: "center", gap: 30 }}>
      {boxes.map((b, i) => {
        const text = show(b.value);
        return (
          <div key={i} style={{ background: "#fff8ea", border: `8px solid ${INK}`, borderRadius: 26, padding: "10px 26px", textAlign: "center", minWidth: 300 }}>
            <div style={{ ...font, fontSize: 36, color: "#6b5a48", letterSpacing: 0 }}>{b.label}</div>
            <div style={{ ...font, fontSize: text.length > 9 ? 76 : 116, lineHeight: 1.05, color: b.color ?? "#2f6f4f", fontVariantNumeric: "tabular-nums" }}>{text}</div>
          </div>
        );
      })}
    </div>
  );
};

const Headline: React.FC<{ c: ShortConfig }> = ({ c }) => {
  const { t } = useNow(c);
  if (t === null) return null;
  const k = latest(c.heads, t);
  if (k < 0) return null;
  const [at, text, color] = c.heads[k];
  const pop = interpolate((t - at) * FPS, [0, 6], [0.6, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.34, 1.7, 0.64, 1) });
  return (
    <div style={{ position: "absolute", top: 418, left: 30, right: 30, textAlign: "center", ...font, fontSize: text.length > 20 ? 70 : 88, lineHeight: 1, color, ...stroke(16), transform: `scale(${pop}) rotate(-2deg)` }}>
      {text}
    </div>
  );
};

const Captions: React.FC<{ c: ShortConfig }> = ({ c }) => {
  const now = useNow(c);
  const { seg } = now;
  if (seg.kind === "card") return null;
  const t = seg.kind === "cta" ? now.local / FPS : (now.t as number);
  const words = seg.kind === "cta" ? seg.words : c.words.filter(([, s]) => s >= seg.a - 0.05 && s < seg.b);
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
  const ci = chunks.findIndex((ch, i) => t >= ch[0][1] - 0.05 && (i + 1 >= chunks.length || t < chunks[i + 1][0][1] - 0.05));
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

/** One clip of the long video: picture window (punch-in every 2 s) + its stretch of voiceover. */
const ClipView: React.FC<{ c: ShortConfig; seg: Clip }> = ({ c, seg }) => {
  const f = useCurrentFrame();
  const beat = Math.floor(f / 60);
  const into = f - beat * 60;
  const zoom = beat % 2 === 0 ? interpolate(into, [0, 6], [1.06, 1], { extrapolateRight: "clamp" }) : interpolate(into, [0, 6], [1, 1.07], { extrapolateRight: "clamp" });
  const from = Math.round(seg.a * FPS);
  const { Scenes } = c;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 560, left: 0, width: 1080, height: 900, overflow: "hidden", borderTop: `10px solid ${INK}`, borderBottom: `10px solid ${INK}` }}>
        <div style={{ position: "absolute", left: (1080 - 1920) / 2, top: (900 - 1080) / 2, width: 1920, height: 1080, transform: `scale(${0.8 * zoom * (seg.zoom ?? 1)})`, transformOrigin: seg.focus ? `${seg.focus[0]}px ${seg.focus[1]}px` : "50% 50%" }}>
          <Sequence trimBefore={from} name="Long-video scenes">
            <Scenes />
          </Sequence>
        </div>
      </div>
      <Audio name="Voiceover" src={staticFile(c.voice)} trimBefore={from} />
    </AbsoluteFill>
  );
};

const CtaView: React.FC<{ seg: Cta }> = ({ seg }) => {
  const f = useCurrentFrame();
  const pop = (at: number) => interpolate(f, [at, at + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.34, 1.6, 0.64, 1) });
  const pulse = 1 + 0.04 * Math.sin(f / 5);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #3a1020 0%, #0b0f22 70%)" }}>
      <div style={{ position: "absolute", top: 150, left: 30, right: 30, textAlign: "center", ...font, fontSize: 104, lineHeight: 0.95, color: YELLOW, ...stroke(18), transform: `scale(${pop(0)}) rotate(-2deg)` }}>
        WATCH THE<br />FULL VIDEO
      </div>
      <div style={{ position: "absolute", top: 470, left: 60, width: 960, height: 540, borderRadius: 28, overflow: "hidden", border: `10px solid ${INK}`, boxShadow: "0 0 0 8px #ff0033, 0 20px 60px rgba(0,0,0,0.6)", transform: `scale(${pop(4) * 0.98})` }}>
        <img src={staticFile(seg.thumb)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: "50%", top: "50%", width: 170, height: 120, marginLeft: -85, marginTop: -60, background: "#ff0033", borderRadius: 34, border: `6px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pulse})` }}>
          <div style={{ width: 0, height: 0, borderTop: "28px solid transparent", borderBottom: "28px solid transparent", borderLeft: "46px solid #fff", marginLeft: 10 }} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 1050, left: 50, right: 50, textAlign: "center", fontFamily: "Inter Display", fontWeight: 800, fontSize: 50, lineHeight: 1.1, color: "#fff", opacity: pop(10) }}>
        {seg.title}
      </div>
      <div style={{ position: "absolute", top: 1235, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${pop(14) * pulse})` }}>
        <div style={{ background: "#ff0033", border: `8px solid ${INK}`, borderRadius: 60, padding: "12px 50px", ...font, fontSize: 70, color: "#fff", letterSpacing: 0, whiteSpace: "nowrap" }}>▶ ON YOUTUBE</div>
      </div>
      <div style={{ position: "absolute", top: 1385, left: 0, right: 0, textAlign: "center", fontFamily: "Inter Display", fontWeight: 900, fontSize: 52, color: "#fff", opacity: pop(18) }}>
        @whatifvote
      </div>
      <Audio name="Call to action" src={staticFile(seg.audio)} />
      <Sfx name="low-boom" at={0} vol={0.8} />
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

export const ShortVideo: React.FC<{ c: ShortConfig }> = ({ c }) => {
  const f = useCurrentFrame();
  const total = shortFrames(c);
  const st = starts(c);
  const level = c.musicLevel ?? 0.17;
  const musicVolume = (g: number) => {
    const onCard = c.segs.some((seg, i) => seg.kind === "card" && g >= st[i] - 3 && g < st[i] + segLen(seg) + 3);
    const d = Math.round((c.musicDelay ?? 0) * FPS);
    const fade = interpolate(g, [d, d + 8, total - 30, total], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (onCard ? level * 3 : level) * fade;
  };
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #26305e 0%, #0b0f22 70%)" }}>
      {c.segs.map((seg, i) => (
        <Sequence key={i} from={st[i]} durationInFrames={segLen(seg)} name={seg.kind === "clip" ? `Clip ${seg.a}s–${seg.b}s` : seg.kind === "card" ? `Card ${seg.text}` : "Watch the full video"}>
          {seg.kind === "clip" ? <ClipView c={c} seg={seg} /> : seg.kind === "card" ? <CardView seg={seg} /> : <CtaView seg={seg} />}
        </Sequence>
      ))}
      {c.segs.map((seg, i) => (seg.kind === "cta" ? <Sfx key={`riser${i}`} name="riser" at={Math.max(0, st[i] - 45)} vol={0.5} dur={45} /> : null))}
      <Counter c={c} />
      <Headline c={c} />
      <Captions c={c} />
      {f > total - 75 && c.segs[c.segs.length - 1].kind !== "cta" && (
        <div style={{ position: "absolute", top: 1640, left: 0, right: 0, textAlign: "center", ...font, fontSize: 56, color: "#fff", ...stroke(12) }}>
          FULL STORY ON THE CHANNEL ▶
        </div>
      )}
      <Audio name="Room tone" src={staticFile("sfx/room-tone.wav")} loop volume={0.2} />
      <Sequence from={Math.round((c.musicDelay ?? 0) * FPS)} name="Music" layout="none">
        <Audio name="Music" src={staticFile(c.music)} volume={(m) => musicVolume(m + Math.round((c.musicDelay ?? 0) * FPS))} />
      </Sequence>
    </AbsoluteFill>
  );
};

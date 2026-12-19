import { BASE_FPS, useT } from "./time";
import { Audio } from "@remotion/media";
import { staticFile, useVideoConfig } from "remotion";
import { CUE, type CueName } from "./cues";
import { INK } from "./kit";

/** Inside a scene: local frame + local cue helper (cue frame relative to the scene start cue). */
export const useScene = (start: CueName) => {
  const f = useT();
  const c = (k: CueName) => CUE[k] - CUE[start];
  return { f, c };
};

/** One sound effect from public/sfx, positioned in the scene's local timeline. */
export const Sfx: React.FC<{ name: string; at: number; vol?: number; dur?: number; rate?: number; loop?: boolean }> = ({ name, at, vol = 0.6, dur, rate, loop }) => {
  // `at` and `dur` are in 30 fps frames (like all animation code); convert to real frames.
  const k = useVideoConfig().fps / BASE_FPS;
  return (
    <Audio name={`SFX ${name}`} src={staticFile(`sfx/${name}.wav`)} from={Math.max(0, Math.round(at * k))} volume={vol} durationInFrames={dur === undefined ? undefined : Math.round(dur * k)} playbackRate={rate} loop={loop} />
  );
};

/** Interior: wall + optional wainscot + baseboard + floor. */
export const Room: React.FC<{ wall: string; floor: string; floorY?: number; wainscot?: string; w?: number; x0?: number }> = ({ wall, floor, floorY = 820, wainscot, w = 2400, x0 = -240 }) => (
  <g>
    <rect x={x0} y={-300} width={w} height={floorY + 300} fill={wall} />
    {wainscot && <rect x={x0} y={floorY - 250} width={w} height={250} fill={wainscot} />}
    <rect x={x0} y={floorY - 20} width={w} height={34} fill="#6b4226" stroke={INK} strokeWidth={5} />
    <rect x={x0} y={floorY + 14} width={w} height={700} fill={floor} />
    {[60, 150, 260].map((dy) => (
      <line key={dy} x1={x0} y1={floorY + dy} x2={x0 + w} y2={floorY + dy} stroke="rgba(0,0,0,0.12)" strokeWidth={5} />
    ))}
  </g>
);

export const Window: React.FC<{ x: number; y: number; w: number; h: number; children?: React.ReactNode; sky?: string; frame?: string }> = ({ x, y, w, h, children, sky = "#9fd6f0", frame = "#f4f1ea" }) => {
  const id = `win-${x}-${y}`;
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <rect x={x} y={y} width={w} height={h} />
        </clipPath>
      </defs>
      <rect x={x} y={y} width={w} height={h} fill={sky} />
      <g clipPath={`url(#${id})`}>{children}</g>
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={frame} strokeWidth={22} />
      <path d={`M ${x + w / 2} ${y} V ${y + h} M ${x} ${y + h / 2} H ${x + w}`} stroke={frame} strokeWidth={12} />
      <rect x={x - 11} y={y - 11} width={w + 22} height={h + 22} fill="none" stroke={INK} strokeWidth={5} />
    </g>
  );
};

/** Outdoor: sky gradient + optional skyline + ground. */
export const Outdoors: React.FC<{ top: string; bottom: string; ground: string; groundY?: number; skyline?: string; lit?: number }> = ({ top, bottom, ground, groundY = 820, skyline, lit = 0 }) => {
  const id = `sky-${top.slice(1)}-${bottom.slice(1)}`;
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={top} />
          <stop offset="100%" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect x={-300} y={-300} width={2520} height={groundY + 300} fill={`url(#${id})`} />
      {skyline && (
        <g transform="translate(-200 0) scale(1.2 1)">
          {[
            [0, 300, 180], [170, 420, 150], [310, 340, 200], [500, 500, 160], [650, 380, 220], [860, 560, 170], [1020, 340, 190], [1200, 460, 210], [1400, 390, 160], [1550, 520, 190], [1730, 360, 200],
          ].map(([bx, bh, bw], i) => (
            <g key={i}>
              <rect x={bx} y={groundY - bh} width={bw} height={bh} fill={skyline} stroke={INK} strokeWidth={4} />
              {Array.from({ length: Math.floor(bh / 80) }).map((_, r) =>
                [0, 1, 2].map((cc) => (
                  <rect key={`${r}-${cc}`} x={bx + 22 + cc * (bw / 3.3)} y={groundY - bh + 30 + r * 80} width={24} height={34} fill={lit > 0 && (i + r + cc) % 3 !== 0 ? "#ffd27a" : "rgba(255,255,255,0.18)"} opacity={lit > 0 ? 0.4 + lit * 0.6 : 1} />
                )),
              )}
            </g>
          ))}
        </g>
      )}
      <rect x={-300} y={groundY} width={2520} height={600} fill={ground} stroke={INK} strokeWidth={5} />
    </g>
  );
};

/** A big red X over something. */
export const Cross: React.FC<{ x: number; y: number; r?: number; p?: number }> = ({ x, y, r = 90, p = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${p})`}>
    <path d={`M ${-r} ${-r} L ${r} ${r} M ${r} ${-r} L ${-r} ${r}`} stroke={INK} strokeWidth={30} strokeLinecap="round" />
    <path d={`M ${-r} ${-r} L ${r} ${r} M ${r} ${-r} L ${-r} ${r}`} stroke="#ff4f4f" strokeWidth={18} strokeLinecap="round" />
  </g>
);

/** Card panel with an icon and a label (SVG). */
export const Card: React.FC<{ x: number; y: number; w?: number; h?: number; label: string; color?: string; p: number; children?: React.ReactNode }> = ({ x, y, w = 420, h = 480, label, color = "#fff8ea", p, children }) => {
  if (p <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} rx={30} fill="rgba(0,0,0,0.3)" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={30} fill={color} stroke={INK} strokeWidth={8} />
      {children}
      <text x={0} y={h / 2 - 50} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={46} fill={INK}>
        {label}
      </text>
    </g>
  );
};

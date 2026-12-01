import { AbsoluteFill } from "remotion";
import { Dog } from "../demo/Dog";
import { Kid } from "../demo/Kid";
import { INK, YELLOW } from "../full/kit";
import { Skyline, StarSky } from "../full/props";

// Channel branding: profile picture (800x800, shown as a circle) and banner (2560x1440,
// safe area for all devices = centred 1546x423 -> x 507..2053, y 508..931).

const Outlined: React.FC<{ text: string; size: number; color?: string; style?: React.CSSProperties }> = ({ text, size, color = "#fff", style }) => (
  <div
    style={{
      fontFamily: "Inter Display",
      fontWeight: 900,
      fontSize: size,
      lineHeight: 1,
      letterSpacing: -2,
      color,
      WebkitTextStroke: `${Math.round(size * 0.11)}px ${INK}`,
      paintOrder: "stroke fill",
      textShadow: `0 ${Math.round(size * 0.07)}px 0 ${INK}`,
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {text}
  </div>
);

export const ProfilePicture: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #ffe27a 0%, #ffc83a 55%, #f29a2e 100%)" }}>
    <svg width={800} height={800} viewBox="0 0 800 800" style={{ position: "absolute" }}>
      <g transform="translate(400 400)">
        {Array.from({ length: 12 }).map((_, i) => (
          <path key={i} d="M 0 0 L 600 -60 L 600 60 Z" fill="#fff" opacity={0.18} transform={`rotate(${i * 30})`} />
        ))}
      </g>
      <Kid x={375} y={1215} s={1.35} expr="surprised" look={[0.4, -0.6]} turn={0.2} />
      <g transform="translate(600 210) rotate(14)">
        <text x={0} y={0} textAnchor="middle" fontFamily="Inter Display" fontWeight={900} fontSize={260} fill={YELLOW} stroke={INK} strokeWidth={26} paintOrder="stroke" strokeLinejoin="round">
          ?
        </text>
      </g>
    </svg>
  </AbsoluteFill>
);

export const Banner: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0b1030" }}>
    <svg width={2560} height={1440} viewBox="0 0 2560 1440" style={{ position: "absolute" }}>
      <defs>
        <linearGradient id="bn-day" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5fb0e8" />
          <stop offset="100%" stopColor="#ffe0a8" />
        </linearGradient>
        <clipPath id="bn-left">
          <path d="M 0 0 H 1300 L 1080 1440 H 0 Z" />
        </clipPath>
      </defs>
      {/* night side (right) */}
      <g transform="scale(1.334)">
        <StarSky milky={1} twinkle={false} />
      </g>
      <g transform="translate(1180 120) scale(0.72 1)">
        <Skyline y={1130} color="#141a33" />
      </g>
      {/* ISS dot, circled */}
      <circle cx={2010} cy={560} r={10} fill="#fff" style={{ filter: "drop-shadow(0 0 10px #fff) drop-shadow(0 0 24px #cfe8ff)" }} />
      <circle cx={2010} cy={560} r={58} fill="none" stroke={INK} strokeWidth={16} />
      <circle cx={2010} cy={560} r={58} fill="none" stroke="#ff2d2d" strokeWidth={9} />
      {/* day side (left) */}
      <g clipPath="url(#bn-left)">
        <rect width={2560} height={1440} fill="url(#bn-day)" />
        <circle cx={330} cy={360} r={110} fill="#fff3c4" />
        <g transform="translate(-80 120) scale(0.75 1)">
          <Skyline y={1130} color="#a9b9cc" />
        </g>
        <rect x={0} y={1130} width={2560} height={400} fill="#7d8a96" />
      </g>
      <path d="M 1300 0 L 1080 1440" stroke="#fff" strokeWidth={14} />
      <path d="M 1300 0 L 1080 1440" stroke={INK} strokeWidth={4} />
      {/* characters, inside the safe area on the left */}
      <Kid x={680} y={1250} s={0.85} expr="surprised" look={[1, -0.4]} turn={0.5} />
      <Dog x={930} y={1120} s={0.7} expr="excited" look={[1, -0.6]} wag={0} />
    </svg>
    {/* title block, centred in the safe area */}
    <div style={{ position: "absolute", left: 1500, top: 650, translate: "-50% -50%", textAlign: "center" }}>
      <Outlined text="WHAT IF:" size={150} />
      <Outlined text="YOU DECIDE" size={150} color={YELLOW} style={{ marginTop: 6 }} />
    </div>
    <div style={{ position: "absolute", left: 1500, top: 860, translate: "-50% -50%", display: "flex", gap: 24, alignItems: "center" }}>
      {["A", "B"].map((l) => (
        <div key={l} style={{ fontFamily: "Inter Display", fontWeight: 900, fontSize: 58, color: INK, background: l === "A" ? YELLOW : "#fff", border: `8px solid ${INK}`, borderRadius: 24, padding: "4px 34px", boxShadow: `0 8px 0 ${INK}` }}>
          {l}
        </div>
      ))}
      <Outlined text="YOU VOTE. THE STORY CHANGES." size={46} />
    </div>
  </AbsoluteFill>
);

/** Same banner with the safe areas drawn on top, for checking layout only. */
export const BannerGuides: React.FC = () => (
  <AbsoluteFill>
    <Banner />
    <div style={{ position: "absolute", left: 507, top: 508, width: 1546, height: 423, border: "6px dashed #ff2d2d" }} />
    <div style={{ position: "absolute", left: 0, top: 508, width: 2560, height: 423, border: "4px dashed #2dff6b" }} />
  </AbsoluteFill>
);

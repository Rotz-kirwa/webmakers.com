import { useId } from "react";

type SantaHatProps = {
  className?: string;
};

export function SantaHat({ className = "" }: SantaHatProps) {
  const uid = useId().replace(/:/g, "");
  const redGradId = `santa-hat-red-${uid}`;
  const brimGradId = `santa-hat-brim-${uid}`;

  return (
    <svg
      viewBox="0 0 64 52"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-visible drop-shadow-[0_4px_10px_rgba(0,0,0,0.35)] ${className}`}
    >
      <defs>
        <linearGradient
          id={redGradId}
          x1="12"
          y1="6"
          x2="52"
          y2="38"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="55%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#991b1b" />
        </linearGradient>
        <linearGradient
          id={brimGradId}
          x1="8"
          y1="32"
          x2="52"
          y2="48"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
      </defs>

      {/* Main red curved cap */}
      <path
        d="M9 36C11 19 22 6 36 8C46 9.5 52 17 55 27C49 23 44 21 38 22C34 23 31 28 31 35Z"
        fill={`url(#${redGradId})`}
      />
      {/* Highlight fold */}
      <path d="M17 27C20 17 27 11 35 11.5C29 14.5 23 20 20 28Z" fill="#fca5a5" fillOpacity="0.4" />
      {/* Fluffy tip hanging down */}
      <path
        d="M36 8C44 8.5 51 14 56 26C57.5 29.5 53 31 49.5 27.5C45 23 41 18 35 17"
        fill={`url(#${redGradId})`}
      />
      {/* Pom-pom */}
      <circle cx="55.5" cy="29.5" r="6.2" fill={`url(#${brimGradId})`} />
      <circle cx="53.8" cy="27.8" r="2.2" fill="#ffffff" fillOpacity="0.9" />
      {/* Fluffy white brim */}
      <rect x="4" y="33" width="34" height="12" rx="6" fill={`url(#${brimGradId})`} />
      <circle cx="10.5" cy="39" r="5.5" fill="#ffffff" fillOpacity="0.55" />
      <circle cx="21" cy="37.5" r="5" fill="#ffffff" fillOpacity="0.45" />
      <circle cx="32" cy="39" r="5" fill="#e2e8f0" fillOpacity="0.5" />
    </svg>
  );
}

type SnowflakeSpec = {
  left: string;
  size: number;
  opacity: number;
  duration: string;
  delay: string;
  drift: string;
  glyph?: boolean;
};

const SNOWFLAKES: readonly SnowflakeSpec[] = [
  { left: "2%", size: 5, opacity: 0.72, duration: "11s", delay: "-1s", drift: "18px" },
  {
    left: "6%",
    size: 12,
    opacity: 0.48,
    duration: "15s",
    delay: "-6s",
    drift: "-20px",
    glyph: true,
  },
  { left: "10%", size: 4, opacity: 0.65, duration: "10s", delay: "-3s", drift: "14px" },
  { left: "14%", size: 7, opacity: 0.78, duration: "13s", delay: "-9s", drift: "-16px" },
  { left: "18%", size: 3.5, opacity: 0.55, duration: "9.5s", delay: "-2s", drift: "12px" },
  {
    left: "22%",
    size: 14,
    opacity: 0.42,
    duration: "16.5s",
    delay: "-11s",
    drift: "24px",
    glyph: true,
  },
  { left: "26%", size: 5.5, opacity: 0.7, duration: "12s", delay: "-4.5s", drift: "-18px" },
  { left: "30%", size: 4, opacity: 0.6, duration: "10.5s", delay: "-7s", drift: "16px" },
  { left: "34%", size: 6.5, opacity: 0.8, duration: "14s", delay: "-1.5s", drift: "-22px" },
  { left: "38%", size: 3, opacity: 0.5, duration: "9s", delay: "-5.5s", drift: "10px" },
  {
    left: "42%",
    size: 13,
    opacity: 0.44,
    duration: "17s",
    delay: "-8.5s",
    drift: "-15px",
    glyph: true,
  },
  { left: "46%", size: 5, opacity: 0.68, duration: "11.5s", delay: "-2.5s", drift: "20px" },
  { left: "50%", size: 4, opacity: 0.62, duration: "10.2s", delay: "-6.5s", drift: "-12px" },
  { left: "54%", size: 6, opacity: 0.76, duration: "13.2s", delay: "-10s", drift: "18px" },
  {
    left: "58%",
    size: 11,
    opacity: 0.45,
    duration: "15.5s",
    delay: "-4s",
    drift: "-20px",
    glyph: true,
  },
  { left: "62%", size: 4.5, opacity: 0.66, duration: "11.8s", delay: "-0.8s", drift: "14px" },
  { left: "66%", size: 7, opacity: 0.74, duration: "14.2s", delay: "-7.8s", drift: "-18px" },
  { left: "70%", size: 3.5, opacity: 0.56, duration: "9.8s", delay: "-3.4s", drift: "12px" },
  {
    left: "74%",
    size: 13,
    opacity: 0.46,
    duration: "16s",
    delay: "-12s",
    drift: "22px",
    glyph: true,
  },
  { left: "78%", size: 5, opacity: 0.72, duration: "12.4s", delay: "-5s", drift: "-16px" },
  { left: "82%", size: 4, opacity: 0.62, duration: "10.8s", delay: "-8.2s", drift: "16px" },
  { left: "86%", size: 6.5, opacity: 0.8, duration: "13.6s", delay: "-2.2s", drift: "-14px" },
  {
    left: "90%",
    size: 12,
    opacity: 0.5,
    duration: "15.2s",
    delay: "-9.5s",
    drift: "18px",
    glyph: true,
  },
  { left: "94%", size: 4.5, opacity: 0.7, duration: "11.2s", delay: "-4.2s", drift: "-16px" },
  { left: "97%", size: 5.5, opacity: 0.64, duration: "12.8s", delay: "-6.8s", drift: "12px" },
  { left: "4%", size: 3, opacity: 0.5, duration: "8.8s", delay: "-4s", drift: "-10px" },
  { left: "16%", size: 5, opacity: 0.66, duration: "12.6s", delay: "-11.4s", drift: "16px" },
  { left: "28%", size: 3.5, opacity: 0.58, duration: "9.4s", delay: "-1.8s", drift: "-14px" },
  { left: "40%", size: 6, opacity: 0.72, duration: "13.8s", delay: "-12.6s", drift: "18px" },
  { left: "52%", size: 3.5, opacity: 0.52, duration: "9.2s", delay: "-5.2s", drift: "-12px" },
  { left: "64%", size: 5.5, opacity: 0.68, duration: "12.2s", delay: "-8.8s", drift: "14px" },
  { left: "76%", size: 4, opacity: 0.6, duration: "10.6s", delay: "-1.2s", drift: "-16px" },
  { left: "88%", size: 6, opacity: 0.76, duration: "13.4s", delay: "-7.2s", drift: "20px" },
  { left: "95%", size: 3.5, opacity: 0.54, duration: "9.6s", delay: "-3s", drift: "-12px" },
];

export function HeroSnowfall() {
  return (
    <div
      className="hero-snowfall-layer pointer-events-none absolute inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {SNOWFLAKES.map((flake, index) => (
        <span
          key={index}
          className={`hero-snowflake ${flake.glyph ? "hero-snowflake-glyph" : ""}`}
          style={
            {
              left: flake.left,
              fontSize: flake.glyph ? `${flake.size}px` : undefined,
              width: flake.glyph ? undefined : `${flake.size}px`,
              height: flake.glyph ? undefined : `${flake.size}px`,
              opacity: flake.opacity,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              "--snow-drift": flake.drift,
            } as React.CSSProperties
          }
        >
          {flake.glyph ? "❄" : null}
        </span>
      ))}
    </div>
  );
}

const LIGHT_COLORS = ["#ef4444", "#facc15", "#22c55e", "#38bdf8"] as const;

export function ChristmasLights() {
  const bulbs = Array.from({ length: 18 }, (_, i) => ({
    color: LIGHT_COLORS[i % LIGHT_COLORS.length],
    delay: `${(i % 4) * 0.45}s`,
  }));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-around overflow-hidden px-1"
    >
      <div className="absolute inset-x-0 top-0 h-[2px] bg-white/15" />
      {bulbs.map((bulb, i) => (
        <span key={i} className="flex flex-col items-center">
          <span className="h-1.5 w-[2px] bg-slate-400/50" />
          <span
            className="hero-light-bulb h-2.5 w-2 rounded-b-full rounded-t-sm"
            style={{
              backgroundColor: bulb.color,
              boxShadow: `0 0 8px 2px ${bulb.color}99`,
              animationDelay: bulb.delay,
            }}
          />
        </span>
      ))}
    </div>
  );
}

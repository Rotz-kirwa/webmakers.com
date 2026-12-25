import { useId } from "react";
import { SantaHat } from "./ChristmasDecor";

type LogoProps = {
  className?: string;
  markClassName?: string;
  festive?: boolean;
};

export function Logo({ className = "", markClassName = "", festive = false }: LogoProps) {
  const uid = useId().replace(/:/g, "");
  const bgGradientId = `wm-bg-${uid}`;
  const accentGradientId = `wm-accent-${uid}`;
  const swashGradientId = `wm-swash-${uid}`;

  return (
    <span
      className={`group inline-flex select-none items-center gap-2.5 font-display text-navy sm:gap-3 ${className}`}
    >
      {/* Precision Monogram Emblem */}
      <span
        className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-xl shadow-[0_10px_22px_-8px_rgba(29,78,216,0.6)] transition-transform duration-300 group-hover:scale-[1.03] sm:h-11 sm:w-11 ${markClassName}`}
        aria-hidden="true"
      >
        {festive ? (
          <SantaHat className="absolute -left-2.5 -top-3.5 z-10 h-6 w-7 -rotate-[18deg] sm:-top-4 sm:h-7 sm:w-8" />
        ) : null}
        <svg viewBox="0 0 48 48" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient
              id={bgGradientId}
              x1="4"
              y1="2"
              x2="44"
              y2="46"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="52%" stopColor="#1d4ed8" />
              <stop offset="100%" stopColor="#07111f" />
            </linearGradient>
            <linearGradient
              id={accentGradientId}
              x1="18"
              y1="12"
              x2="38"
              y2="36"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="55%" stopColor="#2dd4bf" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>

          {/* Rounded squircle base + inner glass rim */}
          <rect width="48" height="48" rx="13" fill={`url(#${bgGradientId})`} />
          <rect
            x="0.75"
            y="0.75"
            width="46.5"
            height="46.5"
            rx="12.25"
            fill="none"
            stroke="white"
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />

          {/* Forward-slanted italic 'W' monogram */}
          <path
            d="M12.2 15.5 15.6 33.2 22.8 20.2 28.2 33.2 35.8 15.5"
            fill="none"
            stroke="white"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.8"
          />

          {/* Interlocking ascending 'M' / growth apex stroke */}
          <path
            d="M21.8 27.6 26.2 17.6 31.1 28.4"
            fill="none"
            stroke={`url(#${accentGradientId})`}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.6"
          />

          {/* Precision spark diamond */}
          <path
            d="M37.6 11.2 38.6 13.6 41 14.6 38.6 15.6 37.6 18 36.6 15.6 34.2 14.6 36.6 13.6Z"
            fill="#38bdf8"
          />
        </svg>
      </span>

      {/* Styled Italic Signature Wordmark */}
      <span className="flex flex-col leading-none">
        <span className="inline-flex items-baseline text-[1.28rem] sm:text-[1.42rem]">
          <span className="font-extrabold tracking-[-0.04em] text-[#07111f]">Web</span>
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-[#1d4ed8] via-[#2563eb] to-[#0d9488] bg-clip-text pr-1 font-extrabold italic tracking-[-0.02em] text-transparent">
              Makers
            </span>
            {/* Tapered signature underline swash */}
            <svg
              viewBox="0 0 84 6"
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 left-0 h-[4px] w-full pr-1"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id={swashGradientId}
                  x1="0"
                  y1="0"
                  x2="84"
                  y2="0"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#1d4ed8" />
                  <stop offset="65%" stopColor="#0d9488" />
                  <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.15" />
                </linearGradient>
              </defs>
              <path
                d="M1 4.2C24 1.4 56 1.2 83 3.4"
                fill="none"
                stroke={`url(#${swashGradientId})`}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span
            aria-hidden="true"
            className="-ml-0.5 mb-0.5 inline-block h-1.5 w-1.5 rounded-full bg-[#0d9488]"
          />
        </span>

        <span className="mt-1.5 inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="h-[1.5px] w-3 rounded-full bg-gradient-to-r from-[#1d4ed8] to-[#0d9488]"
          />
          <span className="text-[0.52rem] font-extrabold italic uppercase tracking-[0.22em] text-slate-500 sm:text-[0.58rem]">
            Digital Studio
          </span>
        </span>
      </span>
    </span>
  );
}

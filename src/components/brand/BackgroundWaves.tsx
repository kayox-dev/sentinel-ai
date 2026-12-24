import { useId } from "react";

import { cn } from "@/lib/utils";

interface BackgroundWavesProps {
  className?: string;
}

/** Crest of the front wave, shared by the fill, the soft glow and the thin highlight. */
const CREST = "M-40 906 L0 902 C445 865 585 694 880 611 L920 600";
const BAND = `${CREST} L920 734 L880 744 C640 806 420 902 220 955 L-40 990 Z`;
const BELOW_CREST = `${CREST} L920 1000 L-40 1000 Z`;
const BACK_LAYER =
  "M-40 800 L0 798 C250 795 480 770 620 715 C720 676 800 640 880 611 L920 598 L920 1000 L-40 1000 Z";

/**
 * Abstract blue waves that sit at the bottom of the brand panel.
 * Stretches with its container (preserveAspectRatio="none") and drifts very slowly.
 */
export function BackgroundWaves({ className }: BackgroundWavesProps) {
  const id = `sentinel${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const ref = (name: string) => `url(#${id}-${name})`;

  return (
    <svg
      viewBox="0 0 880 941"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
    >
      <defs>
        <linearGradient
          id={`${id}-back`}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="700"
          x2="0"
          y2="941"
        >
          <stop offset="0" style={{ stopColor: "var(--primary)", stopOpacity: 0.2 }} />
          <stop offset="0.45" style={{ stopColor: "var(--primary)", stopOpacity: 0.13 }} />
          <stop offset="1" style={{ stopColor: "var(--primary)", stopOpacity: 0.03 }} />
        </linearGradient>
        <linearGradient
          id={`${id}-back-fade`}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="880"
          y2="0"
        >
          <stop offset="0" stopColor="white" stopOpacity="0.25" />
          <stop offset="0.25" stopColor="white" stopOpacity="1" />
          <stop offset="0.7" stopColor="white" stopOpacity="0.9" />
          <stop offset="1" stopColor="white" stopOpacity="0.35" />
        </linearGradient>
        <mask
          id={`${id}-back-mask`}
          maskUnits="userSpaceOnUse"
          x="-40"
          y="560"
          width="960"
          height="440"
        >
          <rect x="-40" y="560" width="960" height="440" fill={ref("back-fade")} />
        </mask>

        <linearGradient
          id={`${id}-depth`}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="700"
          x2="0"
          y2="960"
        >
          <stop offset="0" style={{ stopColor: "var(--primary)", stopOpacity: 0.16 }} />
          <stop offset="1" style={{ stopColor: "var(--primary)", stopOpacity: 0.05 }} />
        </linearGradient>

        {/* Brightest just left of center, fading to both sides, like the reference */}
        <linearGradient
          id={`${id}-band`}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="880"
          y2="0"
        >
          <stop offset="0" style={{ stopColor: "var(--primary)", stopOpacity: 0 }} />
          <stop offset="0.2" style={{ stopColor: "var(--primary)", stopOpacity: 0.3 }} />
          <stop offset="0.5" style={{ stopColor: "var(--primary)", stopOpacity: 0.95 }} />
          <stop offset="0.72" style={{ stopColor: "var(--primary)", stopOpacity: 0.5 }} />
          <stop offset="1" style={{ stopColor: "var(--primary)", stopOpacity: 0.22 }} />
        </linearGradient>
        {/* Fades the band from the crest down to its lower edge */}
        <linearGradient
          id={`${id}-band-fade`}
          gradientUnits="userSpaceOnUse"
          x1="470"
          y1="760"
          x2="560"
          y2="900"
        >
          <stop offset="0" stopColor="white" stopOpacity="1" />
          <stop offset="0.35" stopColor="white" stopOpacity="0.55" />
          <stop offset="1" stopColor="white" stopOpacity="0.04" />
        </linearGradient>
        <mask
          id={`${id}-band-mask`}
          maskUnits="userSpaceOnUse"
          x="-40"
          y="560"
          width="960"
          height="440"
        >
          <rect x="-40" y="560" width="960" height="440" fill={ref("band-fade")} />
        </mask>

        <linearGradient
          id={`${id}-crest`}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="880"
          y2="0"
        >
          <stop offset="0" style={{ stopColor: "var(--primary)", stopOpacity: 0 }} />
          <stop offset="0.28" style={{ stopColor: "var(--primary)", stopOpacity: 0.55 }} />
          <stop offset="0.6" style={{ stopColor: "var(--primary-hover)", stopOpacity: 1 }} />
          <stop offset="1" style={{ stopColor: "var(--primary-glow)", stopOpacity: 0.85 }} />
        </linearGradient>

        <filter id={`${id}-soft`} x="-20%" y="-60%" width="140%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id={`${id}-haze`} x="-40%" y="-120%" width="180%" height="340%">
          <feGaussianBlur stdDeviation="38" />
        </filter>
      </defs>

      {/* Back layer, starts at y=798 on the left */}
      <g className="wave-back">
        <path d={BACK_LAYER} fill={ref("back")} mask={ref("back-mask")} />
      </g>

      {/* Front wave */}
      <g className="wave-front">
        <path d={BELOW_CREST} fill={ref("depth")} />
        <g className="wave-glow">
          <ellipse
            cx="500"
            cy="800"
            rx="300"
            ry="46"
            transform="rotate(-24 500 800)"
            filter={ref("haze")}
            style={{ fill: "var(--primary)", opacity: 0.32 }}
          />
          <g mask={ref("band-mask")}>
            <path d={BAND} fill={ref("band")} />
          </g>
          <path
            d={CREST}
            fill="none"
            stroke={ref("crest")}
            strokeWidth="7"
            filter={ref("soft")}
            opacity="0.55"
          />
          <path
            d={CREST}
            fill="none"
            stroke={ref("crest")}
            strokeWidth="1.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </g>
    </svg>
  );
}

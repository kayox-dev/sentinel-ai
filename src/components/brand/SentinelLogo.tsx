import { useId } from "react";

import logoSource from "@/assets/brand/sentinel-logo-original.jpeg";
import { cn } from "@/lib/utils";

/**
 * Region of the original 1254x1254 artwork that holds the eye, without the white margins.
 */
const EYE_BOX = { x: 185, y: 322, width: 884, height: 568 } as const;
const SOURCE_SIZE = 1254;

interface SentinelMarkProps {
  className?: string;
  title?: string;
}

/**
 * The official eye symbol, taken straight from the original file: the artwork is
 * inverted and used as a luminance mask, so the shape is unchanged, the background is
 * transparent and the color follows `currentColor`.
 */
export function SentinelMark({ className, title }: SentinelMarkProps) {
  const id = `sentinel${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const filterId = `${id}-invert`;
  const maskId = `${id}-mask`;

  return (
    <svg
      viewBox={`${EYE_BOX.x} ${EYE_BOX.y} ${EYE_BOX.width} ${EYE_BOX.height}`}
      className={cn("block h-auto", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        {/* invert(1) followed by contrast(1.2): out = 1.2 * (1 - in) - 0.1 */}
        <filter
          id={filterId}
          colorInterpolationFilters="sRGB"
          x="0"
          y="0"
          width="100%"
          height="100%"
        >
          <feComponentTransfer>
            <feFuncR type="linear" slope={-1.2} intercept={1.1} />
            <feFuncG type="linear" slope={-1.2} intercept={1.1} />
            <feFuncB type="linear" slope={-1.2} intercept={1.1} />
          </feComponentTransfer>
        </filter>
        <mask
          id={maskId}
          maskUnits="userSpaceOnUse"
          x={EYE_BOX.x}
          y={EYE_BOX.y}
          width={EYE_BOX.width}
          height={EYE_BOX.height}
          style={{ maskType: "luminance" }}
        >
          <image
            href={logoSource}
            x={0}
            y={0}
            width={SOURCE_SIZE}
            height={SOURCE_SIZE}
            filter={`url(#${filterId})`}
          />
        </mask>
      </defs>
      <rect
        x={EYE_BOX.x}
        y={EYE_BOX.y}
        width={EYE_BOX.width}
        height={EYE_BOX.height}
        fill="currentColor"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}

interface SentinelLogoProps {
  /** Sizes the whole lockup: set a font-size here, the eye scales with it. */
  className?: string;
}

/** Eye symbol plus the "Sentinel AI" wordmark. Scales with the font-size of its container. */
export function SentinelLogo({ className }: SentinelLogoProps) {
  return (
    <span
      role="img"
      aria-label="Sentinel AI"
      className={cn(
        "inline-flex items-center gap-[0.3em] font-display leading-none font-medium tracking-[-0.02em] text-foreground select-none",
        className,
      )}
    >
      <SentinelMark className="w-[2.226em] shrink-0" />
      <span aria-hidden="true" className="whitespace-nowrap">
        Sentinel <span className="font-semibold text-primary">AI</span>
      </span>
    </span>
  );
}

import type { CSSProperties, ReactNode } from "react";

import { BackgroundWaves } from "@/components/brand/BackgroundWaves";
import { SentinelLogo } from "@/components/brand/SentinelLogo";

interface AuthLayoutProps {
  signup?: boolean;
  /** The form card shown on the right (or alone on phones). */
  children: ReactNode;
  /** Headline of the brand panel. Defaults to the Sentinel AI message. */
  headline?: ReactNode;
  subtitle?: ReactNode;
}

const delay = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

function DefaultHeadline() {
  return (
    <>
      <span className="block whitespace-nowrap">Segurança digital</span>
      <span className="block whitespace-nowrap">
        para{" "}
        <span className="bg-(image:--gradient-highlight) bg-clip-text text-transparent">
          sua empresa.
        </span>
      </span>
    </>
  );
}

/**
 * Two-panel shell shared by the auth pages: brand on the left (53%), form on the right (47%).
 * Below 768px the brand panel is hidden and the logo sits centered above the form.
 */
export function AuthLayout({
  children,
  signup = false,
  headline = <DefaultHeadline />,
  subtitle = "Identifique riscos e acompanhe as ações da sua equipe.",
}: AuthLayoutProps) {
  return (
    <div
      data-signup={signup || undefined}
      className="relative flex min-h-dvh w-full overflow-x-clip bg-background text-foreground"
    >
      {/* Brand panel */}
      <aside
        aria-label="Sentinel AI"
        className="sticky top-0 hidden h-dvh w-[53%] shrink-0 overflow-hidden bg-brand-surface bg-(image:--gradient-brand-surface) md:block"
      >
        <BackgroundWaves />

        <div
          className="animate-enter-fade absolute top-[16%] left-[6.2vw] text-[clamp(1.25rem,min(3.1vw,5.5vh),4.5rem)]"
          style={delay(0)}
        >
          <SentinelLogo />
        </div>

        <div
          key={String(signup)}
          className="auth-message absolute top-[36.5%] right-[2vw] left-[6.2vw]"
        >
          <p
            className="animate-enter-rise font-display text-[clamp(1.625rem,min(4.1vw,7.3vh),6rem)] leading-[1.12] font-bold tracking-[-0.04em] text-foreground"
            style={delay(120)}
          >
            {headline}
          </p>
          <p
            className="animate-enter-rise mt-[1.3em] max-w-[46ch] text-[clamp(0.875rem,min(1.5vw,2.7vh),2.125rem)] leading-normal text-muted-foreground"
            style={delay(220)}
          >
            {subtitle}
          </p>
        </div>
      </aside>

      {/* Form panel */}
      <main className="relative flex min-h-dvh min-w-0 flex-1 flex-col items-center px-6 py-10 max-md:bg-(image:--gradient-mobile-glow) md:justify-center md:py-8 lg:px-10">
        <div
          className="animate-enter-fade mt-[max(0px,6dvh)] mb-9 text-[1.75rem] md:hidden"
          style={delay(0)}
        >
          <SentinelLogo />
        </div>

        <div
          key={String(signup)}
          className="animate-enter-rise w-full max-w-[540px]"
          style={delay(160)}
        >
          {children}
        </div>
      </main>
    </div>
  );
}

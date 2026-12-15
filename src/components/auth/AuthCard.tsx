import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface AuthCardProps {
  title: string;
  children: ReactNode;
  className?: string;
}

/** Bordered card that holds an auth form. The title is the page's main heading. */
export function AuthCard({ title, children, className }: AuthCardProps) {
  return (
    <section
      className={cn(
        "@container w-full rounded-panel border border-border bg-card p-8 shadow-(--shadow-panel) lg:p-11 xl:p-12",
        className,
      )}
    >
      <h1 className="font-display text-[clamp(1.5rem,8.2cqi,2.25rem)] leading-tight font-bold tracking-[-0.02em] text-balance text-card-foreground">
        {title}
      </h1>
      {children}
    </section>
  );
}

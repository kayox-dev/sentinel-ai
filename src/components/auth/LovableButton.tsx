import type { ButtonHTMLAttributes } from "react";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";

import { cn } from "@/lib/utils";

/** Secondary provider button using the official Lovable mark. */
export function LovableButton({
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cn(
        "flex h-(--control-height) w-full cursor-pointer items-center justify-center gap-3 rounded-control border border-input bg-input-surface px-3 text-[clamp(0.875rem,5.6cqi,1.0625rem)] font-medium whitespace-nowrap text-foreground",
        "transition-[border-color,background-color,transform] duration-(--duration-base) ease-(--ease-standard)",
        "hover:border-border-strong hover:bg-accent active:scale-[0.99]",
        "disabled:cursor-not-allowed disabled:opacity-60",
        className,
      )}
      {...props}
    >
      <LovableMark className="size-[22px] shrink-0" />
      <span>Continuar com Lovable</span>
    </button>
  );
}

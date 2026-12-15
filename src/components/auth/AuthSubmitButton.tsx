import type { ButtonHTMLAttributes } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";

import { cn } from "@/lib/utils";

interface AuthSubmitButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  loadingLabel?: string;
}

/** Full-width primary action of an auth form, with arrow and loading state. */
export function AuthSubmitButton({
  children,
  loading = false,
  loadingLabel = "Carregando…",
  className,
  disabled,
  ...props
}: AuthSubmitButtonProps) {
  return (
    <button
      type="submit"
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      className={cn(
        "group flex h-(--button-height) w-full cursor-pointer items-center justify-center gap-2.5 rounded-control bg-primary text-lg font-medium text-primary-foreground shadow-(--shadow-primary)",
        "transition-[background-color,filter,transform,box-shadow] duration-(--duration-base) ease-(--ease-standard)",
        "hover:bg-primary-hover active:scale-[0.99] active:brightness-90",
        "disabled:cursor-progress disabled:opacity-80 disabled:hover:bg-primary disabled:active:scale-100",
        className,
      )}
      {...props}
    >
      {loading ? (
        <>
          <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />
          <span>{loadingLabel}</span>
        </>
      ) : (
        <>
          <span>{children}</span>
          <ArrowRight
            aria-hidden="true"
            className="size-[22px] transition-transform duration-(--duration-base) ease-(--ease-standard) group-hover:translate-x-1"
          />
        </>
      )}
    </button>
  );
}

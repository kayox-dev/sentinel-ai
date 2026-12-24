import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface AuthInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  label: string;
  icon: LucideIcon;
  /** Error message shown under the field. */
  error?: string | undefined;
  /** Content aligned to the right of the label, such as a "forgot password" link. */
  labelAction?: ReactNode;
  /** Control placed inside the field on the right, such as a show/hide button. */
  trailing?: ReactNode;
}

/** Labeled text field with a leading icon, used by every auth form. */
export const AuthInput = forwardRef<HTMLInputElement, AuthInputProps>(function AuthInput(
  { label, icon: Icon, error, labelAction, trailing, className, ...inputProps },
  ref,
) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex min-h-[26px] items-center justify-between gap-3">
        <label htmlFor={id} className="text-[17px] leading-tight font-semibold text-foreground">
          {label}
        </label>
        {labelAction}
      </div>

      <div className="relative">
        <Icon
          aria-hidden="true"
          strokeWidth={1.75}
          className="pointer-events-none absolute top-1/2 left-4 size-[22px] -translate-y-1/2 text-foreground/90"
        />
        <input
          ref={ref}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "h-(--control-height) w-full rounded-control border border-input bg-input-surface pr-4 pl-[52px] text-base text-foreground placeholder:text-placeholder",
            "transition-[border-color,box-shadow,background-color] duration-(--duration-fast) ease-(--ease-standard)",
            "hover:border-border-strong",
            "focus:border-primary focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--primary)_28%,transparent)] focus:outline-hidden",
            "disabled:cursor-not-allowed disabled:opacity-60",
            error &&
              "border-destructive hover:border-destructive focus:border-destructive focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--destructive)_25%,transparent)]",
            trailing && "pr-12",
            className,
          )}
          {...inputProps}
        />
        {trailing ? (
          <div className="absolute top-1/2 right-1.5 -translate-y-1/2">{trailing}</div>
        ) : null}
      </div>

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="animate-notice-in text-sm leading-snug text-destructive-soft"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
});

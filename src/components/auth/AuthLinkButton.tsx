import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

/**
 * Inline link-styled action for auth forms ("Esqueci minha senha", "Criar conta").
 * It is a button until those pages exist; swap for a router Link then.
 */
export function AuthLinkButton({
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cn(
        "cursor-pointer rounded-sm font-medium text-primary-glow underline-offset-4",
        "transition-[color,filter] duration-(--duration-fast) ease-(--ease-standard)",
        "hover:underline hover:brightness-115 active:brightness-90",
        className,
      )}
      {...props}
    />
  );
}

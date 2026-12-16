import { Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Mail, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { AuthCard } from "./AuthCard";
import { cn } from "@/lib/utils";

type Props = { icon: LucideIcon; title: string; description: ReactNode; children: ReactNode };
export function FlowCard({ icon: Icon, title, description, children }: Props) {
  return (
    <AuthCard
      className="flow-card"
      title={title}
      description={description}
      badge={
        <div
          className={cn(
            "mb-6 flex size-16 items-center justify-center rounded-full border",
            Icon === Check
              ? "auth-check border-strength-strong/25 bg-strength-strong/10 text-strength-strong"
              : "border-primary-glow/20 bg-primary/15 text-primary-glow",
          )}
        >
          <Icon
            aria-hidden="true"
            size={30}
            strokeWidth={Icon === Check ? 2.25 : 1.75}
            className={Icon === Mail ? "auth-mail" : undefined}
          />
        </div>
      }
    >
      <div className="mt-7">{children}</div>
    </AuthCard>
  );
}
export function BackToLogin() {
  return (
    <Link
      to="/login"
      className="mx-auto mt-5 flex min-h-10 w-fit items-center justify-center gap-2 rounded-sm font-medium text-primary-glow transition-[filter] hover:brightness-125"
    >
      <ArrowLeft aria-hidden size={19} />
      Voltar ao login
    </Link>
  );
}

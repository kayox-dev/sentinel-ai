import { useState } from "react";
import { VerificationAddress } from "@/hooks/use-verification-address";
import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { AuthLayout } from "@/components/auth/AuthLayout";
export const Route = createFileRoute("/_auth")({ component: AuthShell });
function AuthShell() {
  const [maskedEmail, setMaskedEmail] = useState<string | null>(null);
  const page = useRouterState({ select: (s) => s.location.pathname.replace(/\/$/, "") });
  const signup = page === "/cadastro";
  return (
    <AuthLayout
      page={page}
      signup={signup}
      headline={
        signup ? (
          <>
            <span className="block">O primeiro passo</span>{" "}
            <span className="block">para uma empresa</span>{" "}
            <span className="block bg-(image:--gradient-highlight) bg-clip-text text-transparent">
              mais segura.
            </span>
          </>
        ) : undefined
      }
      subtitle={signup ? "Crie sua conta e comece a gerenciar seus riscos digitais." : undefined}
    >
      <VerificationAddress.Provider value={{ maskedEmail, setMaskedEmail }}>
        <Outlet />
      </VerificationAddress.Provider>
    </AuthLayout>
  );
}

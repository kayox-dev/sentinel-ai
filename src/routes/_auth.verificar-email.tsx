import { useEffect, useState } from "react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { EmailVerification } from "@/components/auth/EmailVerification";
import { useVerificationAddress } from "@/hooks/use-verification-address";
import { supabase } from "@/integrations/supabase/client";
import { resendSignupEmail } from "@/lib/auth-actions";
import { previewRequest, previewState } from "@/lib/auth-preview";
import { maskEmail } from "@/lib/auth-validation";

export const Route = createFileRoute("/_auth/verificar-email")({
  beforeLoad: () => {
    throw redirect({ to: "/login", replace: true });
  },
  head: () => ({
    meta: [
      { title: "Sentinel AI — Verificar e-mail" },
      { name: "description", content: "Confirme seu e-mail para ativar sua conta Sentinel AI." },
      { property: "og:title", content: "Sentinel AI — Verificar e-mail" },
      {
        property: "og:description",
        content: "Confirme seu e-mail para ativar sua conta Sentinel AI.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  validateSearch: previewState,
  component: Page,
});

function Page() {
  const { preview } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { email } = useVerificationAddress();
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    let active = true;
    void supabase.auth.getUser().then(({ data }) => {
      if (active && data.user?.email_confirmed_at) setVerified(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const simulated = import.meta.env.DEV && preview === "fluxo";
  const address = email ?? (import.meta.env.DEV && preview ? "ana@example.com" : null);

  return (
    <EmailVerification
      key={preview}
      verified={(import.meta.env.DEV && preview === "sucesso") || verified}
      maskedEmail={address ? maskEmail(address) : undefined}
      onResend={simulated ? previewRequest : address ? () => resendSignupEmail(address) : undefined}
      onContinue={() => void navigate({ to: "/conta" })}
    />
  );
}

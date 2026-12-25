import { useEffect, useState } from "react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { Clock3 } from "lucide-react";
import { FlowCard } from "@/components/auth/FlowCard";
import { ResetForm } from "@/components/auth/ResetForm";
import { supabase } from "@/integrations/supabase/client";
import { updateRecoveredPassword } from "@/lib/auth-actions";
import { previewRequest, previewState } from "@/lib/auth-preview";

export const Route = createFileRoute("/_auth/redefinir-senha")({
  beforeLoad: () => {
    throw redirect({ to: "/login", replace: true });
  },
  head: () => ({
    meta: [
      { title: "Sentinel AI — Redefinir senha" },
      { name: "description", content: "Defina uma nova senha para sua conta Sentinel AI." },
      { property: "og:title", content: "Sentinel AI — Redefinir senha" },
      { property: "og:description", content: "Defina uma nova senha para sua conta Sentinel AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  validateSearch: previewState,
  component: Page,
});

function Page() {
  const { preview } = Route.useSearch();
  const simulated = import.meta.env.DEV && preview === "fluxo";
  const [state, setState] = useState<"checking" | "expirado" | "invalido" | undefined>(
    simulated ? undefined : "checking",
  );

  useEffect(() => {
    if (simulated) return;
    let active = true;
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    if (hash.get("type") !== "recovery") {
      setState("invalido");
      return;
    }

    void supabase.auth.getUser().then(({ data, error }) => {
      if (active) setState(error || !data.user ? "expirado" : undefined);
    });
    return () => {
      active = false;
    };
  }, [simulated]);

  if (state === "checking")
    return (
      <FlowCard
        icon={Clock3}
        title="Validando seu link"
        description="Aguarde enquanto confirmamos a recuperação."
      >
        <p role="status" className="text-center text-sm text-muted-foreground">
          Validando link de recuperação…
        </p>
      </FlowCard>
    );

  const previewStateValue =
    import.meta.env.DEV &&
    (preview === "expirado" || preview === "invalido" || preview === "sucesso")
      ? preview
      : undefined;

  return (
    <ResetForm
      key={preview}
      state={previewStateValue ?? state}
      onSubmit={simulated ? previewRequest : updateRecoveredPassword}
    />
  );
}

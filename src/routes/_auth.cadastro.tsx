import { createFileRoute, redirect } from "@tanstack/react-router";
import { AuthCard } from "@/components/auth/AuthCard";
import { GoogleAccessForm } from "@/components/auth/GoogleAccessForm";
import { supabase } from "@/integrations/supabase/client";
import { signInWithSocial } from "@/lib/auth-actions";

export const Route = createFileRoute("/_auth/cadastro")({
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (data.user) throw redirect({ to: "/conta", replace: true });
  },
  head: () => ({
    meta: [
      { title: "Sentinel AI — Crie sua conta" },
      { name: "description", content: "Crie sua conta Sentinel AI usando o Google." },
      { property: "og:title", content: "Sentinel AI — Crie sua conta" },
      {
        property: "og:description",
        content: "Crie sua conta Sentinel AI usando o Google.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Cadastro,
});

function Cadastro() {
  return (
    <AuthCard className="signup-card" title="Crie sua conta">
      <GoogleAccessForm signup onGoogle={() => signInWithSocial("google")} />
    </AuthCard>
  );
}

import { createFileRoute, redirect } from "@tanstack/react-router";
import { AuthCard } from "@/components/auth/AuthCard";
import { SignupForm } from "@/components/auth/SignupForm";
import { useVerificationAddress } from "@/hooks/use-verification-address";
import { supabase } from "@/integrations/supabase/client";
import { signInWithSocial, signUpAccount } from "@/lib/auth-actions";
import { previewRequest, previewState } from "@/lib/auth-preview";

export const Route = createFileRoute("/_auth/cadastro")({
  validateSearch: previewState,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (data.user) throw redirect({ to: "/conta", replace: true });
  },
  head: () => ({
    meta: [
      { title: "Sentinel AI — Crie sua conta" },
      { name: "description", content: "Crie sua conta Sentinel AI com confirmação de e-mail." },
      { property: "og:title", content: "Sentinel AI — Crie sua conta" },
      {
        property: "og:description",
        content: "Crie sua conta Sentinel AI com confirmação de e-mail.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Cadastro,
});

function Cadastro() {
  const { preview } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { setEmail } = useVerificationAddress();
  const simulated = import.meta.env.DEV && preview === "fluxo";

  return (
    <AuthCard className="signup-card" title="Crie sua conta">
      <SignupForm
        onGoogle={() => signInWithSocial("google")}
        onLovable={() => signInWithSocial("lovable")}
        onSubmit={async (data) => {
          const email = String(data.get("email") ?? "").trim();
          const result = simulated
            ? await previewRequest!()
            : await signUpAccount({
                fullName: String(data.get("fullName") ?? "").trim(),
                email,
                password: String(data.get("password") ?? ""),
              });
          if (result.status === "success") {
            setEmail(email);
            await navigate({ to: "/verificar-email" });
          }
          return result;
        }}
      />
    </AuthCard>
  );
}

import { createFileRoute, redirect } from "@tanstack/react-router";
import { AuthCard } from "@/components/auth/AuthCard";
import { SignupForm } from "@/components/auth/SignupForm";
import { useVerificationAddress } from "@/hooks/use-verification-address";
import { supabase } from "@/integrations/supabase/client";
import { signInWithSocial, signUpAccount } from "@/lib/auth-actions";

export const Route = createFileRoute("/_auth/cadastro")({
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (data.user) throw redirect({ to: "/conta", replace: true });
  },
  head: () => ({
    meta: [
      { title: "Sentinel AI — Crie sua conta" },
      { name: "description", content: "Crie sua conta Sentinel AI com e-mail e senha ou Google." },
      { property: "og:title", content: "Sentinel AI — Crie sua conta" },
      {
        property: "og:description",
        content: "Crie sua conta Sentinel AI com e-mail e senha ou Google.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Cadastro,
});

function Cadastro() {
  const navigate = Route.useNavigate();
  const { setEmail } = useVerificationAddress();
  return (
    <AuthCard className="signup-card" title="Crie sua conta">
      <SignupForm
        onGoogle={() => signInWithSocial("google")}
        onSubmit={async (data) => {
          const email = String(data.get("email") ?? "").trim();
          const result = await signUpAccount({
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

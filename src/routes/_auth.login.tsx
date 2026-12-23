import { createFileRoute, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { signInAccount, signInWithSocial } from "@/lib/auth-actions";

import logoSource from "@/assets/brand/sentinel-logo-original.jpeg";
import { AuthCard } from "@/components/auth/AuthCard";

import { LoginForm } from "@/components/auth/LoginForm";

const title = "Sentinel AI — Acesse sua conta";
const description =
  "Entre na Sentinel AI para identificar riscos e acompanhar as ações da sua equipe com segurança.";

export const Route = createFileRoute("/_auth/login")({
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (data.user) throw redirect({ to: "/conta", replace: true });
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "preload", as: "image", href: logoSource, fetchPriority: "high" }],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = Route.useNavigate();
  return (
    <AuthCard title="Acesse sua conta">
      <LoginForm
        onSubmit={async (values) => {
          const result = await signInAccount(values);
          if (result.status === "success") await navigate({ to: "/conta", replace: true });
          return result;
        }}
        onGoogle={async () => {
          const result = await signInWithSocial("google");
          if (result.status === "success") await navigate({ to: "/conta", replace: true });
          return result;
        }}
        onLovable={async () => {
          const result = await signInWithSocial("lovable");
          if (result.status === "success") await navigate({ to: "/conta", replace: true });
          return result;
        }}
        onForgotPassword={() => void navigate({ to: "/recuperar-senha" })}
        onCreateAccount={() => void navigate({ to: "/cadastro" })}
      />
    </AuthCard>
  );
}

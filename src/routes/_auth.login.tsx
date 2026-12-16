import { createFileRoute } from "@tanstack/react-router";

import logoSource from "@/assets/brand/sentinel-logo-original.jpeg";
import { AuthCard } from "@/components/auth/AuthCard";

import { LoginForm } from "@/components/auth/LoginForm";

const title = "Sentinel AI — Acesse sua conta";
const description =
  "Entre na Sentinel AI para identificar riscos e acompanhar as ações da sua equipe com segurança.";

export const Route = createFileRoute("/_auth/login")({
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
        onForgotPassword={() => void navigate({ to: "/recuperar-senha" })}
        onCreateAccount={() => void navigate({ to: "/cadastro" })}
      />
    </AuthCard>
  );
}

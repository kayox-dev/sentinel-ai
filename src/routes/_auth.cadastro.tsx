import { createFileRoute } from "@tanstack/react-router";
import { AuthCard } from "@/components/auth/AuthCard";
import { SignupForm } from "@/components/auth/SignupForm";
export const Route = createFileRoute("/_auth/cadastro")({
  head: () => ({ meta: [{ title: "Sentinel AI — Crie sua conta" }] }),
  component: Cadastro,
});
function Cadastro() {
  return (
    <AuthCard className="signup-card" title="Crie sua conta">
      <SignupForm />
    </AuthCard>
  );
}

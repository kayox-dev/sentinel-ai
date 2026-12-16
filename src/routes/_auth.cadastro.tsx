import { previewState } from "@/lib/auth-preview";
import { maskEmail } from "@/lib/auth-validation";
import { useVerificationAddress } from "@/hooks/use-verification-address";
import { createFileRoute } from "@tanstack/react-router";
import { AuthCard } from "@/components/auth/AuthCard";
import { SignupForm } from "@/components/auth/SignupForm";
export const Route = createFileRoute("/_auth/cadastro")({
  validateSearch: previewState,
  head: () => ({ meta: [{ title: "Sentinel AI — Crie sua conta" }] }),
  component: Cadastro,
});
function Cadastro() {
  const { preview } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { setMaskedEmail } = useVerificationAddress();
  return (
    <AuthCard className="signup-card" title="Crie sua conta">
      {import.meta.env.DEV && preview === "fluxo" ? (
        <SignupForm
          onSubmit={(data) => {
            setMaskedEmail(maskEmail(String(data.get("email"))));
            void navigate({ to: "/verificar-email" });
          }}
        />
      ) : (
        <SignupForm />
      )}
    </AuthCard>
  );
}

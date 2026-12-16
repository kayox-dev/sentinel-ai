import { createFileRoute } from "@tanstack/react-router";
import { previewRequest, previewState } from "@/lib/auth-preview";
import { EmailVerification } from "@/components/auth/EmailVerification";
import { maskEmail } from "@/lib/auth-validation";
import { useVerificationAddress } from "@/hooks/use-verification-address";
export const Route = createFileRoute("/_auth/verificar-email")({
  head: () => ({ meta: [{ title: "Sentinel AI — Verificar e-mail" }] }),
  validateSearch: previewState,
  component: Page,
});
function Page() {
  const { preview } = Route.useSearch();
  const { maskedEmail } = useVerificationAddress();
  return (
    <EmailVerification
      key={preview}
      verified={import.meta.env.DEV && preview === "sucesso"}
      maskedEmail={import.meta.env.DEV ? (maskedEmail ?? maskEmail("ana@example.com")) : undefined}
      onResend={previewRequest}
    />
  );
}

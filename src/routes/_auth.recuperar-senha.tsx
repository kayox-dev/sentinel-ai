import { createFileRoute } from "@tanstack/react-router";
import { previewRequest, previewState } from "@/lib/auth-preview";
import { RecoveryForm } from "@/components/auth/RecoveryForm";

export const Route = createFileRoute("/_auth/recuperar-senha")({
  head: () => ({ meta: [{ title: "Sentinel AI — Recuperar senha" }] }),
  validateSearch: previewState,
  component: Page,
});
function Page() {
  const { preview } = Route.useSearch();

  return (
    <RecoveryForm
      key={preview}
      confirmedAddress={
        import.meta.env.DEV && preview === "enviado" ? "preview@example.com" : undefined
      }
      onRequest={preview === "fluxo" || preview === "enviado" ? previewRequest : undefined}
    />
  );
}

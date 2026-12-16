import { createFileRoute } from "@tanstack/react-router";
import { previewRequest, previewState } from "@/lib/auth-preview";
import { ResetForm } from "@/components/auth/ResetForm";

export const Route = createFileRoute("/_auth/redefinir-senha")({
  head: () => ({ meta: [{ title: "Sentinel AI — Redefinir senha" }] }),
  validateSearch: previewState,
  component: Page,
});
function Page() {
  const { preview } = Route.useSearch();

  return (
    <ResetForm
      key={preview}
      state={
        import.meta.env.DEV &&
        (preview === "expirado" || preview === "invalido" || preview === "sucesso")
          ? preview
          : undefined
      }
      onSubmit={preview === "fluxo" ? previewRequest : undefined}
    />
  );
}

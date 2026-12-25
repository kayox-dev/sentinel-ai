import { createFileRoute, redirect } from "@tanstack/react-router";
import { RecoveryForm } from "@/components/auth/RecoveryForm";
import { requestPasswordReset } from "@/lib/auth-actions";
import { previewRequest, previewState } from "@/lib/auth-preview";

export const Route = createFileRoute("/_auth/recuperar-senha")({
  beforeLoad: () => {
    throw redirect({ to: "/login", replace: true });
  },
  head: () => ({
    meta: [
      { title: "Sentinel AI — Recuperar senha" },
      { name: "description", content: "Solicite um link seguro para recuperar sua senha." },
      { property: "og:title", content: "Sentinel AI — Recuperar senha" },
      { property: "og:description", content: "Solicite um link seguro para recuperar sua senha." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  validateSearch: previewState,
  component: Page,
});

function Page() {
  const { preview } = Route.useSearch();
  const simulated =
    import.meta.env.DEV && (preview === "fluxo" || preview === "enviado")
      ? previewRequest
      : undefined;

  return (
    <RecoveryForm
      key={preview}
      confirmedAddress={
        import.meta.env.DEV && preview === "enviado" ? "preview@example.com" : undefined
      }
      onRequest={simulated ?? requestPasswordReset}
    />
  );
}

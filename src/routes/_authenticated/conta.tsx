import { useState } from "react";
import { queryOptions, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import {
  createFileRoute,
  useNavigate,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { CheckCircle2, Mail, User } from "lucide-react";

import { AuthCard } from "@/components/auth/AuthCard";
import { AuthNotice } from "@/components/auth/AuthNotice";
import { AuthSubmitButton } from "@/components/auth/AuthSubmitButton";
import { SentinelLogo } from "@/components/brand/SentinelLogo";
import { supabase } from "@/integrations/supabase/client";
import { getCurrentProfile } from "@/lib/profile.functions";

const profileQuery = queryOptions({
  queryKey: ["current-profile"],
  queryFn: () => getCurrentProfile(),
});

function AccountError({ error }: ErrorComponentProps) {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-6 text-foreground">
      <AuthCard title="Não foi possível carregar sua conta">
        <p className="mt-4 text-muted-foreground">
          {error instanceof Error ? "Tente entrar novamente para continuar." : "Tente novamente."}
        </p>
      </AuthCard>
    </main>
  );
}

export const Route = createFileRoute("/_authenticated/conta")({
  loader: ({ context }) => context.queryClient.ensureQueryData(profileQuery),
  head: () => ({
    meta: [
      { title: "Sentinel AI — Sua conta" },
      { name: "description", content: "Acesso protegido à sua conta Sentinel AI." },
      { property: "og:title", content: "Sentinel AI — Sua conta" },
      { property: "og:description", content: "Acesso protegido à sua conta Sentinel AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AccountPage,
  errorComponent: AccountError,
  notFoundComponent: () => (
    <main className="flex min-h-dvh items-center justify-center bg-background px-6 text-foreground">
      <p>Esta conta não está disponível.</p>
    </main>
  ),
});

function AccountPage() {
  const { auth } = Route.useRouteContext();
  const { data: result } = useSuspenseQuery(profileQuery);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  async function signOut() {
    if (loading) return;
    setLoading(true);
    setNotice(null);
    await queryClient.cancelQueries();
    queryClient.clear();
    const { error } = await supabase.auth.signOut();
    if (error) {
      setNotice("Não foi possível sair da conta. Tente novamente.");
      setLoading(false);
      return;
    }
    await navigate({ to: "/login", replace: true });
  }

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-x-clip bg-background bg-(image:--gradient-mobile-glow) px-6 py-10 text-foreground">
      <div className="w-full max-w-[540px]">
        <div className="mb-9 flex justify-center text-[1.75rem]">
          <SentinelLogo />
        </div>
        <AuthCard
          title="Sua conta está conectada"
          badge={
            <span className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-primary-glow">
              <CheckCircle2 aria-hidden="true" className="size-5" />
              Sessão protegida
            </span>
          }
          description="A autenticação está ativa. O dashboard será desenvolvido na etapa 4."
        >
          <div className="mt-7 space-y-4 rounded-control border border-border bg-input-surface p-5">
            <div className="flex min-w-0 items-center gap-3">
              <User aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">Nome completo</p>
                <p className="break-words font-medium">
                  {result.data?.full_name || "Nome ainda não informado"}
                </p>
              </div>
            </div>
            <div className="flex min-w-0 items-center gap-3">
              <Mail aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">E-mail</p>
                <p className="break-all font-medium">{auth.user.email}</p>
              </div>
            </div>
          </div>
          {result.error && <AuthNotice message={result.error} />}
          <AuthSubmitButton
            type="button"
            className="mt-7"
            loading={loading}
            loadingLabel="Saindo…"
            onClick={signOut}
          >
            Sair da conta
          </AuthSubmitButton>
          <AuthNotice message={notice} />
        </AuthCard>
      </div>
    </main>
  );
}

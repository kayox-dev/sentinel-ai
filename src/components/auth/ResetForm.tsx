import { useState, type FormEvent } from "react";
import { Check, Clock3, Link2Off, Lock } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { validatePasswords, type AuthActionResult } from "@/lib/auth-validation";
import { useAuthAction } from "@/hooks/use-auth-action";
import { AuthSubmitButton } from "./AuthSubmitButton";
import { AuthNotice } from "./AuthNotice";
import { FlowCard, BackToLogin } from "./FlowCard";
import { PasswordField } from "./PasswordField";

interface Props {
  state?: "expirado" | "invalido" | "sucesso" | undefined;
  onSubmit?: ((password: string) => Promise<AuthActionResult>) | undefined;
}
export function ResetForm({ state, onSubmit }: Props) {
  const navigate = useNavigate();
  const [done, setDone] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [errors, setErrors] = useState<ReturnType<typeof validatePasswords>>({});
  const { loading, run, notice, clear } = useAuthAction();
  if (state === "expirado" || state === "invalido") {
    const expired = state === "expirado";
    return (
      <FlowCard
        icon={expired ? Clock3 : Link2Off}
        title={expired ? "Link expirado" : "Link inválido"}
        description={
          expired
            ? "O prazo para redefinir sua senha terminou. Solicite um novo link de recuperação."
            : "Este link de recuperação não é válido. Solicite um novo link para continuar."
        }
      >
        <AuthSubmitButton type="button" onClick={() => void navigate({ to: "/recuperar-senha" })}>
          Solicitar novo link
        </AuthSubmitButton>
        <BackToLogin />
      </FlowCard>
    );
  }
  if (done || state === "sucesso")
    return (
      <FlowCard
        key="done"
        icon={Check}
        title="Senha redefinida!"
        description="Sua senha foi alterada com sucesso. Use a nova senha para entrar na sua conta."
      >
        <AuthSubmitButton type="button" onClick={() => void navigate({ to: "/login" })}>
          Voltar ao login
        </AuthSubmitButton>
      </FlowCard>
    );
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const issues = validatePasswords(data);
    setAttempted(true);
    setErrors(issues);
    const field = issues.password ? "password" : issues.confirmation ? "confirmation" : null;
    if (field) {
      (form.elements.namedItem(field) as HTMLInputElement).focus();
      return;
    }
    if (
      await run(
        onSubmit && (() => onSubmit(String(data.get("password")))),
        "A redefinição de senha ainda não está disponível.",
      )
    )
      setDone(true);
  }
  return (
    <FlowCard
      icon={Lock}
      title="Crie uma nova senha"
      description="Escolha uma senha que você ainda não usou nesta conta."
    >
      <form
        method="dialog"
        noValidate
        onSubmit={submit}
        onChange={(event) => {
          clear();
          if (attempted) setErrors(validatePasswords(new FormData(event.currentTarget)));
        }}
      >
        <fieldset disabled={loading} className="flex min-w-0 flex-col gap-5">
          <PasswordField newPassword error={errors.password} />
          <PasswordField newPassword confirm error={errors.confirmation} />
          <AuthSubmitButton className="mt-1" loading={loading} loadingLabel="Redefinindo…">
            Redefinir senha
          </AuthSubmitButton>
        </fieldset>
      </form>
      <AuthNotice message={notice} />
      <BackToLogin />
    </FlowCard>
  );
}

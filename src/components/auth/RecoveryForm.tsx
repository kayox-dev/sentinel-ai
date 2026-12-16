import { useState, type FormEvent } from "react";
import { KeyRound, Mail } from "lucide-react";
import { AUTH_UNAVAILABLE, emailSchema, type AuthActionResult } from "@/lib/auth-validation";
import { useAuthAction } from "@/hooks/use-auth-action";
import { AuthInput } from "./AuthInput";
import { AuthSubmitButton } from "./AuthSubmitButton";
import { AuthNotice } from "./AuthNotice";
import { FlowCard, BackToLogin } from "./FlowCard";
import { ResendEmail } from "./ResendEmail";

type Props = {
  confirmedAddress?: string | undefined;
  onRequest?: ((email: string) => Promise<AuthActionResult>) | undefined;
};
export function RecoveryForm({ confirmedAddress, onRequest }: Props) {
  const [recipient, setRecipient] = useState<string | null>(null);
  const [error, setError] = useState<string>();
  const { loading, run, notice, clear } = useAuthAction();
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = event.currentTarget.elements.namedItem("email") as HTMLInputElement;
    const result = emailSchema.safeParse(input.value);
    if (!result.success) {
      setError(result.error.issues[0]?.message);
      input.focus();
      return;
    }
    if (await run(onRequest && (() => onRequest(result.data)), AUTH_UNAVAILABLE.forgotPassword))
      setRecipient(result.data);
  }
  const address = recipient ?? confirmedAddress;
  if (address)
    return (
      <FlowCard
        key="sent"
        icon={Mail}
        title="Verifique seu e-mail"
        description="Se existir uma conta vinculada a este e-mail, você receberá as instruções de recuperação."
      >
        <ResendEmail onResend={onRequest && (() => onRequest(address))} />
        <BackToLogin />
      </FlowCard>
    );
  return (
    <FlowCard
      icon={KeyRound}
      title="Esqueceu sua senha?"
      description="Informe seu e-mail corporativo para receber as instruções de recuperação."
    >
      <form method="dialog" noValidate onSubmit={submit}>
        <AuthInput
          icon={Mail}
          name="email"
          required
          type="email"
          autoComplete="email"
          placeholder="nome@empresa.com"
          label="E-mail corporativo"
          disabled={loading}
          error={error}
          onChange={(event) => {
            clear();
            if (error)
              setError(emailSchema.safeParse(event.target.value).error?.issues[0]?.message);
          }}
        />
        <AuthSubmitButton className="mt-6" loading={loading} loadingLabel="Enviando…">
          Enviar link de recuperação
        </AuthSubmitButton>
      </form>
      <AuthNotice message={notice} />
      <BackToLogin />
    </FlowCard>
  );
}

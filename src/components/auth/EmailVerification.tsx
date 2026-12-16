import { useState } from "react";
import { Check, Mail } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { AuthActionResult } from "@/lib/auth-validation";
import { FlowCard, BackToLogin } from "./FlowCard";
import { ResendEmail } from "./ResendEmail";
import { AuthSubmitButton } from "./AuthSubmitButton";
import { AuthNotice } from "./AuthNotice";

interface Props {
  maskedEmail?: string | undefined;
  verified?: boolean;
  onResend?: (() => Promise<AuthActionResult>) | undefined;
  onContinue?: () => void;
}
export function EmailVerification({ maskedEmail, verified, onResend, onContinue }: Props) {
  const [notice, setNotice] = useState<string | null>(null);
  if (verified)
    return (
      <FlowCard
        icon={Check}
        title="E-mail verificado!"
        description="Sua conta foi confirmada. Agora vamos configurar sua empresa."
      >
        <AuthSubmitButton
          type="button"
          onClick={() =>
            onContinue
              ? onContinue()
              : setNotice("A configuração da empresa ainda não está disponível.")
          }
        >
          Continuar
        </AuthSubmitButton>
        <AuthNotice message={notice} />
      </FlowCard>
    );
  return (
    <FlowCard
      icon={Mail}
      title="Confirme seu e-mail"
      description={
        maskedEmail ? (
          <>
            Enviamos um link de confirmação para seu e-mail.
            <strong className="mt-2 block break-all font-medium text-foreground">
              {maskedEmail}
            </strong>
          </>
        ) : (
          "Para confirmar seu endereço, abra o link recebido após o cadastro."
        )
      }
    >
      {maskedEmail && <ResendEmail onResend={onResend} />}
      <Link
        to="/cadastro"
        className="mx-auto mt-5 block w-fit text-center font-medium text-primary-glow hover:underline"
      >
        Alterar endereço de e-mail
      </Link>
      <BackToLogin />
    </FlowCard>
  );
}

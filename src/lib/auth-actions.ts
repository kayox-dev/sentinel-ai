import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";
import type { AuthActionResult, LoginValues } from "@/lib/auth-validation";

export type SocialProvider = "google" | "lovable";

export interface SignupValues {
  fullName: string;
  email: string;
  password: string;
}

const success: AuthActionResult = { status: "success" };

function failure(error: unknown, fallback: string): AuthActionResult {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code?: unknown }).code ?? "")
      : "";

  const messages: Record<string, string> = {
    invalid_credentials: "E-mail ou senha não conferem.",
    email_not_confirmed: "Confirme seu e-mail antes de entrar. Você pode reenviar a confirmação.",
    user_already_exists:
      "Já existe uma conta com este e-mail. Tente entrar ou recuperar sua senha.",
    over_email_send_rate_limit:
      "Muitas solicitações em pouco tempo. Aguarde antes de tentar novamente.",
    over_request_rate_limit: "Muitas tentativas em pouco tempo. Aguarde antes de tentar novamente.",
    same_password: "Escolha uma senha diferente da atual.",
    weak_password: "Escolha uma senha mais segura e tente novamente.",
    validation_failed: "Revise os dados informados e tente novamente.",
  };

  return { status: "error", message: messages[code] ?? fallback };
}

export async function signInAccount(values: LoginValues): Promise<AuthActionResult> {
  const { error } = await supabase.auth.signInWithPassword(values);
  return error
    ? failure(error, "Não foi possível entrar. Verifique seus dados e tente novamente.")
    : success;
}

export async function signUpAccount(values: SignupValues): Promise<AuthActionResult> {
  const { error } = await supabase.auth.signUp({
    email: values.email,
    password: values.password,
    options: {
      data: { full_name: values.fullName },
      emailRedirectTo: `${window.location.origin}/verificar-email`,
    },
  });
  return error ? failure(error, "Não foi possível criar sua conta. Tente novamente.") : success;
}

export async function signInWithSocial(provider: SocialProvider): Promise<AuthActionResult> {
  const result = await lovable.auth.signInWithOAuth(provider, {
    redirect_uri: window.location.origin,
  });
  return result.error
    ? failure(result.error, "Não foi possível continuar o acesso social. Tente novamente.")
    : success;
}

export async function requestPasswordReset(email: string): Promise<AuthActionResult> {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/redefinir-senha`,
  });
  return error
    ? failure(error, "Não foi possível solicitar a recuperação. Tente novamente.")
    : success;
}

export async function resendSignupEmail(email: string): Promise<AuthActionResult> {
  const { error } = await supabase.auth.resend({
    type: "signup",
    email,
    options: { emailRedirectTo: `${window.location.origin}/verificar-email` },
  });
  return error
    ? failure(error, "Não foi possível reenviar a confirmação. Tente novamente.")
    : success;
}

export async function updateRecoveredPassword(password: string): Promise<AuthActionResult> {
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return failure(error, "Não foi possível redefinir sua senha. Tente novamente.");

  // A recovery session ends here so the person can sign in with the new password.
  await supabase.auth.signOut();
  return success;
}

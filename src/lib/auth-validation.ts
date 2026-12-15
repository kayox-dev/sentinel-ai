import { z } from "zod";

/** Validation rules for the login form. Shared with future sign-up and recovery pages. */
export const emailSchema = z
  .string()
  .trim()
  .min(1, { message: "Informe seu e-mail corporativo." })
  .max(255, { message: "O e-mail deve ter no máximo 255 caracteres." })
  .email({ message: "Informe um e-mail válido, como nome@empresa.com." });

export const loginPasswordSchema = z
  .string()
  .min(1, { message: "Informe sua senha." })
  .max(128, { message: "A senha deve ter no máximo 128 caracteres." });

export const loginSchema = z.object({
  email: emailSchema,
  password: loginPasswordSchema,
});

export type LoginValues = z.infer<typeof loginSchema>;
export type LoginField = keyof LoginValues;
export type LoginErrors = Partial<Record<LoginField, string>>;

export type LoginValidation =
  | { ok: true; values: LoginValues }
  | { ok: false; errors: LoginErrors };

export function validateLogin(input: { email: string; password: string }): LoginValidation {
  const result = loginSchema.safeParse(input);
  if (result.success) return { ok: true, values: result.data };

  const errors: LoginErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if ((field === "email" || field === "password") && errors[field] === undefined) {
      errors[field] = issue.message;
    }
  }
  return { ok: false, errors };
}

/** Result of an auth action. No action is wired to a real service in this stage. */
export type AuthActionResult =
  | { status: "success" }
  | { status: "unavailable"; message: string }
  | { status: "error"; message: string };

export const AUTH_UNAVAILABLE = {
  login: "O acesso à plataforma ainda não está disponível. Nenhum dado foi enviado.",
  forgotPassword: "A recuperação de senha ainda não está disponível.",
  signUp: "A criação de conta ainda não está disponível.",
  google: "O acesso com Google ainda não está disponível.",
} as const;

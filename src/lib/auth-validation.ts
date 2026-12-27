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
  { ok: true; values: LoginValues } | { ok: false; errors: LoginErrors };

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

/** Result of an auth action. Routes use real services; unavailable is reserved for optional fallbacks. */
export type AuthActionResult =
  | { status: "success" }
  | { status: "unavailable"; message: string }
  | { status: "error"; message: string };

export const AUTH_UNAVAILABLE = {
  login: "O acesso à plataforma ainda não está disponível. Nenhum dado foi enviado.",
  forgotPassword: "A recuperação de senha ainda não está disponível.",
  signUp: "A criação de conta ainda não está disponível.",
  google: "O acesso com Google ainda não está disponível.",
  lovable: "O acesso com Lovable ainda não está disponível.",
} as const;

export const minimumPasswordLength = 12;
export const signupFields = ["fullName", "email", "password", "confirmation", "terms"] as const;
export type SignupField = (typeof signupFields)[number];
export type SignupErrors = Partial<Record<SignupField, string>>;
export function validateSignup(data: FormData) {
  const errors: SignupErrors = {};
  const get = (key: SignupField) => String(data.get(key) ?? "");
  if (!get("fullName").trim()) errors.fullName = "Informe seu nome completo.";
  else if (get("fullName").trim().length > 120)
    errors.fullName = "O nome deve ter no máximo 120 caracteres.";
  const email = emailSchema.safeParse(get("email"));
  if (!email.success) errors.email = email.error.issues[0]?.message ?? "Informe um e-mail válido.";
  Object.assign(errors, validatePasswords(data));
  if (!data.has("terms")) errors.terms = "Aceite os termos e a política para continuar.";
  return errors;
}
export function passwordStrength(value: string) {
  const n = [...value].length;
  const unique = new Set(value).size;
  const groups = [/\p{Ll}/u, /\p{Lu}/u, /\p{N}/u, /[^\p{L}\p{N}]/u].filter((re) =>
    re.test(value),
  ).length;
  if (!n) return 0;
  if (n < 8 || unique < 5) return 1;
  if (n < minimumPasswordLength || unique < 7) return 2;
  return (n >= 16 || groups >= 4) && unique >= 10 ? 4 : 3;
}

export function validatePasswords(data: FormData) {
  const errors: Pick<SignupErrors, "password" | "confirmation"> = {};
  const get = (key: "password" | "confirmation") => String(data.get(key) ?? "");
  const password = get("password");
  if (!password.trim()) errors.password = "Informe uma senha.";
  else if ([...password].length < minimumPasswordLength)
    errors.password = "Use pelo menos " + minimumPasswordLength + " caracteres.";
  else if (password.length > 128) errors.password = "Use no máximo 128 caracteres.";
  if (!get("confirmation")) errors.confirmation = "Confirme sua senha.";
  else if (password !== get("confirmation")) errors.confirmation = "As senhas não coincidem.";
  return errors;
}

export function maskEmail(email: string) {
  const [name, domain] = email.split("@");
  if (!name || !domain) return "•••@•••";
  const dot = domain.lastIndexOf(".");
  return (
    name.slice(0, 1) + "•••@" + domain.slice(0, 1) + "•••" + (dot > 0 ? domain.slice(dot) : "")
  );
}

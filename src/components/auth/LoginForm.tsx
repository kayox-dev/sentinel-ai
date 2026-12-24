import { useEffect, useRef, useState, type FormEvent } from "react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";

import { AuthInput } from "@/components/auth/AuthInput";
import { AuthLinkButton } from "@/components/auth/AuthLinkButton";
import { AuthNotice } from "@/components/auth/AuthNotice";
import { AuthSubmitButton } from "@/components/auth/AuthSubmitButton";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { LovableButton } from "@/components/auth/LovableButton";
import {
  AUTH_UNAVAILABLE,
  emailSchema,
  loginPasswordSchema,
  validateLogin,
  type AuthActionResult,
  type LoginErrors,
  type LoginField,
  type LoginValues,
} from "@/lib/auth-validation";

export interface LoginFormProps {
  /**
   * Integration points for the future auth step. While they are not provided, every
   * action only tells the person that it is not available: nothing leaves the browser.
   */
  onSubmit?: (values: LoginValues) => Promise<AuthActionResult>;
  onGoogle?: () => Promise<AuthActionResult>;
  onLovable?: () => Promise<AuthActionResult>;
  onForgotPassword?: () => void;
  onCreateAccount?: () => void;
}

/** Short, purely visual pause so the loading state of the button is perceivable. */
const LOCAL_FEEDBACK_MS = 600;

const fieldSchemas = { email: emailSchema, password: loginPasswordSchema } as const;

function fieldError(field: LoginField, value: string): string | undefined {
  const result = fieldSchemas[field].safeParse(value);
  return result.success ? undefined : result.error.issues[0]?.message;
}

export function LoginForm({
  onSubmit,
  onGoogle,
  onLovable,
  onForgotPassword,
  onCreateAccount,
}: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<"google" | "lovable" | null>(null);
  const [notice, setNotice] = useState<{ message: string; key: number } | null>(null);

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const announce = (message: string) =>
    setNotice((current) => ({ message, key: (current?.key ?? 0) + 1 }));

  const setFieldError = (field: LoginField, message: string | undefined) =>
    setErrors((current) => {
      const next = { ...current };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });

  const report = (result: AuthActionResult) => {
    if (result.status !== "success") announce(result.message);
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    const validation = validateLogin({ email, password });
    if (!validation.ok) {
      setErrors(validation.errors);
      setNotice(null);
      if (validation.errors.email) emailRef.current?.focus();
      else passwordRef.current?.focus();
      return;
    }

    setErrors({});
    setNotice(null);
    setLoading(true);
    try {
      if (onSubmit) {
        report(await onSubmit(validation.values));
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, LOCAL_FEEDBACK_MS));
        if (mounted.current) announce(AUTH_UNAVAILABLE.login);
      }
    } catch {
      if (mounted.current) announce("Não foi possível concluir o acesso. Tente novamente.");
    } finally {
      if (mounted.current) {
        // The password is never kept after an attempt.
        setPassword("");
        setShowPassword(false);
        setLoading(false);
      }
    }
  }

  async function handleSocial(provider: "google" | "lovable") {
    if (loading || socialLoading) return;
    const action = provider === "google" ? onGoogle : onLovable;
    if (!action) {
      announce(provider === "google" ? AUTH_UNAVAILABLE.google : AUTH_UNAVAILABLE.lovable);
      return;
    }
    setNotice(null);
    setSocialLoading(provider);
    try {
      report(await action());
    } catch {
      announce("Não foi possível continuar o acesso social. Tente novamente.");
    } finally {
      setSocialLoading(null);
    }
  }

  return (
    <>
      <AuthNotice message={notice?.message ?? null} noticeKey={notice?.key ?? 0} />

      <form noValidate onSubmit={handleSubmit} className="mt-7 flex flex-col gap-(--space-field)">
        <AuthInput
          ref={emailRef}
          label="E-mail corporativo"
          icon={Mail}
          type="email"
          name="email"
          inputMode="email"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="nome@empresa.com"
          maxLength={255}
          required
          value={email}
          error={errors.email}
          disabled={loading}
          onChange={(event) => {
            setEmail(event.target.value);
            if (errors.email) setFieldError("email", fieldError("email", event.target.value));
          }}
          onBlur={() => {
            if (email.trim() !== "") setFieldError("email", fieldError("email", email));
          }}
        />

        <AuthInput
          ref={passwordRef}
          label="Senha"
          icon={Lock}
          type={showPassword ? "text" : "password"}
          name="password"
          autoComplete="current-password"
          placeholder="••••••••"
          maxLength={128}
          required
          value={password}
          error={errors.password}
          disabled={loading}
          onChange={(event) => {
            setPassword(event.target.value);
            if (errors.password)
              setFieldError("password", fieldError("password", event.target.value));
          }}
          labelAction={
            <AuthLinkButton
              className="text-[15px]"
              onClick={() =>
                onForgotPassword ? onForgotPassword() : announce(AUTH_UNAVAILABLE.forgotPassword)
              }
            >
              Esqueci minha senha
            </AuthLinkButton>
          }
          trailing={
            <button
              type="button"
              aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
              aria-pressed={showPassword}
              disabled={loading}
              onClick={() => setShowPassword((visible) => !visible)}
              className="flex size-9 cursor-pointer items-center justify-center rounded-md text-foreground/90 transition-[color,background-color] duration-(--duration-fast) ease-(--ease-standard) hover:bg-accent hover:text-foreground active:bg-secondary disabled:cursor-not-allowed disabled:opacity-60"
            >
              {showPassword ? (
                <EyeOff aria-hidden="true" strokeWidth={1.75} className="size-[22px]" />
              ) : (
                <Eye aria-hidden="true" strokeWidth={1.75} className="size-[22px]" />
              )}
            </button>
          }
        />

        <AuthSubmitButton loading={loading} loadingLabel="Entrando…" className="mt-2.5">
          Entrar
        </AuthSubmitButton>
      </form>

      <div role="separator" aria-label="ou" className="my-6 flex items-center gap-4">
        <span className="h-px flex-1 bg-border" />
        <span aria-hidden="true" className="text-[15px] leading-none text-muted-foreground">
          ou
        </span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <div className="space-y-3">
        <GoogleButton
          disabled={loading || socialLoading !== null}
          onClick={() => void handleSocial("google")}
        />
        <LovableButton
          disabled={loading || socialLoading !== null}
          onClick={() => void handleSocial("lovable")}
        />
      </div>

      <p className="mt-6 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center text-base text-foreground/90">
        <span>Não tem uma conta?</span>
        <AuthLinkButton
          className="underline"
          onClick={() => (onCreateAccount ? onCreateAccount() : announce(AUTH_UNAVAILABLE.signUp))}
        >
          Criar conta
        </AuthLinkButton>
      </p>
    </>
  );
}

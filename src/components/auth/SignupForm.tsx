import { useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { User, Mail } from "lucide-react";
import { PasswordField } from "./PasswordField";
import { AuthInput } from "./AuthInput";
import { AuthLinkButton } from "./AuthLinkButton";
import { AuthNotice } from "./AuthNotice";
import { AuthSubmitButton } from "./AuthSubmitButton";
import { GoogleButton } from "./GoogleButton";
import { LovableButton } from "./LovableButton";
import {
  signupFields,
  validateSignup,
  type AuthActionResult,
  type SignupErrors,
  type SignupField,
} from "@/lib/auth-validation";

interface SignupFormProps {
  onGoogle?: () => Promise<AuthActionResult>;
  onLovable?: () => Promise<AuthActionResult>;
  onSubmit?: (data: FormData) => Promise<AuthActionResult>;
}

export function SignupForm({ onGoogle, onLovable, onSubmit }: SignupFormProps = {}) {
  const [errors, setErrors] = useState<SignupErrors>({});
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<"google" | "lovable" | null>(null);
  const [documentTitle, setDocumentTitle] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const feedback = useRef<HTMLDivElement>(null);
  function announce(message: string) {
    setNotice(message);
    requestAnimationFrame(() => feedback.current?.scrollIntoView({ block: "nearest" }));
  }
  const submitted = useRef(false);
  const touched = useRef(new Set<SignupField>());
  const [revision, reset] = useState(0);
  function check(form: HTMLFormElement) {
    const next = validateSignup(new FormData(form));
    if (!submitted.current)
      for (const key of signupFields) if (!touched.current.has(key)) delete next[key];
    setErrors(next);
    return next;
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading || socialLoading) return;
    const form = event.currentTarget;
    submitted.current = true;
    setNotice("");
    const errors = check(form);
    const first = signupFields.find((k) => errors[k]);
    if (first) {
      (form.elements.namedItem(first) as HTMLInputElement).focus();
      return;
    }
    const data = new FormData(form);
    submitted.current = false;
    touched.current.clear();
    reset((x) => x + 1);
    if (!onSubmit) {
      announce("O cadastro ainda não está disponível. Nenhum dado foi enviado.");
      return;
    }
    setLoading(true);
    try {
      const result = await onSubmit(data);
      if (result.status !== "success") announce(result.message);
    } catch {
      announce("Não foi possível concluir o cadastro. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }
  async function social(provider: "google" | "lovable") {
    if (loading || socialLoading) return;
    const action = provider === "google" ? onGoogle : onLovable;
    if (!action) {
      announce(
        provider === "google"
          ? "O cadastro com Google ainda não está disponível."
          : "O cadastro com Lovable ainda não está disponível.",
      );
      return;
    }
    setNotice("");
    setSocialLoading(provider);
    try {
      const result = await action();
      if (result.status !== "success") announce(result.message);
    } catch {
      announce("Não foi possível continuar o acesso social. Tente novamente.");
    } finally {
      setSocialLoading(null);
    }
  }
  function legal(title: string) {
    return (
      <a
        href="#legal"
        aria-haspopup="dialog"
        className="font-medium text-primary-glow underline-offset-4 hover:underline hover:brightness-115"
        onClick={(event) => {
          event.preventDefault();
          setDocumentTitle(title);
          dialog.current?.showModal();
        }}
      >
        {title}
      </a>
    );
  }
  return (
    <>
      <form
        method="dialog"
        className="signup-stack"
        noValidate
        onSubmit={submit}
        onBlur={(e) => {
          if (e.target instanceof HTMLInputElement) {
            touched.current.add(e.target.name as SignupField);
            check(e.currentTarget);
          }
        }}
        onChange={(e) => {
          setNotice("");
          check(e.currentTarget);
        }}
      >
        <AuthInput
          required
          name="fullName"
          label="Nome completo"
          autoComplete="name"
          placeholder="Seu nome completo"
          maxLength={120}
          icon={User}
          error={errors.fullName}
        />
        <AuthInput
          required
          name="email"
          label="E-mail corporativo"
          type="email"
          autoComplete="email"
          placeholder="nome@empresa.com"
          icon={Mail}
          error={errors.email}
        />
        <PasswordField key={"pw" + revision} error={errors.password} />
        <PasswordField key={"confirm" + revision} confirm error={errors.confirmation} />
        <div>
          <div className="flex items-start gap-2.5 text-sm leading-5 text-foreground/90">
            <input
              type="checkbox"
              id="terms"
              required
              name="terms"
              className="mt-0.5 size-4 shrink-0 cursor-pointer accent-primary"
              aria-labelledby="terms-copy"
              aria-invalid={!!errors.terms}
              aria-describedby={errors.terms ? "terms-error" : undefined}
            />
            <span id="terms-copy">
              <label className="cursor-pointer" htmlFor="terms">
                Li e concordo com os{" "}
              </label>
              {legal("Termos de Uso")}{" "}
              <label className="cursor-pointer" htmlFor="terms">
                e a{" "}
              </label>
              {legal("Política de Privacidade")}.
            </span>
          </div>
          {errors.terms && (
            <p role="alert" id="terms-error" className="mt-1 text-sm text-destructive-soft">
              {errors.terms}
            </p>
          )}
        </div>
        <AuthSubmitButton loading={loading} loadingLabel="Criando conta…">
          Criar conta
        </AuthSubmitButton>
      </form>
      <div className="flex flex-col gap-(--signup-gap) mt-(--signup-gap)">
        <div
          role="separator"
          aria-label="ou"
          className="flex items-center gap-4 text-[15px] leading-none text-muted-foreground"
        >
          <span className="h-px flex-1 bg-border" />
          ou
          <span className="h-px flex-1 bg-border" />
        </div>
        <GoogleButton
          disabled={loading || socialLoading !== null}
          onClick={() => void social("google")}
        />
        <LovableButton
          disabled={loading || socialLoading !== null}
          onClick={() => void social("lovable")}
        />
        <p className="text-center text-base text-foreground/90">
          Já possui uma conta?{" "}
          <Link
            className="ml-1 font-medium text-primary-glow underline underline-offset-4 hover:brightness-115"
            to="/login"
          >
            Entrar
          </Link>
        </p>
      </div>
      <div ref={feedback}>
        <AuthNotice message={notice} />
      </div>
      <dialog
        id="legal"
        ref={dialog}
        aria-labelledby="legal-title"
        className="m-auto w-[min(90vw,400px)] rounded-panel border border-border bg-card p-6 text-foreground backdrop:bg-black/65"
      >
        <h2 className="font-display text-xl font-semibold" id="legal-title">
          {documentTitle}
        </h2>
        <p className="my-4 text-muted-foreground">Este documento ainda não está disponível.</p>
        <AuthLinkButton onClick={() => dialog.current?.close()}>Fechar</AuthLinkButton>
      </dialog>
    </>
  );
}

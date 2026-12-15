import { useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { AuthInput } from "./AuthInput";
import { AuthLinkButton } from "./AuthLinkButton";
import { AuthNotice } from "./AuthNotice";
import { AuthSubmitButton } from "./AuthSubmitButton";
import { GoogleButton } from "./GoogleButton";
import {
  signupFields,
  minimumPasswordLength,
  passwordStrength,
  validateSignup,
  type SignupErrors,
  type SignupField,
} from "@/lib/auth-validation";

const levels = ["", "Fraca", "Razoável", "Boa", "Forte"];
const colors = [
  "",
  "text-destructive-soft",
  "text-strength-fair",
  "text-primary-glow",
  "text-strength-strong",
];
function PasswordField({
  confirm = false,
  error,
}: {
  confirm?: boolean;
  error: string | undefined;
}) {
  const [shown, show] = useState(false);
  const [active, focus] = useState(false);
  const [score, rate] = useState(0);
  const Icon = shown ? EyeOff : Eye;
  return (
    <div>
      <AuthInput
        name={confirm ? "confirmation" : "password"}
        label={confirm ? "Confirmar senha" : "Senha"}
        placeholder="••••••••"
        type={shown ? "text" : "password"}
        icon={Lock}
        required
        autoComplete="new-password"
        maxLength={128}
        error={error}
        onFocus={() => focus(true)}
        onBlur={() => focus(false)}
        onInput={(e) => {
          if (!confirm) rate(passwordStrength(e.currentTarget.value));
        }}
        trailing={
          <button
            type="button"
            aria-label={
              (shown ? "Ocultar " : "Mostrar ") + (confirm ? "confirmação de senha" : "senha")
            }
            onClick={() => show(!shown)}
            className="flex size-9 cursor-pointer items-center justify-center rounded-md text-foreground/90 transition-colors hover:bg-accent"
          >
            <Icon aria-hidden size={22} strokeWidth={1.75} />
          </button>
        }
      />
      {!confirm && (
        <div aria-live="polite" aria-atomic="true">
          {score > 0 && (
            <div className={"mt-2 flex items-center gap-3 text-sm " + colors[score]}>
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-border" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-current transition-all duration-(--duration-base)"
                  style={{ width: score * 25 + "%" }}
                />
              </div>
              <span>
                <span className="sr-only">Força da senha: </span>
                {levels[score]}
              </span>
            </div>
          )}
          {active && !error && (
            <p className="mt-1 text-sm text-muted-foreground">
              Use pelo menos {minimumPasswordLength} caracteres.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export function SignupForm({
  onGoogle,
  onSubmit,
}: { onGoogle?: () => void; onSubmit?: (data: FormData) => void } = {}) {
  const [errors, setErrors] = useState<SignupErrors>({});
  const [notice, setNotice] = useState("");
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
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    submitted.current = true;
    setNotice("");
    const errors = check(form);
    const first = signupFields.find((k) => errors[k]);
    if (first) {
      (form.elements.namedItem(first) as HTMLInputElement).focus();
      return;
    }
    if (onSubmit) onSubmit(new FormData(form));
    submitted.current = false;
    touched.current.clear();
    reset((x) => x + 1);
    if (!onSubmit) announce("O cadastro ainda não está disponível. Nenhum dado foi enviado.");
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
        <AuthSubmitButton>Criar conta</AuthSubmitButton>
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
          onClick={() =>
            onGoogle ? onGoogle() : announce("O cadastro com Google ainda não está disponível.")
          }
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

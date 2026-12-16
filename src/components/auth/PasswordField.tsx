import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { minimumPasswordLength, passwordStrength } from "@/lib/auth-validation";
import { AuthInput } from "./AuthInput";

const levels = ["", "Fraca", "Razoável", "Boa", "Forte"];
const colors = [
  "",
  "text-destructive-soft",
  "text-strength-fair",
  "text-primary-glow",
  "text-strength-strong",
];
export function PasswordField({
  confirm = false,
  newPassword = false,
  error,
}: {
  confirm?: boolean;
  newPassword?: boolean;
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
        label={
          newPassword
            ? confirm
              ? "Confirmar nova senha"
              : "Nova senha"
            : confirm
              ? "Confirmar senha"
              : "Senha"
        }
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

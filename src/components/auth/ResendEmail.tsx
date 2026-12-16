import { useEffect, useState } from "react";
import type { AuthActionResult } from "@/lib/auth-validation";
import { useAuthAction } from "@/hooks/use-auth-action";
import { AuthSubmitButton } from "./AuthSubmitButton";
import { AuthNotice } from "./AuthNotice";

const seconds = 60;
export function ResendEmail({
  onResend,
}: {
  onResend?: (() => Promise<AuthActionResult>) | undefined;
}) {
  const [deadline, setDeadline] = useState(() => Date.now() + seconds * 1000);
  const [remaining, setRemaining] = useState(seconds);
  const { run, loading, notice } = useAuthAction();
  useEffect(() => {
    const timer = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(left);
      if (!left) window.clearInterval(timer);
    }, 250);
    return () => window.clearInterval(timer);
  }, [deadline]);
  async function resend() {
    if (remaining || loading) return;
    if (await run(onResend, "O reenvio ainda não está disponível.")) {
      setRemaining(seconds);
      setDeadline(Date.now() + seconds * 1000);
    }
  }
  return (
    <>
      <AuthSubmitButton
        type="button"
        disabled={remaining > 0}
        loading={loading}
        loadingLabel="Reenviando…"
        onClick={resend}
        className="disabled:cursor-not-allowed disabled:opacity-65"
        aria-describedby="resend-time"
      >
        Reenviar e-mail
      </AuthSubmitButton>
      <p id="resend-time" className="mt-3 text-center text-sm tabular-nums text-muted-foreground">
        {remaining ? (
          <>
            Novo envio em <span role="timer">{remaining}s</span>
          </>
        ) : (
          "Você já pode solicitar outro envio."
        )}
      </p>
      <AuthNotice message={notice} />
    </>
  );
}

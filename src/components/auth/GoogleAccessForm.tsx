import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { GoogleButton } from "./GoogleButton";
import { AuthNotice } from "./AuthNotice";
import type { AuthActionResult } from "@/lib/auth-validation";

interface GoogleAccessFormProps {
  signup?: boolean;
  onGoogle: () => Promise<AuthActionResult>;
}

export function GoogleAccessForm({ signup = false, onGoogle }: GoogleAccessFormProps) {
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const busy = useRef(false);

  async function continueWithGoogle() {
    if (busy.current) return;
    busy.current = true;
    setLoading(true);
    setNotice("");
    try {
      const result = await onGoogle();
      if (result.status !== "success") setNotice(result.message);
    } catch {
      setNotice("Não foi possível continuar com Google. Tente novamente.");
    } finally {
      busy.current = false;
      setLoading(false);
    }
  }

  return (
    <div className="mt-7 space-y-6">
      <p className="text-base leading-relaxed text-muted-foreground">
        {signup
          ? "Crie sua conta usando o Google. Não é necessário criar uma senha na Sentinel AI."
          : "Use sua conta Google para acessar a Sentinel AI com segurança."}
      </p>
      <GoogleButton disabled={loading} onClick={() => void continueWithGoogle()} />
      {loading && (
        <p role="status" className="text-center text-sm text-muted-foreground">
          Conectando ao Google…
        </p>
      )}
      <AuthNotice message={notice} />
      <p className="text-center text-base text-foreground/90">
        {signup ? "Já possui uma conta? " : "Não tem uma conta? "}
        <Link
          to={signup ? "/login" : "/cadastro"}
          className="font-medium text-primary-glow underline underline-offset-4 hover:brightness-115"
        >
          {signup ? "Entrar" : "Criar conta"}
        </Link>
      </p>
    </div>
  );
}

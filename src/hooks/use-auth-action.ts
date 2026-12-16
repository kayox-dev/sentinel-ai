import { useState } from "react";
import type { AuthActionResult } from "@/lib/auth-validation";

export function useAuthAction() {
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  async function run(action: (() => Promise<AuthActionResult>) | undefined, unavailable: string) {
    if (!action) {
      setNotice(unavailable);
      return false;
    }
    setNotice(null);
    setLoading(true);
    try {
      const result = await action();
      if (result.status === "success") return true;
      setNotice(result.message);
    } catch {
      setNotice("Não foi possível concluir a solicitação. Tente novamente.");
    } finally {
      setLoading(false);
    }
    return false;
  }
  return { loading, notice, run, clear: () => setNotice(null) };
}

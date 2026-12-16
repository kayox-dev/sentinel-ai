// Opt-in UI fixtures. Production builds ignore preview parameters.
type Preview = "fluxo" | "sucesso" | "expirado" | "invalido" | "enviado";
export function previewState(search: Record<string, unknown>): { preview?: Preview } {
  if (!import.meta.env.DEV) return {};
  const state = search["preview"];
  if (
    state === "fluxo" ||
    state === "sucesso" ||
    state === "expirado" ||
    state === "invalido" ||
    state === "enviado"
  )
    return { preview: state };
  return {};
}
export const previewRequest = import.meta.env.DEV
  ? async () => {
      await new Promise((resolve) => setTimeout(resolve, 650));
      return { status: "success" } as const;
    }
  : undefined;

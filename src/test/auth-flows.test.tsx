import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ResendEmail } from "@/components/auth/ResendEmail";
import { maskEmail, validatePasswords } from "@/lib/auth-validation";
import { previewState } from "@/lib/auth-preview";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllEnvs();
});

describe("Confirmação e recuperação", () => {
  it("mascara o nome e o domínio", () => {
    expect(maskEmail("ana@empresa.com")).toBe("a•••@e•••.com");
    expect(maskEmail("inválido")).not.toContain("inválido");
  });
  it("ignora os parâmetros de prévia em produção", () => {
    vi.stubEnv("DEV", false);
    for (const preview of ["fluxo", "sucesso", "expirado", "invalido", "enviado"])
      expect(previewState({ preview })).toEqual({});
  });
  it("valida a nova senha sem exigir os campos de cadastro", () => {
    const data = new FormData();
    data.set("password", "curta");
    data.set("confirmation", "outra");
    expect(Object.keys(validatePasswords(data))).toEqual(["password", "confirmation"]);
    data.set("password", "Exemplo longo 123");
    data.set("confirmation", "Exemplo longo 123");
    expect(validatePasswords(data)).toEqual({});
  });
  it("bloqueia o reenvio por 60 segundos e reinicia após confirmação", async () => {
    vi.useFakeTimers();
    const resend = vi.fn(async () => ({ status: "success" as const }));
    render(<ResendEmail onResend={resend} />);
    const button = screen.getByRole("button");
    act(() => vi.advanceTimersByTime(59000));
    expect(button).toBeDisabled();
    expect(screen.getByRole("timer")).toHaveTextContent("1s");
    act(() => vi.advanceTimersByTime(1000));
    expect(button).toBeEnabled();
    await act(async () => {
      fireEvent.click(button);
    });
    expect(resend).toHaveBeenCalledTimes(1);
    expect(button).toBeDisabled();
    expect(screen.getByRole("timer")).toHaveTextContent("60s");
  });
  it("não reinicia o contador se o serviço estiver indisponível", async () => {
    vi.useFakeTimers();
    render(<ResendEmail />);
    act(() => vi.advanceTimersByTime(60000));
    const button = screen.getByRole("button");
    await act(async () => {
      fireEvent.click(button);
    });
    expect(button).toBeEnabled();
    expect(screen.getByRole("status")).toHaveTextContent("ainda não está disponível");
  });
});

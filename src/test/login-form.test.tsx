import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { LoginForm } from "@/components/auth/LoginForm";
import { AUTH_UNAVAILABLE } from "@/lib/auth-validation";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("LoginForm without an auth integration", () => {
  it("oferece e-mail, senha e Google, sem opção Lovable", async () => {
    const onSubmit = vi.fn(async () => ({ status: "error" as const, message: "Acesso recusado." }));
    const onGoogle = vi.fn(async () => ({ status: "success" as const }));
    render(<LoginForm onSubmit={onSubmit} onGoogle={onGoogle} />);
    expect(screen.getByLabelText("E-mail corporativo")).toBeInTheDocument();
    expect(screen.getByLabelText("Senha")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Lovable/ })).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("E-mail corporativo"), {
      target: { value: "nome@empresa.com" },
    });
    fireEvent.change(screen.getByLabelText("Senha"), { target: { value: "segredo" } });
    fireEvent.click(screen.getByRole("button", { name: /^Entrar$/ }));
    expect(await screen.findByText("Acesso recusado.")).toBeInTheDocument();
    expect(onSubmit).toHaveBeenCalledWith({ email: "nome@empresa.com", password: "segredo" });
    expect(screen.getByLabelText("Senha")).toHaveValue("");
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Continuar com Google" }));
    });
    expect(onGoogle).toHaveBeenCalledTimes(1);
  });

  it("sends nothing and says access is unavailable after a valid submit", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<LoginForm />);

    fireEvent.change(screen.getByLabelText("E-mail corporativo"), {
      target: { value: "nome@empresa.com" },
    });
    fireEvent.change(screen.getByLabelText("Senha"), { target: { value: "segredo" } });
    fireEvent.click(screen.getByRole("button", { name: "Entrar" }));

    expect(
      await screen.findByText(AUTH_UNAVAILABLE.login, undefined, { timeout: 3000 }),
    ).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(AUTH_UNAVAILABLE.login);
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(screen.getByLabelText("Senha")).toHaveValue("");
    expect(window.localStorage.length).toBe(0);
    expect(window.sessionStorage.length).toBe(0);
  });

  it("shows field errors instead of submitting an invalid e-mail", () => {
    render(<LoginForm />);

    fireEvent.change(screen.getByLabelText("E-mail corporativo"), { target: { value: "nome@" } });
    fireEvent.click(screen.getByRole("button", { name: "Entrar" }));

    expect(screen.getByLabelText("E-mail corporativo")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("Informe sua senha.")).toBeInTheDocument();
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it.each([
    ["Esqueci minha senha", AUTH_UNAVAILABLE.forgotPassword],
    ["Criar conta", AUTH_UNAVAILABLE.signUp],
    ["Continuar com Google", AUTH_UNAVAILABLE.google],
  ])("says %s is unavailable", (name, message) => {
    render(<LoginForm />);

    fireEvent.click(screen.getByRole("button", { name }));

    expect(screen.getByRole("status")).toHaveTextContent(message);
  });
});

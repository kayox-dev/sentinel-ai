import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GoogleAccessForm } from "@/components/auth/GoogleAccessForm";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    children,
    className,
  }: {
    to: string;
    children: React.ReactNode;
    className: string;
  }) => (
    <a href={to} className={className}>
      {children}
    </a>
  ),
}));

afterEach(cleanup);

describe("GoogleAccessForm", () => {
  it.each([false, true])("renderiza somente o botão Google, sem campos de credenciais (cadastro: %s)", (signup) => {
    render(<GoogleAccessForm signup={signup} onGoogle={vi.fn()} />);
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(screen.getByRole("button", { name: "Continuar com Google" })).toBeEnabled();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Senha")).not.toBeInTheDocument();
    expect(screen.queryByText(/Continuar com Lovable/)).not.toBeInTheDocument();
  });

  it("impede solicitações repetidas e informa falha sem simular acesso", async () => {
    let finish!: (value: { status: "error"; message: string }) => void;
    const onGoogle = vi.fn(
      () =>
        new Promise<{ status: "error"; message: string }>((resolve) => {
          finish = resolve;
        }),
    );
    render(<GoogleAccessForm onGoogle={onGoogle} />);
    const button = screen.getByRole("button", { name: "Continuar com Google" });
    fireEvent.click(button);
    fireEvent.click(button);
    expect(button).toBeDisabled();
    expect(onGoogle).toHaveBeenCalledTimes(1);
    await act(async () => finish({ status: "error", message: "Não foi possível continuar." }));
    expect(screen.getByText("Não foi possível continuar.")).toBeInTheDocument();
    expect(button).toBeEnabled();
  });
});

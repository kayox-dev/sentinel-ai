import { describe, expect, it } from "vitest";

import { validateLogin } from "@/lib/auth-validation";

describe("login validation", () => {
  it("accepts a well-formed corporate e-mail with a password and trims the e-mail", () => {
    const result = validateLogin({ email: "  nome@empresa.com ", password: "segredo" });

    expect(result).toEqual({
      ok: true,
      values: { email: "nome@empresa.com", password: "segredo" },
    });
  });

  it("rejects an e-mail in the wrong format", () => {
    const result = validateLogin({ email: "nome@empresa", password: "segredo" });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.email).toMatch(/e-mail válido/);
      expect(result.errors.password).toBeUndefined();
    }
  });

  it("requires both the e-mail and the password", () => {
    const result = validateLogin({ email: "", password: "" });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.email).toBe("Informe seu e-mail corporativo.");
      expect(result.errors.password).toBe("Informe sua senha.");
    }
  });
});

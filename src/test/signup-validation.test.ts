import { describe, expect, it } from "vitest";
import { passwordStrength, signupFields, validateSignup } from "@/lib/auth-validation";

describe("Cadastro", () => {
  it("limita o nome completo a 120 caracteres", () => {
    const data = new FormData();
    data.set("fullName", "a".repeat(121));
    data.set("email", "nome@empresa.com");
    data.set("password", "Exemplo longo 123");
    data.set("confirmation", "Exemplo longo 123");
    data.set("terms", "on");
    expect(validateSignup(data).fullName).toBe("O nome deve ter no máximo 120 caracteres.");
  });
  it("exige todos os campos e o aceite", () => {
    expect(Object.keys(validateSignup(new FormData()))).toEqual(signupFields);
  });

  it("valida os campos relacionados de novo quando a senha muda", () => {
    const data = new FormData();
    data.set("fullName", "Ana Silva");
    data.set("email", "ana@");
    data.set("password", "curta");
    data.set("confirmation", "exemplo de teste");
    data.set("terms", "on");
    expect(Object.keys(validateSignup(data))).toEqual(["email", "password", "confirmation"]);
    data.set("email", "ana@example.com");
    data.set("password", "exemplo de teste");
    expect(validateSignup(data)).toEqual({});
  });

  it.each([
    ["", 0],
    ["aaaaaaaaaaaaaaaa", 1],
    ["abcdefgh", 2],
    ["abcdefgh1234", 3],
    ["Abcdefgh1234!xy", 4],
  ] as const)("classifica a força da senha do exemplo %#", (value, level) => {
    expect(passwordStrength(value)).toBe(level);
  });
});

import { z } from "zod";

// Regras compartilhadas entre login e cadastro (espelham back/src/schemas/clube.schema.ts)
const usuarioSchema = z
  .string({ error: "Informe o nome de usuário." })
  .trim()
  .min(1, "Informe o nome de usuário.");

const senhaSchema = z
  .string({ error: "Informe a senha." })
  .min(4, "A senha deve ter no mínimo 4 caracteres.")
  .refine((senha) => senha.trim().length > 0, "A senha não pode conter somente espaços.")
  // Buffer não existe no navegador; TextEncoder conta os bytes do mesmo jeito.
  .refine(
    (senha) => new TextEncoder().encode(senha).length <= 72,
    "A senha deve ocupar no máximo 72 bytes em UTF-8."
  );

export const loginSchema = z.object({
  usuario: usuarioSchema,
  senha: senhaSchema,
});

export const clubeSchema = z
  .object({
    nome: z
      .string({ error: "Informe o nome do clube." })
      .trim()
      .min(1, "Informe o nome do clube."),
    usuario: usuarioSchema,
    email: z
      .string({ error: "Informe um e-mail válido." })
      .trim()
      .toLowerCase()
      .pipe(z.email("Informe um e-mail válido.")),
    senha: senhaSchema,
    confSenha: z
      .string({ error: "Confirme a senha." })
      .min(1, "Confirme a senha."),
  })
  //Cria uma regra personalizada para conferir a senha e a confSenha
  .refine((dados) => dados.senha === dados.confSenha, {
    message: "A senha e a confirmação devem ser iguais.",
    path: ["confSenha"],
  });
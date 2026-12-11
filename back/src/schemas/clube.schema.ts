import { Buffer } from "node:buffer";
import { z } from "zod";

// Define e normaliza o contrato de cadastro; campos extras não entram nos dados validados.
export const clubeSchema = z.object({
    nome: z.string({ error: "Informe o nome do clube." })
        .trim().min(1, "Informe o nome do clube."),
    usuario: z.string({ error: "Informe o nome de usuário." })
        .trim().min(1, "Informe o nome de usuário."),
    // A normalização acontece antes da validação, da consulta de duplicidade e da gravação.
    email: z.string({ error: "Informe um e-mail válido." })
        .trim().toLowerCase().pipe(z.email("Informe um e-mail válido.")),
    // A senha mantém os espaços originais; apenas uma senha formada só por espaços é recusada.
    senha: z.string({ error: "Informe a senha." })
        .min(4, "A senha deve ter no mínimo 4 caracteres.")
        .refine((senha) => senha.trim().length > 0, "A senha não pode conter somente espaços.")
        // BCrypt considera somente os primeiros 72 bytes; rejeitar o excesso evita truncamento.
        .refine((senha) => Buffer.byteLength(senha, "utf8") <= 72,
            "A senha deve ocupar no máximo 72 bytes em UTF-8."),
    confSenha: z.string({ error: "Confirme a senha." })
        .min(1, "Confirme a senha."),
}).refine((dados) => dados.senha === dados.confSenha, {
    message: "A senha e a confirmação devem ser iguais.",
    path: ["confSenha"],
});

// Reutiliza as políticas de cadastro: usuário com trim e case preservado, senha sem trim.
// No login não há nome, e-mail ou confirmação, mas o mínimo e o limite BCrypt são os mesmos.
export const loginSchema = z.object({
    usuario: clubeSchema.shape.usuario,
    senha: clubeSchema.shape.senha,
});

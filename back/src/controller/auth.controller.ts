import type { Request, Response } from "express";
import { Prisma } from "../generated/prisma/client.js";
import { clubeSchema } from "../schemas/clube.schema.js";
import { AuthService } from "../services/auth.service.js";

const authService = new AuthService();

// Recebe o cadastro HTTP, valida seu conteúdo e devolve somente dados públicos do clube.
export class AuthController {

    // O corpo JSON é validado antes de seguir ao Service; confSenha serve só para conferência.
    async create(req: Request, res: Response) {
        try {
            const resultado = clubeSchema.safeParse(req.body);
            if (!resultado.success) {
                return res.status(400).json({
                    error: resultado.error.issues[0]?.message ?? "Dados de cadastro inválidos.",
                });
            }

            const { nome, usuario, email, senha } = resultado.data;
            const clube = await authService.create({ nome, usuario, email, senha });
            return res.status(201).json(clube);
        } catch (erro) {
            // Somente estas mensagens controladas do Service podem sair como conflito.
            if (erro instanceof Error && (erro.message === "E-mail já cadastrado."
                || erro.message === "Nome de usuário já cadastrado.")) {
                return res.status(409).json({ error: erro.message });
            }

            // O banco também impede duplicidade quando duas requisições chegam simultaneamente.
            if (erro instanceof Prisma.PrismaClientKnownRequestError && erro.code === "P2002") {
                return res.status(409).json({ error: "E-mail ou nome de usuário já cadastrado." });
            }
            return res.status(500).json({ error: "Não foi possível cadastrar o clube." });
        }
    }
}

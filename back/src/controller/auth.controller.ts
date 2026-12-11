import type { Request, Response } from "express";
import { Prisma } from "../generated/prisma/client.js";
import { clubeSchema, loginSchema } from "../schemas/clube.schema.js";
import { AuthService } from "../services/auth.service.js";

const authService = new AuthService();

// As mesmas opções identificam o cookie no login e no logout; produção com HTTPS exige secure: true.
const cookieOptions = {
    httpOnly: true,
    secure: false,
    sameSite: "lax" as const,
    path: "/",
};

// Recebe cadastro e autenticação HTTP, valida os dados e não expõe credenciais nas respostas.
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

    // Recebe as credenciais pelo JSON e guarda o JWT apenas em um cookie HTTP de um dia.
    async login(req: Request, res: Response) {
        try {
            const resultado = loginSchema.safeParse(req.body);
            if (!resultado.success) {
                return res.status(400).json({
                    error: resultado.error.issues[0]?.message ?? "Dados de login inválidos.",
                });
            }

            const { usuario, senha } = resultado.data;
            const { token } = await authService.login(usuario, senha);
            res.cookie("token", token, { ...cookieOptions, maxAge: 24 * 60 * 60 * 1000 });
            return res.status(200).json({ success: true });
        } catch (erro) {
            if (erro instanceof Error && erro.message === "Usuário ou senha inválidos.") {
                return res.status(401).json({ error: "Usuário ou senha inválidos." });
            }
            return res.status(500).json({ error: "Não foi possível realizar o login." });
        }
    }

    // Remove o cookie com o mesmo caminho e opções, sem reutilizar sua validade no clearCookie.
    async logout(req: Request, res: Response) {
        res.clearCookie("token", cookieOptions);
        return res.status(200).json({ success: true });
    }
}

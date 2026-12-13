import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { prisma } from "../prisma/client.js";
import type { AuthPayload } from "../tipos/auth-payload.js";

// Usa a mesma variável do login e impede iniciar a API sem uma chave configurada.
if (!process.env.JWT_SECRET || !process.env.JWT_SECRET.trim()) {
    throw new Error("Configure JWT_SECRET no arquivo .env antes de iniciar a API.");
}
const jwtSecret = process.env.JWT_SECRET;

// Autentica o cookie antes do CRUD; a autorização sobre cada jogador fica no Service.
export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
    const token = req.cookies?.token;
    if (typeof token !== "string" || !token) {
        return res.status(401).json({ error: "Autenticação necessária." });
    }

    let payload: jwt.JwtPayload | string;
    try {
        // verify confere assinatura e expiração; decode não seria suficiente para autenticar.
        payload = jwt.verify(token, jwtSecret, { algorithms: ["HS256"] });
    } catch {
        return res.status(401).json({ error: "Autenticação necessária." });
    }

    // Tokens emitidos pelo login possuem ID inteiro positivo e validade de um dia.
    if (typeof payload !== "object" || payload === null
        || typeof payload.id !== "number" || !Number.isInteger(payload.id)
        || payload.id <= 0 || payload.id > 2147483647
        || typeof payload.exp !== "number" || !Number.isFinite(payload.exp)) {
        return res.status(401).json({ error: "Autenticação necessária." });
    }

    try {
        // Um token ainda assinado não pode autenticar um clube que já foi excluído.
        const clube = await prisma.clube.findUnique({
            where: { id: payload.id },
            select: { id: true },
        });
        if (!clube) {
            return res.status(401).json({ error: "Autenticação necessária." });
        }
        const user: AuthPayload = { id: clube.id };
        res.locals.user = user;
    } catch {
        // Falha no banco não é confundida com credenciais inválidas e não expõe detalhes.
        return res.status(500).json({ error: "Não foi possível verificar a autenticação." });
    }

    return next();
}

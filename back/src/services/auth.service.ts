import bcrypt from "bcrypt";
import { prisma } from "../prisma/client.js";

// Centraliza o cadastro do clube e a geração do hash, sem implementar autenticação.
export class AuthService {

    // Recebe os campos já validados e normalizados, sem a confirmação da senha.
    async create(dados: { nome: string; usuario: string; email: string; senha: string; }) {
        const existeEmail = await prisma.clube.findUnique({
            where: { email: dados.email },
            select: { id: true },
        });
        if (existeEmail) {
            throw new Error("E-mail já cadastrado.");
        }

        const existeUsuario = await prisma.clube.findUnique({
            where: { usuario: dados.usuario },
            select: { id: true },
        });
        if (existeUsuario) {
            throw new Error("Nome de usuário já cadastrado.");
        }

        // O custo 10 segue a Aula 17; await aguarda o hash antes de persistir o clube.
        const senhaHashed = await bcrypt.hash(dados.senha, 10);
        return await prisma.clube.create({
            data: {
                nome: dados.nome,
                usuario: dados.usuario,
                email: dados.email,
                senha: senhaHashed,
            },
            // A seleção impede que senha ou hash façam parte do objeto devolvido ao cliente.
            select: {
                id: true,
                nome: true,
                usuario: true,
                email: true,
                createdAt: true,
            },
        });
    }
}

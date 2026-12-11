import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../prisma/client.js";

// Interrompe a inicialização com uma orientação clara, sem utilizar uma chave padrão.
if (!process.env.JWT_SECRET || !process.env.JWT_SECRET.trim()) {
    throw new Error("Configure JWT_SECRET no arquivo .env antes de iniciar a API.");
}
const jwtSecret = process.env.JWT_SECRET;

// Centraliza o cadastro, a verificação das credenciais e a geração do token do clube.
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

    // Busca pelo usuário já validado; a senha mantém os espaços recebidos no cadastro.
    async login(usuario: string, senha: string) {
        const clube = await prisma.clube.findUnique({
            where: { usuario },
            select: { id: true, senha: true },
        });

        // A mesma mensagem evita revelar se o usuário existe ou se somente a senha falhou.
        if (!clube || !await bcrypt.compare(senha, clube.senha)) {
            throw new Error("Usuário ou senha inválidos.");
        }

        // O payload contém apenas o ID; iat e exp são preenchidos pela biblioteca.
        const token = jwt.sign({ id: clube.id }, jwtSecret, {
            algorithm: "HS256",
            expiresIn: "1d",
        });
        return { token };
    }
}

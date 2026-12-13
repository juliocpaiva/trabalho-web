import { prisma } from "../prisma/client.js";

// Centraliza as operações de persistência dos jogadores, sem tratar requisições HTTP.
export class JogadorService {

    // Cadastra os quatro atributos recebidos; o schema gera o ID e a data de cadastro.
    async create(dados: { nome: string; numero: number; imagem: string; posicao: string; }, clubeId: number) {
        // A seleção explícita evita repassar campos como id e createdAt ao Prisma.
        await prisma.jogador.create({
            data: {
                nome: dados.nome,
                imagem: dados.imagem,
                numero: dados.numero,
                posicao: dados.posicao,
                // O Controller fornece este ID a partir do middleware de autenticação.
                clubeId,
            },
        });
    }

    // Exclui pelo ID e clube; ausência ou outro proprietário gera o mesmo P2025.
    async delete(id: number, clubeId: number) {
        await prisma.jogador.delete({
            where: { id, clubeId },
        });
    }

    // Retorna somente os jogadores do clube, em ordem crescente pelo número da camisa.
    async findAll(clubeId: number) {
        return await prisma.jogador.findMany({
            where: { clubeId },
            orderBy: { numero: "asc" },
        });
    }

    // Busca pelo ID e clube; retorna null se não existir ou pertencer a outro clube.
    async findById(id: number, clubeId: number) {
        return await prisma.jogador.findUnique({
            where: { id, clubeId },
        });
    }

    // Atualiza somente o jogador do clube autenticado; ausência ou outro clube gera P2025.
    async update(id: number, clubeId: number, dados: { nome: string; numero: number; imagem: string; posicao: string; }) {
        // IDs e createdAt ficam fora dos dados alteráveis; clubeId participa apenas da busca.
        await prisma.jogador.update({
            where: { id, clubeId },
            data: {
                nome: dados.nome,
                imagem: dados.imagem,
                numero: dados.numero,
                posicao: dados.posicao,
            },
        });
    }
}

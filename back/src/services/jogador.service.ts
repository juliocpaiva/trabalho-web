import { prisma } from "../prisma/client.js";

// Centraliza as operações de persistência dos jogadores, sem tratar requisições HTTP.
export class JogadorService {

    // Cadastra os quatro atributos recebidos; o schema gera o ID e a data de cadastro.
    async create(dados: { nome: string; numero: number; imagem: string; posicao: string; }) {
        // A seleção explícita evita repassar campos como id e createdAt ao Prisma.
        await prisma.jogador.create({
            data: {
                nome: dados.nome,
                imagem: dados.imagem,
                numero: dados.numero,
                posicao: dados.posicao,
            },
        });
    }

    // Exclui pelo ID recebido; se não existir, o Prisma rejeita a operação com P2025.
    async delete(id: number) {
        await prisma.jogador.delete({
            where: { id },
        });
    }

    // Retorna todos os jogadores em um array, ainda sem filtros ou ordenação definida.
    async findAll() {
        return await prisma.jogador.findMany();
    }

    // Busca pela chave primária recebida e retorna o jogador ou null quando não existir.
    async findById(id: number) {
        return await prisma.jogador.findUnique({
            where: { id },
        });
    }

    // Atualiza os quatro atributos do jogador localizado por id; ausência gera P2025.
    async update(id: number, dados: { nome: string; numero: number; imagem: string; posicao: string; }) {
        // O ID participa apenas da busca; ID e createdAt ficam fora dos dados alteráveis.
        await prisma.jogador.update({
            where: { id },
            data: {
                nome: dados.nome,
                imagem: dados.imagem,
                numero: dados.numero,
                posicao: dados.posicao,
            },
        });
    }
}

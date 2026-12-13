import type { Request, Response } from "express";
import { Prisma } from "../generated/prisma/client.js";
import { JogadorService } from "../services/jogador.service.js";
import type { AuthPayload } from "../tipos/auth-payload.js";

const jogadorService = new JogadorService();

// Recebe HTTP, valida os dados básicos e delega a persistência ao Service.
export class JogadorController {

    // Extrai somente os atributos editáveis do JSON e confirma a criação com HTTP 201.
    async create(req: Request, res: Response) {
        try {
            const { nome, imagem, numero, posicao } = req.body ?? {};
            if (!this.dadosValidos(nome, imagem, numero, posicao)) {
                return res.status(400).json({ error: "Informe nome, imagem e posição como textos não vazios e número como inteiro." });
            }

            // O proprietário vem exclusivamente do middleware, nunca de req.body.clubeId.
            const user = res.locals.user as AuthPayload;
            await jogadorService.create({ nome, imagem, numero, posicao }, user.id);
            return res.status(201).json({ message: "Jogador cadastrado com sucesso." });
        } catch (erro) {
            return this.tratarErro(res, erro);
        }
    }

    // O ID vem da URL; apenas inteiros positivos compatíveis com o schema são aceitos.
    async delete(req: Request, res: Response) {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
            return res.status(400).json({ error: "ID de jogador inválido." });
        }

        try {
            const user = res.locals.user as AuthPayload;
            await jogadorService.delete(id, user.id);
            return res.status(200).json({ message: "Jogador excluído com sucesso." });
        } catch (erro) {
            return this.tratarErro(res, erro);
        }
    }

    // Usa o ID somente para localizar o registro e o corpo para os quatro campos editáveis.
    async update(req: Request, res: Response) {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
            return res.status(400).json({ error: "ID de jogador inválido." });
        }

        try {
            const { nome, imagem, numero, posicao } = req.body ?? {};
            if (!this.dadosValidos(nome, imagem, numero, posicao)) {
                return res.status(400).json({ error: "Informe nome, imagem e posição como textos não vazios e número como inteiro." });
            }

            const user = res.locals.user as AuthPayload;
            await jogadorService.update(id, user.id, { nome, imagem, numero, posicao });
            return res.status(200).json({ message: "Jogador atualizado com sucesso." });
        } catch (erro) {
            return this.tratarErro(res, erro);
        }
    }

    // Devolve o array do Service em JSON, sem acrescentar filtros ou ordenação.
    async findAll(req: Request, res: Response) {
        try {
            const user = res.locals.user as AuthPayload;
            const jogadores = await jogadorService.findAll(user.id);
            return res.status(200).json(jogadores);
        } catch (erro) {
            return this.tratarErro(res, erro);
        }
    }

    // Converte o parâmetro da URL e distingue um ID inválido de um registro inexistente.
    async findById(req: Request, res: Response) {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
            return res.status(400).json({ error: "ID de jogador inválido." });
        }

        try {
            const user = res.locals.user as AuthPayload;
            const jogador = await jogadorService.findById(id, user.id);
            if (!jogador) {
                return res.status(404).json({ error: "Jogador não encontrado." });
            }
            return res.status(200).json(jogador);
        } catch (erro) {
            return this.tratarErro(res, erro);
        }
    }

    // Confere o contrato básico e os limites do tipo Int do Prisma, sem a regra de camisa 1–99.
    private dadosValidos(nome: unknown, imagem: unknown, numero: unknown, posicao: unknown) {
        return typeof nome === "string" && nome.trim().length > 0
            && typeof imagem === "string" && imagem.trim().length > 0
            && typeof posicao === "string" && posicao.trim().length > 0
            && typeof numero === "number" && Number.isInteger(numero)
            && numero >= -2147483648 && numero <= 2147483647;
    }

    // Traduz erros conhecidos sem devolver consultas, caminhos ou mensagens internas do banco.
    private tratarErro(res: Response, erro: unknown) {
        if (erro instanceof Prisma.PrismaClientKnownRequestError) {
            if (erro.code === "P2025") {
                return res.status(404).json({ error: "Jogador não encontrado." });
            }
            if (erro.code === "P2002") {
                return res.status(409).json({ error: "Conflito nos dados do jogador." });
            }
        }
        return res.status(500).json({ error: "Não foi possível concluir a operação com jogadores." });
    }
}

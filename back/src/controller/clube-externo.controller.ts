import type { Request, Response } from "express";
import { ClubeExternoService } from "../services/clube-externo.service.js";

const clubeExternoService = new ClubeExternoService();

// Traduz falhas conhecidas sem expor mensagens, credenciais ou o corpo de erro do fornecedor.
const errosCatalogo: Record<string, { status: number; mensagem: string }> = {
    CATALOGO_SEM_TOKEN: { status: 503, mensagem: "Catálogo de clubes não configurado." },
    CATALOGO_TIMEOUT: { status: 504, mensagem: "A consulta de clubes demorou demais. Tente novamente mais tarde." },
    CATALOGO_INDISPONIVEL: { status: 503, mensagem: "Catálogo de clubes temporariamente indisponível." },
    CATALOGO_LIMITE: { status: 503, mensagem: "Limite de consultas de clubes atingido. Tente novamente mais tarde." },
    CATALOGO_ACESSO_NEGADO: { status: 502, mensagem: "Não foi possível consultar o fornecedor de clubes." },
    CATALOGO_RESPOSTA_INVALIDA: { status: 502, mensagem: "O fornecedor retornou dados de clubes inválidos." },
};

// Disponibiliza o catálogo público, separado dos cadastros de clubes da aplicação.
export class ClubeExternoController {

    async findAll(req: Request, res: Response) {
        try {
            const clubes = await clubeExternoService.findAll();
            return res.status(200).json(clubes);
        } catch (erro) {
            const conhecido = erro instanceof Error && Object.hasOwn(errosCatalogo, erro.message)
                ? errosCatalogo[erro.message] : undefined;
            if (conhecido) return res.status(conhecido.status).json({ error: conhecido.mensagem });
            return res.status(500).json({ error: "Não foi possível consultar o catálogo de clubes." });
        }
    }
}

import { z } from "zod";

// Confere apenas os campos utilizados pelo catálogo; outros dados do fornecedor são descartados.
const respostaSchema = z.object({
    teams: z.array(z.object({
        id: z.number().int().positive(),
        name: z.string().trim().min(1),
        // O fornecedor admite escudo desconhecido; URLs aceitas usam HTTP ou HTTPS.
        crest: z.string().url().regex(/^https?:\/\//).nullable(),
    })),
});

// Consulta a football-data.org sem vincular seu catálogo às contas de clubes no SQLite.
export class ClubeExternoService {

    // Busca nomes e escudos da Série A; a chave permanece exclusivamente no servidor.
    async findAll() {
        const token = process.env.FOOTBALL_DATA_API_TOKEN?.trim();
        if (!token) {
            throw new Error("CATALOGO_SEM_TOKEN");
        }

        let resposta: Response;
        try {
            resposta = await fetch("https://api.football-data.org/v4/competitions/BSA/teams", {
                headers: { "X-Auth-Token": token, Accept: "application/json" },
                signal: AbortSignal.timeout(10000),
                // Não encaminha a credencial a outro endereço caso o fornecedor redirecione.
                redirect: "error",
            });
        } catch (erro) {
            if (erro instanceof Error && (erro.name === "TimeoutError" || erro.name === "AbortError")) {
                throw new Error("CATALOGO_TIMEOUT");
            }
            throw new Error("CATALOGO_INDISPONIVEL");
        }

        if (resposta.status === 429) throw new Error("CATALOGO_LIMITE");
        if (resposta.status === 401 || resposta.status === 403) throw new Error("CATALOGO_ACESSO_NEGADO");
        if (!resposta.ok) throw new Error("CATALOGO_INDISPONIVEL");

        let dados: unknown;
        try {
            dados = await resposta.json();
        } catch (erro) {
            if (erro instanceof Error && (erro.name === "TimeoutError" || erro.name === "AbortError")) {
                throw new Error("CATALOGO_TIMEOUT");
            }
            throw new Error("CATALOGO_RESPOSTA_INVALIDA");
        }

        const resultado = respostaSchema.safeParse(dados);
        if (!resultado.success) throw new Error("CATALOGO_RESPOSTA_INVALIDA");

        // Expõe somente o contrato do Mini BID, inclusive escudo null quando não disponível.
        return resultado.data.teams.map((clube) => ({
            idExterno: clube.id,
            nome: clube.name,
            escudo: clube.crest,
        }));
    }
}

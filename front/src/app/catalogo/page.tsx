import { getClubesExternos } from "@/services/clube-externo";
import "./catalogo.css";
import { ClubeExterno } from "@/tipos/clube-externo";
import Link from "next/link";


export default async function CatalogoPage() {
  let clubes: ClubeExterno[] = [];
  let erro = "";

  // try/catch aqui é seguro: não há redirect/notFound dentro dele
  try {
    clubes = await getClubesExternos();
  } catch (e) {
    erro = e instanceof Error ? e.message : "Catálogo indisponível.";
  }

  return (
    <main className="catalogo">
      <h1>Catálogo de clubes</h1>
      <p className="catalogo-sub">Clubes da Série A brasileira</p>

      {erro && <p className="catalogo-erro">{erro}</p>}

      {!erro && clubes.length === 0 && <p className="catalogo-erro">Nenhum clube encontrado.</p>}

      <div className="catalogo-grid">
        {clubes.map((clube) => (
          <div key={clube.idExterno} className="catalogo-card">
            {clube.escudo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={clube.escudo} alt={`Escudo do ${clube.nome}`} />
            ) : (
              <div className="catalogo-sem-escudo">⚽</div>
            )}
            <h2>{clube.nome}</h2>
          </div>
        ))}
      </div>

      <p className="Voltar">Volte para o seu clube aqui!</p>
      <Link href={`/jogadores/`}>
          Voltar
        </Link>

      <p className="catalogo-atribuicao">Football data provided by the Football-Data.org API</p>
    </main>
  );
}
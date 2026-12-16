import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import JogadoresGrid from "@/componentes/JogadoresGrid/JogadoresGrid";
import { Jogador } from "@/tipos/jogador";
import "./jogadores.css";

export default async function JogadoresPage() {
  const cookieStore = await cookies();

  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/jogadores`, {
    headers: { Cookie: cookieStore.toString() },
    cache: "no-store",
  });

  if (response.status === 401) redirect("/login");
  if (!response.ok) throw new Error("Erro ao buscar jogadores.");

  const jogadores: Jogador[] = await response.json();

  return (
    <main className="pagina-jogadores">
  <header className="pagina-cabecalho">
    <h1>Elenco do clube</h1>
    <Link href="/jogadores/criar" className="btn-adicionar">
      + Adicionar jogador
    </Link>
  </header>

  <JogadoresGrid jogadores={jogadores} />
</main>
  );
}
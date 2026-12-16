import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import JogadorForm from "@/componentes/JogadorForm/JogadorForm";
import { Jogador } from "@/tipos/jogador";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

// Server Component: roda no servidor do Next, não no navegador
export default async function EditarJogadorPage({ params }: Props) {
  // Pega o id da URL (/jogadores/5/editar -> "5")
  const { id } = await params;

  // Lê os cookies da requisição (onde está o token do login)
  const cookieStore = await cookies();

  // Busca o jogador no back, repassando o cookie manualmente,
  // porque o servidor do Next não tem o cookie do navegador
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/jogadores/${id}`, {
    headers: { Cookie: cookieStore.toString() },
    cache: "no-store", // sempre dados atuais, sem cache
  });

  // 401: não está logado (ou token expirou) -> vai para o login
  if (response.status === 401) redirect("/login");

  // 404: jogador não existe ou é de outro clube -> página "não encontrado"
  if (response.status === 404) notFound();

  // Qualquer outro erro: lança exceção (o Next mostra a tela de erro)
  if (!response.ok) throw new Error("Erro ao buscar jogador.");

  const jogador: Jogador = await response.json();

  // Renderiza o formulário já preenchido (modo edição)
  return <JogadorForm jogador={jogador} />;
}
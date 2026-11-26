import JogadorForm from "@/componentes/JogadorForm/JogadorForm";
import { getJogador, getJogadores } from "@/services/jogador.services";


interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditarJogadorPage({ params }: Props) {
  const { id } = await params;

  

}
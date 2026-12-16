"use client";

import { useRouter } from "next/navigation";
import { Jogador } from "@/tipos/jogador";

import { deleteJogador } from "@/services/jogador.services";
import JogadorCard from "../JogadorCard/JogadorCard";
import '@/componentes/JogadoresGrid/JogadoresGrid.css'


interface Props {
  jogadores: Jogador[];
}

export default function JogadoresGrid({ jogadores }: Props) {

  const router = useRouter()

  async function Handledelete(id:number) {
    await deleteJogador(id);
    router.refresh();
  }

  const JogadorMap = jogadores.map((f)=>{
    return <JogadorCard
      key={f.id}
      jogador={f}
      onDelete={Handledelete}
    />
  });

  return(
    <div className="grid">
      {JogadorMap}
    </div>
    
  )
  
}
"use client";

import Link from "next/link";
import { Jogador } from "@/tipos/jogador"
import '@/componentes/JogadorCard/JogadorCard.css';
import Image from "next/image";

interface JogadorCardProps {
  jogador: Jogador;
  onDelete: (id: number) => void;
}

function urlValida(valor: string) {
  try {
    const url = new URL(valor);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export default function JogadorCard({ jogador, onDelete}: JogadorCardProps) {
    return (
    <div className="card">
      {urlValida(jogador.imagem) ? (
        <Image
          src={jogador.imagem}
          alt={jogador.nome}
          width={300}
          height={300}
          className="card-img"
          unoptimized
        />
      ) : (
        <div className="card-img card-img-vazio">Sem imagem</div>
      )}

      <div className="card-titulo">
        <h2>{jogador.nome}</h2>
        <span className="Card-posicao"> ⚽ {jogador.posicao} </span>
      </div>
      
      <p> 👕 {jogador.numero} </p>


      <div className="btn-acoes">
        <Link href={`/jogadores/${jogador.id}/editar`}>
          Editar
        </Link>

        <button onClick={() => onDelete?.(jogador.id)}>
          Excluir
        </button>
      </div>
    </div>
  );
}
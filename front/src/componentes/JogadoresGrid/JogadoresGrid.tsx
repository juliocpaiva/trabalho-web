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

  
}
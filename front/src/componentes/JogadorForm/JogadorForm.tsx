"use client";

import '@/componentes/JogadorForm/JogadorForm.css'
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Jogador } from "@/tipos/jogador";
import {
  createJogadores,
  updateJogador,
} from "@/services/jogador.services"

interface Props {
  jogador?: Jogador;
}

export default function JogadorForm({ jogador }: Props) {

    

    
}
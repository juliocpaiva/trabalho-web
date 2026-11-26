"use client";

import Link from "next/link";
import { Jogador } from "@/tipos/jogador"
import '@/componentes/JogadorCard/JogadorCard.css';
import Image from "next/image";

interface JogadorCardProps {
  jogador: Jogador;
  onDelete: (id: number) => void;
}

export default function JogadorCard({ jogador, onDelete}: JogadorCardProps) {
  
}
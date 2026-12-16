"use client";

import '@/componentes/JogadorForm/JogadorForm.css'
import { useState } from "react";
import { useRouter } from "next/navigation";

import { Jogador, Posicao } from '@/tipos/jogador';
import { createJogadores, updateJogador } from '@/services/jogador.services';
import { toast } from 'sonner';

interface Props {
  jogador?: Jogador;
}

export default function JogadorForm({ jogador }: Props) {
  const router = useRouter();


    const [nome, setNome] = useState(
    jogador?.nome ?? ""
    );

    const [imagem, setImagem] = useState(
    jogador?.imagem ?? ""
    );

    const [numero, setNumero] = useState(
    jogador?.numero ?? 1
    );

    const [posicao, setPosicao] = useState<Posicao | "">(jogador?.posicao ?? "");

   
    async function handleSubmit( e: React.SyntheticEvent) {
        e.preventDefault();

        try {
      new URL(imagem);
    } catch {
      toast.error("Informe uma URL de imagem válida (ex.: https://...).");
      return;
    }
    if (!nome.trim()) {
      toast.error("Informe o nome do jogador.");
      return;
    }
    if (!Number.isInteger(numero) || numero < 1 || numero > 99) {
      toast.error("O número da camisa deve ser de 1 a 99.");
      return;
    }
    if (!posicao) {
      toast.error("Selecione a posição.");
      return;
    }
        //Dados que serão enviados ao Back
        const payload = {
            nome,
            imagem,
            numero,
            posicao
        };
        //Duas confições para criar se o jogador não existe, ou atualizar quando ele ja existe
        try {
          if (jogador) {
            await updateJogador(jogador.id, payload);
            toast.success("Jogador atualizado!"); 
          } else {
            await createJogadores(payload);
            toast.success("Jogador cadastrado!"); 
          }
        router.push("/jogadores");
        router.refresh();
        }catch (error) {
      
      toast.error(error instanceof Error ? error.message : "Erro ao salvar jogador.");
    }
  }

    return (
        <form onSubmit={handleSubmit} className="jogador-form">
        <h1>
        {jogador
            ? "Editar Jogador"
            : "Novo Jogador"}
        </h1>
        <div className="form-input">
            <input
                value={nome}
                onChange={(e) =>
                setNome(e.target.value)
            }
            placeholder="Nome"
        />
        </div>
        <div className="form-input">
            <input
                type="url"
                value={imagem}
                onChange={(e) =>
                setImagem(e.target.value)
                }
            placeholder="URL Imagem"
        />
        </div>
        <div className="form-input">
            <input
                type="number"
                defaultValue={numero}
                onChange={(e) =>
                setNumero(Number(e.target.value))
                }
            />
            
        </div>
        <div className="form-input">
            <select
              value={posicao}
              onChange={(e) => setPosicao(e.target.value as Posicao)}
            >
              <option value="">Selecione a posição</option>
              <option value="Goleiro">Goleiro</option>
              <option value="Defensor">Defensor</option>
              <option value="Meio-campista">Meio-campista</option>
              <option value="Atacante">Atacante</option>
            </select>
        </div>
        <button type="submit">
            Salvar
        </button>
        </form>
    );
}
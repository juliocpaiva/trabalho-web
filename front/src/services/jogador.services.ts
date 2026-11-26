import {Jogador, CreateJogadorDTO, UpdateJogadorDTO} from "@/tipos/jogador";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL;


//Exemplo já implementado
export async function getJogadores(): Promise<Jogador[]>
{
    const response = await fetch(`${API_URL}/jogadores`);
    const dados = await response.json();
    return dados;

}

export async function getJogador(id: string): Promise<Jogador> {

}

export async function createJogadores(jogador: CreateJogadorDTO): Promise<void>
{

}


export async function updateJogador(id: number, jogador: UpdateJogadorDTO): Promise<void>
{

}

export async function deleteJogador(id: number): Promise<void>
{

}
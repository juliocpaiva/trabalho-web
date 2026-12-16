export type Posicao = "Goleiro" | "Defensor" | "Meio-campista" | "Atacante";

export interface Jogador {
    id: number;
    nome: string;
    imagem: string;
    numero: number;
    posicao: Posicao;
}

export interface CreateJogadorDTO  {
    nome: string;
    imagem: string;
    numero: number;
    posicao: Posicao;
}

export interface UpdateJogadorDTO  {
    nome: string;
    imagem: string;
    numero: number;
    posicao: Posicao;
}


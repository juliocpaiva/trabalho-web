export interface Jogador {
    id: number;
    nome: string;
    imagem: string;
    numero: number;
    posicao: string;
}

export interface CreateJogadorDTO  {
    nome: string;
    imagem: string;
    numero: number;
    posicao: string;
}

export interface UpdateJogadorDTO  {
    numero: number;
}

import {Jogador, CreateJogadorDTO, UpdateJogadorDTO} from "@/tipos/jogador";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL;


//Exemplo já implementado - CRUD completo
export async function getJogadores(): Promise<Jogador[]>
{   
    
    const response = await fetch(`${API_URL}/jogadores`, {
    credentials: "include"
    });

    if(!response.ok)
    {
      const corpo = await response.text();
      throw new Error(`Erro ao buscar Jogadores  ${corpo}`);
    }
    const dados = await response.json();
    console.log("dados da API:", dados);
    return dados;

    

}

export async function getJogador(id: string): Promise<Jogador> {
  const response = await fetch(`${API_URL}/jogadores/${id}`, {
    credentials: "include"
  });

  if (!response.ok)
  {
    throw new Error("Erro ao atualizar jogadores(as)")
  }

  return await response.json();
  
}

export async function createJogadores(jogador: CreateJogadorDTO): Promise<void>
{
  const response = await fetch(`${API_URL}/jogadores`, {
    method: "POST",
    credentials: "include",
    headers:{
      "Content-type": "application/json"
    },
    body: JSON.stringify(jogador)
  });

  if (!response.ok)
  {
    throw new Error("Erro ao criar Jogador")
  }
}


export async function updateJogador(id: number, jogador: UpdateJogadorDTO): Promise<void>
{
  const response = await fetch(`${API_URL}/jogadores/${id}`, {
    method: "PUT",
    credentials: "include",
    headers:{
      "Content-type": "application/json"
    },
    body: JSON.stringify(jogador)
  });

  if (!response.ok)
  {
    throw new Error("Erro ao atualizar jogadores(as)")
  }
  
}

export async function deleteJogador(id: number): Promise<void>
{
  const response = await fetch(`${API_URL}/jogadores/${id}`, {
    method: "DELETE",
    credentials: "include"

  });

  if (!response.ok)
  {
    throw new Error("Erro ao atualizar deletar(as)")
  }
  
}
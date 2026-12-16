import { Clube, CreateClubeDTO, LoginDTO } from "@/tipos/auth";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL;


//Criar um clube - Cadastro
export async function createClube(dados: CreateClubeDTO): Promise<Clube>
{
  //Requisição HTTP para o back
  const response = await fetch(`${API_URL}/auth/create`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type":"application/json"
    },
    body: JSON.stringify(dados)
  });

  if (!response.ok)
  {
    throw new Error("Erro ao Criar clubes")
  }

  return await response.json();
  

}

//Login do Clube - Logar
export async function login(dados: LoginDTO): Promise<void> {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-type": "application/json"
    },
    body: JSON.stringify(dados)
  });

  if (!response.ok)
  {
    throw new Error("Erro ao Logar no Clube")
  }
  
}
//Logout - Sair do login 
export async function logout(): Promise<void>
{
  const response = await fetch(`${API_URL}/auth/logout`, {
    method: "POST",
    credentials: "include"
  });

  if (!response.ok)
  {
    throw new Error("Erro ao deslogar")
  }
}
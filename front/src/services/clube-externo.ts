import { ClubeExterno } from "@/tipos/clube-externo";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL;


export async function clubeexterno(id: string): Promise<ClubeExterno[]> {
  const response = await fetch(`${API_URL}/clube-externos/${id}`)

  if (!response.ok)
  {
    throw new Error("Erro no catalago de clubes externos")
  }
  

  return await response.json();
  
}
export async function getClubesExternos(): Promise<ClubeExterno[]>
{   
    
    const response = await fetch(`${API_URL}/clubes-externos`, {
    credentials: "include"
    });

    if(!response.ok)
    {
      const corpo = await response.text();
      throw new Error(`Erro ao buscar Clubes  ${corpo}`);
    }
    const dados = await response.json();
    console.log("dados da API:", dados);
    return dados;

    

}

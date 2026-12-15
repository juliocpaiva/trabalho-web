import { ClubeExterno } from "@/tipos/clube-externo";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL;


//Exemplo já implementado

export async function clubeexterno(id: string): Promise<ClubeExterno[]> {
  const response = await fetch(`${API_URL}/clube-externos/${id}`)

  if (!response.ok)
  {
    throw new Error("Erro no catalago de clubes externos")
  }

  return await response.json();
  
}


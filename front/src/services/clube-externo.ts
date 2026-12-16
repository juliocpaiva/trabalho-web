import { ClubeExterno } from "@/tipos/clube-externo";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL;

  //Carrega a lista dos clubes da API externa do Catalogo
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

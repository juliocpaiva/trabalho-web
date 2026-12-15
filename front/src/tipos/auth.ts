

export interface LoginDTO{
    usuario: string,
    senha: string; 
}

export interface LoginResponse{
    success: boolean
}

export interface CreateClubeDTO {
  nome: string;
  usuario: string;
  email: string;
  senha: string;
  confSenha: string;
}

export interface Clube {
  id: number;
  nome: string;
  usuario: string;
  email: string;
  createdAt: string;
}


"use client"

import { loginSchema } from "@/schemas/auth.schema";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { login } from "@/services/auth.services";
import { toast } from "sonner";
import Link from "next/link";
import "@/componentes/LoginForm/LoginForm.css"
export default function Logar(){

    const [usuario,setUsuario] = useState("")
    const[senha,setSenha] = useState("")

    const router = useRouter()

    const handleSubmit = async (e: React.SyntheticEvent) =>{

        
        e.preventDefault();
        //Tratamento dos Valores - ZOD, Validar os Campos
        
        const result = loginSchema.safeParse({
            //nomes coincidentes
            usuario,
            senha,
        })

        //se der errado
        if(!result.success){
            toast.error(result.error.issues[0].message);
            return;
        }
        
        //Mandar para o servidor do megabrain
        try{
            await login ({usuario,senha});
            toast.success("Login realizado com sucesso")
            router.push('/jogadores');
            router.refresh()

        }
        catch (error)
        {
            toast.error(error instanceof Error? error.message: "Usuario ou senha invalido");
        }

    }

    return(
            
        <form onSubmit={handleSubmit} className="create-form">
            
            {/* Validação da Email*/}
            <div className="div-input">
                <input type="text"
                    value={usuario}
                    onChange={(e)=> setUsuario(e.target.value)}
                    placeholder="Usuario"
                    aria-label="Usuario"
                />
            </div>
            {/* Validação da Senha*/}
            <div className="div-input">
                <input type="password"
                    value={senha}
                    onChange={(e)=> setSenha(e.target.value)}
                    placeholder="Senha"
                    aria-label="Senha"
                    />
            </div>
            <button type="submit" className="button-submit">
                Entrar
            </button>
            <p>
                Não tem conta? <Link href="/cadastro">Cadastre seu clube</Link>
            </p>
        </form>
    )

    }


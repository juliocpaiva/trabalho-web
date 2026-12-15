"use client"

import { clubeSchema } from "@/schemas/auth.schema";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClube } from "@/services/auth.services";
import { toast } from "sonner";
import styles from "./CreateForm.module.css";

export default function Create(){

    const [nome,setNome] = useState("")
    const [usuario,setUsuario] = useState("")
    const [email,setEmail] = useState("")
    const [senha,setSenha] = useState("")
    const[confSenha,setConfSenha] = useState("")

    const router = useRouter()

    const handleSubmit = async (e: React.SyntheticEvent) =>{

        
        e.preventDefault();
        //Tratamento dos Valores - ZOD, Validar os Campos
        
        const result = clubeSchema.safeParse({
            //nomes coincidentes
            nome,
            usuario,
            email,
            senha,
            confSenha
        })

        //se der errado
        if(!result.success){
            toast.error(result.error.issues[0].message);
            return;
        }
        
        //Mandar para o servidor do megabrain
        try{
            await createClube ({nome,usuario,email,senha,confSenha});
            toast.success("Cadastro realizado com sucesso")
            router.push('/login');

        }
        catch (error)
        {
            toast.error(error instanceof Error? error.message: "Cadastro invalido");
        }

    }

    return(
            
        <form onSubmit={handleSubmit} className="create-form">
            
            {/* Validação da Email*/}
            <div className={styles.campo}>
                <input type="text"
                    value={nome}
                    onChange={(e)=> setNome(e.target.value)}
                    placeholder="Nome"
                    aria-label="Nome"
                />
            </div>
            <div className={styles.campo}>
                <input type="text"
                    value={usuario}
                    onChange={(e)=> setUsuario(e.target.value)}
                    placeholder="Usuario"
                    aria-label="Usuario"
                    />
            </div>
            <div className={styles.campo}>
                <input type="email"
                    value={email}
                    onChange={(e)=> setEmail(e.target.value)}
                    placeholder="email"
                    aria-label="email"
                    />
            </div>
            <div className={styles.campo}>
                <input type="password"
                    value={senha}
                    onChange={(e)=> setSenha(e.target.value)}
                    placeholder="Senha"
                    aria-label="Senha"
                    />
            </div>
            {/* Validação da Senha*/}
            <div className={styles.campo}>
                <input type="password"
                    value={confSenha}
                    onChange={(e)=> setConfSenha(e.target.value)}
                    placeholder="Confirmar Senha"
                    aria-label="Confirmar Senha"
                    />
            </div>
            <button type="submit" className={styles.botao}>
                Cadastrar
            </button>
            
        </form>
    )

    }


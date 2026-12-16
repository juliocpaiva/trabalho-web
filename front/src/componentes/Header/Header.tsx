import "@/componentes/Header/Header.css";
import { cookies } from "next/headers";
import Link from "next/link";
import BotaoSair from "../Logout/Logout";

export default async function Header(){

    const cookieStore = await cookies()
    const logado = cookieStore.has("token")
    return(
        <header className='header'>
                <nav>
                    <ul>
                        <li><a href="#">Sobre</a></li>| 
                        <li><a href="http://localhost:3000/catalogo">Mini-BID</a></li>
                    </ul>
                </nav>
                <div>
                    <ul>
                        <li>{logado ? <BotaoSair /> : <Link href="/login">Login</Link>}</li>
                    </ul>
                </div>
        </header>
    )
}
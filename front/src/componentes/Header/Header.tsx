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
                        <li><Link href="/sobre">Sobre</Link></li>
                        <li><Link href="/catalogo">Mini-BID</Link></li>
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
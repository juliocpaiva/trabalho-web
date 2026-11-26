import "@/componentes/Header/Header.css";

export default async function Header(){

  
    return(
        <header className='header'>
                <nav>
                    <ul>
                        <li><a href="#">Sobre</a></li>| 
                        <li><a href="#">Mini-BID</a></li>
                    </ul>
                </nav>
                <div>
                    <ul>
                        <li><a href="#">Login</a></li> 
                    </ul>
                </div>
        </header>
    )
}
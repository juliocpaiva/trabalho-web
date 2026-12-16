import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const ROTAS_PUBLICAS = ["/login", "/cadastro"];
const ROTAS_LIVRES = ["/sobre"];

// Pergunta ao back-end se o token vale. Devolve o status (0 se o back não respondeu).
async function statusDoToken(token: string): Promise<number> {
  try {
    const resposta = await fetch(`${API_URL}/jogadores`, {
      headers: { Cookie: `token=${token}` },
      cache: "no-store",
    });
    return resposta.status;
  } catch {
    return 0;
  }
}

function irParaLogin(request: NextRequest) {
  const resposta = NextResponse.redirect(new URL("/login", request.url));
  resposta.cookies.delete("token");
  return resposta;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token");

  if (ROTAS_LIVRES.includes(pathname)) 
    {
        return NextResponse.next();
    }

  // Páginas públicas: se já está logado (token válido), vai para o elenco
  if (ROTAS_PUBLICAS.includes(pathname)) {
    if (token && (await statusDoToken(token.value)) === 200) {
      return NextResponse.redirect(new URL("/jogadores", request.url));
    }
    return NextResponse.next();
  }

  // Páginas privadas: sem cookie, vai para o login
  if (!token) {
    return irParaLogin(request);
  }

  // Com cookie: o back-end diz se o token é inválido ou expirou
  if ((await statusDoToken(token.value)) === 401) {
    return irParaLogin(request);
  }
  

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
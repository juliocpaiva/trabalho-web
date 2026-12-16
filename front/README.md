# Mini-BID — Frontend

Interface web do Mini-BID, sistema acadêmico de gerenciamento de elencos de futebol. Cada clube se cadastra, faz login e gerencia somente o seu próprio elenco. O front também exibe um catálogo de clubes da Série A brasileira.

## Tecnologias

- Next.js 16
- React 19
- TypeScript
- CSS
- Zod (validação dos formulários)
- Sonner (notificações)

## Pré-requisitos

- Node.js
- npm
- Backend da pasta `back/` configurado e em execução quando for iniciar os testes.

## 1. Configurar o backend

O backend está na pasta `../back/` deste projeto.

Siga as instruções do README do backend e configure o servidor para executar na porta **3001**.

A API deverá estar disponível em:

```text
http://localhost:3001
```

Mantenha o backend em execução enquanto utiliza o frontend.

## 2. Configurar o frontend

Abra o terminal na pasta `front/`.

Instale as dependências:

```bash
npm install
```

## 3. Configurar a variável de ambiente

Na raiz do projeto frontend, crie um arquivo chamado `.env`.

Informe o endereço da API do backend:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

A variável `NEXT_PUBLIC_API_URL` define o endereço utilizado pelos serviços do frontend para realizar as requisições HTTP à API (ao backend). Lembre-se que a porta do backend foi configurada para 3001.

Use sempre `localhost` (e não `127.0.0.1`), pois o cookie de login e o CORS do backend dependem disso.

## 4. Executar o frontend

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

A aplicação estará disponível em:

http://localhost:3000

Observe que o frontend executa na porta 3000, e o backend na porta 3001.

Outros comandos: `npm run build` compila o projeto e `npm start` executa a compilação.

## Páginas

| Rota | Acesso | Descrição |
| --- | --- | --- |
| `/login` | Público | Login do clube |
| `/cadastro` | Público | Cadastro de clube |
| `/jogadores` | Privado | Elenco do clube logado |
| `/jogadores/criar` | Privado | Cadastro de jogador |
| `/jogadores/[id]/editar` | Privado | Edição de jogador |
| `/catalogo` | Privado | Catálogo de clubes da Série A |

## Funcionalidades

- Cadastro, login e logout de clubes.
- CRUD de jogadores: nome, URL da imagem, número da camisa (1 a 99) e posição (Goleiro, Defensor, Meio-campista ou Atacante).
- Exclusão com confirmação.
- Catálogo de clubes com escudos, vindo do backend.
- Mensagens de erro vindas da API (dados inválidos, login incorreto, camisa repetida, etc.).
- Validação dos formulários de login e cadastro com Zod.

## Autenticação e proteção de rotas

O backend grava o JWT em um cookie `token` (`httpOnly`). O frontend não lê nem gera o token.

- No navegador, as requisições usam `credentials: "include"` para enviar o cookie.
- Nas páginas de servidor (listagem e edição), o cookie é lido com `cookies()` e encaminhado no cabeçalho `Cookie`.
- A proteção das rotas fica centralizada em `src/proxy.ts` (no Next.js 16, o antigo `middleware.ts` passou a se chamar `proxy.ts`):
  - `/login` e `/cadastro` são públicos.
  - As demais rotas exigem o cookie `token`; sem ele, o usuário é redirecionado para `/login`.
  - Com cookie, o proxy consulta o backend. Se ele responder 401 (token inválido ou expirado), o cookie é removido e o usuário vai para `/login`.
  - Quem valida o JWT é somente o backend.

## Estrutura resumida

```text
front/
├── next.config.ts
├── package.json
└── src/
    ├── proxy.ts          # proteção das rotas privadas
    ├── app/              # páginas (login, cadastro, jogadores, catalogo)
    ├── componentes/      # Header, Footer, formulários, JogadorCard, JogadoresGrid
    ├── services/         # chamadas HTTP à API
    ├── schemas/          # validação com Zod
    └── tipos/            # tipos e DTOs
```

Os services do frontend apenas chamam a API com `fetch`; quem acessa o banco são os services do backend.

## Catálogo externo

O catálogo usa a rota pública `GET /clubes-externos` do backend, que depende do `FOOTBALL_DATA_API_TOKEN` configurado somente no `.env` do backend. Sem a chave, o catálogo exibe uma mensagem de indisponibilidade e o restante do sistema continua funcionando.

Football data provided by the Football-Data.org API.
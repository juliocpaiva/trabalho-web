# Mini BID — Back-end

API acadêmica para cadastro de clubes e gerenciamento de jogadores. Possui cadastro, login e logout de clubes e CRUD protegido. Todo jogador pertence a um clube, e cada clube acessa somente seu próprio elenco. Uso somente em desenvolvimento local.

## Tecnologias e pré-requisitos

Node.js 24+, npm, Express, TypeScript, Prisma 7, SQLite, BCrypt, Zod e JWT.

## Instalação

Na raiz do repositório:

~~~sh
cd back
npm ci --ignore-scripts
npm rebuild better-sqlite3@12.11.1 @prisma/engines prisma esbuild bcrypt
~~~

Esse procedimento preserva o lockfile e evita a compilação desnecessária do better-sqlite3 13 em algumas versões do npm. O rebuild prepara os demais pacotes que precisam de scripts de instalação.

## Variáveis de ambiente

O arquivo .env.example contém somente configurações genéricas:

~~~env
DATABASE_URL="file:./dev.db"
JWT_SECRET=
FOOTBALL_DATA_API_TOKEN=
~~~

Execute o comando abaixo em back/ para criar .env se necessário e gerar uma chave aleatória sem exibi-la. Valores existentes são preservados, incluindo uma JWT_SECRET já configurada.

~~~sh
node -e "
const fs = require('node:fs');
const { randomBytes } = require('node:crypto');
const { parse } = require('dotenv');
if (!fs.existsSync('.env')) fs.copyFileSync('.env.example', '.env');
let text = fs.readFileSync('.env', 'utf8');
if (!parse(text).JWT_SECRET?.trim()) {
  const line = 'JWT_SECRET=' + randomBytes(48).toString('hex');
  text = /^JWT_SECRET\s*=/m.test(text)
    ? text.replace(/^JWT_SECRET\s*=.*$/m, line)
    : text + '\n' + line + '\n';
  fs.writeFileSync('.env', text);
}
"
~~~

Não versione .env nem compartilhe a chave real. A API informa um erro de configuração ao iniciar sem JWT_SECRET.

## Prisma e SQLite

Execute os comandos em back/:

~~~sh
npx --no-install prisma validate
npx --no-install prisma db push
npx --no-install prisma generate
~~~

O schema fica em prisma/schema.prisma. A URL local cria o arquivo dev.db em back/. prisma.config.ts configura o CLI, e src/prisma/client.ts cria a conexão da aplicação. Em bancos existentes, revise alterações antes de sincronizar e não utilize flags de reset ou perda de dados.

Bancos antigos com jogadores sem clube exigem uma decisão de migração antes de sincronizar o vínculo obrigatório; não atribua clubes arbitrariamente.

Ao atualizar um banco anterior sem o índice de camisas, db push pode interromper pela inclusão da unicidade. Faça backup e confira se há números repetidos no mesmo clube antes de executar a criação aditiva abaixo. Ela não remove registros e falha se houver duplicidade; nesse caso, interrompa e alinhe a correção dos dados, sem renumerar jogadores arbitrariamente.

~~~sh
echo 'CREATE UNIQUE INDEX "Jogador_clubeId_numero_key" ON "Jogador"("clubeId", "numero");' | npx --no-install prisma db execute --stdin
npx --no-install prisma db push
~~~

Se RUST_LOG estiver definido no ambiente, use info ao criar o SQLite. Em PowerShell, isso pode ser feito com $env:RUST_LOG = 'info' no terminal atual.

## Execução

~~~sh
npm run dev
~~~

Outros comandos: npm run build compila, npm start executa a compilação e npm run prisma:studio abre a interface do banco.

API: http://localhost:3001. Front-end: http://localhost:3000. Use localhost nas duas URLs, inclusive na variável NEXT_PUBLIC_API_URL do front-end.

## Estrutura resumida

~~~text
back/
├── prisma/schema.prisma
├── prisma.config.ts
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── controller/
│   ├── routes/
│   ├── services/
│   ├── middleware/auth.middleware.ts
│   ├── tipos/auth-payload.ts
│   ├── schemas/clube.schema.ts
│   └── prisma/client.ts
├── .env.example
└── package.json
~~~

Routes encaminham as requisições, Controllers validam e respondem HTTP, e Services utilizam o Prisma para acessar o SQLite. O cliente gerado, banco local, dependências e compilação não são versionados.

## Endpoints

| Método | Endpoint | Sucesso |
| --- | --- | --- |
| GET | /jogadores | 200, array de jogadores |
| GET | /jogadores/:id | 200, jogador |
| POST | /jogadores | 201, message |
| PUT | /jogadores/:id | 200, message |
| DELETE | /jogadores/:id | 200, message |
| POST | /auth/create | 201, dados públicos do clube |
| POST | /auth/login | 200, success e cookie |
| POST | /auth/logout | 200, success e remoção do cookie |
| GET | /clubes-externos | Público: 200, catálogo de nomes e escudos |

Todas as rotas /jogadores exigem o cookie token. O middleware verifica assinatura HS256, expiração, ID válido e existência do clube, e disponibiliza res.locals.user ao Controller. O Service restringe suas operações pelo clube autenticado. Cadastro, login e logout permanecem públicos.

Erros usam {"error":"mensagem"}: 400 para dados inválidos, 401 para credenciais incorretas ou autenticação ausente/inválida, 404 para jogador inexistente ou de outro clube, 409 para duplicidade e 500 para erro interno. Os dois casos de 404 têm a mesma resposta. JSON malformado pode receber uma resposta HTML genérica do Express, sem detalhes internos.

## Regras dos jogadores

- Número da camisa: inteiro de 1 a 99, no cadastro e na edição; valores inválidos recebem 400.
- Camisa única por clube, garantida no banco por @@unique([clubeId, numero]); conflito recebe 409. Clubes diferentes podem repetir números, e a edição pode manter o próprio número.
- Posições exatas: Goleiro, Defensor, Meio-campista e Atacante. Outros valores recebem 400.
- A listagem retorna somente o elenco do clube autenticado, em ordem crescente de número. ID, data e clube proprietário não são editáveis pelo cliente.

## Exemplos essenciais

POST /jogadores e PUT /jogadores/:id recebem os quatro atributos:

~~~json
{
  "nome": "Jogador Exemplo",
  "imagem": "https://example.com/jogador.png",
  "numero": 10,
  "posicao": "Meio-campista"
}
~~~

O ID vem da URL na edição e exclusão. ID, createdAt e clubeId não são campos editáveis pelo cliente.

POST /auth/create:

~~~json
{
  "nome": "Clube Exemplo",
  "usuario": "clube_exemplo",
  "email": "contato@example.com",
  "senha": "123456",
  "confSenha": "123456"
}
~~~

A resposta contém somente id, nome, usuario, email e createdAt. Nome e usuário recebem trim; e-mail também é convertido para minúsculas. O usuário diferencia maiúsculas de minúsculas. A senha mantém os espaços originais, exige ao menos quatro caracteres e no máximo 72 bytes UTF-8. Confirmação e hash não são retornados.

POST /auth/login:

~~~json
{"usuario":"clube_exemplo","senha":"123456"}
~~~

Login e logout respondem {"success":true}. Usuário inexistente e senha incorreta recebem a mesma resposta 401: {"error":"Usuário ou senha inválidos."}.

## Integração com o front-end

Login, logout e requisições a /jogadores feitas pelo navegador devem usar credentials: "include":

~~~js
const response = await fetch("http://localhost:3001/auth/login", {
  method: "POST",
  credentials: "include",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ usuario: "clube_exemplo", senha: "123456" })
});
~~~

O navegador armazena o cookie token, com httpOnly, sameSite: "lax", path: "/" e validade de um dia, igual ao JWT. O token não aparece no JSON e não precisa ser lido pelo JavaScript. secure é false no HTTP local e deverá ser true em uma futura configuração com HTTPS.

Para sair, envie POST /auth/logout com credentials: "include"; o cookie será removido. CORS permite http://localhost:3000 com credenciais.

No servidor Next.js, credentials sozinho não encaminha os cookies do navegador. Leia os cookies da requisição e encaminhe o cabeçalho Cookie, como na Aula 18:

~~~js
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const cookieStore = await cookies();
const response = await fetch("http://localhost:3001/jogadores", {
  headers: { Cookie: cookieStore.toString() },
  cache: "no-store"
});
if (response.status === 401) redirect("/login");
~~~

O exemplo se aplica a páginas e outros contextos do servidor Next.js que permitem essas APIs. No navegador, deixe o envio do cookie para credentials: "include". Use localhost nas duas URLs; a escuta local do back-end não é uma URL alternativa para os cookies.

Trate 401 redirecionando para o login, inclusive quando o token expirar. Trate 404 como jogador indisponível, sem confundir com falta de autenticação. O UpdateJogadorDTO e o corpo do PUT devem conter nome, imagem, numero e posicao. Não envie clubeId para determinar a propriedade: o vínculo vem exclusivamente do token validado. Os arquivos do front-end não são alterados por este back-end.

## Catálogo externo de clubes

GET http://localhost:3001/clubes-externos consulta a football-data.org pelo back-end. É público e independente das contas cadastradas no Mini BID; os resultados não são gravados no SQLite.

1. Faça o [cadastro gratuito](https://www.football-data.org/client/register) para obter uma chave.
2. Configure FOOTBALL_DATA_API_TOKEN somente no .env do back-end e reinicie o servidor. Não envie a chave ao front-end nem a versione.
3. Consulte /clubes-externos para obter o catálogo. Nenhuma chave externa é necessária para iniciar a aplicação ou utilizar cadastro, login e jogadores.

O fornecedor inclui a Série A brasileira no [plano gratuito](https://www.football-data.org/coverage). O Service usa GET https://api.football-data.org/v4/competitions/BSA/teams com X-Auth-Token; o limite documentado é de [10 consultas por minuto](https://docs.football-data.org/general/v4/policies.html).

Exemplo fictício de resposta:

~~~json
[
  {"idExterno":123,"nome":"Clube Exemplo","escudo":"https://example.com/escudo.svg"}
]
~~~

escudo pode ser null, e a lista pode estar vazia. No front-end, consulte o catálogo ao abrir a tela, exiba uma imagem alternativa quando não houver escudo e trate 502/503/504 como indisponibilidade temporária. Ausência de configuração, limite de consultas e falha de conexão retornam 503; timeout retorna 504; dados ou acesso rejeitados pelo fornecedor retornam 502. Essas falhas não bloqueiam as demais funcionalidades.

O catálogo pode auxiliar o preenchimento do nome e a exibição de escudos, sem mudar os campos obrigatórios do cadastro nem associar idExterno ao ID interno de Clube. Mantenha o formulário manual disponível se a consulta falhar.

Ao exibir os dados, inclua a atribuição “Football data provided by the Football-Data.org API”. Os [termos do fornecedor](https://www.football-data.org/about) também tratam da autorização dos respectivos titulares para uso dos escudos.

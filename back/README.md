# Mini BID — Back-end

**Estado atual: Etapas 3 e 4 concluídas.** O CRUD de jogadores por HTTP e o cadastro de clubes estão implementados e testados em bancos separados. O servidor escuta somente em 127.0.0.1:3001. O relacionamento com clube é temporariamente opcional. Login e autorização ainda não existem.

Relatórios: [Etapa 2](#etapa-2), [Etapa 3](#etapa-3), [Etapa 4](#etapa-4) e [contrato atual da API e guia de apresentação](#api-atual).

Os registros anteriores preservam o estado do projeto em cada etapa. As referências a Services vazios ou a endpoints ainda não implementados descrevem momentos anteriores. Para configurar e integrar a versão atual, consulte o guia ao final.

## Registro da Etapa 1 de 8

Revisão da estrutura inicial e da modelagem, realizada em 09/12/2026. O Mini BID é uma aplicação acadêmica de gerenciamento de elencos: futuramente, cada clube será um usuário e administrará seus jogadores.

Esta etapa prepara o ambiente e documenta a base incompleta. Services, Controllers e endpoints CRUD continuam sem implementação. Cadastro de clubes, autenticação, autorização e integração externa pertencem às próximas etapas.

## 1. Diagnóstico da estrutura inicial

O projeto preserva a organização da Aula 15: controller/, services/, routes/, cliente Prisma separado, configuração do Express em app.ts e inicialização em server.ts. As classes, os métodos async e os imports internos com extensão .js foram mantidos. Esses imports são coerentes com TypeScript ESM/NodeNext.

O Git estava limpo no início da revisão, no commit ccffcba (Estrutura inicial do projeto). Não havia .env, node_modules/, Prisma Client gerado nem banco em back/. Nenhum banco anterior foi apagado ou reinicializado. Foram revisados os arquivos autorais, manifesto, lockfile, configurações, fontes, schema, documentação e licença.

| Configuração | Situação encontrada |
| --- | --- |
| Servidor | Porta fixa 3001, definida em src/server.ts |
| Express | JSON, CORS e prefixo /jogadores, em src/app.ts |
| Rotas | Router criado e exportado, sem endpoints registrados |
| Services e Controllers | Cinco métodos vazios em cada classe |
| Prisma | SQLite, generator prisma-client e adapter better-sqlite3 |
| Ambiente | Apenas DATABASE_URL é necessária atualmente |
| TypeScript | ES2023, NodeNext, strict, fontes em src/, saída em dist/ |

Dependências diretas mantidas: @prisma/client e @prisma/adapter-better-sqlite3 7.10.1, better-sqlite3 13.0.3, Express 5.3.0 e CORS 2.8.6. Ferramentas de desenvolvimento mantidas: Prisma 7.10.1, TypeScript 7.0.2, tsx 4.23.15, dotenv 17.0.0 e os pacotes de tipos existentes. Nenhuma biblioteca foi acrescentada e nenhuma versão do projeto foi alterada.

## 2. Comparação com a base do professor

| Aula 15 incompleta | Mini BID | Avaliação |
| --- | --- | --- |
| Modelo/classe Filme | Modelo/classe Jogador | Adaptação do domínio |
| titulo: String | nome: String | Nome do jogador |
| imagem: String | imagem: String | Endereço da imagem preservado |
| nota: Float | numero: Int | Número inteiro de camisa |
| Sem posição | posicao: String | Atributo do futebol acrescentado |
| id e createdAt | Mesmos campos, tipos e valores automáticos | Preservados |
| Prefixo /filmes | Prefixo /jogadores | Adaptação coerente |
| update recebe titulo, nota e imagem | update recebe somente numero | Contrato parcial, pendente para a Etapa 2 |
| Métodos e Router incompletos | Métodos e Router incompletos | Lacunas intencionais, preservadas |
| Configurações e dependências | Mesma organização e versões | Sem necessidade de atualização |

O update do Service local recebe somente { numero: number }, enquanto o exemplo do professor recebe os três campos editáveis de Filme. O contrato local ainda não atende à futura edição de nome, imagem, número e posição. Ele deverá ser revisto na Etapa 2; o DTO correspondente do front-end também precisará ser alinhado futuramente por seu responsável.

A Aula 16 incompleta já mostra a consulta com fetch e NEXT_PUBLIC_API_URL. As versões completas preenchem as mesmas camadas. As Aulas 17 e 18 acrescentam usuário, vínculo de propriedade, autenticação e requisições com credenciais; orientam a evolução futura, sem antecipar implementações nesta etapa.

Referências consultadas:

- [Aula 15 — Back-end incompleto](https://github.com/philcisco-classroom/aula-15-crud-backend-filmes-incompleto) e [completo](https://github.com/philcisco-classroom/aula-15-crud-backend-filmes).
- [Aula 16 — Front-end incompleto](https://github.com/philcisco-classroom/aula-16-nextjs-crud-incompleto) e [completo](https://github.com/philcisco-classroom/aula-16-nextjs-crud).
- [Aula 17 — Autenticação incompleta](https://github.com/philcisco-classroom/aula-17-backend-autenticacao-incompleto) e [completa](https://github.com/philcisco-classroom/aula-17-backend-autenticacao).
- [Aula 18 — Autenticação no front-end](https://github.com/philcisco-classroom/aula-18-frontend-autencicacao).

Há uma divergência no README da Aula 15: um exemplo usa file://./dev/bd no Studio. O script efetivo usa file://./dev.db e foi preservado aqui. Não se deve copiar o caminho divergente.

## 3. Modelagem revisada

O modelo Jogador foi mantido sem alteração de campos, tipos ou restrições:

| Campo | Tipo Prisma | Responsabilidade |
| --- | --- | --- |
| id | Int, chave primária autoincrementada | Identificar o jogador |
| nome | String | Guardar o nome |
| imagem | String | Guardar o endereço da imagem, sem upload nesta etapa |
| numero | Int | Guardar um número inteiro de camisa |
| posicao | String | Guardar o texto da posição |
| createdAt | DateTime, now() | Preencher automaticamente a data de cadastro |

Os tipos são coerentes com a base. Int não valida sozinho o intervalo de 1 a 99; String não restringe sozinho as posições. Essas validações pertencem às etapas futuras. Não há unicidade global de numero, pois clubes diferentes poderão usar a mesma camisa.

Proposta conceitual para a Etapa 4, sem aplicação ao schema: Clube terá ID, nome, nome de usuário, e-mail único, hash da senha e data de cadastro. A relação será de um clube para vários jogadores, por meio de Jogador.clubeId. Uma restrição composta de clube e número poderá impedir camisas repetidas no mesmo elenco. O vínculo virá do clube autenticado nas etapas de autenticação e autorização. Confirmação de senha será dado de validação, sem armazenamento próprio. As posições continuarão definidas no código, sem tabela adicional.

## 4. Alterações e justificativas

| Arquivo | Alteração | Justificativa |
| --- | --- | --- |
| .env.example | Novo exemplo com DATABASE_URL="file:./dev.db" | Reproduzir a configuração sem versionar o ambiente local |
| .env | Novo arquivo local, ignorado pelo Git | Disponibilizar a URL ao CLI e à aplicação |
| .gitignore | Inclusão de *.db-wal e *.db-shm | Evitar versionar arquivos auxiliares do SQLite |
| prisma/schema.prisma | Comentários didáticos em português | Explicar a configuração sem alterar a modelagem |
| README.md | Diagnóstico, instruções, resultados e pendências | Apoiar reprodução e apresentação técnica |

package.json, package-lock.json, tsconfig.json, prisma.config.ts, src/prisma/client.ts, app.ts, server.ts, Services, Controllers e Routes foram preservados. O front-end foi apenas consultado para compreender a comunicação HTTP. Não houve alteração fora de back/, commit ou push.

## 5. Estrutura após a configuração

~~~text
back/
├── .env                         # Local, ignorado pelo Git
├── .env.example                 # Exemplo versionável
├── .gitignore
├── LICENSE
├── README.md
├── package.json
├── package-lock.json
├── tsconfig.json
├── prisma.config.ts
├── dev.db                       # Banco local, ignorado pelo Git
├── prisma/
│   └── schema.prisma
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── controller/
│   │   └── jogador.controller.ts
│   ├── routes/
│   │   └── jogador.routes.ts
│   ├── services/
│   │   └── jogador.service.ts
│   ├── prisma/
│   │   └── client.ts
│   └── generated/prisma/        # Gerado, ignorado pelo Git
├── dist/                        # Compilação, ignorada pelo Git
└── node_modules/                # Dependências, ignoradas pelo Git
~~~

Não existe pasta de migrações nesta etapa. Seu caminho já está previsto em prisma.config.ts, mas a configuração inicial usa db push.

## 6. Configurar e executar o ambiente

Execute os comandos a partir de back/, para manter a leitura do .env e o caminho relativo do SQLite consistentes. Antes de instalar neste computador, consulte a observação sobre npm na seção 10.

~~~powershell
cd 'D:\projeto final\back'
npm ci --ignore-scripts --no-audit --no-fund
npm rebuild better-sqlite3@12.11.1 @prisma/engines prisma esbuild --no-audit --no-fund
if (-not (Test-Path -LiteralPath '.env')) {
    Copy-Item -LiteralPath '.env.example' -Destination '.env'
}
npx --no-install prisma validate
$miniBidRustLog = $env:RUST_LOG
try {
    $env:RUST_LOG = 'info'
    npx --no-install prisma db push
} finally {
    $env:RUST_LOG = $miniBidRustLog
}
npx --no-install prisma generate
npm run build
npm run dev
~~~

O bloco com Copy-Item cria .env somente quando o arquivo ainda não existe. Se já houver um arquivo, preserve seus valores. npm ci instala conforme o lockfile; npm install também é uma opção, mas pode atualizar o lockfile. Neste ambiente foi necessário instalar sem scripts e, em seguida, executar os scripts dos pacotes listados no rebuild, devido ao problema de instalação descrito na seção 10. Não omita o rebuild: a versão 12 do SQLite usada pelo adapter precisa dessa preparação.

db push sincroniza o schema e cria o banco ausente. Em ambientes com banco existente, revise as alterações; não use --force-reset ou --accept-data-loss nesta configuração. generate produz o cliente tipado sem implementar o CRUD. Não edite os arquivos gerados.

Para executar o JavaScript compilado, após encerrar o servidor de desenvolvimento:

~~~powershell
npm start
~~~

Para abrir a interface visual do banco em outro terminal:

~~~powershell
npm run prisma:studio
~~~

O script do Studio mantém o contorno didático file://./dev.db. A aplicação e o Prisma CLI continuam usando file:./dev.db. O Studio não substitui os endpoints da aplicação.

## 7. API própria

A API própria é o servidor Express em back/src/. Sua URL base local é http://localhost:3001.

1. src/server.ts importa a aplicação e chama app.listen(3001).
2. src/app.ts cria o Express, habilita JSON e CORS e monta o Router em /jogadores.
3. src/routes/jogador.routes.ts receberá os endpoints na Etapa 3. Atualmente não possui handlers.
4. src/controller/jogador.controller.ts receberá requisições e produzirá respostas HTTP; src/services/jogador.service.ts concentrará o acesso aos dados e as regras correspondentes.

O prefixo está montado, mas nenhum endpoint CRUD funciona ainda. HTTP 404 para GET /jogadores é esperado nesta base e não representa falha de inicialização do Express. Não foi acrescentado endpoint de saúde apenas para testar o servidor.

O front-end usará NEXT_PUBLIC_API_URL=http://localhost:3001 e chamadas fetch para essa base acrescida de /jogadores. O arquivo existente front/src/services/jogador.services.ts já contém a consulta da listagem, que depende da futura implementação do endpoint. O front-end normalmente executa na porta 3000; CORS permite a comunicação entre origens nesta base. Nenhuma configuração do front-end foi alterada.

## 8. Proposta de API externa — somente Etapa 7

A API externa é um serviço de terceiros, separado da API Express do Mini BID. A proposta é consultar a football-data.org v4 para obter nomes e escudos dos clubes da Série A brasileira. Isso não representa um catálogo de todos os clubes brasileiros.

Pela documentação consultada em 09/12/2026, a competição integra a cobertura gratuita e usa o código BSA. O recurso previsto é GET https://api.football-data.org/v4/competitions/BSA/teams; times incluem id, name e crest. O acesso requer cadastro e token no cabeçalho X-Auth-Token; o limite gratuito documentado é de 10 requisições por minuto. As condições deverão ser conferidas novamente na Etapa 7. Não houve cadastro, obtenção de credencial ou teste autenticado.

A responsabilidade proposta é do back-end, mantendo a organização do professor:

| Arquivo futuro | Responsabilidade |
| --- | --- |
| src/services/clube-externo.service.ts | Consultar o fornecedor, selecionar nome/escudo e tratar falhas/limites |
| src/controller/clube-externo.controller.ts | Encaminhar a consulta e responder JSON |
| src/routes/clube-externo.routes.ts | Definir, por exemplo, GET /clubes-externos |
| src/app.ts | Registrar o futuro Router |
| .env | Guardar uma futura FOOTBALL_DATA_API_TOKEN apenas no servidor |

O front-end consultaria a API própria; o back-end consultaria o fornecedor e retornaria { idExterno, nome, escudo }. Esse catálogo seria independente das contas de clube da aplicação. A escolha final da API, a responsabilidade pela integração e a atribuição da fonte deverão ser confirmadas na Etapa 7. Nenhum arquivo, endpoint ou variável dessa proposta foi criado.

Fontes: [cobertura](https://www.football-data.org/coverage), [códigos](https://docs.football-data.org/general/v4/lookup_tables.html), [times por competição](https://docs.football-data.org/general/v4/competition.html#_teams), [campos de time](https://docs.football-data.org/general/v4/team.html), [limites](https://docs.football-data.org/general/v4/policies.html) e [cadastro e termos](https://www.football-data.org/client/register).

## 9. Banco de dados

A configuração local usa DATABASE_URL="file:./dev.db". Com os comandos executados em back/, o banco esperado é back/dev.db, neste computador em D:\projeto final\back\dev.db. SQLite armazena os dados nesse arquivo; não é necessário iniciar um servidor de banco separado.

prisma/schema.prisma descreve o modelo Jogador. prisma.config.ts carrega o .env com dotenv/config, lê a URL e configura os comandos do Prisma CLI. Separadamente, src/prisma/client.ts também carrega o .env, verifica a variável, cria PrismaBetterSqlite3 e o fornece ao PrismaClient gerado. O CLI e a aplicação recebem a mesma URL e possuem responsabilidades diferentes.

O cliente será usado pelos Services. Nesta etapa, a conexão é verificada diretamente com uma consulta de leitura, sem preencher os métodos de Service. .env, banco e arquivos auxiliares ficam fora do Git, assim como dependências, compilação e cliente gerado.

Referências: [SQLite no Prisma 7](https://www.prisma.io/docs/orm/v7/core-concepts/supported-databases/sqlite) e [configuração do Prisma CLI](https://www.prisma.io/docs/orm/v7/reference/prisma-config-reference).

## 10. Verificações e comandos efetivamente executados

Ambiente efetivamente utilizado: Windows x64, Node v26.14.0, npm 10.4.0 e Python 3.12.10. Também foi identificado o npm 11.21.3 já instalado junto do Node, mas ele não foi usado para reinstalar o projeto. As versões do manifesto e do lockfile foram preservadas.

### 10.1. Instalação das dependências

A primeira execução de npm ci --no-audit --no-fund falhou: o npm tentou executar node-gyp rebuild em better-sqlite3 13.0.3 e não encontrou Visual Studio com ferramentas C++. Não foi instalada ferramenta global nem alterada dependência para contornar o problema.

Essa versão do módulo já inclui o binário prebuilds/win32-x64.node e declara gypfile: false. A compilação indevida é compatível com o [problema relatado no npm](https://github.com/npm/cli/issues/9837). O [carregador oficial da versão 13](https://github.com/WiseLibs/better-sqlite3/blob/v13.0.3/lib/binding.js) utiliza o binário empacotado.

Foram então executados, ambos com saída 0:

~~~powershell
npm ci --ignore-scripts --no-audit --no-fund
npm rebuild better-sqlite3@12.11.1 @prisma/engines prisma esbuild --no-audit --no-fund
npm ls --depth=0
~~~

A instalação adicionou 259 pacotes, e o rebuild informou rebuilt dependencies successfully. A listagem confirmou as dependências diretas nas versões originais. O rebuild seletivo prepara todos os pacotes com scripts relevantes neste lockfile para Windows, exceto a compilação indevida da versão 13; fsevents é opcional de macOS. A versão 12.11.1 é uma dependência própria do adapter Prisma, já presente no lockfile, e precisa de seu script de instalação. Consultas SELECT 1 em memória passaram nas versões 13 e 12.

O aviso de descontinuação de prebuild-install veio da dependência transitiva da versão 12. Não foi executado npm audit, nem foi feita avaliação de segurança das dependências.

### 10.2. Validação do schema

Comando: npx --no-install prisma validate. Resultado: saída 0 e mensagem de schema válido. Antes de concluir a instalação, uma tentativa desse mesmo comando foi cancelada pelo npx por ausência do executável local; não foi instalada uma versão alternativa do Prisma.

### 10.3. Geração do Prisma Client

Comando: npx --no-install prisma generate. Resultado: saída 0, Prisma Client 7.10.1 gerado em src/generated/prisma. Não houve implementação manual de código gerado.

### 10.4. Sincronização e criação do SQLite

As primeiras execuções de npx --no-install prisma db push, inclusive com DEBUG=prisma:* e RUST_BACKTRACE=1, falharam com Schema engine error sem detalhe ao tentar criar o arquivo ausente. O executável do engine respondeu normalmente a --version. O ambiente herdava RUST_LOG=warn.

Foi criado somente o novo arquivo local dev.db, cuja ausência foi verificada, usando better-sqlite3 e PRAGMA user_version = 0. Isso inicializou um SQLite vazio, sem tabela nem jogador. Uma nova execução de db push sincronizou o modelo com saída 0. Nenhum banco anterior foi apagado, sobrescrito ou reinicializado.

Para verificar uma configuração reproduzível sem essa criação manual, foi executado, em um caminho novo e separado dentro de node_modules/.cache/mini-bid-prisma/:

~~~powershell
$env:RUST_LOG = 'info'
npx --no-install prisma db push --url 'file:./node_modules/.cache/mini-bid-prisma/validacao.db'
~~~

Resultado: saída 0, banco de verificação criado pelo próprio Prisma e schema sincronizado. A variável foi alterada somente no processo desse teste; nenhum valor global ou arquivo .env foi alterado por ele. Esse resultado é consistente com o [relato do Prisma sobre RUST_LOG e criação de SQLite](https://github.com/prisma/orm/issues/29355). Por isso, o procedimento da seção 6 usa info durante db push e restaura o valor anterior no terminal. O banco de verificação é um artefato ignorado pelo Git; a aplicação continua usando back/dev.db.

### 10.5. Conexão pelo cliente da aplicação

Foi executado via tsx um script temporário pela entrada padrão, importando src/prisma/client.ts, consultando PRAGMA database_list, prisma.jogador.count() e PRAGMA table_info("Jogador"), e encerrando com prisma.$disconnect(). Não foi criado arquivo de teste nem cadastrado jogador.

Resultado: saída 0. O arquivo acessado foi D:\projeto final\back\dev.db; a contagem foi 0 jogadores. As seis colunas do modelo foram encontradas: id INTEGER, nome TEXT, imagem TEXT, numero INTEGER, posicao TEXT e createdAt DATETIME, com chave primária e data padrão. Isso verifica a conexão real pelo adapter e pelo Prisma Client, além da mera existência do arquivo.

Para reproduzir a consulta de leitura em PowerShell:

~~~powershell
@'
// Confere a conexão da aplicação sem cadastrar jogadores.
import { prisma } from './src/prisma/client.ts';
try {
  console.log(await prisma.$queryRawUnsafe('PRAGMA database_list'));
  console.log('Jogadores:', await prisma.jogador.count());
} finally {
  await prisma.$disconnect();
}
'@ | .\node_modules\.bin\tsx.cmd --input-type=module -
~~~

### 10.6. Inicialização e resposta HTTP

Foram executados npm run dev e, separadamente, npm start. Nos dois casos, o log informou Servidor ligado na porta 3001. Um script de verificação iniciou cada processo, fez GET http://localhost:3001/jogadores com Origin: http://localhost:3000 e encerrou apenas a árvore de processos que havia iniciado.

Resultado nas duas execuções: HTTP 404, corpo Cannot GET /jogadores e cabeçalho Access-Control-Allow-Origin: *. O servidor, a leitura dos arquivos e o CORS funcionam. O 404 é esperado porque não há endpoints no Router. Não se trata de teste bem-sucedido do CRUD, que ainda não existe. Os servidores de teste foram encerrados, e a porta 3001 ficou livre ao final.

### 10.7. Compilação TypeScript

Comando: npm run build, que executa tsc. Resultado: saída 0, sem erros de compilação, com JavaScript e source maps em dist/. Os métodos vazios não geraram erro nas opções atuais de TypeScript. Isso não demonstra funcionamento das operações futuras.

### 10.8. Conferência do Git e limites dos testes

Foram usados git status --short, git diff --check e git check-ignore. .env, banco e arquivos auxiliares estão ignorados; .env.example permanece versionável. A conferência de diff não apontou erros de whitespace. Os avisos de LF/CRLF são da configuração de conversão de finais de linha do Git.

Também foram usados comandos de inventário de arquivos, leitura das configurações, node --version, npm --version, inspeção do lockfile, consulta do manifesto publicado de better-sqlite3 e verificação da porta. O PDF foi extraído para leitura e suas páginas de requisitos foram inspecionadas visualmente; as referências remotas foram consultadas somente para análise.

Não foram testados CRUD, autenticação, autorização, front-end, API externa ou Prisma Studio. As etapas correspondentes continuam pendentes. Não houve declaração de sucesso dessas funcionalidades.

## 11. Pendências

- Etapa 2: implementar Services e revisar o contrato de update para os quatro campos editáveis.
- Etapa 3: implementar Controllers e endpoints, permitindo a comunicação funcional com o front-end.
- Etapa 4: modelar/cadastrar clubes, relacionar jogadores e planejar a unicidade da camisa por clube.
- Etapas 5 e 6: autenticação, autorização por proprietário e ajustes de credenciais/CORS.
- Etapa 7: decidir e implementar a API externa e a personalização.
- Etapa 8: integração, testes funcionais e documentação da entrega completa.

Validação de número, posições fixas, ordenação, edição completa e propriedade são regras futuras. Não foram adicionados filtros por posição nem entidades de transferências, contratos, campeonatos, partidas ou estatísticas.

dotenv já está em devDependencies na base, apesar de ser importado em tempo de execução. A instalação completa de desenvolvimento atende ao projeto; uma eventual distribuição com npm ci --omit=dev deverá revisar as dependências de execução. Não foi preparado ambiente de produção nesta etapa.

## 12. Explicação para a apresentação

“O Mini BID possui um back-end Express na porta 3001. server.ts abre a porta e app.ts configura JSON, CORS e o prefixo das rotas. A requisição chegará ao Router, será tratada pelo Controller e passará ao Service. O Service utilizará o Prisma Client para consultar o arquivo SQLite. O schema descreve os dados; DATABASE_URL indica onde está o banco. db push sincroniza a estrutura e generate cria o cliente tipado. Nesta primeira etapa, configurei e verifiquei essa base, mantendo os métodos CRUD vazios. A futura API externa fornecerá dados de clubes e escudos, enquanto a API própria gerenciará os dados do Mini BID.”

Para reproduzir: a instalação disponibiliza as ferramentas; .env informa a conexão; validate confere o schema; db push prepara as tabelas; generate cria o cliente; build verifica os tipos e gera JavaScript; o servidor recebe HTTP.

## 13. Sugestão de commit

~~~text
chore(back): revisa ambiente e documenta etapa 1 do Mini BID
~~~

Mensagem apenas sugerida. Nenhum commit ou push foi realizado. O desenvolvimento para ao concluir a Etapa 1; a Etapa 2 depende de nova autorização.

## Etapa 2

Implementação dos Services, realizada em 09/12/2026, após a autorização desta etapa. O trabalho anterior foi preservado. Nesta etapa foram alterados somente src/services/jogador.service.ts e este README; as alterações anteriores em .gitignore, schema e .env.example foram mantidas.

### 1. Comparação com o Service do professor

A referência principal foi o [Service completo da Aula 15](https://github.com/philcisco-classroom/aula-15-crud-backend-filmes/blob/main/src/services/filme.service.ts). Foram mantidos a classe, os cinco métodos, sua ordem, a tipagem simples dos parâmetros e async/await.

| Referência do professor | Adaptação para o Mini BID |
| --- | --- |
| FilmeService e prisma.filme | JogadorService e prisma.jogador |
| titulo, imagem e nota | nome, imagem, numero e posicao |
| create e update recebem os atributos editáveis | Ambos recebem os quatro atributos do jogador |
| create, update e delete aguardam a gravação, sem retorno explícito | Mesmo comportamento, com Promise<void> inferida |
| findAll e findById retornam o resultado do Prisma | Mesmo comportamento |
| where: { id } identifica o registro | Mesma seleção por chave primária |
| data: dados repassa o objeto inteiro | data seleciona explicitamente os quatro campos permitidos |

A seleção explícita de campos é uma adaptação necessária: a tipagem TypeScript não remove propriedades extras recebidas em tempo de execução. Assim, id e createdAt não são encaminhados como dados de criação ou edição. O ID de update é usado somente para localizar o jogador. Não foi reproduzido o console.log dos dados presente no exemplo, pois ele não participa da persistência.

A [Aula 17](https://github.com/philcisco-classroom/aula-17-backend-autenticacao) continua como referência para a futura restrição por proprietário. Nenhum vínculo com clube ou autenticação foi implementado.

### 2. Métodos implementados

| Método do Service | Operação Prisma | Comportamento e retorno |
| --- | --- | --- |
| create(dados) | prisma.jogador.create() | Persiste nome, imagem, numero e posicao; ID e createdAt são automáticos; não retorna valor explícito |
| findAll() | prisma.jogador.findMany() | Retorna um array de jogadores ou [] se não houver registros; sem filtros e sem orderBy |
| findById(id) | prisma.jogador.findUnique() | Procura pela chave primária e retorna o jogador ou null |
| update(id, dados) | prisma.jogador.update() | Localiza por id e atualiza os quatro atributos; preserva ID e data; não retorna valor explícito |
| delete(id) | prisma.jogador.delete() | Exclui somente o registro localizado por id; não retorna valor explícito |

Na atualização, os quatro campos são obrigatórios na assinatura, seguindo a forma simples do professor. Não foi criado um contrato de edição parcial. Controllers futuros deverão fornecer os dados necessários.

Quando update ou delete não encontra o jogador, a Promise é rejeitada com PrismaClientKnownRequestError, código P2025. O Service não transforma esse erro em resposta HTTP; o tratamento correspondente será definido no Controller na Etapa 3. Consulta inexistente com findUnique retorna null. Ambos os comportamentos foram efetivamente testados. Referências: [findUnique no Prisma 7](https://www.prisma.io/docs/orm/v7/reference/prisma-client-reference#findunique) e [P2025](https://www.prisma.io/docs/orm/v7/reference/error-reference#p2025).

O arquivo possui comentários em português sobre a responsabilidade da classe, cada método, parâmetros, retornos de consulta, erro por ausência e seleção dos campos gravados. Não foram criados DTOs internos, classes auxiliares ou bibliotecas.

### 3. API própria, fluxo e persistência

A API própria permanece em back/src/, com base local http://localhost:3001. src/server.ts inicia o servidor, src/app.ts configura o Express e registra o prefixo /jogadores. O Service está em src/services/jogador.service.ts.

O fluxo futuro será:

~~~text
Front-end → Routes → Controller → Service → Prisma Client → adapter SQLite → arquivo SQLite
~~~

O front-end enviará requisições e exibirá resultados. Routes associarão método HTTP e caminho ao Controller. O Controller lerá parâmetros/corpo, chamará o Service e definirá status e JSON da resposta. O Service executará as operações de dados pelo Prisma, sem receber req/res. O Prisma Client usará o adapter configurado em src/prisma/client.ts para acessar o banco indicado por DATABASE_URL.

Na configuração normal, os jogadores são persistidos em D:\projeto final\back\dev.db, equivalente a back/dev.db, pela URL file:./dev.db. Os testes desta etapa usaram outro arquivo e não alteraram o banco de desenvolvimento.

Correspondência prevista para a Etapa 3, ainda sem registro de endpoints:

| Operação HTTP futura | Método chamado pelo Controller |
| --- | --- |
| POST /jogadores | create(dados) |
| GET /jogadores | findAll() |
| GET /jogadores/:id | findById(id) |
| PUT /jogadores/:id | update(id, dados) |
| DELETE /jogadores/:id | delete(id) |

O parâmetro :id chegará pela URL como texto e deverá ser convertido/validado pelo Controller antes de passar ao Service. Nenhuma operação HTTP foi implementada ou testada nesta etapa: os métodos foram chamados diretamente.

### 4. Comandos e preparação dos testes

As dependências e o Prisma Client da Etapa 1 já estavam disponíveis. Não foi necessário reinstalar pacotes, alterar schema ou executar db push no banco de desenvolvimento.

Foram executados npm run build, git status --short, git diff --check, inspeção do diff e cálculo de hashes SHA-256 dos arquivos existentes. Um script temporário foi enviado pela entrada padrão de .\node_modules\.bin\tsx.cmd --input-type=module -. Ele importou o Service real e utilizou asserções nativas do Node.js para as verificações descritas abaixo. O script não foi salvo no projeto e nenhuma infraestrutura de testes ou dependência foi adicionada.

O script criou uma pasta nova sob node_modules/.cache/, definiu DATABASE_URL apenas em seu próprio processo e somente depois importou dinamicamente o Service e o cliente Prisma. Isso garantiu que a instância compartilhada acessasse o banco de teste. A leitura de PRAGMA database_list confirmou o caminho antes de gravar jogadores.

Para preparar a estrutura, o script executou o equivalente ao comando abaixo, com DATABASE_URL apontando exclusivamente para o arquivo novo e RUST_LOG=info no processo filho, conforme o diagnóstico da Etapa 1:

~~~powershell
node node_modules/prisma/build/index.js db push
~~~

O SQLite separado foi criado pelo Prisma em node_modules/.cache/mini-bid-etapa2-Mbmkn0/testes.db, com saída 0 e sincronização concluída. Esse arquivo é ignorado pelo Git e ficou sem jogadores ao final. Nenhum banco existente foi apagado ou reinicializado, e nenhum valor de .env ou variável global foi alterado.

### 5. Resultados reais dos testes

#### Compilação TypeScript

npm run build executou tsc e terminou com saída 0, sem erros. A compilação atualizou somente os artefatos ignorados em dist/.

#### Conexão com SQLite

O script importou o cliente real da aplicação e consultou PRAGMA database_list. O caminho retornado correspondeu exatamente ao banco separado, e a primeira listagem retornou [].

#### Criação de jogador

create persistiu os quatro atributos. Foram conferidos nome, imagem, numero, posicao, ID inteiro positivo e createdAt como Date. Propriedades extras de ID e data fornecidas ao objeto de teste foram ignoradas: prevaleceram os valores automáticos. O retorno foi undefined, conforme o padrão do professor.

#### Listagem de jogadores

Após criar dois jogadores, findAll retornou os dois registros. Nenhuma ordem foi presumida. A listagem vazia também foi conferida antes da criação e após a limpeza.

#### Consulta por ID

findById retornou exatamente o jogador solicitado, com os dados persistidos.

#### Atualização de jogador

update alterou nome, imagem, numero e posicao do jogador selecionado. O ID e createdAt originais foram preservados, mesmo com propriedades extras no objeto recebido. O segundo jogador permaneceu inalterado. O retorno foi undefined.

#### Exclusão de jogador

delete removeu somente o jogador solicitado. A listagem passou de dois para um registro, e o outro jogador foi preservado. O retorno foi undefined.

#### Consulta de jogador inexistente

findById do registro já excluído retornou null.

#### Atualização de jogador inexistente

update do registro já excluído rejeitou a operação com PrismaClientKnownRequestError e código P2025. A asserção verificou o código efetivamente recebido.

#### Exclusão de jogador inexistente

delete do mesmo ID inexistente rejeitou a operação com PrismaClientKnownRequestError e código P2025.

#### Limpeza e preservação dos dados existentes

Os dois jogadores temporários foram excluídos individualmente. findAll retornou [] ao final, e a conexão foi encerrada com prisma.$disconnect(). O SHA-256 de dev.db permaneceu igual ao valor anterior aos testes: 1FC3FDC39D4E21E4CB87146F2341051C57FB6866919E4DEDACF36E71E0597804.

Todos os testes acima passaram, com saída 0 do script. Não houve teste de endpoints, Controllers, front-end, autenticação, regras futuras ou API externa.

### 6. Pendências e ajustes futuros no front-end

O UpdateJogadorDTO em front/src/tipos/jogador.ts ainda contém somente numero. Futuramente ele deverá conter nome: string, imagem: string, numero: number e posicao: string. O formulário de edição e updateJogador em front/src/services/jogador.services.ts deverão enviar esses quatro atributos no corpo JSON do futuro PUT, usando o ID apenas na URL. O front-end não foi alterado.

Controllers e Routes continuam vazios. As regras de intervalo da camisa, unicidade por clube, posições fixas, manutenção do próprio número na edição, ordenação e propriedade continuam reservadas às próximas etapas. Não foi criado filtro por posição, relacionamento, cadastro de clube ou autenticação. O Service atual não aplica autorização; ainda não há endpoints expondo essas operações.

O planejamento da API externa foi preservado na seção 8 do registro da Etapa 1. Na Etapa 7, a proposta continua sendo consultar clubes da Série A e escudos pela football-data.org, com futuros arquivos src/services/clube-externo.service.ts, src/controller/clube-externo.controller.ts e src/routes/clube-externo.routes.ts, registrados em app.ts. A credencial ficaria no servidor, e o front-end consultaria a API própria. Nenhum arquivo ou integração dessa proposta foi implementado.

### 7. Preparação para a avaliação individual

**Qual é a responsabilidade do Service?** Centralizar as operações de dados dos jogadores. Nesta etapa ele cria, consulta, atualiza e exclui pelo Prisma; as regras de negócio previstas serão incorporadas depois.

**Qual é a diferença entre Service e Controller?** O Controller trabalha com HTTP: recebe parâmetros e corpo, chama o Service e define status e resposta. O Service trabalha com os dados e não conhece Request ou Response.

**Onde os jogadores são efetivamente cadastrados?** Na tabela Jogador do arquivo SQLite indicado por DATABASE_URL. O Service solicita a gravação; os dados não ficam guardados apenas em variáveis do servidor.

**Como o Prisma realiza a persistência?** O cliente gerado conhece o modelo do schema e recebe as operações prisma.jogador. O adapter conecta ao SQLite e executa as operações necessárias no arquivo configurado.

**Qual a diferença entre findMany e findUnique?** findMany retorna um array de registros e, sem opções, consulta todos. findUnique busca por um identificador único, aqui a chave primária id, e retorna um objeto ou null.

**Como um jogador é identificado para atualização?** Pelo parâmetro id usado em where: { id }. O objeto data contém somente os quatro campos editáveis; ID e data de cadastro não são alterados.

**Como funciona a exclusão?** delete encaminha o ID a prisma.jogador.delete({ where: { id } }). Isso remove somente aquele registro. Sem correspondência, o Prisma rejeita com P2025.

**Por que usamos async/await?** As operações do Prisma expõem Promises. async permite usar await para aguardar a conclusão da operação antes de continuar ou retornar. Se ela falhar, o erro pode ser tratado por quem chamou o método.

**O que acontece quando o jogador não existe?** A consulta retorna null. Atualização e exclusão rejeitam com P2025. Converter esses resultados em uma resposta HTTP adequada será responsabilidade do Controller.

**Para adicionar um atributo, quais arquivos mudariam?** Primeiro prisma/schema.prisma, com revisão da alteração no banco e geração do cliente. Depois as assinaturas e os objetos data do Service. Conforme o fluxo implementado, também seriam ajustados Controller/validações e, pelo responsável do front-end, tipos/DTOs, formulário, envio e exibição. Isso não exige criar outra arquitetura.

**Como os endpoints utilizarão o Service?** Cada handler chamará o método correspondente mostrado na tabela HTTP. Por exemplo, o futuro PUT converterá o ID da URL, fornecerá os quatro atributos ao update e enviará a resposta depois que a Promise concluir. O Service continuará independente do transporte HTTP.

### 8. Sugestão de commit

~~~text
feat(back): implementa CRUD de jogadores no service
~~~

Mensagem apenas sugerida. Nenhum commit ou push foi realizado. A Etapa 2 está concluída; o desenvolvimento para aqui até nova autorização para a Etapa 3.

## Etapa 3

Controllers e Routes, concluídos e testados em 10/12/2026 antes do início da Etapa 4. O estado inicial estava limpo, no commit 4b9e54a. O JogadorService da Etapa 2 foi revisado e preservado integralmente.

### Comparação, arquivos e decisões

Foram utilizadas as referências obrigatórias: [Aula 15 incompleta](https://github.com/philcisco-classroom/aula-15-crud-backend-filmes-incompleto), [Aula 15 completa](https://github.com/philcisco-classroom/aula-15-crud-backend-filmes), [Aula 16 completa](https://github.com/philcisco-classroom/aula-16-nextjs-crud), [Aula 17 incompleta](https://github.com/philcisco-classroom/aula-17-backend-autenticacao-incompleto), [Aula 17 completa](https://github.com/philcisco-classroom/aula-17-backend-autenticacao) e [Aula 18](https://github.com/philcisco-classroom/aula-18-frontend-autencicacao).

A Aula 15 mantém a instância do Service fora da classe, recebe Request/Response, lê req.body, converte req.params.id com Number e delega a persistência. Essa organização foi mantida. Foram acrescentadas as validações e respostas solicitadas, pois o exemplo original não oferece esse tratamento completo.

| Arquivo modificado | Alteração e justificativa |
| --- | --- |
| src/controller/jogador.controller.ts | Cinco métodos HTTP, validação dos dados e respostas 200/201/400/404/409/500 |
| src/routes/jogador.routes.ts | Cinco endpoints relativos ao prefixo já registrado |
| src/app.ts | Comentários sobre JSON, CORS e registro das rotas |
| src/server.ts | Escuta restrita a 127.0.0.1 para o desenvolvimento local sem autenticação |
| README.md | Registro dos testes, contrato e explicações |

O Controller seleciona somente nome, imagem, numero e posicao. Nome, imagem e posição devem ser textos não vazios; numero deve ser inteiro compatível com Int32. IDs devem ser inteiros positivos compatíveis com o modelo. O limite técnico Int32 não implementa a regra de camisa 1–99: zero, números fora desse intervalo e posições livres continuam permitidos nesta fase.

create responde 201 após persistir. findAll responde com um array JSON. findById responde com o objeto ou 404. update e delete usam o ID da URL; P2025 vira 404. P2002, quando aplicável, vira 409. Demais erros de persistência recebem 500 genérico, sem consultas ou mensagens internas. Pequenos métodos privados reutilizam a validação e a tradução de erros dentro do próprio Controller, sem outra camada.

As Routes usam funções que chamam a instância do Controller. Isso preserva this para seus métodos auxiliares; não foram acrescentados middlewares de autenticação. Os caminhos internos são / e /:id, sem duplicar /jogadores.

### Testes da Etapa 3

Foram executados npm run build e o script temporário Python node_modules/.cache/mini-bid-etapa3-http.py --skip-build. O build foi executado separadamente; --skip-build não foi contado como compilação. O script usou urllib, um servidor real node dist/server.js e SQLite exclusivo em cache, preparado pelo Prisma com DATABASE_URL no processo e RUST_LOG=info. Não foi criada infraestrutura de testes no código autoral.

| Verificação solicitada | Resultado efetivamente observado |
| --- | --- |
| 1. Cadastro | POST 201; campos extras id, createdAt e clubeId ignorados |
| 2. Listagem | GET 200 com array contendo o jogador |
| 3. Consulta por ID | GET 200 com o registro correspondente |
| 4. Atualização | PUT 200; quatro campos alterados, ID/data preservados |
| 5. Exclusão | DELETE 200; consulta posterior 404 |
| 6. Consulta inexistente | 404 |
| 7. Atualização inexistente | 404 |
| 8. Exclusão inexistente | 404 |
| 9. ID inválido | 400 em GET/PUT/DELETE para texto, zero, negativo, fração e excesso de Int32 |
| 10. Campo obrigatório ausente | 400 |
| 11. Tipo incompatível | 400; também conferido no PUT |
| 12. Persistência após reinício | Jogador recuperado depois de encerrar e iniciar outro processo Node |
| 13. Compilação | npm run build, saída 0 |

Um banco separado sem tabelas também foi utilizado para conferir HTTP 500 genérico sem detalhes internos. Após restringir a escuta, outro build passou, GET /jogadores respondeu 200 e a inspeção da conexão confirmou somente 127.0.0.1:3001. Todos os processos próprios de teste foram encerrados.

Os registros temporários foram removidos individualmente. O hash de dev.db antes e depois dos testes da Etapa 3 permaneceu 1fc3fdc39d4e21e4cb87146f2341051c57fb6866919e4dedacf36e71e0597804. Evidência local ignorada pelo Git: node_modules/.cache/mini-bid-etapa3-8acfe95fc30b-resultados.json. O resumo de aprovação foi apresentado antes do início da Etapa 4.

Sugestão de commit da Etapa 3:

~~~text
feat(back): implementa controllers e rotas de jogadores
~~~

## Etapa 4

Modelagem e cadastro de clubes, concluídos em 10/12/2026 após a validação da Etapa 3.

### Comparação, arquivos e dependências

A referência principal é a Aula 17: classe AuthService, consulta prévia de duplicidade, bcrypt.hash com custo 10, Prisma e seleção dos dados públicos. O modelo User–Filme foi adaptado para Clube–Jogador. Nome, usuário único, normalização do e-mail, confirmação de senha, validação no back-end e respostas 201/409 são adaptações exigidas pelo Mini BID. O Zod segue a abordagem didática da Aula 18, aplicado agora no servidor.

| Arquivo | Alteração |
| --- | --- |
| prisma/schema.prisma | Modelo Clube, unicidade de email/usuario e vínculo opcional de Jogador |
| src/schemas/clube.schema.ts | Novo: contrato Zod e normalização dos dados |
| src/services/auth.service.ts | Novo: cadastro, verificações de duplicidade, BCrypt e retorno seguro |
| src/controller/auth.controller.ts | Novo: safeParse, seleção de campos e respostas HTTP |
| src/routes/auth.routes.ts | Novo: somente POST /create, sob /auth |
| src/app.ts | Registro de /auth e configuração dos erros padrão sem stack |
| package.json e package-lock.json | Somente as dependências necessárias ao cadastro |
| README.md | Modelagem, contrato para o front-end e resultados |

Foram adicionados bcrypt 6.0.0, zod 4.4.3 e @types/bcrypt 6.0.0, com versões fixadas. A comparação do lockfile confirmou que nenhuma versão de pacote já existente foi alterada; node-gyp-build foi acrescentado como dependência do BCrypt. Não foram instalados JWT ou Cookie Parser.

### Modelo, chaves e transição

Clube possui id Int autoincrementado, nome String, usuario String único, email String único, senha String contendo o hash, jogadores Jogador[] e createdAt DateTime automático. Não existe coluna confSenha.

A chave primária Clube.id identifica cada clube. Jogador.clubeId é a chave estrangeira que referencia esse ID. O relacionamento é 1:N: um clube pode ter vários jogadores, e um jogador se associa a apenas um clube. No Prisma, Clube.jogadores representa a coleção e Jogador.clube usa @relation com fields: [clubeId] e references: [id].

Nesta transição, clubeId Int? e clube Clube? permitem jogador ainda sem clube. Isso preserva o CRUD sem autenticação e quaisquer jogadores anteriores. O Controller continua ignorando clubeId enviado pelo cliente; nenhum clube fixo foi criado. Os testes relacionaram jogadores a um clube de teste diretamente pelo Prisma, sem acrescentar um endpoint provisório para esse vínculo.

Na Etapa 6 será necessário revisar os registros sem clube, estabelecer uma migração segura, tornar o vínculo obrigatório e obtê-lo exclusivamente do clube autenticado. Não se deve atribuir um clube real arbitrariamente a registros antigos.

### Validações e armazenamento de senha

As validações ficam em src/schemas/clube.schema.ts e são aplicadas por AuthController.create antes de chamar o Service:

- nome e usuario: strings obrigatórias, com trim e pelo menos um caractere;
- email: string obrigatória, trim e lowercase antes de validar, consultar e persistir;
- senha: string com no mínimo quatro caracteres e que não seja formada só por espaços;
- senha: no máximo 72 bytes UTF-8, para evitar o truncamento técnico do BCrypt;
- confSenha: obrigatória e igual à senha; permanece apenas na validação;
- campos adicionais: descartados pelo contrato e não encaminhados ao Prisma.

O mínimo de quatro caracteres preserva a compatibilidade com o requisito oficial. Não foi exigida senha exclusivamente numérica nem adotado o mínimo de seis do formulário de exemplo. Os espaços de uma senha válida são preservados, sem trim silencioso. O máximo de 72 bytes trata a limitação do algoritmo; não é uma exigência de complexidade. Referência: [BCrypt e limite de bytes](https://github.com/kelektiv/node.bcrypt.js#security-issues-and-concerns).

O nome de usuário é aparado, mas conserva maiúsculas/minúsculas; a unicidade atual do SQLite é sensível a essa diferença. O e-mail é sempre normalizado para minúsculas. Essa política deverá permanecer coerente com o futuro login.

AuthService.create consulta email e usuario separadamente. Se ambos estiverem disponíveis, gera o hash com bcrypt.hash(senha, 10) e grava somente nome, usuario, email e hash. O salt é gerado pelo BCrypt. O select devolve apenas id, nome, usuario, email e createdAt, impedindo o retorno da senha armazenada.

As verificações prévias dão mensagens claras, mas não eliminam corridas entre requisições. Por isso, @unique protege também o banco, e P2002 é traduzido em HTTP 409 pelo Controller. Apenas as duas mensagens controladas de duplicidade do Service podem ser expostas; outros erros recebem resposta genérica.

### Atualização segura do SQLite

Antes da alteração, uma leitura confirmou zero jogadores e ausência da tabela Clube. Foi criada uma cópia de segurança em node_modules/.cache/mini-bid-antes-etapa4-81f542519c3a.db. Depois foram executados, sem flags de perda de dados:

~~~powershell
$env:RUST_LOG = 'info'
npx --no-install prisma validate
npx --no-install prisma db push
npx --no-install prisma generate
npm run build
~~~

Todos terminaram com saída 0. db push sincronizou a estrutura do arquivo existente, sem reset. A conferência posterior encontrou os jogadores preservados, zero clubes no banco de desenvolvimento e a chave estrangeira esperada. O hash do arquivo mudou por causa da alteração autorizada do schema; durante os testes subsequentes ele permaneceu inalterado.

O banco normal continua sendo D:\projeto final\back\dev.db, configurado por DATABASE_URL="file:./dev.db" em back/.env. prisma.config.ts configura o CLI; src/prisma/client.ts cria o adapter e o cliente utilizados pela aplicação. Não foi alterado o arquivo .env.

### Testes da Etapa 4

Foram executados npm run build e python -u -X utf8 node_modules/.cache/mini-bid-etapa4-http.py --skip-build. A compilação foi verificada pelo comando executado separadamente. O script criou outro SQLite exclusivo, iniciou o JavaScript compilado e utilizou requisições HTTP reais. Consultas auxiliares pelo Prisma e BCrypt verificaram o armazenamento sem imprimir senha ou hash.

| Verificação solicitada | Resultado efetivamente observado |
| --- | --- |
| 1. Cadastro válido | 201 e somente os cinco campos públicos |
| 2. E-mail duplicado | 409, inclusive após normalização |
| 3. Usuário duplicado | 409 |
| 4. Sem nome | 400 |
| 5. Sem usuário | 400 |
| 6. E-mail inválido | 400 |
| 7. Sem senha | 400 |
| 8. Senha abaixo do mínimo | 400 |
| 9. Senhas diferentes | 400 |
| 10. Campos só com espaços | 400 |
| 11. Persistência do clube | Registro encontrado depois de reiniciar o servidor |
| 12. Senha como hash | BCrypt compare válido, custo 10 e espaços originais preservados |
| 13. Confirmação ausente no banco | PRAGMA confirmou que não existe coluna confSenha |
| 14. Resposta sem senha/hash | Verificado o conjunto exato de campos públicos |
| 15. Relacionamento | Um clube com dois jogadores; FK inválida gerou P2003 |
| 16. Compatibilidade | Os cinco endpoints de jogadores continuaram funcionando |
| 17. Compilação | npm run build, saída 0 |

Também passaram: tipos incompatíveis e confirmação ausente; senha de quatro caracteres; senha de 72 bytes aceita e excesso de 73 bytes ou conteúdo multibyte rejeitado; duas requisições concorrentes produzindo um 201 e um 409; restrições únicas de email/usuario gerando P2002 no banco; ID/data/campos extras ignorados; clubeId arbitrário ignorado no POST e PUT; login/logout inexistentes, sem criação de cookies; erro de persistência retornando 500 genérico.

JSON malformado foi enviado a POST /auth/create e POST /jogadores e recebeu 400 sem stack, caminhos ou detalhes internos. Para isso foi configurado somente o ambiente do Express como production, usando o tratamento padrão já fornecido pelo framework, sem novo middleware de erro. As respostas dos Controllers continuam em JSON; erros de sintaxe do parser podem usar HTML genérico. Referência: [tratamento padrão do Express](https://expressjs.com/en/guide/error-handling/).

Todos os registros temporários foram removidos individualmente, as conexões foram encerradas e os servidores próprios de teste foram parados. dev.db permaneceu com zero jogadores e zero clubes. Seu SHA-256 antes/depois dos testes da Etapa 4 foi 19bf17ecf82cd7749c4e5ab24234ba9f4d2e5f2381b59967bf45a12bd7593501. Evidência local: node_modules/.cache/mini-bid-etapa4-763c0bf8c799-resultados.json, ignorada pelo Git.

Sugestão de commit da Etapa 4:

~~~text
feat(back): adiciona modelagem e cadastro seguro de clubes
~~~

## API atual

### Arquivos, diretórios e configuração

~~~text
back/
├── .env                         # Local, ignorado pelo Git
├── .env.example
├── dev.db                       # SQLite local, ignorado pelo Git
├── package.json
├── package-lock.json
├── prisma.config.ts
├── tsconfig.json
├── README.md
├── LICENSE
├── .gitignore
├── prisma/
│   └── schema.prisma            # Modelos Clube e Jogador
└── src/
    ├── server.ts                # Porta 3001, escuta em 127.0.0.1
    ├── app.ts                   # Express, JSON, CORS e prefixos
    ├── controller/
    │   ├── jogador.controller.ts
    │   └── auth.controller.ts
    ├── routes/
    │   ├── jogador.routes.ts
    │   └── auth.routes.ts
    ├── services/
    │   ├── jogador.service.ts
    │   └── auth.service.ts
    ├── schemas/
    │   └── clube.schema.ts      # Validação Zod do cadastro
    ├── prisma/
    │   └── client.ts            # Conexão pelo adapter SQLite
    └── generated/prisma/        # Gerado e ignorado pelo Git
~~~

node_modules/ e dist/ também permanecem ignorados. As validações básicas de jogador ficam no JogadorController; as de clube ficam no schema Zod. A única alteração no JogadorService continua sendo a implementação já entregue na Etapa 2.

Para instalar a versão atual a partir do lockfile neste ambiente:

~~~powershell
cd 'D:\projeto final\back'
npm ci --ignore-scripts --no-audit --no-fund
npm rebuild better-sqlite3@12.11.1 @prisma/engines prisma esbuild bcrypt --no-audit --no-fund
if (-not (Test-Path -LiteralPath '.env')) {
    Copy-Item -LiteralPath '.env.example' -Destination '.env'
}
npx --no-install prisma validate
$miniBidRustLog = $env:RUST_LOG
try {
    $env:RUST_LOG = 'info'
    npx --no-install prisma db push
} finally {
    $env:RUST_LOG = $miniBidRustLog
}
npx --no-install prisma generate
npm run build
npm run dev
~~~

Esse bloco serve para configuração; não é necessário reinstalar as dependências já preparadas nesta revisão. Em um banco com dados, revise mudanças de schema antes de db push e não utilize --force-reset ou --accept-data-loss.

Os comandos de instalação efetivamente executados nesta etapa foram npm install --save-exact bcrypt@6.0.0 zod@4.4.3 --ignore-scripts --no-audit --no-fund, npm install --save-dev --save-exact @types/bcrypt@6.0.0 --ignore-scripts --no-audit --no-fund e npm rebuild bcrypt --no-audit --no-fund. Todos passaram. npm ls --depth=0 e a comparação do lockfile confirmaram as versões.

### Endpoints e exemplos para o front-end

A URL base é http://localhost:3001, na própria máquina. O front-end pode manter NEXT_PUBLIC_API_URL=http://localhost:3001 e enviar Content-Type: application/json. CORS permanece sem credenciais ou cookies; a configuração definitiva será feita na Etapa 5.

| Método | Endpoint | Finalidade | Sucesso |
| --- | --- | --- | --- |
| GET | /jogadores | Listar todos | 200 com array JSON |
| GET | /jogadores/:id | Consultar por ID | 200 com objeto JSON |
| POST | /jogadores | Cadastrar | 201 com message |
| PUT | /jogadores/:id | Atualizar os quatro atributos | 200 com message |
| DELETE | /jogadores/:id | Excluir | 200 com message |
| POST | /auth/create | Cadastrar clube | 201 com objeto público do clube |

Exemplos ilustrativos: IDs e datas são gerados e variam a cada banco. GET e DELETE não precisam de corpo. POST /jogadores recebe:

~~~json
{
  "nome": "Jogador Exemplo",
  "imagem": "https://example.com/jogador.png",
  "numero": 10,
  "posicao": "Meio-campista"
}
~~~

Resposta 201:

~~~json
{"message":"Jogador cadastrado com sucesso."}
~~~

GET /jogadores responde 200:

~~~json
[
  {
    "id": 1,
    "nome": "Jogador Exemplo",
    "imagem": "https://example.com/jogador.png",
    "numero": 10,
    "posicao": "Meio-campista",
    "createdAt": "2026-12-10T12:00:00.000Z",
    "clubeId": null
  }
]
~~~

GET /jogadores/1 retorna o mesmo objeto, sem o array. O campo clubeId pode ser null nesta transição e não é um campo aceito do cliente no cadastro ou edição.

PUT /jogadores/1 recebe os quatro campos, mesmo que só um tenha mudado:

~~~json
{
  "nome": "Jogador Exemplo Editado",
  "imagem": "https://example.com/jogador-editado.png",
  "numero": 11,
  "posicao": "Atacante"
}
~~~

Resposta 200: {"message":"Jogador atualizado com sucesso."}. DELETE /jogadores/1 responde 200 com {"message":"Jogador excluído com sucesso."}. ID e createdAt não são alteráveis.

POST /auth/create recebe:

~~~json
{
  "nome": "Clube de Futebol",
  "usuario": "clubefc",
  "email": "contato@clubefc.com",
  "senha": "123456",
  "confSenha": "123456"
}
~~~

Resposta 201:

~~~json
{
  "id": 1,
  "nome": "Clube de Futebol",
  "usuario": "clubefc",
  "email": "contato@clubefc.com",
  "createdAt": "2026-12-10T12:00:00.000Z"
}
~~~

Exemplos de erro, com corpo JSON {"error":"mensagem"}:

| Situação | HTTP | Exemplo de corpo |
| --- | --- | --- |
| ID inválido | 400 | {"error":"ID de jogador inválido."} |
| Jogador inexistente | 404 | {"error":"Jogador não encontrado."} |
| Cadastro sem nome de clube | 400 | {"error":"Informe o nome do clube."} |
| Senha muito curta | 400 | {"error":"A senha deve ter no mínimo 4 caracteres."} |
| E-mail duplicado | 409 | {"error":"E-mail já cadastrado."} |
| Usuário duplicado | 409 | {"error":"Nome de usuário já cadastrado."} |
| Conflito simultâneo | 409 | {"error":"E-mail ou nome de usuário já cadastrado."} |
| Falha interna no cadastro | 500 | {"error":"Não foi possível cadastrar o clube."} |

O front-end deverá conferir response.ok/status e tratar error nas respostas de falha. As mutações de jogador devolvem message, enquanto as consultas devolvem dados diretamente. O UpdateJogadorDTO, formulário e envio de PUT precisam aceitar nome, imagem, numero e posicao. O cadastro de clube deverá enviar os cinco campos, incluindo confSenha; o exemplo da Aula 18 envia apenas email/senha e não pode ser utilizado sem essa adaptação. Nenhum arquivo do front-end foi alterado.

### Fluxos completos e responsabilidades

No cadastro de jogador, o navegador envia POST /jogadores. app.ts interpreta JSON e encaminha ao Router. A rota chama JogadorController.create, que seleciona e valida os quatro campos, e chama JogadorService.create. O Service usa prisma.jogador.create; o adapter grava no SQLite configurado. Depois que await conclui, o Controller responde 201. Na edição, o ID vem da URL e os campos vêm do corpo; na exclusão, somente o ID é necessário.

No cadastro de clube, POST /auth/create chega a AuthController.create. clubeSchema valida, normaliza e compara as senhas. O Controller envia somente nome, usuario, email e senha ao AuthService. O Service verifica duplicidades, gera o hash e chama prisma.clube.create com select seguro. O Controller responde 201 com os campos públicos. P2002 resulta em 409; senha e hash não participam da resposta.

### Preparação para a avaliação: Controllers e Routes

| Pergunta | Como explicar |
| --- | --- |
| Onde a requisição é recebida? | Pelo servidor aberto em server.ts, processado pelo Express de app.ts. |
| Como o Express encontra o Controller? | O prefixo de app.ts seleciona o Router; método HTTP e caminho selecionam seu handler. |
| Onde os dados são extraídos? | Nos Controllers, por req.body e req.params.id. |
| req.body e req.params são diferentes? | body contém o JSON enviado; params contém partes variáveis do caminho, como :id. |
| Por que converter o ID? | Parâmetros da URL chegam como texto; o modelo e o Service trabalham com número inteiro. |
| Controller e Service fazem o quê? | Controller valida o contrato HTTP e responde; Service executa operações de dados e regras correspondentes. |
| Como enviar uma resposta? | Com res.status(codigo).json(objeto). |
| Onde ficam os códigos HTTP? | Nos Controllers; erros de sintaxe do JSON também são tratados pelo parser padrão do Express. |
| Como cadastrar um jogador? | POST, Router, Controller validando quatro campos, Service, Prisma, SQLite e resposta 201. |
| Como atualizar? | PUT com ID na URL e os quatro campos no JSON; where localiza e data altera somente esses campos. |
| Como excluir? | DELETE com ID; Prisma delete remove aquele registro ou gera P2025, convertido em 404. |
| Como criar outro endpoint? | Definir método/caminho no Router e handler no Controller; chamar o Service se precisar de persistência. |

### Preparação para a avaliação: clubes e cadastro

| Pergunta | Como explicar |
| --- | --- |
| Onde está a estrutura de Clube? | Em prisma/schema.prisma; db push sincroniza o SQLite e generate atualiza o cliente tipado. |
| Como se relaciona com Jogador? | Clube possui uma coleção de jogadores; cada jogador tem uma chave estrangeira para o clube, opcional apenas nesta transição. |
| Qual é a função de clubeId? | Guardar a referência ao id de Clube; a FK impede apontar para um clube inexistente. |
| Onde o cadastro é recebido? | Em AuthController.create, chamado por POST /auth/create. |
| Onde é validado? | Em src/schemas/clube.schema.ts, utilizado pelo safeParse do Controller. |
| Como impedir e-mails duplicados? | Normalizar o e-mail, consultar antes de criar e manter @unique no banco. |
| Consulta prévia e @unique são equivalentes? | A consulta permite mensagem antecipada; @unique garante integridade inclusive quando duas requisições concorrem. |
| Como a senha é armazenada? | Como hash BCrypt com salt e custo 10, no campo senha. |
| Hash e criptografia diferem como? | Hash é uma transformação de uma via, verificada por comparação; criptografia permite recuperar o dado com uma chave. |
| Por que não guardar confSenha? | Ela serve somente para verificar a digitação antes do cadastro e não é necessária depois. |
| Por que não devolver senha/hash? | São dados de credencial sem finalidade na resposta pública; o select limita os campos retornados. |
| Como persistir os dados? | O Service chama o Prisma Client, que utiliza o adapter para executar a operação no arquivo SQLite. |
| Como acrescentar um campo? | Revisar schema e alteração segura do banco, regenerar cliente, ajustar Zod, Controller, Service e o contrato do front-end. |

### Pendências e integração externa

O projeto está em 4 de 8 etapas concluídas: 50% por contagem de etapas, sem equivalência entre os esforços de cada uma. A próxima etapa autorizável é a 5, com login, logout, JWT e cookies. A Etapa 6 tornará obrigatório o vínculo pelo clube autenticado e restringirá o acesso aos jogadores. O CRUD atual deve permanecer somente no desenvolvimento local.

Número de camisa 1–99, unicidade por clube, posições fixas, ordenação e demais regras previstas permanecem para a Etapa 7. Não foram acrescentados filtros por posição, transferências, contratos, competições, partidas ou estatísticas.

A API própria Express gerencia os dados do Mini BID. A API externa será um fornecedor de informações de clubes e escudos; não foi integrada agora. Foi preservada a proposta football-data.org da Etapa 1, cuja escolha e condições serão revistas na Etapa 7. A integração poderá ficar em src/services/clube-externo.service.ts, src/controller/clube-externo.controller.ts e src/routes/clube-externo.routes.ts, registrada em app.ts e disponibilizada ao front-end pela API própria.

Não houve commit, push, publicação ou alteração fora de back/. Os testes não substituem a futura integração com o front-end, que não foi executada. A documentação final e os testes completos da aplicação permanecem para a Etapa 8. O desenvolvimento para ao concluir estas etapas, aguardando autorização para a Etapa 5.

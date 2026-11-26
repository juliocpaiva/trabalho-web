# Mini-BID — Frontend (base inicial)


Base didática incompleta da Aula 16 de XDES03, adaptada ao gerenciamento de elencos. Os componentes e as operações permanecem incompletos.

## Tecnologias

- Next.js 16
- React 19
- TypeScript
- CSS Modules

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

A variável `NEXT_PUBLIC_API_URL` define o endereço utilizado pelos serviços do frontend para realizar as requisições HTTP à API (ao backend). Lembre-se que a porta do backend foi configurada para 3001


## 4. Executar o frontend

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

A aplicação estará disponível em:

http://localhost:3000

Observe que o frontend executa na porta 3000, e o backend na porta 3001.

> **Estado atual:** base inicial incompleta. Os comandos acima documentam a configuração futura; o sistema não está pronto para execução integral.

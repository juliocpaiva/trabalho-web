import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser';
import { jogadorRoutes } from './routes/jogador.routes.js';
import { authRoutes } from './routes/auth.routes.js';

// Configura a API própria; server.ts é responsável por abrir a porta HTTP.
const app = express();

// O tratamento padrão do Express não deve enviar stacks ou caminhos em erros de JSON.
// Esta configuração dispensa um novo middleware de erro nesta etapa.
app.set('env', 'production');

// Interpreta JSON e permite o acesso do front-end durante o desenvolvimento local.
app.use(express.json());
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true,
}));
// Disponibiliza os cookies recebidos; a verificação do token será acrescentada na Etapa 6.
app.use(cookieParser());

// O Router recebe somente caminhos relativos, sem repetir este prefixo.
app.use('/jogadores',jogadorRoutes);
// Cadastro, login e logout; os endpoints de jogadores ainda não têm proteção.
app.use('/auth', authRoutes);

export {app};

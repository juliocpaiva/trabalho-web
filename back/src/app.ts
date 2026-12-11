import express from 'express'
import cors from 'cors'
import { jogadorRoutes } from './routes/jogador.routes.js';
import { authRoutes } from './routes/auth.routes.js';

// Configura a API própria; server.ts é responsável por abrir a porta HTTP.
const app = express();

// O tratamento padrão do Express não deve enviar stacks ou caminhos em erros de JSON.
// Esta configuração dispensa um novo middleware de erro nesta etapa.
app.set('env', 'production');

// Interpreta JSON e permite o acesso do front-end durante o desenvolvimento local.
app.use(express.json());
app.use(cors());

// O Router recebe somente caminhos relativos, sem repetir este prefixo.
app.use('/jogadores',jogadorRoutes);
// Nesta etapa, /auth oferece somente o cadastro de clubes, sem login ou cookies.
app.use('/auth', authRoutes);

export {app};

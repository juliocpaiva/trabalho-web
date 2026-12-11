import { app } from "./app.js";

const port : number = 3001;

// Restringe o CRUD intermediário à própria máquina enquanto não há autenticação.
app.listen(port, "127.0.0.1", () => {
    console.log(`Servidor ligado na porta ${port}`);
});

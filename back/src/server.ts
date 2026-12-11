import { app } from "./app.js";

const port : number = 3001;

// Restringe o CRUD intermediário à própria máquina enquanto não há autorização.
app.listen(port, "127.0.0.1", () => {
    console.log(`Servidor ligado na porta ${port}`);
});

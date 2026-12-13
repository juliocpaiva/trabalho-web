import { app } from "./app.js";

const port : number = 3001;

// Mantém o servidor restrito à própria máquina para o desenvolvimento local.
app.listen(port, "127.0.0.1", () => {
    console.log(`Servidor ligado na porta ${port}`);
});

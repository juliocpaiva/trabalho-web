import { JogadorController } from "../controller/jogador.controller.js";
import { Router } from "express";

const router = Router();
const jogadorController = new JogadorController();

// Define os caminhos relativos ao prefixo /jogadores registrado em app.ts.
// As funções preservam a instância do Controller, incluindo seus métodos auxiliares.
router.post("/", (req, res) => jogadorController.create(req, res));
router.delete("/:id", (req, res) => jogadorController.delete(req, res));
router.get("/", (req, res) => jogadorController.findAll(req, res));
router.get("/:id", (req, res) => jogadorController.findById(req, res));
router.put("/:id", (req, res) => jogadorController.update(req, res));

export {router as jogadorRoutes};

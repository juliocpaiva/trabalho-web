import { JogadorController } from "../controller/jogador.controller.js";
import { Router } from "express";

const router = Router();
const jogadorController = new JogadorController();


export {router as jogadorRoutes};
import { Router } from "express";
import { ClubeExternoController } from "../controller/clube-externo.controller.js";

const router = Router();
const clubeExternoController = new ClubeExternoController();

// Catálogo público para consulta; o prefixo /clubes-externos fica em app.ts.
router.get("/", (req, res) => clubeExternoController.findAll(req, res));

export { router as clubeExternoRoutes };

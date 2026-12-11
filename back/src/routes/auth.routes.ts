import { Router } from "express";
import { AuthController } from "../controller/auth.controller.js";

const router = Router();
const authController = new AuthController();

// O prefixo /auth fica em app.ts; esta etapa disponibiliza exclusivamente o cadastro.
router.post("/create", (req, res) => authController.create(req, res));

export { router as authRoutes };

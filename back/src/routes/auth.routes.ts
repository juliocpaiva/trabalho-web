import { Router } from "express";
import { AuthController } from "../controller/auth.controller.js";

const router = Router();
const authController = new AuthController();

// O prefixo /auth fica em app.ts; cada requisição é encaminhada ao método do Controller.
router.post("/create", (req, res) => authController.create(req, res));
router.post("/login", (req, res) => authController.login(req, res));
router.post("/logout", (req, res) => authController.logout(req, res));

export { router as authRoutes };

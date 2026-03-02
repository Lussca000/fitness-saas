import { Router } from "express";
import * as authController from "../controllers/auth.controller";

// cria a instância do roteador do Express

const router = Router();

router.post("/register", authController.register);
router.post("/login", authController.login);

export default router;

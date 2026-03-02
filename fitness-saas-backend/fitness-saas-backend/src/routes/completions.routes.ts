import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import * as completionsController from "../controllers/completions.controller";

// cria rotas de completions, protegidas por autenticação

const router = Router();

router.use(authMiddleware);

router.get("/completions", completionsController.listMine);

export default router;

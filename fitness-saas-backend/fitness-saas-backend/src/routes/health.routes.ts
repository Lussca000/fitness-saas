import { Router } from "express";
import { getHealth } from "../controllers/health.controller";

// arquivo de rotas para verificar a saúde do sistema
const router = Router();

router.get("/health", getHealth);

export default router;

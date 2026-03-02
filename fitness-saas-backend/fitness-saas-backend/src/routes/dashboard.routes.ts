import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import * as dashboardController from "../controllers/dashboard.controller";

// rotas relacionadas ao dashboard do usuário

const router = Router();

router.get("/dashboard", authMiddleware, dashboardController.getDashboard);

export default router;

import { Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import * as dashboardService from "../services/dashboard.service";

// status de dashboards para o usuário logado

export async function getDashboard(req: AuthRequest, res: Response) {
  const userId = req.user!.sub;
  const result = await dashboardService.getMyDashboardStats(userId);
  return res.status(result.status).json(result.body);
}

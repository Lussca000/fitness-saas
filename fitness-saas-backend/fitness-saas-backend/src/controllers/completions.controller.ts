import { Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import * as completionsService from "../services/completions.service";

// controlador pra lidar com completions (treinos completos)
export async function completeWorkout(req: AuthRequest, res: Response) {
  const userId = req.user!.sub;
  const workoutId = Number(req.params.id);

  if (!Number.isFinite(workoutId)) {
    return res.status(400).json({ message: "id inválido" });
  }

  const result = await completionsService.completeWorkout(workoutId, userId);
  return res.status(result.status).json(result.body);
}

export async function listMine(req: AuthRequest, res: Response) {
  const userId = req.user!.sub;
  const result = await completionsService.listMine(userId);
  return res.status(result.status).json(result.body);
}

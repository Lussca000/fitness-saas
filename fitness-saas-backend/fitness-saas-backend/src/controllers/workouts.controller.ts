import { Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import * as workoutsService from "../services/workouts.service";

// Controller para criar um novo treino, listar os treinos do usuário, obter um treino por ID e remover um treino. Cada função extrai o ID do usuário autenticado do token JWT,
// chama a função correspondente no serviço de treinos e retorna a resposta apropriada para o cliente.
// A validação do ID do treino é feita para garantir que seja um número válido antes de chamar as funções do serviço.

export async function create(req: AuthRequest, res: Response) {
  const userId = req.user!.sub;
  const result = await workoutsService.create({ ...req.body, userId });
  return res.status(result.status).json(result.body);
}

export async function listMine(req: AuthRequest, res: Response) {
  const userId = req.user!.sub;
  const result = await workoutsService.listMine(userId);
  return res.status(result.status).json(result.body);
}

export async function getById(req: AuthRequest, res: Response) {
  const userId = req.user!.sub;
  const workoutId = Number(req.params.id);

  if (!Number.isFinite(workoutId)) {
    return res.status(400).json({ message: "id inválido" });
  }

  const result = await workoutsService.getById(workoutId, userId);
  return res.status(result.status).json(result.body);
}

export async function remove(req: AuthRequest, res: Response) {
  const userId = req.user!.sub;
  const workoutId = Number(req.params.id);

  if (!Number.isFinite(workoutId)) {
    return res.status(400).json({ message: "id inválido" });
  }

  const result = await workoutsService.remove(workoutId, userId);
  return res.status(result.status).json(result.body);
}

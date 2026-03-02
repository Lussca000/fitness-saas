import { Request, Response } from "express";
import * as authService from "../services/auth.service";

// controlador pra lidar com autenticacoes
export async function register(req: Request, res: Response) {
  const result = await authService.register(req.body);
  return res.status(result.status).json(result.body);
}

export async function login(req: Request, res: Response) {
  const result = await authService.login(req.body);
  return res.status(result.status).json(result.body);
}

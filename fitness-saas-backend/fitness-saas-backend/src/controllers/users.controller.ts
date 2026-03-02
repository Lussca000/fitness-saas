import { Request, Response } from "express";
import * as userService from "../services/users.services";
import { AuthRequest } from "../middlewares/auth.middleware";

// controladores de usuarios obviamente, aqui é onde a gente vai lidar com as requisições relacionadas aos usuários, como criar um novo usuário,
//  listar os usuários existentes, e também a rota "me" que retorna as informações do usuário autenticado.

//me
export async function me(req: AuthRequest, res: Response) {
  const userId = req.user!.sub;
  const result = await userService.getMe(userId);
  return res.status(result.status).json(result.body);
}

interface CreateUserBody {
  //id: number;
  name: string;
  email: string;
}

//Get users
export const getUsers = (req: Request, res: Response) => {
  const users = userService.listUsers();
  return res.json(users);
};

//Post users
export const createUser = (
  req: Request<{}, {}, CreateUserBody>,
  res: Response,
) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: "Nome e Email são obrigatórios",
    });
  }

  const user = userService.createUser({ name, email });

  return res.status(201).json({
    message: "Usuario criado (fake por enquanto)",
    user: { name, email },
  });
};

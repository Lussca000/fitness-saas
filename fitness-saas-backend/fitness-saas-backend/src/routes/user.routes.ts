import { Router } from "express";
import { getUsers, createUser } from "../controllers/users.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import * as usersController from "../controllers/users.controller";
// rotas de usuário: cadastro, login, perfil, etc.
const router = Router();

router.get("/users", authMiddleware, getUsers);
router.post("/users", createUser);
router.get("/users/me", authMiddleware, usersController.me);

export default router;

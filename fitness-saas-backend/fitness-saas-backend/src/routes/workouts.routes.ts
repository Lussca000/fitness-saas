import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import * as workoutsController from "../controllers/workouts.controller";
import * as completionsController from "../controllers/completions.controller";

// Rota para gerenciar os treinos (workouts)
const router = Router();

router.use(authMiddleware);

router.post("/", workoutsController.create);
router.get("/", workoutsController.listMine);
router.get("/:id", workoutsController.getById);
router.delete("/:id", workoutsController.remove);

// completo
router.post("/:id/complete", completionsController.completeWorkout);

export default router;

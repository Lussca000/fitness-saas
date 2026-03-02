import {
  createCompletion,
  listCompletionsByUser,
} from "../database/completions.db";
import { getWorkoutByIdForUser } from "../database/workouts.db";

// marca um treino como concluído para o usuário

export async function completeWorkout(workoutId: number, userId: number) {
  // valida se treino existe e é do usuário
  const workout = await getWorkoutByIdForUser(workoutId, userId);
  if (!workout) {
    return { status: 404, body: { message: "workout não encontrado" } };
  }

  try {
    const completion = await createCompletion({ userId, workoutId });
    return { status: 201, body: completion };
  } catch (err: any) {
    //  UNIQUE INDEX (user_id, workout_id, completed_at),
    // pode rolar conflito raríssimo no mesmo segundo. Aqui tratamos "duplicado".
    if (err?.code === "23505") {
      return {
        status: 409,
        body: { message: "treino já marcado como concluído agora" },
      };
    }
    throw err; // deixa estourar pra você ver o erro real no console
  }
}

export async function listMine(userId: number) {
  const rows = await listCompletionsByUser(userId);

  const completions = rows.map((r) => ({
    id: r.id,
    workoutId: r.workout_id,
    completedAt: r.completed_at,
    workoutTitle: r.title,
    workoutDescription: r.description,
  }));
  return { status: 200, body: completions };
}

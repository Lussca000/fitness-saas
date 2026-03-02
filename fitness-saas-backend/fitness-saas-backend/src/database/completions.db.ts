import { pool } from "./connection";

export type CompletionWithWorkout = {
  id: number;
  workout_id: number;
  completed_at: string;
  title: string;
  description: string | null;
};

// cria uma nova conclusão de treino para um usuário específico e retorna os detalhes da conclusão, incluindo o ID e a data de conclusão

export const createCompletion = async ({
  userId,
  workoutId,
}: {
  userId: number;
  workoutId: number;
}) => {
  const result = await pool.query(
    `
    INSERT INTO workout_completions (user_id, workout_id)
    VALUES ($1, $2)
    RETURNING id, completed_at
    `,
    [userId, workoutId],
  );
  return result.rows[0];
};

export async function listCompletionsByUser(
  userId: number,
): Promise<CompletionWithWorkout[]> {
  const result = await pool.query<CompletionWithWorkout>(
    `
    SELECT
      wc.id,
      wc.completed_at,
      w.id AS workout_id,
      w.title,
      w.description
    FROM workout_completions wc
    JOIN workouts w ON w.id = wc.workout_id
    WHERE wc.user_id = $1
    ORDER BY wc.completed_at DESC
    `,
    [userId],
  );

  return result.rows;
}

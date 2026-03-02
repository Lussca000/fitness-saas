import { pool } from "./connection";

export type DbWorkout = {
  id: number;
  title: string;
  description: string | null;
  created_by: number;
  created_at: string;
};

// simplificandoo código para criar, listar, obter e deletar treinos para um usuário específico

export async function createWorkout(input: {
  title: string;
  description?: string | undefined;
  userId: number;
}) {
  const { title, description, userId } = input;

  const result = await pool.query<DbWorkout>(
    `
    INSERT INTO workouts (title, description, created_by)
    VALUES ($1, $2, $3)
    RETURNING id, title, description, created_by, created_at
    `,
    [title, description ?? null, userId],
  );

  return result.rows[0];
}

export async function listWorkoutsByUser(userId: number) {
  const result = await pool.query<DbWorkout>(
    `
    SELECT id, title, description, created_by, created_at
    FROM workouts
    WHERE created_by = $1
    ORDER BY id DESC
    `,
    [userId],
  );

  return result.rows;
}

export async function getWorkoutByIdForUser(workoutId: number, userId: number) {
  const result = await pool.query<DbWorkout>(
    `
    SELECT id, title, description, created_by, created_at
    FROM workouts
    WHERE id = $1 AND created_by = $2
    LIMIT 1
    `,
    [workoutId, userId],
  );

  return result.rows[0] ?? null;
}

export async function deleteWorkoutForUser(workoutId: number, userId: number) {
  const result = await pool.query<{ id: number }>(
    `
    DELETE FROM workouts
    WHERE id = $1 AND created_by = $2
    RETURNING id
    `,
    [workoutId, userId],
  );

  return result.rows[0] ?? null;
}

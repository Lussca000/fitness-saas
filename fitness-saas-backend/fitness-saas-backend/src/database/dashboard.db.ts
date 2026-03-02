import { pool } from "./connection";

// busca as estatísticas do dashboard para um usuário específico, incluindo o total de treinos criados,
// total de conclusões, conclusões na última semana e a data da última conclusão.

export type DashboardStats = {
  total_workouts: number;
  total_completions: number;
  completions_this_week: number;

  last_completion_at: string | null;

  // infos do último treino concluído
  last_workout_id: number | null;
  last_workout_title: string | null;
  last_workout_description: string | null;
};

export async function getDashboardStats(
  userId: number,
): Promise<DashboardStats> {
  const result = await pool.query<DashboardStats>(
    `
    WITH last_completion AS (
      SELECT
        wc.completed_at,
        w.id AS last_workout_id,
        w.title AS last_workout_title,
        w.description AS last_workout_description
      FROM workout_completions wc
      JOIN workouts w ON w.id = wc.workout_id
      WHERE wc.user_id = $1
      ORDER BY wc.completed_at DESC
      LIMIT 1
    )
    SELECT
      (SELECT COUNT(*)::int
       FROM workouts
       WHERE created_by = $1) AS total_workouts,

      (SELECT COUNT(*)::int
       FROM workout_completions
       WHERE user_id = $1) AS total_completions,

      (SELECT COUNT(*)::int
       FROM workout_completions
       WHERE user_id = $1
         AND completed_at >= (NOW() - INTERVAL '7 days')) AS completions_this_week,

      (SELECT completed_at FROM last_completion) AS last_completion_at,
      (SELECT last_workout_id FROM last_completion) AS last_workout_id,
      (SELECT last_workout_title FROM last_completion) AS last_workout_title,
      (SELECT last_workout_description FROM last_completion) AS last_workout_description
    `,
    [userId],
  );

  return result.rows[0]!;
}
// o ! postgreSQL retorna um array de resultados, mesmo que haja apenas um resultado. O [0] é usado para acessar o primeiro (e único) resultado do array, e o ! é usado
// para indicar que estamos certos de que esse resultado existe e não é nulo ou indefinido.

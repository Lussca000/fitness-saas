import { getDashboardStats } from "../database/dashboard.db";

// serviço para obter as estatísticas do dashboard do usuário
export async function getMyDashboardStats(userId: number) {
  const stats = await getDashboardStats(userId);

  return {
    status: 200,
    body: {
      totalWorkouts: stats.total_workouts,
      totalCompletions: stats.total_completions,
      completionsThisWeek: stats.completions_this_week,
      lastCompletion: stats.last_completion_at
        ? {
            workout_id: stats.last_workout_id,
            title: stats.last_workout_title,
            description: stats.last_workout_description,
            completed_at: stats.last_completion_at,
          }
        : null,
    },
  };
}

import { http } from "./http";

type CompletionRaw = {
  id: number;
  workoutId: number;
  completedAt: string;
  workoutTitle: string;
  workoutDescription: string | null;
};

export async function listCompletions() {
  const { data } = await http.get<CompletionRaw[]>("/completions");
  return data.map((c) => ({
    id: c.id,
    workout_id: c.workoutId,
    completed_at: c.completedAt,
    title: c.workoutTitle,
    description: c.workoutDescription,
  }));
}

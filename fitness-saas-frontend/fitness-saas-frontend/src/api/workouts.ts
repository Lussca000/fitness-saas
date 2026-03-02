import { http } from "./http";
import type { Workout } from "./types";

export async function listWorkouts() {
  const { data } = await http.get<Workout[]>("/workouts");
  return data;
}

export async function createWorkout(input: {
  title: string;
  description?: string;
}) {
  const { data } = await http.post<Workout>("/workouts", input);
  return data;
}

export async function getWorkout(id: number) {
  const { data } = await http.get<Workout>(`/workouts/${id}`);
  return data;
}

export async function deleteWorkout(id: number) {
  await http.delete(`/workouts/${id}`);
}

export async function completeWorkout(id: number) {
  const { data } = await http.post(`/workouts/${id}/complete`);
  return data;
}

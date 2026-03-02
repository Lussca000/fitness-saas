export type User = {
  id: number;
  email: string;
};

export type Workout = {
  id: number;
  name: string;
  description: string;
  createdAt: string;
};

export type CompletionWithWorkout = {
  id: number;
  workout_id: number;
  completed_at: string;
  description: string | null;
  title: string;
};

export type Dashboard = {
  totalWorkouts: number;
  totalCompletions: number;
  completionsThisWeek: number;
  lastCompletion: {
    workout_id: number;
    title: string;
    description: string | null;
    completed_at: string;
  } | null;
};

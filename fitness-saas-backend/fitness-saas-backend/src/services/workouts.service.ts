import {
  createWorkout,
  deleteWorkoutForUser,
  getWorkoutByIdForUser,
  listWorkoutsByUser,
} from "../database/workouts.db";

// Aqui ficam as regras de negócio relacionadas a workouts - criação, listagem, remoção, etc. A ideia é que a camada de controllers (handlers)
// chame essas funções, e elas por sua vez chamem as funções de acesso a dados (database) para realizar as operações necessárias.
//  Dessa forma, mantemos uma separação clara entre a lógica de negócio e a lógica de acesso a dados.

type ServiceResponse<T> = {
  status: number;
  body: T;
};

export async function create(input: {
  title: string;
  description?: string;
  userId: number;
}): Promise<ServiceResponse<any>> {
  const title = input.title.trim();
  const description = input.description?.trim();

  if (!title) {
    return { status: 400, body: { message: "title é obrigatório" } };
  }

  const workout = await createWorkout({
    title,
    description,
    userId: input.userId,
  });

  return { status: 201, body: workout };
}

export async function listMine(userId: number) {
  const workouts = await listWorkoutsByUser(userId);
  return { status: 200, body: workouts };
}

export async function getById(workoutId: number, userId: number) {
  const workout = await getWorkoutByIdForUser(workoutId, userId);

  if (!workout) {
    // aqui mistura "não existe" com "não é dono" (MVP ok)
    return { status: 404, body: { message: "workout não encontrado" } };
  }

  return { status: 200, body: workout };
}

export async function remove(workoutId: number, userId: number) {
  const deleted = await deleteWorkoutForUser(workoutId, userId);

  if (!deleted) {
    return { status: 404, body: { message: "workout não encontrado" } };
  }

  return { status: 200, body: { message: "workout deletado", id: deleted.id } };
}

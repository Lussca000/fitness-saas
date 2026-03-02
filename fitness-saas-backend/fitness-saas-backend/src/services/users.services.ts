import { findUserById } from "../database/users.db";

// Simulando um banco de dados em memória(apenas para fins de demonstração)

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface CreateUserInput {
  name: string;
  email: string;
}

let nextId = 3;

export const listUsers = (): User[] => {
  return [
    { id: 1, name: "João", email: "joao@email.com" },
    { id: 2, name: "Maria", email: "maria@email.com" },
  ];
};

export async function getMe(userId: number) {
  const user = await findUserById(userId);

  if (!user) {
    return { status: 404, body: { message: "Usuário não encontrado" } };
  }
  return { status: 200, body: user };
}

export const createUser = (input: CreateUserInput): User => {
  return {
    id: nextId++,
    name: input.name,
    email: input.email,
  };
};

import { pool } from "./connection";

export type DbUser = {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  created_at: string;
};

// endpoints para usuários: criar usuário, buscar usuário por email, buscar usuário por id

export async function findUserByEmail(email: string): Promise<DbUser | null> {
  const result = await pool.query<DbUser>(
    `
    SELECT id, name, email, password_hash, created_at
    FROM users
    WHERE email = $1
    LIMIT 1
    `,
    [email],
  );

  return result.rows[0] ?? null;
}

export async function findUserById(id: number) {
  const result = await pool.query<DbUser>(
    `
    SELECT id, name, email, password_hash, created_at
    FROM users
    WHERE id = $1
    LIMIT 1
    `,
    [id],
  );
  return result.rows[0] ?? null;
}

export async function createUser(input: {
  name: string;
  email: string;
  passwordHash: string;
}): Promise<{ id: number; name: string; email: string; created_at: string }> {
  const { name, email, passwordHash } = input;

  const result = await pool.query(
    `
    INSERT INTO users (name, email, password_hash)
    VALUES ($1, $2, $3)
    RETURNING id, name, email, created_at
    `,
    [name, email, passwordHash],
  );

  return result.rows[0];
}

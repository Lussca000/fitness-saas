import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { createUser, findUserByEmail } from "../database/users.db";

// Em um cenário real, o segredo do JWT deve ser uma string forte e mantida em segredo (ex: variável de ambiente)

const JWT_SECRET = process.env.JWT_SECRET ?? "dev_secret";
const SALT_ROUNDS = 10;

type PublicUser = {
  id: number;
  name: string;
  email: string;
  created_at: string;
};

function toPublicUser(dbUser: any): PublicUser {
  return {
    id: dbUser.id,
    name: dbUser.name,
    email: dbUser.email,
    created_at: dbUser.created_at,
  };
}

function signToken(user: { id: number; email: string }) {
  return jwt.sign(
    { email: user.email }, // payload extra opcional
    JWT_SECRET,
    { subject: String(user.id), expiresIn: "7d" },
  );
}

export async function register(input: {
  name: string;
  email: string;
  password: string;
}) {
  const name = input.name?.trim();
  const email = input.email?.trim().toLowerCase();
  const password = input.password;

  if (!name || !email || !password) {
    return {
      status: 400,
      body: { message: "name, email e password são obrigatórios" },
    };
  }

  if (!email.includes("@")) {
    return { status: 400, body: { message: "email inválido" } };
  }

  if (password.length < 6) {
    return {
      status: 400,
      body: { message: "password deve ter no mínimo 6 caracteres" },
    };
  }

  const existing = await findUserByEmail(email);
  if (existing) {
    return { status: 409, body: { message: "Email já cadastrado" } };
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const created = await createUser({ name, email, passwordHash });

  const token = signToken({ id: created.id, email: created.email });

  return {
    status: 201,
    body: {
      token,
      user: toPublicUser(created),
    },
  };
}

export async function login(input: { email: string; password: string }) {
  const email = input.email?.trim().toLowerCase();
  const password = input.password;

  if (!email || !password) {
    return {
      status: 400,
      body: { message: "email e password são obrigatórios" },
    };
  }

  const user = await findUserByEmail(email);
  if (!user) {
    return { status: 401, body: { message: "Credenciais inválidas" } };
  }

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) {
    return { status: 401, body: { message: "Credenciais inválidas" } };
  }

  const token = signToken({ id: user.id, email: user.email });

  return {
    status: 200,
    body: {
      token,
      user: toPublicUser(user),
    },
  };
}

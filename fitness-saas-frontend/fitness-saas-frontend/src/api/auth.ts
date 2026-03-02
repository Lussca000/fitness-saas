import { http } from "./http";

export async function login(email: string, password: string) {
  const { data } = await http.post<{ token: string }>("/auth/login", {
    email,
    password,
  });
  return data;
}

export async function register(name: string, email: string, password: string) {
  const { data } = await http.post<{ token?: string }>("/auth/register", {
    name,
    email,
    password,
  });
  return data;
}

export async function getMe() {
  const { data } = await http.get("/users/me");
  return data;
}

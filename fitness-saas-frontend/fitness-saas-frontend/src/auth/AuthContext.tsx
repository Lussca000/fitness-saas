import { createContext, useEffect, useMemo, useState } from "react";
import { http, setAuthToken } from "../api/http";
import * as authApi from "../api/auth";
import type { User } from "../api/types";

export type AuthState = {
  token: string | null;
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

export const AuthContext = createContext<AuthState | null>(null);

const TOKEN_KEY = "fitness_token";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(TOKEN_KEY),
  );
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setAuthToken(token);
  }, [token]);

  useEffect(() => {
    const id = http.interceptors.response.use(
      (res) => res,
      (err) => {
        if (err?.response?.status === 401) {
          localStorage.removeItem(TOKEN_KEY);
          setToken(null);
          setUser(null);
        }
        return Promise.reject(err);
      },
    );
    return () => http.interceptors.response.eject(id);
  }, []);

  useEffect(() => {
    setLoading(true);

    (async () => {
      try {
        if (!token) {
          setUser(null);
          return;
        }
        const me = await authApi.getMe();
        setUser(me);
      } finally {
        setLoading(false);
      }
    })();
  }, [token]);

  async function doLogin(email: string, password: string) {
    const res = await authApi.login(email, password);

    if (!res.token) throw new Error("token não fornecido");

    localStorage.setItem("fitness_token", res.token);
    setToken(res.token);
    setAuthToken(res.token);

    setUser(res.user); // 👈 evita o /users/me nesse momento
  }

  async function doRegister(name: string, email: string, password: string) {
    const res = await authApi.register(name, email, password);

    if (!res.token) throw new Error("token não fornecido");

    localStorage.setItem(TOKEN_KEY, res.token);
    setToken(res.token);
    setAuthToken(res.token);

    // se register já retorna user, aproveita:
    // (se não retornar, você pode chamar getMe depois)
    // @ts-ignore (se seu tipo não tem user ainda)
    setUser(res.user ?? null);
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  }

  const value = useMemo<AuthState>(
    () => ({
      token,
      user,
      loading,
      login: doLogin,
      register: doRegister,
      logout,
    }),
    [token, user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

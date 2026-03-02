import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

function getErrorMessage(err: unknown): string {
  // axios geralmente joga um objeto com response.data.message
  if (typeof err === "object" && err !== null) {
    const anyErr = err as { response?: { data?: { message?: string } } };
    const msg = anyErr.response?.data?.message;
    if (typeof msg === "string" && msg.trim()) return msg;
  }
  if (err instanceof Error) return err.message;
  return "Falha no cadastro";
}

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const canSubmit =
    name.trim().length > 0 && email.trim().length > 0 && password.length > 0;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr(null);
    setLoading(true);

    try {
      await register(name.trim(), email.trim(), password);
      nav("/app/dashboard");
    } catch (e: unknown) {
      setErr(getErrorMessage(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto flex min-h-screen max-w-md items-center px-4 py-10">
        <div className="w-full rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur">
          <div className="mb-6">
            <div className="text-sm font-semibold text-zinc-300">
              Fitness SaaS
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight">Cadastro</h1>
            <p className="mt-1 text-sm text-zinc-400">
              Crie sua conta para começar.
            </p>
          </div>

          {err ? (
            <div className="mb-4 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {err}
            </div>
          ) : null}

          <form onSubmit={onSubmit} className="grid gap-3">
            <label className="grid gap-1">
              <span className="text-xs font-semibold text-zinc-400">Nome</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Seu nome"
                autoComplete="name"
                className="w-full rounded-xl border border-white/10 bg-zinc-950/60 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition focus:border-white/20 focus:ring-2 focus:ring-white/10"
              />
            </label>

            <label className="grid gap-1">
              <span className="text-xs font-semibold text-zinc-400">Email</span>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seuemail@exemplo.com"
                type="email"
                autoComplete="email"
                className="w-full rounded-xl border border-white/10 bg-zinc-950/60 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition focus:border-white/20 focus:ring-2 focus:ring-white/10"
              />
            </label>

            <label className="grid gap-1">
              <span className="text-xs font-semibold text-zinc-400">Senha</span>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                type="password"
                autoComplete="new-password"
                className="w-full rounded-xl border border-white/10 bg-zinc-950/60 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition focus:border-white/20 focus:ring-2 focus:ring-white/10"
              />
            </label>

            <button
              disabled={loading || !canSubmit}
              className="mt-2 rounded-xl bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-900 transition hover:bg-white disabled:opacity-50"
            >
              {loading ? "Criando..." : "Criar conta"}
            </button>
          </form>

          <p className="mt-5 text-sm text-zinc-400">
            Já tem conta?{" "}
            <Link
              to="/login"
              className="font-semibold text-zinc-200 hover:text-white"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

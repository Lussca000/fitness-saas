import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import * as workoutsApi from "../api/workouts";
import type { Workout } from "../api/types";
import { getErrorMessage } from "../utils/errors";

export default function WorkoutsPage() {
  const [items, setItems] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  const canCreate = useMemo(() => title.trim().length > 0, [title]);

  async function load() {
    setErr(null);
    setLoading(true);
    try {
      const data = await workoutsApi.listWorkouts();
      setItems(data);
    } catch (e: unknown) {
      setErr(getErrorMessage(e, "Falha ao carregar treinos"));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!canCreate) return;

    setSaving(true);
    setErr(null);
    try {
      await workoutsApi.createWorkout({
        title: title.trim(),
        description: description.trim() || undefined,
      });
      setTitle("");
      setDescription("");
      await load();
    } catch (e: unknown) {
      setErr(getErrorMessage(e, "Falha ao criar treino"));
    } finally {
      setSaving(false);
    }
  }

  async function onDelete(id: number) {
    const ok = confirm("Deletar este treino?");
    if (!ok) return;

    setErr(null);
    try {
      await workoutsApi.deleteWorkout(id);
      setItems((prev) => prev.filter((w) => w.id !== id));
    } catch (e: unknown) {
      setErr(getErrorMessage(e, "Falha ao deletar treino"));
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-zinc-100">Workouts</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Crie e gerencie seus treinos.
        </p>
      </header>

      {err && (
        <div className="mb-4 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {err}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Criar treino */}
        <section className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <h2 className="text-sm font-semibold text-zinc-100">Criar treino</h2>

          <form onSubmit={onCreate} className="mt-4 grid gap-3">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Título (obrigatório)"
              className="w-full rounded-xl border border-white/10 bg-zinc-950/60 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-white/20 focus:ring-2 focus:ring-white/10"
            />

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descrição (opcional)"
              rows={4}
              className="w-full rounded-xl border border-white/10 bg-zinc-950/60 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-white/20 focus:ring-2 focus:ring-white/10"
            />

            <button
              disabled={!canCreate || saving}
              className="mt-2 rounded-xl bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-900 transition hover:bg-white disabled:opacity-50"
            >
              {saving ? "Salvando..." : "Criar"}
            </button>
          </form>
        </section>

        {/* Lista */}
        <section className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-zinc-100">
              Meus treinos
            </h2>

            <button
              onClick={load}
              disabled={loading}
              className="rounded-xl bg-white/5 px-3 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-white/10 disabled:opacity-50"
            >
              Atualizar
            </button>
          </div>

          {loading ? (
            <div className="mt-4 grid gap-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="h-[72px] animate-pulse rounded-2xl border border-white/10 bg-white/5"
                />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="mt-4 text-sm text-zinc-400">
              Nenhum treino ainda.
            </div>
          ) : (
            <div className="mt-4 grid gap-3">
              {items.map((w) => (
                <div
                  key={w.id}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/[0.07]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-zinc-100">
                        {w.name}
                      </div>

                      {w.description && (
                        <div className="mt-1 text-sm text-zinc-400">
                          {w.description}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        to={`/app/workouts/${w.id}`}
                        className="rounded-xl bg-white/5 px-3 py-2 text-xs font-semibold text-zinc-200 transition hover:bg-white/10"
                      >
                        Ver
                      </Link>

                      <button
                        onClick={() => onDelete(w.id)}
                        className="rounded-xl bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-300 transition hover:bg-red-500/20"
                      >
                        Deletar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import * as workoutsApi from "../api/workouts";
import type { Workout } from "../api/types";
import { getErrorMessage } from "../utils/errors";

export default function WorkoutDetail() {
  const { id } = useParams();
  const nav = useNavigate();

  const workoutId = Number(id);
  const [workout, setWorkout] = useState<Workout | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  const [completing, setCompleting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [doneMsg, setDoneMsg] = useState<string | null>(null);

  async function load() {
    setErr(null);
    setLoading(true);
    try {
      if (!Number.isFinite(workoutId)) throw new Error("ID inválido");
      const data = await workoutsApi.getWorkout(workoutId);
      setWorkout(data);
    } catch (e: unknown) {
      setErr(getErrorMessage(e, "Falha ao carregar treino"));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [workoutId]);

  async function onComplete() {
    if (!workout) return;

    setCompleting(true);
    setErr(null);
    setDoneMsg(null);

    try {
      await workoutsApi.completeWorkout(workout.id);
      setDoneMsg("Concluído ✅");
      setTimeout(() => setDoneMsg(null), 1500);
    } catch (e: unknown) {
      setErr(getErrorMessage(e, "Falha ao concluir treino"));
    } finally {
      setCompleting(false);
    }
  }

  async function onDelete() {
    if (!workout) return;
    const ok = confirm("Deletar este treino?");
    if (!ok) return;

    setDeleting(true);
    setErr(null);

    try {
      await workoutsApi.deleteWorkout(workout.id);
      nav("/app/workouts");
    } catch (e: unknown) {
      setErr(getErrorMessage(e, "Falha ao deletar treino"));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      {/* Header */}
      <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Link
            to="/app/workouts"
            className="rounded-xl bg-white/5 px-3 py-2 text-sm font-semibold text-zinc-200 transition hover:bg-white/10"
          >
            ← Voltar
          </Link>

          <div>
            <h1 className="text-2xl font-bold text-zinc-100">
              Detalhe do treino
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Veja informações e ações rápidas.
            </p>
          </div>
        </div>

        {doneMsg ? (
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-sm font-semibold text-emerald-200">
            {doneMsg}
          </div>
        ) : null}
      </header>

      {err ? (
        <div className="mb-4 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {err}
        </div>
      ) : null}

      {/* Content */}
      {loading ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <div className="h-6 w-56 animate-pulse rounded bg-white/10" />
          <div className="mt-4 space-y-2">
            <div className="h-4 w-full animate-pulse rounded bg-white/10" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-white/10" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-white/10" />
          </div>
          <div className="mt-6 flex gap-2">
            <div className="h-10 w-44 animate-pulse rounded-xl bg-white/10" />
            <div className="h-10 w-28 animate-pulse rounded-xl bg-white/10" />
          </div>
        </div>
      ) : !workout ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-6 text-sm text-zinc-400">
          Treino não encontrado.
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <h2 className="text-xl font-bold text-zinc-100">{workout.name}</h2>

          {workout.description ? (
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              {workout.description}
            </p>
          ) : (
            <p className="mt-2 text-sm text-zinc-500">Sem descrição.</p>
          )}

          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center">
            <button
              onClick={onComplete}
              disabled={completing}
              className="rounded-xl bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-900 transition hover:bg-white disabled:opacity-50"
            >
              {completing ? "Concluindo..." : "Marcar como concluído"}
            </button>

            <button
              onClick={onDelete}
              disabled={deleting}
              className="rounded-xl bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-200 transition hover:bg-red-500/20 disabled:opacity-50"
            >
              {deleting ? "Deletando..." : "Deletar"}
            </button>

            <div className="sm:ml-auto text-xs text-zinc-500">
              Dica: conclua para aparecer no histórico.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

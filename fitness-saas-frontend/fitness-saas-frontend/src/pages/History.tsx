import { useEffect, useMemo, useState } from "react";
import * as completionsApi from "../api/completions";
import type { CompletionWithWorkout } from "../api/types";
import { getErrorMessage } from "../utils/errors";

function formatDate(value: string | number | Date | null | undefined) {
  if (!value) return "—";
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleString();
}

export default function History() {
  const [items, setItems] = useState<CompletionWithWorkout[]>([]);
  const [q, setQ] = useState("");

  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  async function load() {
    setErr(null);
    setLoading(true);
    try {
      const data = await completionsApi.listCompletions();

      data.sort((a, b) => {
        const tb = new Date(b.completed_at).getTime();
        const ta = new Date(a.completed_at).getTime();
        return tb - ta;
      });

      setItems(data);
    } catch (e: unknown) {
      setErr(getErrorMessage(e, "Falha ao carregar histórico"));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return items;
    return items.filter((c) => (c.title ?? "").toLowerCase().includes(term));
  }, [items, q]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Histórico</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Conclusões registradas (com filtro por treino).
          </p>
        </div>

        <button
          onClick={load}
          disabled={loading}
          className="rounded-xl bg-white/5 px-4 py-2 text-sm font-semibold text-zinc-200 transition hover:bg-white/10 disabled:opacity-50"
        >
          {loading ? "Atualizando..." : "Atualizar"}
        </button>
      </header>

      {/* Filtro */}
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-full items-center gap-2 sm:max-w-md">
          <input
            placeholder="Filtrar por treino..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-zinc-950/60 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition focus:border-white/20 focus:ring-2 focus:ring-white/10"
          />

          {q ? (
            <button
              onClick={() => setQ("")}
              className="rounded-xl bg-white/5 px-3 py-2 text-sm font-semibold text-zinc-200 transition hover:bg-white/10"
            >
              Limpar
            </button>
          ) : null}
        </div>

        <div className="text-xs text-zinc-500">
          {loading
            ? "Carregando..."
            : q
              ? `${filtered.length} resultado(s)`
              : `${items.length} conclusão(ões)`}
        </div>
      </div>

      {err ? (
        <div className="mb-4 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {err}
        </div>
      ) : null}

      {/* Conteúdo */}
      {loading ? (
        <div className="grid gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-[86px] animate-pulse rounded-2xl border border-white/10 bg-white/5"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-6 text-sm text-zinc-400">
          {q
            ? "Nenhum resultado para esse filtro."
            : "Nenhuma conclusão ainda."}
        </div>
      ) : (
        <div className="grid gap-3">
          {filtered.map((c) => (
            <div
              key={c.id}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur transition hover:bg-white/[0.07]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-zinc-100">
                    {c.title ?? "Treino sem título"}
                  </div>
                  <div className="mt-1 text-xs text-zinc-400">
                    {formatDate(c.completed_at)}
                  </div>
                </div>

                <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-semibold text-zinc-300">
                  Concluído
                </span>
              </div>

              <div className="mt-3 text-sm text-zinc-300">
                {c.description ?? <span className="text-zinc-500">—</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

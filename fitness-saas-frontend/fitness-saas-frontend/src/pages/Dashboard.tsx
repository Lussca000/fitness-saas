import { useEffect, useState } from "react";
import * as dashApi from "../api/dashboard";
import type { Dashboard as DashboardType } from "../api/types";

export default function Dashboard() {
  const [data, setData] = useState<DashboardType | null>(null);
  const showExtras = false;

  useEffect(() => {
    dashApi.getDashboard().then(setData);
  }, []);

  return (
    <div className="mx-auto max-w-6xl">
      <Header />

      {!data ? (
        <Loading />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard title="Treinos" value={data.totalWorkouts} />
          <MetricCard title="Conclusões" value={data.totalCompletions} />
          <MetricCard title="Semana" value={data.completionsThisWeek} />

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-sm backdrop-blur">
            <div className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
              Última
            </div>

            <div className="mt-3">
              {data.lastCompletion ? (
                <div className="space-y-1">
                  <div className="truncate text-base font-semibold text-zinc-100">
                    {data.lastCompletion.title}
                  </div>
                  <div className="text-xs text-zinc-400">
                    {new Date(
                      data.lastCompletion.completed_at,
                    ).toLocaleString()}
                  </div>
                </div>
              ) : (
                <div className="text-2xl font-extrabold text-zinc-500">—</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* FUTURAMENTE USAREI */}
      {showExtras && (
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
            <div className="text-sm font-semibold text-zinc-100">
              Visão geral
            </div>
            <p className="mt-1 text-sm text-zinc-400">
              Aqui depois a gente coloca gráfico, streak, ou lista de últimos
              treinos.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
            <div className="text-sm font-semibold text-zinc-100">
              Próximo passo
            </div>
            <p className="mt-1 text-sm text-zinc-400">
              Sugestão: “Marcar treino de hoje” + botão rápido.
            </p>

            <button className="mt-4 w-full rounded-xl bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-900 transition hover:bg-white active:scale-[0.99]">
              Registrar conclusão
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Header() {
  return (
    <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Um resumo do que você já fez.
        </p>
      </div>

      <div className="flex items-center gap-2">
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
          MVP
        </span>
      </div>
    </header>
  );
}

function Loading() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="h-[92px] animate-pulse rounded-2xl border border-white/10 bg-white/5"
        />
      ))}
    </div>
  );
}

function MetricCard({
  title,
  value,
}: {
  title: string;
  value: React.ReactNode;
}) {
  return (
    <div className="group rounded-2xl border border-white/10 bg-white/5 p-4 shadow-sm backdrop-blur transition hover:bg-white/[0.07]">
      <div className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
        {title}
      </div>

      <div className="mt-2 flex items-end justify-between gap-3">
        <div className="text-3xl font-extrabold tracking-tight text-zinc-100">
          {value}
        </div>

        <div className="h-8 w-8 rounded-xl border border-white/10 bg-white/5 opacity-0 transition group-hover:opacity-100" />
      </div>
    </div>
  );
}

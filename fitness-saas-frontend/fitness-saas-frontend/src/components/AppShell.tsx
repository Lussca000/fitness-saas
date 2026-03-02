import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useAuth } from "../auth/useAuth";

export function AppShell() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const isActive = (to: string) => location.pathname.startsWith(to);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Topbar (mobile) */}
      <div className="sticky top-0 z-40 border-b border-white/10 bg-zinc-950/80 backdrop-blur md:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 transition hover:bg-white/10"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <div className="text-sm font-semibold text-zinc-200">
            Fitness SaaS
          </div>

          <button
            type="button"
            onClick={logout}
            className="rounded-xl bg-white/5 px-3 py-2 text-sm font-semibold text-zinc-200 transition hover:bg-red-500/20 hover:text-red-400"
          >
            Sair
          </button>
        </div>
      </div>

      <div className="grid min-h-screen grid-cols-1 md:grid-cols-[260px_1fr]">
        {/* Sidebar desktop */}
        <aside className="hidden border-r border-white/10 bg-zinc-900/60 backdrop-blur md:block">
          <Sidebar
            userEmail={user?.email}
            onLogout={logout}
            isActive={isActive}
          />
        </aside>

        {/* Conteúdo */}
        <main className="p-4 md:p-6">
          <Outlet />
        </main>
      </div>

      {/* Drawer mobile */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/60"
            onClick={() => setMenuOpen(false)}
            aria-label="Fechar menu"
          />

          <div className="absolute left-0 top-0 h-full w-[280px] border-r border-white/10 bg-zinc-900/90 backdrop-blur">
            <Sidebar
              userEmail={user?.email}
              onLogout={logout}
              isActive={isActive}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function Sidebar({
  userEmail,
  onLogout,
  isActive,
}: {
  userEmail?: string;
  onLogout: () => void;
  isActive: (to: string) => boolean;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-white/10 p-5">
        <div className="text-lg font-bold tracking-tight">Fitness SaaS</div>
        <div className="mt-1 truncate text-xs text-zinc-400">{userEmail}</div>
      </div>

      <nav className="grid gap-1 p-4">
        <NavItem
          to="/app/dashboard"
          label="Dashboard"
          active={isActive("/app/dashboard")}
        />
        <NavItem
          to="/app/workouts"
          label="Workouts"
          active={isActive("/app/workouts")}
        />
        <NavItem
          to="/app/history"
          label="Histórico"
          active={isActive("/app/history")}
        />
      </nav>

      <div className="mt-auto border-t border-white/10 p-4">
        <button
          type="button"
          onClick={onLogout}
          className="w-full rounded-xl bg-white/5 px-3 py-2 text-sm font-medium text-zinc-300 transition hover:bg-red-500/20 hover:text-red-400"
        >
          Sair
        </button>
      </div>
    </div>
  );
}

function NavItem({
  to,
  label,
  active,
}: {
  to: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      to={to}
      className={
        "rounded-xl px-3 py-2 text-sm font-medium transition " +
        (active
          ? "bg-white/10 text-white"
          : "text-zinc-400 hover:bg-white/5 hover:text-white")
      }
    >
      {label}
    </Link>
  );
}

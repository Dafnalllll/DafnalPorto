import { createElement } from "react";
import { NavLink } from "react-router-dom";
import {
  ArrowUpRight,
  FolderKanban,
  LayoutDashboard,
  ShieldCheck,
} from "lucide-react";
import ThemeSwitcher from "../themeswitcher";

const navigation = [
  { label: "Ringkasan", to: "/admin", icon: LayoutDashboard, end: true },
  { label: "Proyek", to: "/admin/projects", icon: FolderKanban },
];

export default function AdminSidebar() {
  return (
    <aside className="admin-sidebar relative isolate z-30 flex min-h-screen w-full shrink-0 flex-col border-b border-[var(--primary-border)] bg-[var(--surface-main)] p-4 backdrop-blur-xl sm:p-5 lg:sticky lg:top-0 lg:h-screen lg:w-72 lg:border-b-0 lg:border-r">
      <div className="admin-sidebar__backdrop" aria-hidden="true">
        <span className="admin-sidebar__glow admin-sidebar__glow--top" />
        <span className="admin-sidebar__glow admin-sidebar__glow--bottom" />
      </div>

      <div className="admin-sidebar__header flex items-center justify-between gap-3 border-b border-[var(--primary-border)] px-2 pb-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[var(--primary-border)] bg-[var(--primary-bg)] text-[var(--primary)] shadow-[0_0_18px_var(--primary-bg)]">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate font-mono text-sm font-bold tracking-[0.16em] text-[var(--text-main)]">
              DAFNAL
            </p>
            <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-[var(--text-subtle)]">
              PANEL ADMIN
            </p>
          </div>
        </div>
        <ThemeSwitcher language="id" />
      </div>

      <div className="px-3 pb-2 pt-7 font-mono text-[10px] tracking-[0.2em] text-[var(--text-subtle)]">
        RUANG KERJA
      </div>
      <nav aria-label="Navigasi admin" className="space-y-1">
        {navigation.map(({ label, to, icon: Icon, end }) => (
          <NavLink
            key={label}
            to={to}
            end={end}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-lg border px-3 py-2.5 font-mono text-xs tracking-wide transition-colors ${
                isActive
                  ? "border-[var(--primary-border)] bg-[var(--primary-bg)] text-[var(--primary)] shadow-[0_0_16px_var(--primary-bg)]"
                  : "border-transparent text-[var(--text-muted)] hover:border-[var(--primary-border)] hover:bg-[var(--surface-raised)] hover:text-[var(--text-main)]"
              }`
            }
          >
            {createElement(Icon, {
              className: "h-4 w-4 shrink-0",
              "aria-hidden": true,
            })}
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto border-t border-[var(--primary-border)] pt-4">
        <NavLink
          to="/home"
          className="flex items-center justify-between rounded-lg px-3 py-2.5 font-mono text-xs text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-raised)] hover:text-[var(--primary)]"
        >
          <span>Lihat portofolio</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </NavLink>
        <div className="mt-3 flex items-center gap-3 rounded-lg border border-[var(--primary-border)] bg-[var(--surface-raised)] p-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[var(--primary-border)] bg-[var(--primary-bg)] font-mono text-xs font-bold text-[var(--primary)]">
            DN
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-[var(--text-main)]">
              Dafa Naldi
            </p>
            <p className="mt-1 font-mono text-[10px] text-[var(--text-subtle)]">
              ADMINISTRATOR
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

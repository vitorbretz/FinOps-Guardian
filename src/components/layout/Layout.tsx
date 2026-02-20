import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";

interface Props {
  children: ReactNode;
}

export function Layout({ children }: Props) {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <aside className="hidden w-64 border-r border-slate-800 bg-slate-900 p-6 md:block">
        <h2 className="mb-6 flex items-center gap-2 text-xl font-bold">
          <span>FinOps Guardian</span>
          <img src="/img/new-logo.png" alt="FinOps Guardian logo" className="h-7 w-7" />
        </h2>
        <nav className="space-y-4 text-slate-300">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `block rounded px-2 py-1 transition ${
                isActive ? "bg-slate-800 text-blue-400" : "hover:bg-slate-800 hover:text-blue-400"
              }`
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/services"
            className={({ isActive }) =>
              `block rounded px-2 py-1 transition ${
                isActive ? "bg-slate-800 text-blue-400" : "hover:bg-slate-800 hover:text-blue-400"
              }`
            }
          >
            Services
          </NavLink>
          <NavLink
            to="/forecast"
            className={({ isActive }) =>
              `block rounded px-2 py-1 transition ${
                isActive ? "bg-slate-800 text-blue-400" : "hover:bg-slate-800 hover:text-blue-400"
              }`
            }
          >
            Forecast
          </NavLink>
        </nav>
      </aside>

      <main className="flex-1 p-5 md:p-8">{children}</main>
    </div>
  );
}
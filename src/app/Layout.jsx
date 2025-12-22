import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";

import { emit, EVENTS } from "./events";
import { toggleTheme, getTheme } from "../features/settings/theme";

export default function Layout() {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(getTheme());

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">Productivity OS</div>

        <nav className="nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/insights"
            className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
          >
            Insights
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
          >
            Settings
          </NavLink>
        </nav>
      </aside>

      <main className="content">
        <header className="topbar">
          <div>
            <h1 className="title">Productivity OS</h1>
            <p className="subtitle">Your day at a glance.</p>
          </div>

          <div className="topbar-actions">
            <button className="btn" onClick={() => setTheme(toggleTheme())}>
              {theme === "dark" ? "Light" : "Dark"}
            </button>

            <button className="btn" onClick={() => emit(EVENTS.QUICK_ADD_TASK)}>
              New
            </button>

            <button className="btn btn-primary" onClick={() => navigate("/focus")}>
              Focus
            </button>
          </div>
        </header>

        <section className="page">
          <Outlet />
        </section>
      </main>
    </div>
  );
}

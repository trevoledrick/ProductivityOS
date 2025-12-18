import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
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
            <button className="btn">New</button>
            <button className="btn btn-primary">Focus</button>
          </div>
        </header>

        <section className="page">
          <Outlet />
        </section>
      </main>
    </div>
  );
}

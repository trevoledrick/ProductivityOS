import Dashboard from "../features/dashboard/Dashboard";
import Board from "../features/tasks/Board";

export default function DashboardPage() {
  return (
    <div className="dashboard-page">
      <Dashboard />
      <Board />

      <div className="grid">
        <div className="card" style={{ gridColumn: "span 4" }}>
          <h2>Today</h2>
          <p className="muted">Use the Planner column “Today”.</p>
        </div>

        <div className="card" style={{ gridColumn: "span 4" }}>
          <h2>Focus</h2>
          <p className="muted">Use the Planner column “Focus” + Focus page timer.</p>
        </div>

        <div className="card" style={{ gridColumn: "span 4" }}>
          <h2>Notes</h2>
          <p className="muted">Optional module later (after jul).</p>
        </div>
      </div>
    </div>
  );
}

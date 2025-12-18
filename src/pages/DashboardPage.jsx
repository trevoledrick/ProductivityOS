import Dashboard from "../features/dashboard/Dashboard";
import TasksWidget from "../features/tasks/TasksWidget";

export default function DashboardPage() {
  return (
    <div className="dashboard-page">
      {/* Top stats */}
      <Dashboard />

      {/* Main grid (widgets) */}
      <div className="grid">
        <TasksWidget />

        <div className="card">
          <h2>Today</h2>
          <p>Plan your day, track small wins, and keep momentum.</p>
        </div>

        <div className="card">
          <h2>Focus</h2>
          <p>Pomodoro / deep work module comes next.</p>
        </div>

        <div className="card">
          <h2>Notes</h2>
          <p>Quick capture + search later.</p>
        </div>
      </div>
    </div>
  );
}

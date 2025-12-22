import { useMemo } from "react";
import { loadTasks } from "../features/tasks/TaskStorage";
import StatCard from "../features/dashboard/StatCard";

export default function InsightsPage() {
  const tasks = useMemo(() => loadTasks(), []);
  const total = tasks.length;
  const done = tasks.filter((t) => t.done).length;
  const remaining = total - done;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  const todayCount = tasks.filter((t) => (t.bucket || "tasks") === "today").length;
  const focusCount = tasks.filter((t) => (t.bucket || "tasks") === "focus").length;

  return (
    <div className="dashboard">
      <div className="stats-grid">
        <StatCard label="Tasks Total" value={total} />
        <StatCard label="Done" value={done} />
        <StatCard label="Remaining" value={remaining} />
        <StatCard label="Completion" value={`${percent}%`} />
        <StatCard label="In Today" value={todayCount} />
        <StatCard label="In Focus" value={focusCount} />
      </div>
    </div>
  );
}

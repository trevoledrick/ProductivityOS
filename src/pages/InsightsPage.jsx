import StatCard from "../features/dashboard/StatCard";
import useDashboardStats from "../features/dashboard/useDashboardStats";

export default function InsightsPage() {
  const stats = useDashboardStats();

  return (
    <div className="dashboard">
      <div className="stats-grid">
        {stats.map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} />
        ))}
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <h2>Insights</h2>
        <p>
          Next: add trends, streaks, and time-based summaries (weekly/monthly).
        </p>
      </div>
    </div>
  );
}

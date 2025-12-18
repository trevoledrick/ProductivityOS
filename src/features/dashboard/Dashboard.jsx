import StatCard from "./StatCard";
import useDashboardStats from "./useDashboardStats";
import "./Dashboard.css";

export default function Dashboard() {
  const stats = useDashboardStats();

  return (
    <div className="dashboard">
      <div className="stats-grid">
        {stats.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} />
        ))}
      </div>
    </div>
  );
}

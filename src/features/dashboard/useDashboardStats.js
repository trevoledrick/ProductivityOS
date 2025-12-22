import { useEffect, useMemo, useState } from "react";
import { loadTasks } from "../tasks/TaskStorage";

export default function useDashboardStats() {
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const onChange = () => setVersion((v) => v + 1);

    // Når vi selv lagrer (custom event)
    window.addEventListener("tasks:changed", onChange);

    // Hvis tasks endres i en annen tab (innebygd storage-event)
    window.addEventListener("storage", onChange);

    return () => {
      window.removeEventListener("tasks:changed", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  const tasks = useMemo(() => loadTasks(), [version]);

  const totalTasks = tasks.length;
  const tasksDone = tasks.filter((t) => t.done).length;
  const tasksRemaining = totalTasks - tasksDone;

  const completionPercent =
    totalTasks === 0 ? 0 : Math.round((tasksDone / totalTasks) * 100);

  const inToday = tasks.filter((t) => t.bucket === "today").length;
  const inFocus = tasks.filter((t) => t.bucket === "focus").length;

  return [
    { label: "Tasks Total", value: totalTasks },
    { label: "Done", value: tasksDone },
    { label: "Remaining", value: tasksRemaining },
    { label: "Completion", value: `${completionPercent}%` },
    { label: "In Today", value: inToday },
    { label: "In Focus", value: inFocus },
  ];
}

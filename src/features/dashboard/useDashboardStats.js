import { useMemo } from "react";
import { loadTasks } from "../tasks/TaskStorage";

export default function useDashboardStats() {
  // NOTE: Dette leser fra localStorage via TaskStorage
  const tasks = useMemo(() => loadTasks(), []);

  const totalTasks = tasks.length;
  const tasksDone = tasks.filter((t) => t.done).length;
  const tasksRemaining = totalTasks - tasksDone;

  // En enkel “produktivitet score” (helt basic)
  // Kan justeres senere.
  const completionPercent =
    totalTasks === 0 ? 0 : Math.round((tasksDone / totalTasks) * 100);

  // For nå: placeholder stats for habits/focus/streak (kan bygges senere)
  // Men dette gir deg et helhetlig dashboard i dag.
  return [
    { label: "Tasks Total", value: totalTasks },
    { label: "Tasks Done", value: tasksDone },
    { label: "Remaining", value: tasksRemaining },
    { label: "Completion", value: `${completionPercent}%` },
  ];
}

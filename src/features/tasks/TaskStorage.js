const KEY = "po.tasks";

export function loadTasks() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveTasks(tasks) {
  localStorage.setItem(KEY, JSON.stringify(tasks));

  // 🔥 Viktig: fortell appen at tasks endret seg (samme tab også)
  window.dispatchEvent(new CustomEvent("tasks:changed"));
}

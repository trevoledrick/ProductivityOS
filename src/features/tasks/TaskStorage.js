const STORAGE_KEY = "productivity_os_tasks_v1";

export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function clearTasks() {
  localStorage.removeItem(STORAGE_KEY);
}

export function seedDemoTasks() {
  const demo = [
    { id: "t1", title: "Plan tomorrow", done: false, createdAt: Date.now() - 100000 },
    { id: "t2", title: "Deep work 45 min", done: true, createdAt: Date.now() - 200000 },
    { id: "t3", title: "Refactor widget styling", done: false, createdAt: Date.now() - 300000 },
  ];
  saveTasks(demo);
  return demo;
}

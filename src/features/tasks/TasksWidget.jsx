import { useEffect, useMemo, useState } from "react";
import { loadTasks, saveTasks } from "./TaskStorage";
import "./TasksWidget.css";

function makeId() {
  return crypto?.randomUUID?.() ?? String(Date.now());
}

export default function TasksWidget() {
  const [tasks, setTasks] = useState(() => loadTasks());
  const [title, setTitle] = useState("");

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const remaining = useMemo(
    () => tasks.filter((t) => !t.done).length,
    [tasks]
  );

  function addTask(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    setTasks((prev) => [
      { id: makeId(), title: trimmed, done: false, createdAt: Date.now() },
      ...prev,
    ]);
    setTitle("");
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="card tasks">
      <div className="tasks-header">
        <div>
          <h2>Tasks</h2>
          <p className="muted">{remaining} remaining</p>
        </div>
      </div>

      <form className="tasks-form" onSubmit={addTask}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a task…"
        />
        <button className="btn btn-primary" type="submit">
          Add
        </button>
      </form>

      <ul className="tasks-list">
        {tasks.length === 0 ? (
          <li className="muted">No tasks yet. Add your first one.</li>
        ) : (
          tasks.map((t) => (
            <li key={t.id} className={"task " + (t.done ? "done" : "")}>
              <label className="task-left">
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() => toggleTask(t.id)}
                />
                <span>{t.title}</span>
              </label>

              <button type="button" className="btn btn-ghost" onClick={() => deleteTask(t.id)}>
                Delete
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

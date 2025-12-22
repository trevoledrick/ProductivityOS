import { useEffect, useMemo, useRef, useState } from "react";
import { loadTasks, saveTasks } from "./TaskStorage";
import { EVENTS } from "../../app/events";
import "./Board.css";

function makeId() {
  return crypto?.randomUUID?.() ?? String(Date.now());
}

const BUCKETS = [
  { key: "tasks", title: "Tasks" },
  { key: "today", title: "Today" },
  { key: "focus", title: "Focus" },
];

export default function Board() {
  const [items, setItems] = useState(() => loadTasks());
  const [title, setTitle] = useState("");
  const inputRef = useRef(null);

  useEffect(() => saveTasks(items), [items]);

  // "New" button focuses input
  useEffect(() => {
    function onQuickAdd() {
      inputRef.current?.focus();
    }
    window.addEventListener(EVENTS.QUICK_ADD_TASK, onQuickAdd);
    return () => window.removeEventListener(EVENTS.QUICK_ADD_TASK, onQuickAdd);
  }, []);

  const grouped = useMemo(() => {
    const g = { tasks: [], today: [], focus: [] };
    for (const t of items) {
      const bucket = t.bucket || "tasks";
      (g[bucket] || g.tasks).push(t);
    }
    return g;
  }, [items]);

  const remaining = useMemo(
    () => items.filter((t) => !t.done).length,
    [items]
  );

  function addTask(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    setItems((prev) => [
      {
        id: makeId(),
        title: trimmed,
        done: false,
        createdAt: Date.now(),
        bucket: "tasks",
      },
      ...prev,
    ]);
    setTitle("");
  }

  function toggleTask(id) {
    setItems((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function deleteTask(id) {
    setItems((prev) => prev.filter((t) => t.id !== id));
  }

  function onDragStart(e, taskId) {
    e.dataTransfer.setData("text/plain", taskId);
  }

  function onDrop(e, bucketKey) {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    setItems((prev) =>
      prev.map((t) => (t.id === id ? { ...t, bucket: bucketKey } : t))
    );
  }

  return (
    <div className="card board">
      <div className="board-header">
        <div>
          <h2>Planner</h2>
          <p className="muted">{remaining} remaining (all columns)</p>
        </div>

        <form className="board-form" onSubmit={addTask}>
          <input
            ref={inputRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Quick add task…"
          />
          <button className="btn btn-primary" type="submit">
            Add
          </button>
        </form>
      </div>

      <div className="board-grid">
        {BUCKETS.map((b) => (
          <div
            key={b.key}
            className="bucket"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => onDrop(e, b.key)}
          >
            <div className="bucket-title">{b.title}</div>

            <ul className="bucket-list">
              {grouped[b.key].length === 0 ? (
                <li className="muted empty">Drop tasks here.</li>
              ) : (
                grouped[b.key].map((t) => (
                  <li
                    key={t.id}
                    className={"task " + (t.done ? "done" : "")}
                    draggable
                    onDragStart={(e) => onDragStart(e, t.id)}
                  >
                    <label className="task-left">
                      <input
                        type="checkbox"
                        checked={t.done}
                        onChange={() => toggleTask(t.id)}
                      />
                      <span>{t.title}</span>
                    </label>

                    <button className="btn btn-ghost" onClick={() => deleteTask(t.id)}>
                      Delete
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useState } from "react";
import { clearTasks, seedDemoTasks } from "../features/tasks/TaskStorage";

export default function SettingsPage() {
  const [status, setStatus] = useState("");

  function onResetTasks() {
    const ok = confirm("Delete ALL tasks? This cannot be undone.");
    if (!ok) return;

    clearTasks();
    setStatus("✅ All tasks deleted.");
  }

  function onSeedDemo() {
    seedDemoTasks();
    setStatus("✅ Demo tasks added.");
  }

  function onClearAllData() {
    const ok = confirm("Clear ALL local data for this app? This cannot be undone.");
    if (!ok) return;

    // If later you add more keys, you can selectively remove them instead.
    localStorage.clear();
    setStatus("✅ All local app data cleared.");
  }

  return (
    <div className="card settings">
      <h2>Settings</h2>
      <p className="muted">Utilities for managing your local app data.</p>

      <div className="settings-actions">
        <button className="btn" onClick={onSeedDemo}>
          Add demo tasks
        </button>

        <button className="btn" onClick={onResetTasks}>
          Delete all tasks
        </button>

        <button className="btn btn-danger" onClick={onClearAllData}>
          Clear all app data
        </button>
      </div>

      {status ? <p className="status">{status}</p> : null}

      <hr className="divider" />

      <div className="muted">
        <p>
          Note: This project stores data in <b>localStorage</b>. A backend sync can be added later.
        </p>
      </div>
    </div>
  );
}

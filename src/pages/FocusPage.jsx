import { useEffect, useState } from "react";

export default function FocusPage() {
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (seconds === 0) setRunning(false);
  }, [seconds]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div className="card">
      <h2>Focus</h2>
      <p className="muted">Simple Pomodoro timer.</p>

      <div style={{ fontSize: 52, fontWeight: 800, margin: "14px 0" }}>
        {mm}:{ss}
      </div>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button className="btn btn-primary" onClick={() => setRunning(true)}>
          Start
        </button>
        <button className="btn" onClick={() => setRunning(false)}>
          Pause
        </button>
        <button
          className="btn"
          onClick={() => {
            setRunning(false);
            setSeconds(25 * 60);
          }}
        >
          Reset 25:00
        </button>
        <button
          className="btn"
          onClick={() => {
            setRunning(false);
            setSeconds(50 * 60);
          }}
        >
          Deep Work 50:00
        </button>
      </div>
    </div>
  );
}

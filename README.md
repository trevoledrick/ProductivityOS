# Productivity OS

A lightweight “mini operating system” in the browser for personal productivity.
Built with React + Vite and structured as a modular app (features/pages separation).

## Features (current)
- Dashboard with stat cards
- Tasks widget (add / toggle / delete)
- Insights page (quick task metrics)
- Settings page:
  - Add demo tasks
  - Delete all tasks
  - Clear all local app data
- Local persistence using `localStorage`

## Tech Stack
- React (Vite)
- React Router
- CSS (clean, minimal UI)

## Project Structure
- `src/app/` → layout + app shell
- `src/pages/` → routes/pages (Dashboard, Insights, Settings)
- `src/features/` → feature modules (dashboard, tasks, etc.)
- `src/styles/` → global styling

## Run locally
```bash
npm install
npm run dev
```

## Roadmap (next)
- Habit tracker widget
- Focus timer (Pomodoro)
- Notes widget
- Better insights (weekly trends)
- Optional backend sync

---

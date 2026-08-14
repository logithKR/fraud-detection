# Production-Grade Full-Stack AI Agent Platform Scaffold

An enterprise-grade internal AI agent platform scaffold built for high-stakes operational workflows. Features a Novu-inspired dark-mode developer UI, a reactive agent execution engine emitting real-time Server-Sent Events (SSE), step-by-step connected node trace logging, and role-based access control.

---

## 🚀 Quick Start Guide

This project runs locally zero-config with two simple commands.

### 1. Start the Backend API (FastAPI)

```bash
cd backend
# Using virtualenv
./venv/bin/uvicorn app.main:app --reload --port 8000
```
*Note: SQLite database (`app.db`) is automatically initialized and seeded at startup with 3 users (`admin`, `agent_user`, `viewer`) and 8 IT Incident Records.*

### 2. Start the Frontend App (React + Vite + Tailwind CSS)

```bash
cd frontend
npm run dev
```
*Open `http://localhost:5173` in your browser.*

---

## 🔐 Seeded Demo Accounts

| Role | Username | Password | Privileges |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin` | `admin123` | Full access + Bulk Incident Triage + Delete |
| **Agent User** | `agent_user` | `agent123` | Run AI sessions, update records, view traces |
| **Viewer** | `viewer` | `viewer123` | Read-only access |

---

## ⚡ Key Architectural Features

- **Novu-Inspired UI Design System**: Dark slate aesthetic (`#0D0E12`), 1px low-contrast borders (`#232530`), JetBrains Mono font for technical tokens, left border accent active nav states.
- **Reactive Execution Loop**: SSE step streaming (`Perception` → `Plan` → `Tool Execution` → `Observation` → `Reflection` → `Final Response`).
- **Interactive Trace Viewer**: Novu workflow-editor inspired connected step node diagram showing exact step parameters and tool execution logs.
- **Mock Mode Default**: `MOCK_MODE=true` in `.env` guarantees complete deterministic multi-step SSE execution with real SQLite side-effects without requiring an external LLM API key.
- **Complete Component States**: Loading skeletons, empty state components, toast notifications, inline alerts, confirm modals, and pagination controls built into every view.

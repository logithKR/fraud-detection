# Real-Time Payments Fraud Detection Dashboard — UI Kit & Starter Scaffold

Production-grade, reusable **Real-Time Payments Fraud Detection Dashboard UI Kit and Live Transaction CRUD Scaffold** designed for fintech hackathons and enterprise payment security applications.

---

## 📁 Repository Layout

```
ui-kit/
├── frontend/                             # Vite + React + Tailwind CSS Starter App
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── src/
│       ├── components/
│       │   ├── common/                  # Reusable UI Primitives (Button, Badge, Select, Card, etc.)
│       │   ├── layout/                  # FraudGuard AppShell, Header, Sidebar, PageContainer
│       │   ├── agent/                   # ActionCard, ConfidenceBadge, TraceViewer
│       │   ├── dashboard/               # MetricsCard, Anomaly Gauges
│       │   └── forms/                   # TextInput, Dropzone, RadioGroup, Checkbox, Toggle
│       ├── example-crud/                # Payments Stream (ItemTable, ItemFilterBar, ItemDetailModal)
│       ├── pages/                       # LoginPage, NotFoundPage, ComponentLibraryPage
│       ├── services/                    # Fetch API client
│       ├── store/                       # authStore, toastStore, themeStore
│       ├── styles/                      # index.css (Tokens & CSS variables)
│       └── types/                       # User, Role, Toast, NavItem, TraceStep
│
└── backend-example/                      # FastAPI + SQLite Payment Fraud Engine Backend
    ├── app/
    │   ├── main.py                      # DB seed hook with realistic fraud signals & routes
    │   ├── models.py                    # Transaction & User SQLAlchemy models
    │   ├── schemas.py                   # Pydantic request/response schemas
    │   ├── auth/                        # JWT authentication & security
    │   └── routes/                      # /api/items (Transactions) CRUD endpoints
    └── requirements.txt
```

---

## ⚡ Key Features for Payment Fraud Detection

1. **Real-Time Transaction Stream**: Live monitoring of incoming payment transactions (SWIFT, ACH, card networks) with anomaly scores and velocity flags.
2. **AML & Rule Triage Engine**: Filter by risk classification (`FLAGGED`, `CLEARED`, `BLOCKED`, `MFA PENDING`).
3. **Automated Action & Trace Drawer**: Inspect perception, graph network lookups, LightGBM/Isolation Forest anomaly scores, and 3D-Secure MFA enforcement steps.
4. **Token-Driven Design System**: Seamless white/dark design system with sub-20ms responsive controls, badge severity scales, and modal dialogs.

---

## 🚀 Running the UI Kit Locally

### 1. Start Backend API Server
```bash
cd ui-kit/backend-example
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8001
```

### 2. Start Frontend Dev Server
```bash
cd ui-kit/frontend
npm install
npm run dev
```

Open `http://localhost:5174` in your browser. Default login: `admin` / `admin123`.


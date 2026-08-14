Build a production-grade full-stack scaffold for an internal AI agent platform. 
This is a hackathon project that needs to look and function like a real enterprise 
product. Follow this spec exactly — component states and architecture matter more 
than feature count.

═══════════════════════════════════════════
TECH STACK
═══════════════════════════════════════════
- Backend: FastAPI + SQLAlchemy + SQLite (file-based, zero config)
- Frontend: React + Vite + Tailwind CSS
- State management: Zustand (client state) + TanStack Query (server state/caching)
- Auth: JWT (python-jose + passlib/bcrypt), stubbed users seeded at startup
- Icons: lucide-react
- Charts: recharts (dashboard only, max one chart type)
- No Docker, no Redis, no Postgres — must run with two commands: 
  `uvicorn app.main:app --reload` and `npm run dev`

═══════════════════════════════════════════
UI REFERENCE SOURCE — Novu (clone separately, do not build inside it)
═══════════════════════════════════════════
1. Clone the reference repo into a SEPARATE sibling folder, not inside 
   this project:
   git clone https://github.com/novuhq/novu.git ../novu-reference

2. Do NOT run, build, or install dependencies inside novu-reference — it's 
   read-only source material. Its stack (Nx monorepo, Mantine UI, Tailwind) 
   is heavier than what this hackathon scaffold needs.

3. Inspect these paths inside novu-reference for design/pattern reference 
   only, then reimplement equivalents in our own project folder using our 
   stack (React + Vite + Tailwind):
   - apps/dashboard/src → sidebar layout, nav structure, page shell patterns
   - apps/dashboard/src (workflow editor screens) → node/step-based visual 
     pattern to adapt for our agent trace view
   - Any component showing status badges, tables, and dark-mode color tokens

4. Extract DESIGN PATTERNS (layout structure, spacing rhythm, color 
   restraint, node/connector visual language, badge styling) — do NOT 
   copy code directly. Their components are Mantine-based and tied to 
   their own design token system; reimplement the visual result in our 
   Tailwind setup, matching the design system spec below.

5. All actual project code — frontend and backend — gets written in our 
   own project folder, never inside novu-reference. Treat novu-reference 
   purely as a visual reference open in a second editor pane/tab while 
   building.

6. Once the design tokens and layout patterns are extracted and confirmed 
   working in our project, novu-reference can be deleted — it's not a 
   dependency, just a lookbook.

═══════════════════════════════════════════
DESIGN SYSTEM — Novu-inspired (lock this first, before any component)
═══════════════════════════════════════════
- Define as CSS variables / Tailwind theme extension, not hardcoded hex in components
- Aesthetic reference: Novu's dashboard — clean developer-tool UI, not a 
  consumer app. Key traits to replicate:
  - Dark mode as default (light mode toggle available, not the other way around)
  - Minimal chrome: thin 1px borders (not shadows) to separate sections, 
    generous whitespace, no decorative gradients or heavy elevation
  - Sidebar: dark, compact, icon + label nav items, active item marked with 
    a thin left border accent (not a filled background block)
  - Monospace font for technical values only: IDs, timestamps, status codes, 
    session IDs, tool names — e.g. "JetBrains Mono" or "Fira Code" via 
    Google Fonts. Body/UI text stays on the primary sans font.
  - One accent color used sparingly — for primary buttons, active states, 
    and links only. Everything else stays grayscale/neutral. Restraint 
    reads as developer-tool-serious, not startup-colorful.
  - Cards/panels: 1px border, subtle background tint (not pure white/black), 
    8-10px radius, no shadow at rest
  - Status badges: small, muted background tint matching the status color 
    (not solid fill) — e.g. a "success" badge is pale green bg + dark 
    green text, not a solid green pill
- Palette (dark-mode-first): near-black background, slightly lighter panel 
  surface tone, low-contrast border gray (barely visible until hover), ONE 
  accent color (indigo/violet or teal) for primary actions and active nav 
  state only, muted/desaturated status colors (success=green, warning=amber, 
  error=red, info=blue) — not bright saturated versions. Max 6 named colors 
  total.
- Typography: one display/heading font, one body font, one monospace font 
  for technical values (see above). Define a type scale (xs/sm/base/lg/xl/2xl) 
  once, reuse everywhere — no ad hoc font sizes in components.
- Spacing scale: 4px base unit (4/8/12/16/24/32/48/64)
- Border radius: one value for cards (e.g. 10px), one for controls/buttons (e.g. 8px)
- Shadows: none at rest — Novu's look relies on borders, not shadows, for 
  separation. Reserve a subtle shadow only for modals/popovers that sit 
  above the page.
- Build dark mode as the default and only theme unless there's spare time 
  at the end to add a light toggle.

═══════════════════════════════════════════
COMPONENT LIBRARY — BUILD ALL STATES, WITH DUMMY DATA, BEFORE WIRING REAL LOGIC
═══════════════════════════════════════════

BUTTONS
- Primary: default, hover, active/pressed, disabled, loading (spinner replaces 
  label, button stays same width — no layout shift)
- Secondary: same state set, outlined/ghost style
- Icon button: default, hover, active, disabled — with required aria-label
- Destructive variant (for delete/escalate actions): red-toned primary
- Button group / split button (optional, only if a flow needs it)

DATA DISPLAY
- Table: populated rows, sortable column headers, hover row highlight, 
  selected row state, loading skeleton rows, empty state row
- Card: default, hover (if clickable), selected/active border state
- Badge: neutral, info, success, warning, error variants — small pill, 
  muted-tint style per design system above, used for status labels 
  (e.g. "open", "resolved", "high priority")
- Status indicator: dot + label combo (e.g. green dot "online", gray dot "idle")
- Progress bar: determinate (percentage-driven), indeterminate (loading), 
  with optional label showing %

FEEDBACK
- Toast/notification system: success, error, warning, info — auto-dismiss, 
  stackable, dismissible manually. Build ONE toast component, reused everywhere, 
  never inline alerts scattered through pages.
- Inline alert banner: same 4 variants, for persistent page-level messages 
  (e.g. "mock mode active" banner)
- Confirm dialog/modal: for destructive actions (delete, escalate), 
  with cancel/confirm buttons

LAYOUT PRIMITIVES
- Page wrapper: consistent max-width, padding, background
- Page header: title, optional subtitle, optional right-aligned action button(s), 
  optional breadcrumb
- Section: titled content block with consistent vertical rhythm between sections
- Card grid: responsive grid (1 col mobile, 2-3 col desktop), consistent gap
- Empty state: icon + short message + optional CTA button — build ONE reusable 
  component, pass in icon/message/action as props, reuse across every list/table
  that could be empty (no sessions, no records, no results found)
- Loading skeleton: reusable shimmer block component, used in table rows, 
  cards, and chat panel while data loads

═══════════════════════════════════════════
PAGE TEMPLATES
═══════════════════════════════════════════

1. DASHBOARD
   - Page header with title + "New session" or primary action button
   - Metrics strip: 3-4 stat cards (total runs, success rate, avg time saved, 
     escalation rate) — each with a label, big number, and small trend indicator
   - One chart (bar or line, recharts) showing activity over time
   - Recent activity table (last N agent runs — status badge, timestamp, 
     link to detail) with empty state if no runs yet

2. AI AGENT WORKFLOW UI
   - Left sidebar: session list (active session highlighted, hover state, 
     "new session" button, empty state if no sessions)
   - Main panel: message thread supporting THREE message types:
     a) user message (right-aligned or distinct background)
     b) agent text response (left-aligned)
     c) agent ACTION message — a distinct small card showing tool name, 
        one-line description, and status (running/done/failed) — this is 
        NOT a chat bubble, it should look like a system log entry, styled 
        with the monospace font for the tool name/status per the design system
   - Streaming status indicator above the input while agent is working: 
     cycles through states like "Thinking…", "Calling [tool name]…", 
     "Reviewing result…" — not a generic spinner
   - Confidence badge on completed responses (high/medium/low, color-coded, 
     muted-tint style)
   - Expandable "View full trace" panel — shows the raw step-by-step log 
     (perception → plan → tool calls → observation → reflection → final), 
     rendered as connected step nodes (adapt Novu's workflow-editor node/
     connector visual language: small labeled nodes joined by thin lines, 
     one node per agent step, status color on each node)
   - Input bar: text field, send button (disabled while streaming), 
     optional file upload icon if RAG is in scope
   - Empty state when no messages yet: short prompt suggestions to click

3. RECORDS LIST + DETAIL (generic CRUD entity — rename for actual use case)
   - List: table with filter/sort, status badges, empty state, loading skeleton
   - Detail page: record fields (editable), plus an embedded agent trace 
     timeline showing what actions were taken on this record
   - Bulk action bar (optional): appears when rows are selected, e.g. 
     "Auto-triage selected"

4. PAGINATION
   - Numbered page controls + prev/next, disabled state at boundaries, 
     current page highlighted, works with table and any list view

5. 404 / NOT FOUND PAGE
   - Centered layout, icon or illustration, short message, button back to dashboard

6. LOGIN PAGE
   - Centered card: username/password fields, submit button (loading state 
     while authenticating), inline error state for wrong credentials, 
     app name/logo above the form

═══════════════════════════════════════════
FRONTEND STATE MANAGEMENT
═══════════════════════════════════════════
- authStore (Zustand): current user, JWT token, login/logout actions
- sessionStore (Zustand): active chat session id, message list for active session
- TanStack Query for all server data: records list, record detail, metrics, 
  agent run history — gives loading/error states for free, don't hand-roll fetch state

═══════════════════════════════════════════
BACKEND — TIERED ARCHITECTURE
═══════════════════════════════════════════

Folder structure:
backend/
  app/
    main.py                 # FastAPI app instance, CORS, route registration, 
                             # startup event that creates DB tables + seeds fake users
    database.py              # SQLAlchemy engine, SessionLocal, get_db() dependency
    models.py                 # SQLAlchemy ORM models
    schemas.py                 # Pydantic request/response models
    config.py                   # loads .env — API keys, JWT secret, mock mode flag
    auth/
      security.py               # password hashing, JWT create/decode
      dependencies.py            # get_current_user() FastAPI dependency
      routes.py                   # POST /auth/login, GET /auth/me
    agent/
      core.py                     # planner/executor loop (perceive→plan→act→
                                   # observe→reflect→stop), max-step guardrail
      tools.py                     # tool registry: name, description, param 
                                    # schema, function — 3-4 tools max
      memory.py                     # load/save session message history from DB
      reflection.py                  # confidence-check pass on final answer
      prompts.py                      # system prompts kept separate from logic
    routes/
      agent_routes.py                 # POST /agent/run (SSE streaming), 
                                       # GET /agent/runs/{id}
      records_routes.py                 # CRUD for the domain entity
      metrics_routes.py                  # GET /metrics — live aggregates from DB

DB MODELS (minimum):
- User (id, username, hashed_password, role)
- Record (id, title, description, status, ai_summary, ai_category, created_at) 
  — rename fields for actual use case
- AgentRun (id, session_id, input, plan_trace JSON, tool_calls JSON, 
  final_output, confidence, status, created_at) — this table powers the 
  trace viewer and is what makes the demo look engineered, don't skip it
- ChatMessage (id, session_id, role, content, created_at)

AGENT CORE LOGIC:
- Reactive loop: one step at a time, not upfront full planning
- Each iteration: send context + tool schemas to LLM → if direct answer, 
  run reflection pass, log to AgentRun, return. If tool call requested, 
  execute tool, append result to context, continue loop.
- Hard max-step limit (e.g. 5) — on exceeding, return a fallback/escalation 
  response, never loop silently
- Every tool call and result gets appended to the AgentRun trace log — 
  this is what the frontend "View full trace" panel renders
- SSE streaming: emit events for each phase (thinking / tool_call / 
  tool_result / final) so frontend shows real step-by-step status, not fake

AUTH:
- Passwords hashed with bcrypt even for seeded fake users
- JWT short expiry, sent as Authorization: Bearer header
- get_current_user dependency injected into all protected routes
- Seed 2-3 users at startup: admin, agent_user, viewer — with distinct roles
- Simple role gate on at least one route/feature (e.g. only admin can bulk-trigger 
  agent runs) — small addition, real signal of access control thinking

MOCK MODE:
- .env flag MOCK_MODE=true/false
- When true, agent/core.py returns canned but realistic responses instead of 
  calling the real LLM API — this must be a single flag flip, tested and 
  working, as a live-demo safety net

═══════════════════════════════════════════
NON-NEGOTIABLE QUALITY BARS
═══════════════════════════════════════════
1. No component ships without its loading, empty, and error states built — 
   even with dummy data, before backend is wired
2. No hardcoded colors in component files — everything through the design 
   token system
3. Every list/table that could be empty has a real empty state, not a blank screen
4. Auth actually gates routes/UI, even though it's not real security
5. AgentRun trace logging is non-optional — it's the single highest-value 
   feature for demo credibility
6. Mock mode must be tested working before demo day, not assumed to work
7. novu-reference stays a read-only visual reference in a sibling folder — 
   never a runtime dependency of this project
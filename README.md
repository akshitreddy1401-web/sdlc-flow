# SDLC Flow — MERN Project Management Utility

A full-stack Kanban-style project management app that tracks tasks through **7 SDLC phases** with complete **audit history** on every phase transition. Built with MongoDB, Express.js, React, and Node.js.

![Stack](https://img.shields.io/badge/MERN-MongoDB%20%7C%20Express%20%7C%20React%20%7C%20Node-3b82f6)
![License](https://img.shields.io/badge/license-MIT-green)

---

## Why this project stands out

| Requirement | How it's delivered |
|---|---|
| SDLC phase visualization | 7-column Kanban board (Agile workflow) with drag-and-drop |
| Task history on demand | Embedded `history[]` array — viewable via History button on any task |
| User management | Full CRUD form + table |
| Tasks dashboard | Per-user "My Tasks" view with active/completed grouping |
| Secured API | CORS whitelist + `x-api-key` header on all `/api/*` routes |
| Clean React UI | Dark theme, responsive layout, modal forms |

---

## Architecture

```
┌─────────────────┐     x-api-key      ┌──────────────────┐     Mongoose     ┌──────────┐
│  React (Vite)   │ ─────────────────► │  Express API     │ ───────────────► │ MongoDB  │
│  localhost:5173 │     /api/* proxy   │  localhost:5000  │                  │          │
└─────────────────┘                    └──────────────────┘                  └──────────┘
```

### SDLC Phases (Kanban columns)

`Backlog → Analysis → Design → Development → Testing → Deployment → Done`

---

## Documentation

| Guide | Purpose |
|-------|---------|
| [SETUP-WINDOWS.md](./SETUP-WINDOWS.md) | Install Node.js + MongoDB on Windows |
| [DEPLOY.md](./DEPLOY.md) | Deploy to Render + Vercel + Atlas (free) |
| [DEMO_SCRIPT.md](./DEMO_SCRIPT.md) | 3-minute video demo script for submission |

---

## Quick Start

### Prerequisites

- **Node.js 18+** — [nodejs.org](https://nodejs.org)
- **MongoDB** — local install or [MongoDB Atlas](https://www.mongodb.com/atlas) free tier

### 1. Clone & install

```bash
cd sdlc-flow
npm install
npm run install:all
```

### 2. Configure environment

```bash
# Server
cp server/.env.example server/.env

# Client
cp client/.env.example client/.env
```

Edit `server/.env` if using Atlas:

```env
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/sdlc-flow
API_KEY=your-secret-key
CLIENT_ORIGIN=http://localhost:5173
```

### 3. Seed demo data (optional but recommended for demo)

```bash
npm run seed
```

Creates 4 users and 6 sample tasks with realistic history.

### 4. Run

```bash
npm run dev
```

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:5000
- **Health check:** http://localhost:5000/api/health (no API key required)

---

## Demo Walkthrough (for interview)

1. **Home** — Explain SDLC tracking and secured API
2. **Kanban Board** — Drag a task from Development → Testing; open **History** to show the audit trail
3. **Users** — Create a new team member
4. **My Tasks** — Select a user and show their assigned work

---

## API Reference

All endpoints under `/api` require header: `x-api-key: <API_KEY>`

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | List all users |
| GET | `/api/users/:id` | Get user by ID |
| POST | `/api/users` | Create user |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

### Tasks

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | List tasks (`?assignedTo=&phase=`) |
| GET | `/api/tasks/:id` | Get task with populated assignee |
| GET | `/api/tasks/:id/history` | Get task history only |
| POST | `/api/tasks` | Create task (auto-appends creation history) |
| PUT | `/api/tasks/:id` | Update task (logs phase changes) |
| PATCH | `/api/tasks/:id/move` | Move task to new phase |
| DELETE | `/api/tasks/:id` | Delete task |

### Example: Move a task

```bash
curl -X PATCH http://localhost:5000/api/tasks/<id>/move \
  -H "Content-Type: application/json" \
  -H "x-api-key: dev-api-key-change-in-production" \
  -d '{"phase":"testing","changedBy":"Priya Sharma","note":"Ready for QA"}'
```

---

## Database Schema

### User

```js
{
  name: String,       // required
  email: String,      // required, unique
  role: String,       // developer | designer | tester | manager | devops
  createdAt, updatedAt
}
```

### Task

```js
{
  title: String,          // required
  description: String,
  phase: String,          // SDLC phase enum
  priority: String,       // low | medium | high | critical
  assignedTo: ObjectId,   // ref User
  history: [{
    fromPhase: String,
    toPhase: String,
    note: String,
    changedBy: String,
    timestamp: Date
  }],
  createdAt, updatedAt
}
```

---

## Project Structure

```
sdlc-flow/
├── client/                 # React + Vite frontend
│   └── src/
│       ├── components/     # Home, KanbanBoard, UserManagement, MyDashboard
│       ├── api.js          # API client with x-api-key
│       └── constants/      # SDLC phases & colors
├── server/                 # Express backend
│   └── src/
│       ├── models/         # User, Task (Mongoose)
│       ├── routes/         # CRUD routes
│       ├── middleware/     # API key auth, error handler
│       └── seed.js         # Demo data
└── package.json            # Root scripts (dev, seed, install:all)
```

---

## Tech Decisions

- **Kanban over Waterfall** — Better visual demo of tasks moving between phases; history provides the audit trail Waterfall Gantt charts would show
- **Embedded history** — Keeps reads fast; each task carries its full lifecycle without joins
- **API key vs JWT** — Meets "simple API key simulation" requirement; easy to upgrade to JWT later
- **Vite** — Faster dev experience than CRA; standard for modern React

---

## Future Extensions (shows adaptability)

- **Next.js** — SSR for the homepage; migrate `client/` incrementally
- **Flutter** — Mobile companion app consuming the same REST API
- **Golang/Python** — Rewrite `server/` as microservice while keeping MongoDB schema
- **WebSockets** — Real-time board updates when teammates move tasks

---

## License

MIT

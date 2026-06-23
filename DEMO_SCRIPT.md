# Demo Video Script (~3 minutes)

Use this when recording your submission video or live demo.

---

## Before you record

- [ ] Run `npm run seed` so the board has data
- [ ] Run `npm run dev` — both servers up
- [ ] Browser at http://localhost:5173
- [ ] Optional: deploy live (see DEPLOY.md)

---

## 0:00 — Introduction (15 sec)

> "Hi, I'm [Your Name]. This is **SDLC Flow** — a MERN stack project management utility for tracking tasks through the Software Development Life Cycle."

*Show the Home page.*

---

## 0:15 — Architecture (20 sec)

> "React frontend, Express REST API, MongoDB with Mongoose. API routes use an API key header and CORS restrictions."

---

## 0:35 — Kanban board (45 sec)

*Navigate to **Kanban Board**.*

> "Seven SDLC phases — Backlog through Done. Agile Kanban workflow."

*Drag a task from Development → Testing.*

> "Every phase transition is recorded in task history."

---

## 1:20 — Task history (30 sec)

*Click **History** on the moved task.*

> "Full audit trail — who, when, from/to phase, and notes."

---

## 1:50 — Users (25 sec)

*Navigate to **Users**.*

> "Full CRUD for team members with roles."

*Optionally create a demo user.*

---

## 2:15 — My Tasks (25 sec)

*Navigate to **My Tasks**, select a user.*

> "Dashboard of assigned tasks — active vs completed, with history on demand."

---

## 2:40 — API security (20 sec)

> "REST endpoints for users and tasks. PATCH for phase moves appends to embedded MongoDB history."

---

## 3:00 — Closing (15 sec)

> "SDLC Flow — MERN app with phase tracking, audit history, user management, and secured API. Repo includes setup and deployment docs. Thank you."

---

## Submission one-liner

> Built a MERN Kanban PM tool with 7-phase SDLC tracking, drag-and-drop, embedded audit history, user CRUD, per-user dashboard, and API-key-secured Express REST API on MongoDB.

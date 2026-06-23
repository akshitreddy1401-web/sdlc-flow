# Windows Setup Guide

Follow these steps to run SDLC Flow locally on Windows 11.

---

## Step 1 — Install Node.js

Open **PowerShell as Administrator** and run:

```powershell
winget install OpenJS.NodeJS.LTS --accept-package-agreements --accept-source-agreements
```

Close and reopen your terminal, then verify:

```powershell
node -v    # should show v20.x or v22.x
npm -v
```

**Alternative:** Download the LTS installer from [https://nodejs.org](https://nodejs.org).

---

## Step 2 — MongoDB (choose one)

### Option A — MongoDB Atlas (recommended, no local install)

1. Go to [https://www.mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register)
2. Create a **free M0 cluster**
3. Under **Database Access** → Add user (save username + password)
4. Under **Network Access** → Add IP Address → **Allow Access from Anywhere** (`0.0.0.0/0`) for dev
5. Click **Connect** → **Drivers** → copy the connection string
6. Replace `<password>` and set the database name:

```
mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/sdlc-flow?retryWrites=true&w=majority
```

### Option B — Local MongoDB

```powershell
winget install MongoDB.Server --accept-package-agreements --accept-source-agreements
```

Default URI: `mongodb://127.0.0.1:27017/sdlc-flow`

---

## Step 3 — Configure the project

```powershell
cd C:\Users\PINNINTI\Projects\sdlc-flow

npm install
npm run install:all

copy server\.env.example server\.env
copy client\.env.example client\.env
```

Edit `server\.env` — set `MONGODB_URI` to your Atlas or local URI.

---

## Step 4 — Seed demo data

```powershell
npm run seed
```

Expected output: `Seeded 4 users and 6 tasks`

---

## Step 5 — Run the app

```powershell
npm run dev
```

| Service  | URL |
|----------|-----|
| Frontend | http://localhost:5173 |
| Backend  | http://localhost:5000 |
| Health   | http://localhost:5000/api/health |

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `node` not recognized | Restart terminal after install |
| MongoDB connection refused | Use Atlas URI, or start local MongoDB service |
| CORS error | Ensure `CLIENT_ORIGIN=http://localhost:5173` in server `.env` |
| 401 Invalid API key | Match `API_KEY` in server and `VITE_API_KEY` in client `.env` |

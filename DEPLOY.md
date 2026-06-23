# Deployment — Render + Vercel + Atlas

| Layer | Platform |
|-------|----------|
| Database | MongoDB Atlas (free) |
| Backend | Render (free) |
| Frontend | Vercel (free) |

---

## 1. MongoDB Atlas

Create free cluster → database user → allow `0.0.0.0/0` → copy URI:

```
mongodb+srv://USER:PASS@cluster0.xxxxx.mongodb.net/sdlc-flow?retryWrites=true&w=majority
```

---

## 2. GitHub

```powershell
cd C:\Users\PINNINTI\Projects\sdlc-flow
git add -A
git commit -m "SDLC Flow MERN project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/sdlc-flow.git
git push -u origin main
```

---

## 3. Render (backend)

1. [render.com](https://render.com) → **New Blueprint** → connect repo
2. Set env vars:

| Key | Value |
|-----|-------|
| `MONGODB_URI` | Atlas connection string |
| `API_KEY` | Strong random string |
| `CLIENT_ORIGIN` | Vercel URL (update after step 4) |

3. Verify: `https://YOUR-API.onrender.com/api/health`

Seed once locally with Atlas URI in `server/.env`:

```powershell
npm run seed
```

---

## 4. Vercel (frontend)

1. [vercel.com](https://vercel.com) → import repo
2. **Root Directory:** `client`
3. Env vars:

| Key | Value |
|-----|-------|
| `VITE_API_URL` | `https://YOUR-API.onrender.com` |
| `VITE_API_KEY` | Same as Render `API_KEY` |

---

## 5. Update CORS on Render

```
CLIENT_ORIGIN=https://your-app.vercel.app,http://localhost:5173
```

---

## Checklist

- [ ] Live Vercel URL works
- [ ] GitHub repo shared with reviewer
- [ ] No `.env` files committed
- [ ] Demo video optional (see DEMO_SCRIPT.md)

**Note:** Render free tier sleeps when idle — first load may take ~30 seconds.

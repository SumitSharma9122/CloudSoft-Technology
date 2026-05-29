# CloudSoft Technology

Premium full-stack company website for **CloudSoft Technology** — a production-grade platform with a public marketing site, careers portal, and an internal MongoDB-backed hiring console.

## Architecture

```
┌─────────────────────────────────────────────┐
│           Nginx (reverse proxy)             │
│         SSL termination + gzip              │
└────────────────┬────────────────────────────┘
                 │
┌────────────────▼────────────────────────────┐
│        Node.js + Express (Port 8081)        │
│   ┌──────────┐  ┌─────────────────────┐     │
│   │ React SPA│  │    REST API (/api)  │     │
│   │ (static) │  │  Auth · Jobs · Apps │     │
│   └──────────┘  └──────────┬──────────┘     │
└─────────────────────────────┼───────────────┘
                              │
                 ┌────────────▼──────────┐
                 │      MongoDB 7       │
                 │   cloudsoft_technology│
                 └──────────────────────┘
```

## Quick Start (Development)

```powershell
# Frontend
cd frontend
npm install
npm run dev          # → http://localhost:5173

# Backend (in a separate terminal)
cd backend
npm install
npm start            # → http://localhost:8081
```

## Production Deployment

### Option 1: One-Click Script (Windows)

```powershell
.\start.ps1
# Builds frontend, starts backend → http://localhost:8081
```

### Option 2: Docker

```bash
# Start everything (app + MongoDB)
docker compose up -d

# View logs
docker compose logs -f app

# Stop
docker compose down
```

### Option 3: PM2 (Process Manager)

```bash
# Install PM2 globally
npm install -g pm2

# Build frontend first
cd frontend && npm ci && npm run build && cd ..

# Install backend deps
cd backend && npm ci && cd ..

# Start with PM2
pm2 start ecosystem.config.js --env production

# Monitor
pm2 monit
```

### Option 4: Manual with Nginx

1. Build frontend: `cd frontend && npm ci && npm run build`
2. Install backend: `cd backend && npm ci`
3. Copy `nginx.example.conf` to `/etc/nginx/sites-available/cloudsofttechnology.in`
4. Set up SSL with Let's Encrypt: `sudo certbot --nginx -d cloudsofttechnology.in`
5. Start backend: `NODE_ENV=production node backend/index.js`

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `NODE_ENV` | `development` | Set to `production` for production mode |
| `PORT` | `8081` | Server port |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017` | MongoDB connection string |
| `MONGODB_DB_NAME` | `cloudsoft_technology` | Database name |
| `AUTH_TOKEN_SECRET` | `cloudsoft-local-secret` | **Change this!** JWT signing secret (64+ chars) |
| `ALLOWED_ORIGINS` | `http://localhost:*` | Comma-separated CORS allowed origins |

## Production Features

| Feature | Implementation |
|---|---|
| **Security Headers** | `helmet` — X-Frame-Options, HSTS, nosniff, etc. |
| **Rate Limiting** | Global 100 req/min, Auth 10 req/15min |
| **CORS** | Locked to `ALLOWED_ORIGINS` in production |
| **Compression** | gzip via `compression` middleware |
| **Request Logging** | `morgan` in `combined` format |
| **Graceful Shutdown** | SIGTERM/SIGINT → closes HTTP + MongoDB cleanly |
| **MongoDB Pooling** | 20 max connections, retry writes/reads |
| **Static Caching** | 1-year immutable cache for hashed assets |
| **SEO** | Meta tags, Open Graph, Twitter Cards, sitemap, robots.txt |
| **Error Boundary** | React ErrorBoundary catches render crashes |
| **404 Page** | Custom premium 404 page for unknown routes |
| **Password Hashing** | `scrypt` with random salt + timing-safe comparison |
| **Audit Logging** | All admin actions logged to `auditLogs` collection |

## Admin Login

- **Email**: `sumitsharma155@cloudsofttechnology.in`
- **Dashboard**: `http://localhost:8081/dashboard`

Additional team members (Recruiter, HR) can be created from the Admin dashboard after login.

## Project Structure

```
CloudSoft_Technology/
├── frontend/                 # React + Vite
│   ├── public/               # Static assets (favicon, robots.txt, sitemap)
│   ├── src/
│   │   ├── components/       # Layout, ErrorBoundary, AnimationProvider
│   │   ├── content/          # Site content & API config
│   │   └── pages/            # All page components
│   ├── index.html            # SEO-optimized entry point
│   └── vite.config.js
├── backend/
│   ├── index.js              # Express API (single file, production-hardened)
│   ├── .env.example          # Environment variable template
│   └── package.json
├── Dockerfile                # Multi-stage Docker build
├── docker-compose.yml        # App + MongoDB orchestration
├── ecosystem.config.js       # PM2 process manager config
├── nginx.example.conf        # Nginx reverse proxy template
├── start.ps1                 # Windows one-click production launcher
└── README.md
```

## License

Proprietary — CloudSoft Technology. All rights reserved.

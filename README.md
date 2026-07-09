# CloudSoft Technology

Premium full-stack enterprise website for **CloudSoft Technology** — a production-grade platform with a public marketing site, careers portal, candidate authentication, and an internal MongoDB-backed hiring console.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18 + Vite |
| **Backend** | PHP 8.2 (Custom Router + MongoDB) |
| **Database** | MongoDB 7 |
| **Reverse Proxy** | Nginx |
| **Containerization** | Docker + Docker Compose |

## Architecture

```
┌─────────────────────────────────────────────┐
│           Nginx (reverse proxy)             │
│         SSL termination + gzip              │
└────────────────┬────────────────────────────┘
                 │
     ┌───────────▼───────────┐
     │   React SPA (Vite)    │
     │   Port 5173 (dev)     │
     │   Static dist (prod)  │
     └───────────┬───────────┘
                 │ /api/*
┌────────────────▼────────────────────────────┐
│        PHP 8.2 Backend (Port 8081)          │
│   ┌──────────────────────────────────┐      │
│   │   Custom Router (regex-based)    │      │
│   │   Middleware Chain (auth, RBAC)  │      │
│   │   Structured JSON Logger         │      │
│   ├──────────────────────────────────┤      │
│   │   Routes:                        │      │
│   │   • Auth (Member + Candidate)    │      │
│   │   • Jobs (Public + Internal)     │      │
│   │   • Applications & Reviews       │      │
│   │   • Communications & Audit Logs  │      │
│   │   • Settings & Members (Admin)   │      │
│   └──────────────┬───────────────────┘      │
└──────────────────┼──────────────────────────┘
                   │
      ┌────────────▼──────────┐
      │      MongoDB 7        │
      │   cloudsoft_technology │
      └───────────────────────┘
```

## Quick Start (Development)

### Prerequisites

- **PHP 8.2+** with extensions: `mongodb`, `sodium`, `mbstring`, `json`
- **Composer** (PHP package manager)
- **Node.js 18+** and npm
- **MongoDB 7** (running locally or via Docker)

### Setup

```powershell
# 1. Start MongoDB (if not running)
docker run -d --name mongodb -p 27017:27017 mongo:7

# 2. Frontend
cd frontend
npm install
npm run dev          # → http://localhost:5173

# 3. Backend (in a separate terminal)
cd backend
composer install
cp .env.example .env    # Edit as needed
php -S 0.0.0.0:8081 -t public   # → http://localhost:8081
```

## Production Deployment

### Option 1: Docker (Recommended)

```bash
# Start everything (app + MongoDB)
docker compose up -d

# View logs
docker compose logs -f app

# Stop
docker compose down
```

### Option 2: One-Click Script (Windows)

```powershell
.\start.ps1
# Builds frontend, starts PHP backend → http://localhost:8081
```

### Option 3: Manual with Nginx

1. Build frontend: `cd frontend && npm ci && npm run build`
2. Install backend deps: `cd backend && composer install --no-dev --optimize-autoloader`
3. Copy `nginx.example.conf` to `/etc/nginx/sites-available/cloudsofttechnology.in`
4. Update Nginx config paths and enable the site
5. Set up SSL with Let's Encrypt: `sudo certbot --nginx -d cloudsofttechnology.in`
6. Start PHP-FPM: `php-fpm` (or use systemd)

## Environment Variables

Copy `backend/.env.example` to `backend/.env` and configure:

| Variable | Default | Description |
|---|---|---|
| `APP_ENV` | `development` | Set to `production` for production mode |
| `PORT` | `8081` | PHP built-in server port |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017` | MongoDB connection string |
| `MONGODB_DB_NAME` | `cloudsoft_technology` | Database name |
| `AUTH_TOKEN_SECRET` | `cloudsoft-local-secret` | **Change this!** HMAC-SHA256 signing secret (64+ chars) |
| `ALLOWED_ORIGINS` | `http://localhost:5173` | Comma-separated CORS allowed origins |
| `DEFAULT_ADMIN_PASSWORD` | — | Admin seed account password |
| `TOKEN_EXPIRY_HOURS` | `12` | Auth token lifetime in hours |
| `FORCE_HTTPS` | `false` | Enable HSTS header in production |

## Production Security Features

| Feature | Implementation |
|---|---|
| **Security Headers** | CSP, X-Frame-Options, HSTS, XSS-Protection, Referrer-Policy, Permissions-Policy |
| **Rate Limiting** | File-based IP rate limiter — Auth: 10 req/15min |
| **CORS** | Locked to `ALLOWED_ORIGINS` in production, wildcard in dev |
| **Input Sanitization** | `htmlspecialchars()` on all user inputs to prevent XSS |
| **Email Validation** | `filter_var(FILTER_VALIDATE_EMAIL)` on all email fields |
| **Payload Limit** | 2MB max request body size enforced at entry point |
| **Timing-Safe Auth** | Constant-time password verification with dummy hash fallback |
| **Structured Logging** | JSON logs with request ID, IP, method, URI tracing |
| **OPcache** | Enabled via custom `php.ini` for production performance |
| **MongoDB Pooling** | 20 max connections, retry writes/reads |
| **Password Hashing** | `scrypt` via sodium (Node.js compatible format `salt:hash`) |
| **Audit Logging** | All admin actions logged to `auditLogs` collection |
| **Pagination** | All list endpoints capped at 200 items with limit/skip |
| **Public Caching** | `Cache-Control: max-age=300` on public job listings |
| **Error Boundary** | React ErrorBoundary catches render crashes |
| **404 Page** | Custom premium 404 page for unknown routes |

## API Endpoints (29 total)

### Public
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/company` | Company info |
| GET | `/api/services` | Service offerings |
| GET | `/api/case-studies` | Case studies |
| GET | `/api/jobs` | Public job listings |
| GET | `/api/jobs/:id` | Single job + similar jobs |
| POST | `/api/applications` | Submit job application |
| POST | `/api/contact` | Contact form |
| POST | `/api/job-alerts` | Subscribe to job alerts |

### Candidate Portal (Auth Required)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/candidate-auth/register` | Candidate registration |
| POST | `/api/candidate-auth/login` | Candidate login |
| GET | `/api/candidate-auth/me` | Current candidate session |
| GET | `/api/candidate/applications` | My applications |
| POST | `/api/candidate/job-alerts` | Manage job alerts |
| PATCH | `/api/candidate/applications/:id/withdraw` | Withdraw application |

### Internal Admin (Auth + Role Required)
| Method | Endpoint | Roles |
|--------|----------|-------|
| POST | `/api/auth/login` | Public (rate-limited) |
| GET | `/api/auth/me` | All members |
| GET | `/api/internal/dashboard` | All members |
| GET/POST/PATCH/DELETE | `/api/internal/jobs` | Admin, Recruiter, HR |
| GET/PATCH | `/api/internal/applications` | Admin, Recruiter, HR |
| GET/POST | `/api/internal/communications` | Admin, Recruiter, HR |
| GET | `/api/internal/reports` | Admin, Recruiter, HR |
| GET/POST/PATCH | `/api/internal/members` | Admin only |
| GET/PATCH | `/api/internal/settings` | Admin only |
| GET | `/api/internal/audit-logs` | Admin only |

## Admin Login

- **Email**: `sumitsharma155@cloudsofttechnology.in`
- **Dashboard**: `http://localhost:5173/dashboard`

Additional team members (Recruiter, HR) can be created from the Admin → Team Access tab.

## Project Structure

```
CloudSoft_Technology/
├── frontend/                    # React 18 + Vite
│   ├── public/                  # Static assets (favicon, robots.txt, sitemap)
│   ├── src/
│   │   ├── components/          # Layout, ErrorBoundary, AnimationProvider
│   │   ├── content/             # Site content & API config
│   │   └── pages/               # All page components (15+ pages)
│   ├── index.html               # SEO-optimized entry point
│   └── vite.config.js
├── backend/
│   ├── public/
│   │   └── index.php            # Front controller (single entry point)
│   ├── src/
│   │   ├── bootstrap.php        # Env loading, MongoDB, seeding, indexes
│   │   ├── Router.php           # Custom regex-based router
│   │   ├── Middleware.php        # Auth, RBAC, rate limiting
│   │   ├── Helpers.php          # Token signing, password hashing, mappers
│   │   ├── Logger.php           # Structured JSON logger
│   │   └── routes/
│   │       ├── health.php       # Health, company, services, case-studies
│   │       ├── auth.php         # Member login + session
│   │       ├── candidate_auth.php # Candidate register/login/session
│   │       ├── jobs.php         # Public job listings
│   │       ├── applications.php # Application submission, contact, alerts
│   │       ├── candidate.php    # Candidate portal routes
│   │       └── internal.php     # Admin dashboard, CRUD, audit logs
│   ├── composer.json            # PHP dependencies (mongodb driver)
│   ├── php.ini                  # Production PHP config (OPcache, security)
│   ├── .env.example             # Environment variable template
│   └── .env.production          # Production env template
├── Dockerfile                   # Multi-stage Docker build (PHP 8.2 + Nginx)
├── docker-compose.yml           # App + MongoDB orchestration
├── nginx.example.conf           # Nginx reverse proxy template
├── start.ps1                    # Windows one-click launcher
├── .gitignore
├── .dockerignore
└── README.md
```

## License

Proprietary — CloudSoft Technology. All rights reserved.

# IncorpEase

A full-stack platform for managing company incorporations, shareholder records, and digital administrative workflows — with a modern React frontend, an Express REST API, and a PostgreSQL database, all orchestrated via Docker.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Architecture](#project-architecture)
- [Prerequisites](#prerequisites)
- [Getting Started with Docker](#getting-started-with-docker)
- [Manual Local Setup](#manual-local-setup)
- [Environment Variables](#environment-variables)

---
## Features

- **Company and Shareholder Management**: Users can seamlessly add and manage new companies and their respective shareholders.
- **Admin Dashboard**: A comprehensive admin panel to view and oversee all registered companies.
- **API Documentation**: Interactive and detailed API documentation automatically generated using Swagger.
- **Containerized Environments**: Built-in, ready-to-use Docker orchestrations for both development and production.
- **Modern Responsive UI**: Built with React 19 and Tailwind CSS 4, ensuring a fully responsive mobile-first experience.
- **Database Management**: Automated database schema migrations and visual data exploration powered by Prisma ORM.

---

## Tech Stack

### Frontend
| Layer | Technology |
|---|---|
| Framework | React 19 |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS 4 |
| State & Data Fetching | React Query |

### Backend
| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Language | TypeScript |
| ORM | Prisma |
| Database | PostgreSQL 16 |

### DevOps
| Tool | Purpose |
|---|---|
| Docker & Docker Compose | Containerization and orchestration |
| pnpm | Package management |

---

## Project Architecture

```
company-incorporation-website/
├── backend/              # Express REST API, Prisma schema, server logic
├── frontend/             # React SPA, UI components, pages
├── docker-compose.yml    # Multi-container orchestration
├── .env.example          # Root environment variable template
└── README.md
```

---

## Prerequisites

Ensure the following are installed before getting started:

- **Node.js** v20 or later
- **pnpm** v10 or later
- **Docker Desktop** (required for the Docker setup)
- **Git**

---

## Getting Started with Docker

Running the full stack via Docker Compose is the recommended approach. It spins up the database, backend, and frontend in isolated containers with a single command.

**1. Clone the repository**

```bash
git clone https://github.com/anilstha1/company-incorporation-website.git
cd company-incorporation-website
```

**2. Configure environment variables**

```bash
cp .env.example .env
```

Open `.env` and fill in any values you want to override. The defaults are sufficient for local development.

**3. Start the application**

```bash
docker-compose up -d --build
```

**4. Open in your browser**

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8000 |
| Swagger Docs | http://localhost:8000/api-docs |

**5. Stop the application**

```bash
docker-compose down
```

---

## Manual Local Setup

Use this approach if you prefer running services directly on your machine without Docker.

### Step 1 — Start the Database

The simplest way to get a PostgreSQL instance running locally is with Docker:

```bash
docker run --name company_incorporation_db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=company_incorporation \
  -p 5433:5432 \
  -d postgres:16-alpine
```

### Step 2 — Set Up the Backend

```bash
cd backend
pnpm install
cp .env.example .env
pnpm prisma:migrate
pnpm prisma:generate
pnpm dev
```

The backend will be available at `http://localhost:8000`.

### Step 3 — Set Up the Frontend

Open a new terminal:

```bash
cd frontend
pnpm install
cp .env.example .env
pnpm dev
```

The frontend will be available at `http://localhost:5173`.

---

## Environment Variables

### Root (`/.env`) — used by Docker Compose

| Variable | Default | Description |
|---|---|---|
| `POSTGRES_USER` | `postgres` | Database user |
| `POSTGRES_PASSWORD` | `postgres` | Database password |
| `POSTGRES_DB` | `company_incorporation` | Database name |
| `BACKEND_PORT` | `8000` | Host port for the backend container |
| `FRONTEND_PORT` | `3000` | Host port for the frontend container |
| `JWT_SECRET` | — | Secret string used to sign auth tokens |
| `JWT_EXPIRES_IN` | `24h` | Token expiration duration |
| `ADMIN_EMAIL` | `admin@example.com` | Initial admin user email |
| `ADMIN_PASSWORD` | `admin123` | Initial admin user password |

### Backend (`/backend/.env`) — used for manual local setup

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | Port the backend listens on |
| `DATABASE_URL` | — | PostgreSQL connection string |
| `JWT_SECRET` | — | Secret string used to sign auth tokens |
| `JWT_EXPIRES_IN` | — | Token expiration duration |
| `ADMIN_EMAIL` | — | Initial admin user email |
| `ADMIN_PASSWORD` | — | Initial admin user password |

### Frontend (`/frontend/.env`) — used for manual local setup

| Variable | Example | Description |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:8000/api` | Base URL for API requests |

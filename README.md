# Company Incorporation Platform

A comprehensive, full-stack application designed to manage company incorporations, shareholder tracking, and digital administrative workflows. 

## Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Architecture](#project-architecture)
- [Prerequisites](#prerequisites)
- [Getting Started (Docker)](#getting-started-docker---recommended)
- [Manual Setup (Local Development)](#manual-setup-local-development)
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
- **Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 4
- **State Management & Fetching**: React Query

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **ORM**: Prisma
- **Database**: PostgreSQL 16

### DevOps
- **Containerization**: Docker and Docker Compose
- **Package Manager**: pnpm

---

## Project Architecture

```text
company-incorporation-website/
├── backend/                  # Express REST API, Prisma schema, server logic
├── frontend/                 # React SPA, UI components, pages
├── docker-compose.yml        # Multi-container orchestration (Local/Production)
├── .env.example              # Root environment variables template
└── README.md                 # Project documentation
```

---

## Prerequisites

Before setting up the project, ensure you have the following installed on your machine:

1. **Node.js** (v20+ recommended)
2. **pnpm** (v10+)
3. **Docker Desktop** (if using Docker)
4. **Git**

---

## Getting Started (Docker) - Recommended

The easiest way to get the entire project running is via Docker Compose. This runs your database, backend, and frontend inside isolated containers.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/anilstha1/company-incorporation-website.git
   cd company-incorporation-website
   ```

2. **Prepare Environment Variables:**
   Create an `.env` file at the root of the project.
   ```bash
   cp .env.example .env
   ```

3. **Spin up the application:**
   ```bash
   docker-compose up -d --build
   ```

4. **Access the Application:**
   - **Frontend**: http://localhost:3000
   - **Backend**: http://localhost:8000
   - **Backend API Docs (Swagger)**: http://localhost:8000/api-docs

5. **Stop the Application:**
   ```bash
   docker-compose down
   ```

---

## Manual Setup (Local Development)

If you prefer to run services locally on your machine for development purposes, follow these steps.

### Database Setup
You will need a running PostgreSQL instance. The easiest way is to use Docker for just the database:
```bash
docker run --name company_incorporation_db -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=company_incorporation -p 5433:5432 -d postgres:16-alpine
```

### Backend Setup
1. **Navigate to the backend directory**:
   ```bash
   cd backend
   ```
2. **Install dependencies**:
   ```bash
   pnpm install
   ```
3. **Set up Environment Variables**: 
   ```bash
   cp .env.example .env
   ```
4. **Initialize Database** (Migrations and Prisma Client):
   ```bash
   pnpm prisma:migrate
   pnpm prisma:generate
   ```
5. **Start Development Server**:
   ```bash
   pnpm dev
   ```
   *(Backend will be available at http://localhost:8000)*

### Frontend Setup
1. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```
2. **Install dependencies**:
   ```bash
   pnpm install
   ```
3. **Set up Environment Variables**: 
   ```bash
   cp .env.example .env
   ```
4. **Start Vite Development Server**:
   ```bash
   pnpm dev
   ```
   *(Frontend will be available at http://localhost:5173)*

---

## Environment Variables

### Root Variables (`/.env`)
Used for Docker Compose:
- `POSTGRES_USER`: Database User (Default: `postgres`)
- `POSTGRES_PASSWORD`: Database Password (Default: `postgres`)
- `POSTGRES_DB`: Database Name (Default: `company_incorporation`)
- `BACKEND_PORT`: Exposes backend to your host (Default: `8000`)
- `FRONTEND_PORT`: Exposes frontend to your host (Default: `3000`)
- `JWT_SECRET`: Secret string for signing auth tokens
- `JWT_EXPIRES_IN`: Token expiration time (Default: `24h`)
- `ADMIN_EMAIL`: Email for the initial admin user (Default: `admin@example.com`)
- `ADMIN_PASSWORD`: Password for the initial admin user (Default: `admin123`)

### Backend Local Variables (`/backend/.env`)
- `PORT`: Backend runtime port inside manual setup (Default: `3000`)
- `DATABASE_URL`: Connection string
- `ADMIN_EMAIL`: Email for the initial admin user
- `ADMIN_PASSWORD`: Password for the initial admin user
- `JWT_SECRET`: Secret string for signing auth tokens
- `JWT_EXPIRES_IN`: Token expiration time

### Frontend Local Variables (`/frontend/.env`)
- `VITE_API_BASE_URL`: Base target URL for frontend requests (Example: `http://localhost:8000/api`)
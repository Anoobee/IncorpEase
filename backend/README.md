# Backend API | Company Incorporation Platform

A comprehensive backend API built with Express, TypeScript, Prisma, and PostgreSQL for the Company Incorporation Platform.

## Features

- Multi-step company incorporation form backend
- PostgreSQL database with Prisma ORM
- JWT-based admin authentication
- RESTful API endpoints
- Draft persistence support
- Input validation with Zod

## Project Structure

```text
src/
├── config/              # Configuration files
│   └── index.ts         # App configuration
├── controllers/         # Request handlers
│   ├── api.controller.ts
│   ├── company.controller.ts
│   └── admin.controller.ts
├── middleware/          # Custom middleware
│   ├── auth.middleware.ts
│   ├── error.middleware.ts
│   ├── logger.middleware.ts
│   └── response.middleware.ts
├── routes/              # Route definitions
│   ├── index.ts
│   ├── api.routes.ts
│   ├── company.routes.ts
│   └── admin.routes.ts
├── services/            # Business logic
│   ├── company.service.ts
│   └── admin.service.ts
├── types/               # TypeScript types & validation schemas
│   └── index.ts
├── utils/               # Utility functions
│   ├── db.ts            # Prisma client
│   └── helpers.ts
└── index.ts             # Application entry point
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- pnpm package manager

### Install Dependencies

```bash
pnpm install
```

### Environment Setup

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Update `.env` with your configuration:
```env
# Server
PORT=3000
NODE_ENV=development

# Database
DATABASE_URL="postgresql://username:password@localhost:5432/company_incorporation?schema=public"

# Admin Authentication
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=24h
```

### Database Setup

1. Make sure PostgreSQL is running

2. Generate Prisma Client:
```bash
pnpm exec prisma generate
```

3. Run database migrations:
```bash
pnpm exec prisma migrate dev --name init
```

4. (Optional) Open Prisma Studio to view data:
```bash
pnpm exec prisma studio
```

### Development

Run the development server with hot reload:

```bash
pnpm dev
```

### Build

Compile TypeScript to JavaScript:

```bash
pnpm build
```

### Production

Run the compiled JavaScript:

```bash
pnpm start
```

## API Endpoints

### Public Endpoints

#### POST `/api/companies`
Create a new company (Step 1 - Company Information)

**Request Body:**
```json
{
  "name": "Tech Solutions Inc",
  "numberOfShareholders": 3,
  "totalCapital": 100000.50
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "Tech Solutions Inc",
    "numberOfShareholders": 3,
    "totalCapital": "100000.50",
    "status": "DRAFT",
    "createdAt": "2026-03-03T12:00:00.000Z",
    "updatedAt": "2026-03-03T12:00:00.000Z"
  },
  "message": "Company created successfully"
}
```

#### GET `/api/companies/:id`
Get company details with shareholders

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "Tech Solutions Inc",
    "numberOfShareholders": 3,
    "totalCapital": "100000.50",
    "status": "COMPLETED",
    "shareholders": [
      {
        "id": "uuid",
        "firstName": "John",
        "lastName": "Doe",
        "nationality": "American"
      }
    ]
  }
}
```

#### PUT `/api/companies/:id`
Update company information

**Request Body:**
```json
{
  "name": "Updated Company Name",
  "totalCapital": 150000
}
```

#### POST `/api/companies/:id/shareholders`
Add shareholders to company (Step 2 - Shareholder Information)

**Request Body:**
```json
{
  "shareholders": [
    {
      "firstName": "John",
      "lastName": "Doe",
      "nationality": "American"
    },
    {
      "firstName": "Jane",
      "lastName": "Smith",
      "nationality": "British"
    }
  ]
}
```

#### PUT `/api/companies/:id/complete`
Mark company as completed

#### Admin Endpoints

#### POST `/api/admin/login`
Admin login

#### GET `/api/admin/companies`
Get all companies with shareholders (requires authentication)

#### GET `/api/admin/companies/:id`
Get specific company (requires authentication)

#### DELETE `/api/admin/companies/:id`
Delete a company (requires authentication)

## Database Schema

### Company Table
- `id` - UUID (Primary Key)
- `name` - String
- `numberOfShareholders` - Integer
- `totalCapital` - Decimal(15, 2)
- `status` - Enum (DRAFT, COMPLETED)
- `createdAt` - DateTime
- `updatedAt` - DateTime

### Shareholder Table
- `id` - UUID (Primary Key)
- `companyId` - UUID (Foreign Key → Company.id)
- `firstName` - String
- `lastName` - String
- `nationality` - String
- `createdAt` - DateTime
- `updatedAt` - DateTime

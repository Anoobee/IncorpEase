# Frontend Application | Company Incorporation Platform

This repository contains the frontend application for the Company Incorporation Platform, providing a modern, responsive user interface.

## Tech Stack

- **Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 4
- **State Management & Fetching**: React Query

## Getting Started

### Prerequisites

- Node.js (v20 or higher)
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

2. Configuration variables:
- `VITE_API_BASE_URL`: Base target URL for backend API requests

### Development Server

Run the development server with Hot Module Replacement (HMR):

```bash
pnpm dev
```

The application will be available at http://localhost:5173.

### Build for Production

Compile components and assets for production:

```bash
pnpm build
```

This will create a `dist` directory with the compiled files.

### Preview Production Build

Preview the built application locally:

```bash
pnpm preview
```

## Expanding the Configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules.

### ESLint Rules

You can update `eslint.config.js` to extend type-aware rules and include React-specific lint rules depending on your team's code quality standards. Ensure to run linting steps continuously in your CI/CD pipelines to enforce consistency.

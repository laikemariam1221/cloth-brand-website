# Cloth Brand — Monorepo

This repository contains a minimal fullstack example for a cloth brand website.

Services:

- backend: Node + Express API at `backend/`
- frontend: React + Vite app at `frontend/`

Quick start (Windows PowerShell):

1. Backend
   - cd backend
   - npm install
   - npm run dev

2. Frontend (in a separate terminal)
   - cd frontend
   - npm install
   - npm run dev

Frontend dev server runs on http://localhost:3000 and proxies `/api` requests to the backend at http://localhost:4000.

Next steps and notes:

- Add routes, database, authentication to the backend.
- Add proper CI, testing, and Dockerfiles if you want containers.
- Consider using a workspace manager (pnpm, yarn workspaces) to share deps.

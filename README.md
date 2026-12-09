# Unfazed Therapy Hub (React + Express + MongoDB)

Full-stack web application converted from the original HTML/CSS/Vite codebase into a structured React SPA frontend and Node/Express + MongoDB Atlas backend while keeping the existing Unfazed visual design intact.

## Project Structure

- `frontend/` - React 19 + Vite + React Router application
- `backend/` - Express REST API + Mongoose models connected to MongoDB Atlas

## Setup & Running

1. Install dependencies:
   ```bash
   npm run install:all
   ```

2. Seed initial therapists and reviews (also runs automatically on backend start if empty):
   ```bash
   npm run seed
   ```

3. Start the backend API (`http://localhost:5000`):
   ```bash
   npm run dev:backend
   ```

4. Start the React frontend (`http://localhost:5173`):
   ```bash
   npm run dev:frontend
   ```

5. Build & lint frontend:
   ```bash
   npm run lint
   npm run build
   ```

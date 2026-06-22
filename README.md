# Task Manager

A full-stack task management application with a React frontend and Express backend backed by SQLite.

## Features

- Create, list, update, and delete tasks
- Task fields: `id`, `title`, `description`, `status`
- Status workflow: `TODO`, `IN_PROGRESS`, `DONE`
- Layered backend architecture (routes, controllers, services, repositories)
- Modern responsive UI

## Tech Stack

| Layer    | Technologies                          |
| -------- | ------------------------------------- |
| Frontend | React, TypeScript, Vite               |
| Backend  | Node.js, Express, TypeScript          |
| Database | SQLite (Node.js built-in `node:sqlite`) |

## Project Structure

```
task-manager/
├── backend/
│   └── src/
│       ├── controllers/   # HTTP request handlers
│       ├── services/      # Business logic
│       ├── repositories/  # Database access
│       ├── routes/        # API route definitions
│       ├── database/      # SQLite setup
│       └── types/         # Shared TypeScript types
├── frontend/
│   └── src/
│       ├── api/           # API client
│       ├── components/    # React UI components
│       └── types/         # Frontend types
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) 22.5 or later (uses built-in `node:sqlite`)
- npm (included with Node.js)

## Setup

### 1. Install backend dependencies

```bash
cd backend
npm install
```

### 2. Install frontend dependencies

```bash
cd ../frontend
npm install
```

## Running the Application

Start the backend and frontend in separate terminals.

### Backend (port 3001)

```bash
cd backend
npm run dev
```

The API will be available at `http://localhost:3001`.

### Frontend (port 5173)

```bash
cd frontend
npm run dev
```

Open `http://localhost:5173` in your browser. The Vite dev server proxies `/tasks` requests to the backend.

## API Endpoints

| Method | Endpoint       | Description              |
| ------ | -------------- | ------------------------ |
| GET    | `/tasks`       | List all tasks           |
| POST   | `/tasks`       | Create a new task        |
| PATCH  | `/tasks/:id`   | Update a task            |
| DELETE | `/tasks/:id`   | Delete a task            |

### Task object

```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "TODO"
}
```

### Create task (POST /tasks)

```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "TODO"
}
```

`description` and `status` are optional. Default status is `TODO`.

### Update task (PATCH /tasks/:id)

Send any subset of fields:

```json
{
  "status": "IN_PROGRESS"
}
```

## Production Build

### Backend

```bash
cd backend
npm run build
npm start
```

### Frontend

```bash
cd frontend
npm run build
npm run preview
```

For production, serve the frontend build output and configure your web server to proxy API requests to the backend.

## Database

SQLite data is stored in `backend/tasks.db`. The database file is created automatically on first run. Delete this file to reset all tasks.

## Scripts Reference

### Backend

| Script        | Description                    |
| ------------- | ------------------------------ |
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start`   | Run compiled production server |

### Frontend

| Script          | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start Vite dev server    |
| `npm run build` | Build for production     |
| `npm run preview` | Preview production build |

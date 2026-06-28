# ✓ doIt — MERN Task Manager

A lightweight, full-stack task management app built with the MERN stack. Features JWT authentication, full CRUD task management, and optimistic UI updates for a snappy experience.

## Tech Stack

| Layer | Technology |
|---|---|
| Database | MongoDB + Mongoose |
| Backend | Node.js + Express.js |
| Frontend | React 18 + Vite |
| Auth | JWT + bcryptjs |
| HTTP Client | Axios |
| Notifications | react-hot-toast |
| Routing | React Router v6 |

## Project Structure
```
todo-app/
├── backend/
│   ├── controllers/
│   │   ├── authController.js    # Register, login, getMe
│   │   └── taskController.js    # CRUD operations
│   ├── middleware/
│   │   └── auth.js              # JWT verification middleware
│   ├── models/
│   │   ├── User.js              # User schema with bcrypt hashing
│   │   └── Task.js              # Task schema with userId reference
│   ├── routes/
│   │   ├── auth.js              # /api/auth/*
│   │   └── tasks.js             # /api/tasks/*
│   ├── .env.example
│   ├── package.json
│   └── server.js                # App entry point
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── index.js         # Axios instance + API methods
    │   ├── components/
    │   │   ├── FilterBar.jsx    # All / Active / Completed tabs
    │   │   ├── PrivateRoute.jsx # Auth guard
    │   │   ├── TaskInput.jsx    # Add task form
    │   │   ├── TaskItem.jsx     # Individual task with inline edit
    │   │   └── TaskList.jsx     # Task list with loading skeletons
    │   ├── context/
    │   │   └── AuthContext.jsx  # Global auth state
    │   ├── hooks/
    │   │   └── useTasks.js      # Task state + optimistic updates
    │   ├── pages/
    │   │   ├── AuthPage.jsx     # Login / Register
    │   │   └── Dashboard.jsx    # Main app view
    │   ├── App.jsx
    │   ├── index.css            # Global dark theme styles
    │   └── main.jsx
    ├── index.html
    ├── package.json
    └── vite.config.js
```
## Features

- **JWT Authentication** — Secure register/login with tokens stored in localStorage. Tokens are verified on every protected request.
- **Full CRUD** — Create, read, update, and delete tasks, all scoped to the authenticated user.
- **Optimistic UI** — State updates instantly on the frontend before the API call resolves. Automatically rolls back on failure.
- **Inline editing** — Double-click any task to edit it in place. Press `Enter` to save, `Escape` to cancel.
- **Filter tabs** — Switch between All, Active, and Completed views with live counts.
- **Toast notifications** — User-friendly feedback for every success and error state.
- **Responsive design** — Fluid layout that works on desktop, tablet, and mobile.
- **Skeleton loading** — Placeholder UI while tasks are being fetched.

# Prime Backend Assignment

A full-stack web application built with **Node.js / Express** (backend) and **React + Vite** (frontend), featuring JWT authentication and a complete task management CRUD API.

---

## 📁 Project Structure

```
Prime_Backend_Assignment_Ready/
├── backend/                      # Node.js / Express REST API
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── authController.js   # Register & Login logic
│   │   │   └── taskController.js   # CRUD for tasks
│   │   ├── middleware/
│   │   │   └── authMiddleware.js   # JWT protect + admin guard
│   │   ├── models/
│   │   │   ├── User.js             # Mongoose User schema
│   │   │   └── Task.js             # Mongoose Task schema
│   │   ├── routes/
│   │   │   ├── authRoutes.js       # POST /auth/register, /auth/login
│   │   │   └── taskRoutes.js       # Protected CRUD /tasks
│   │   └── swagger.js              # OpenAPI 3.0 spec
│   ├── server.js                   # Express entry point
│   ├── package.json
│   └── .env                        # Environment variables (not committed)
│
└── frontend/                     # React + Vite SPA
    ├── src/
    │   ├── App.jsx                 # Main component (auth + task UI)
    │   ├── index.css              # Global dark-theme design system
    │   └── main.jsx               # React DOM entry point
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/) running locally on port `27017`

### 1. Clone / download the project

```bash
cd Prime_Backend_Assignment_Ready
```

### 2. Backend setup

```bash
cd backend
npm install
npm run dev          # starts on http://localhost:5000
```

### 3. Frontend setup

```bash
cd frontend
npm install
npm run dev          # starts on http://localhost:5173
```

---

## ⚙️ Environment Variables

All backend secrets live in `backend/.env`.

| Variable    | Description                        | Default                              |
|-------------|-------------------------------------|--------------------------------------|
| `PORT`      | Port the Express server listens on  | `5000`                               |
| `MONGO_URI` | MongoDB connection string           | `mongodb://127.0.0.1:27017/primeassignment` |
| `JWT_SECRET`| Secret used to sign JWT tokens      | *(generated — keep private!)*        |

> **Never** commit `.env` to version control. Add it to `.gitignore`.

---

## 📡 API Reference

Base URL: `http://localhost:5000/api/v1`

### Auth

| Method | Endpoint            | Auth | Description            |
|--------|---------------------|------|------------------------|
| POST   | `/auth/register`    | ❌   | Create a new user      |
| POST   | `/auth/login`       | ❌   | Login, returns JWT     |

**Register body**
```json
{ "name": "John Doe", "email": "john@example.com", "password": "secret" }
```

**Login body**
```json
{ "email": "john@example.com", "password": "secret" }
```

**Login response**
```json
{ "token": "<JWT>" }
```

### Tasks *(all require `Authorization: Bearer <token>`)*

| Method | Endpoint        | Description            |
|--------|-----------------|------------------------|
| GET    | `/tasks`        | List all user tasks    |
| POST   | `/tasks`        | Create a new task      |
| PUT    | `/tasks/:id`    | Update a task          |
| DELETE | `/tasks/:id`    | Delete a task          |

**Task body (POST / PUT)**
```json
{ "title": "Buy groceries", "description": "Milk, eggs", "completed": false }
```

### Swagger UI

Interactive API documentation available at:  
👉 `http://localhost:5000/api-docs`

---

## 🗃️ Data Models

### User
| Field      | Type   | Notes                     |
|------------|--------|---------------------------|
| `name`     | String |                           |
| `email`    | String | Unique                    |
| `password` | String | bcrypt hashed             |
| `role`     | String | `"USER"` \| `"ADMIN"`, default `"USER"` |

### Task
| Field         | Type      | Notes                  |
|---------------|-----------|------------------------|
| `title`       | String    |                        |
| `description` | String    |                        |
| `completed`   | Boolean   | Default `false`        |
| `user`        | ObjectId  | Reference to User      |

---

## 🔐 Security

- Passwords hashed with **bcryptjs** (salt rounds: 10)
- Authentication via **JWT** (1 hour expiry)
- Protected routes use `authMiddleware.protect`
- Admin-only routes use `authMiddleware.adminOnly`

---

## 🛠️ Tech Stack

| Layer     | Technology         |
|-----------|--------------------|
| Runtime   | Node.js v18+       |
| Framework | Express 4          |
| Database  | MongoDB + Mongoose |
| Auth      | JWT + bcryptjs     |
| Docs      | swagger-ui-express |
| Frontend  | React 18 + Vite 5  |
| HTTP      | Axios              |
| Styling   | Vanilla CSS (custom dark theme) |

---

## 📝 Scripts

### Backend
| Command         | Description              |
|-----------------|--------------------------|
| `npm run dev`   | Start with nodemon (HMR) |
| `npm start`     | Start with node          |

### Frontend
| Command         | Description          |
|-----------------|----------------------|
| `npm run dev`   | Vite dev server      |
| `npm run build` | Production build     |

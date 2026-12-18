# CareerTrack — Job Application Management System

CareerTrack is a full-stack MERN (MongoDB, Express.js, React, Node.js) SaaS workspace built to help candidates organize, track, and analyze their job and internship applications.

## Key Features

- **Overview Dashboard & Charts:** Personalized greeting, real-time KPI cards with 7-day comparisons, daily application activity chart, status distribution donut chart, weekly submission trends, recent applications, and upcoming interviews.
- **Application Management:** Sortable, paginated data table with company avatars, search by company/role, status filters, applied-date range filters, loading skeletons, and clean add/edit/delete modals.
- **Kanban Application Pipeline:** Drag-and-drop board across `Applied`, `Shortlisted`, `Interview`, `Selected`, and `Rejected` columns (plus quick stage selector) persisted directly to MongoDB.
- **Interview Tracker:** Manage upcoming and completed interview rounds with date/time, meeting links, linked applications, and preparation notes.
- **Application Insights:** Real conversion analytics (Response Rate, Interview Conversion Rate, Selection Rate, Applications by Status, and Activity Over Time) with zero-data handling.
- **Profile, Security & Theme:** Light and dark mode with persistence, profile name updates, and password changes backed by `bcryptjs`.
- **JWT Authentication & Strict User Isolation:** Every user only accesses their own applications and interviews.

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4, React Router, Axios, Lucide React, Recharts
- **Backend:** Node.js, Express.js, Mongoose, JWT (`jsonwebtoken`), `bcryptjs`, `express-validator`, Helmet, CORS
- **Database:** MongoDB Atlas

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A MongoDB Atlas connection string (`MONGODB_URI`)

### 1. Backend Setup (`server/`)

```bash
cd server
npm install
```

Create `server/.env` from `server/.env.example`:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/careertrack?retryWrites=true&w=majority
JWT_SECRET=your_long_random_secret_here
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

### 2. Frontend Setup (`client/`)

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`.

## API Reference

### Auth (`/api/auth`)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register a new user and return JWT |
| `POST` | `/api/auth/login` | Public | Authenticate user and return JWT |
| `GET` | `/api/auth/me` | Bearer JWT | Get current authenticated user profile |
| `PUT` | `/api/auth/profile` | Bearer JWT | Update authenticated user's name |
| `PUT` | `/api/auth/password` | Bearer JWT | Change password after verifying current password |

### Applications (`/api/applications`)

All routes require `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/applications?search=&status=&startDate=&endDate=&sortBy=&sortOrder=` | List user's applications with filtering/sorting and status stats |
| `POST` | `/api/applications` | Create a new job application |
| `GET` | `/api/applications/:id` | Get a single application owned by the user |
| `PUT` | `/api/applications/:id` | Update an application owned by the user |
| `DELETE` | `/api/applications/:id` | Delete an application owned by the user |

### Interviews (`/api/interviews`)

All routes require `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/interviews?search=&status=` | List user's interviews and Upcoming/Completed stats |
| `POST` | `/api/interviews` | Schedule a new interview round |
| `PUT` | `/api/interviews/:id` | Update interview details or toggle Upcoming/Completed |
| `DELETE` | `/api/interviews/:id` | Delete an interview owned by the user |

### Health Check

- `GET /api/health` — Returns service health status.

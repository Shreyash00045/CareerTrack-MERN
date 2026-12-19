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


## Application Architecture

CareerTrack follows a client-server architecture using the MERN stack.

1. **Frontend (React):** Provides the user interface, dashboard, application management, interview tracking and analytics.
2. **Backend (Node.js + Express):** Handles API requests, authentication, business logic and data validation.
3. **Database (MongoDB Atlas):** Stores user accounts, job applications and interview information.
4. **Authentication (JWT):** Secures protected routes and ensures users can access only their own data.

### Application Flow

```text
User
  |
  v
React Frontend
  |
  v
Axios API Requests
  |
  v
Express.js Backend
  |
  +---- Authentication & Validation
  |
  v
Mongoose
  |
  v
MongoDB Atlas
  |
  v
API Response to Frontend
```


## Project Structure

```text
CareerTrack/
|
|-- client/
|   |-- src/
|   |   |-- api/
|   |   |-- components/
|   |   |-- constants/
|   |   |-- context/
|   |   |-- pages/
|   |   `-- utils/
|   |-- package.json
|   `-- .env.example
|
|-- server/
|   |-- src/
|   |   |-- config/
|   |   |-- controllers/
|   |   |-- middleware/
|   |   |-- models/
|   |   |-- routes/
|   |   |-- utils/
|   |   `-- validators/
|   |-- package.json
|   `-- .env.example
|
|-- screenshots/
|   |-- dashboard.png
|   |-- applications.png
|   |-- pipeline.png
|   |-- interviews.png
|   `-- insights.png
|
|-- .gitignore
`-- README.md
```

The frontend and backend are maintained as separate npm applications.

## Architecture Overview

CareerTrack follows a client-server architecture:

1. **React Frontend:** Handles user interaction, routing, forms, dashboards and charts.
2. **Axios API Layer:** Communicates with backend endpoints and attaches authentication tokens.
3. **Express Backend:** Handles API requests, authentication, validation and application logic.
4. **Middleware:** Protects routes, validates incoming requests and handles errors.
5. **Mongoose Models:** Define database schemas and perform database operations.
6. **MongoDB Atlas:** Stores users, applications and interviews.

### Request Flow

```text
React Page
    |
Axios API Module
    |
Express Route
    |
Authentication Middleware
    |
Validation Middleware
    |
Controller
    |
Mongoose Model
    |
MongoDB Atlas
    |
JSON Response
```

## Screenshots

### 1. Dashboard
![CareerTrack Dashboard](screenshots/dashboard.png)

### 2. Applications Management
![Applications Management](screenshots/applications.png)

### 3. Application Pipeline
![Application Pipeline](screenshots/pipeline.png)

### 4. Interview Tracker
![Interview Tracker](screenshots/interviews.png)

### 5. Placement Insights
![Placement Insights](screenshots/insights.png)

## Testing

The following core workflows have been manually tested:

- User registration and login.
- Creating, editing and deleting job applications.
- Searching applications by company and role.
- Filtering applications by status.
- Persisting application data after refreshing the page.
- Checking protected API routes and authentication errors.

Additional testing should cover interview management, analytics, profile updates, theme persistence and access isolation between users.

## AI Development Experience – Code0

Code0 VS Code Extension was used as an AI-assisted development tool during the development process.

The following activities will be documented based on actual Code0 interactions:

1. Project architecture understanding.
2. Authentication and JWT implementation review.
3. Backend API and validation review.
4. Frontend component and API integration review.
5. Debugging and code quality review.

For each activity, the prompt, Code0 assistance, independent verification and final outcome are documented.

## Known Limitations

- The application currently requires an active internet connection to communicate with MongoDB Atlas.
- The application requires valid MongoDB Atlas and JWT environment configuration.
- Further production testing and deployment validation may be required.

## Author

Developed as part of the Software Developer Intern technical assessment for Frigga Cloud Labs.


## AI Development Experience – Code0 VS Code Extension

During the development of CareerTrack, I used the Code0 VS Code Extension as an AI-assisted development tool to understand the project architecture, review authentication and security, and improve backend validation.

Code0 was used as a development assistant, while implementation decisions and verification were reviewed independently.

### Activity 1: Project Architecture Review

- **Task:** Reviewed the overall architecture of the CareerTrack MERN application.
- **How Code0 helped:** Explained the responsibilities of the frontend, backend, database, routes, controllers, models and middleware. It also identified possible improvements in state management, database relationships, API design and security.
- **Independent verification:** Reviewed the actual project directory structure and compared Code0's architectural explanation with the existing frontend and backend organization.
- **Outcome:** Gained a clearer understanding of the application's architecture and identified areas for future improvement. Code0 performed a read-only review and did not modify source files.

### Activity 2: Authentication and Authorization Security Review

- **Task:** Reviewed JWT authentication, password security, protected routes and user-data ownership.
- **How Code0 helped:** Explained the authentication flow and checked whether application and interview CRUD operations enforce user ownership. It identified a missing ownership check when linking an interview to an application.
- **Independent verification:** Reviewed the identified controller, middleware and model files and examined how authenticated user IDs are used in database queries.
- **Outcome:** Confirmed existing ownership protections for application and interview records and identified an interview/application relationship validation issue that required correction. No source files were modified during this review.

### Activity 3: Interview/Application Ownership Security Fix

- **Task:** Fixed an authorization issue involving interview records linked to job applications.
- **How Code0 helped:** Implemented a reusable application ownership validation function to ensure that an application belongs to the currently authenticated user before it can be linked to an interview.
- **Files modified:**
  - `server/src/controllers/interviewController.js`
  - `server/src/validators/interviewValidators.js`
- **Independent verification:** Reviewed the modified functions and validation rules. Code0 reported that both modified JavaScript files passed Node.js syntax validation. Runtime integration testing is pending.
- **Outcome:** Added server-side ownership checks during interview creation and updates. Optional application references are still supported, and invalid or unauthorized application references are rejected.

### Code0 Usage Summary

Through these activities, Code0 helped with:

1. Understanding the MERN application architecture.
2. Reviewing authentication and authorization mechanisms.
3. Identifying potential security vulnerabilities.
4. Implementing backend ownership validation.
5. Improving understanding of code quality and maintainability.

Code0 was used as an AI-assisted development tool, while the implementation and suggested changes were reviewed to maintain control over the application's functionality.

## Testing and Debugging

The following core workflows have been manually tested:

- User registration and login.
- Creating, editing and deleting job applications.
- Searching applications by company and role.
- Filtering applications by status.
- Application data persistence after refreshing the page.
- Protected API routes and authentication errors.

Additional verification is required for the interview/application ownership fix, including testing with separate user accounts.

## Known Limitations

- The application requires an active internet connection to communicate with MongoDB Atlas.
- Valid MongoDB Atlas and JWT environment configuration is required.
- JWT tokens are currently stored in browser localStorage.
- Automated integration tests are not yet implemented.
- Additional production security measures, such as login rate limiting and structured request logging, can be added in future versions.

## Author

Developed as part of the Software Developer Intern technical assessment for Frigga Cloud Labs.
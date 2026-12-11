# MusclePower Gym — Full-Stack PERN Application

A complete gym management web application built with the PERN stack (PostgreSQL, Express.js, React.js, Node.js). Features authentication, role-based authorization, JWT security, and full CRUD operations for members, programs, membership plans, and membership records.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Technology Stack](#technology-stack)
- [Features](#features)
- [Database Schema](#database-schema)
- [API Endpoints](#api-endpoints)
- [Authentication & Authorization](#authentication--authorization)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Running the Application](#running-the-application)
- [Demo Credentials](#demo-credentials)
- [Screenshots](#screenshots)

---

## Project Overview

MusclePower Gym is a university final examination project demonstrating a full-stack web application with:

- **Backend:** REST APIs with Express.js and PostgreSQL (hosted on Supabase)
- **Frontend:** React.js with Vite, featuring a public landing page and role-based dashboards
- **Security:** JWT-based authentication, role-based authorization (admin/member), bcrypt password hashing
- **CRUD Operations:** Complete admin management for members, programs, membership plans, and membership records

---

## Technology Stack

### Backend
- **Node.js** v26.15.0 — JavaScript runtime
- **Express.js** v4.21.2 — Web framework
- **PostgreSQL** — Supabase hosted database
- **pg** v8.13.1 — PostgreSQL client for Node.js
- **bcryptjs** v2.4.3 — Password hashing
- **jsonwebtoken** v9.0.2 — JWT authentication
- **dotenv** v16.4.5 — Environment variables
- **cors** v2.8.5 — Cross-origin resource sharing

### Frontend
- **React.js** v19.3.1 — UI library
- **Vite** v8.4.0 — Build tool and dev server
- **React Router** v7.18.7 — Client-side routing
- **Axios** v1.22.0 — HTTP client
- **Lucide React** v1.89.0 — Icon library
- **Google Fonts** — Anton, Inter, Oswald, Archivo Black

---

## Features

### Public Landing Page
- Navbar with navigation
- Hero section with gym imagery
- About section
- Gym statistics
- Facilities and amenities
- Training programs
- Trainers (static information)
- Membership pricing
- Contact information and opening hours
- Footer

### Authentication
- Member registration (public)
- Login (both admin and member)
- Password hashing with bcryptjs
- JWT token-based authentication
- Persistent sessions (localStorage)

### Authorization
- Role-based access control (`admin` / `member`)
- Protected routes for dashboards
- Members cannot access admin endpoints
- Admin cannot access member-only profile endpoints

### Admin Dashboard
- Overview statistics (total members, active memberships, plans, programs)
- List all members
- Create, update, delete members (with credentials)
- Manage training programs (CRUD)
- Manage membership plans (CRUD)
- Manage membership records (assign plans to members)

### Member Dashboard
- View and update personal profile
- View available membership plans
- Logout

---

## Database Schema

### Tables

#### `users`
| Column | Type | Constraints |
|--------|------|-------------|
| id | SERIAL | PRIMARY KEY |
| name | VARCHAR(120) | NOT NULL |
| email | VARCHAR(190) | UNIQUE, NOT NULL |
| password_hash | VARCHAR(255) | NOT NULL |
| role | VARCHAR(20) | NOT NULL, CHECK (role IN ('admin', 'member')) |
| created_at | TIMESTAMP | DEFAULT NOW() |

#### `members`
| Column | Type | Constraints |
|--------|------|-------------|
| id | SERIAL | PRIMARY KEY |
| user_id | INTEGER | UNIQUE, NOT NULL, FK → users(id) ON DELETE CASCADE |
| phone | VARCHAR(40) | — |
| address | TEXT | — |
| created_at | TIMESTAMP | DEFAULT NOW() |

#### `programs`
| Column | Type | Constraints |
|--------|------|-------------|
| id | SERIAL | PRIMARY KEY |
| name | VARCHAR(120) | NOT NULL |
| description | TEXT | — |
| created_at | TIMESTAMP | DEFAULT NOW() |

#### `membership_plans`
| Column | Type | Constraints |
|--------|------|-------------|
| id | SERIAL | PRIMARY KEY |
| name | VARCHAR(120) | NOT NULL |
| description | TEXT | — |
| price | NUMERIC(10,2) | NOT NULL, CHECK (price >= 0) |
| duration | VARCHAR(40) | NOT NULL |
| created_at | TIMESTAMP | DEFAULT NOW() |

#### `memberships`
| Column | Type | Constraints |
|--------|------|-------------|
| id | SERIAL | PRIMARY KEY |
| member_id | INTEGER | NOT NULL, FK → members(id) ON DELETE CASCADE |
| plan_id | INTEGER | NOT NULL, FK → membership_plans(id) |
| start_date | DATE | NOT NULL |
| end_date | DATE | NOT NULL, CHECK (end_date >= start_date) |
| status | VARCHAR(20) | NOT NULL, DEFAULT 'active', CHECK (status IN ('active', 'expired', 'cancelled')) |
| created_at | TIMESTAMP | DEFAULT NOW() |

### Indexes
- `idx_members_user_id` on `members(user_id)`
- `idx_memberships_member_id` on `memberships(member_id)`
- `idx_memberships_plan_id` on `memberships(plan_id)`

---

## API Endpoints

### Authentication
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register a new member (role always 'member') |
| POST | `/api/auth/login` | Public | Login with email/password, returns JWT |
| GET | `/api/auth/me` | Authenticated | Get current authenticated user |

### Members
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/members` | Admin | List all members |
| GET | `/api/members/:id` | Admin | Get member details |
| POST | `/api/members` | Admin | Create a member with credentials |
| PUT | `/api/members/:id` | Admin | Update member details |
| DELETE | `/api/members/:id` | Admin | Delete a member (cascades to memberships) |
| GET | `/api/members/me` | Member | Get own profile |
| PUT | `/api/members/me` | Member | Update own profile |

### Programs
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/programs` | Public | List all programs |
| GET | `/api/programs/:id` | Public | Get program details |
| POST | `/api/programs` | Admin | Create a program |
| PUT | `/api/programs/:id` | Admin | Update a program |
| DELETE | `/api/programs/:id` | Admin | Delete a program |

### Membership Plans
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/plans` | Public | List all plans |
| GET | `/api/plans/:id` | Public | Get plan details |
| POST | `/api/plans` | Admin | Create a plan (validates price >= 0) |
| PUT | `/api/plans/:id` | Admin | Update a plan |
| DELETE | `/api/plans/:id` | Admin | Delete a plan |

### Membership Records
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/memberships` | Admin | List all membership records |
| GET | `/api/memberships/:id` | Admin | Get membership details |
| POST | `/api/memberships` | Admin | Assign a plan to a member (validates dates) |
| PUT | `/api/memberships/:id` | Admin | Update a membership |
| DELETE | `/api/memberships/:id` | Admin | Delete a membership |

### Dashboard
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/dashboard/stats` | Admin | Dashboard statistics (counts) |

### Health
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/health` | Public | Health check with database status |

---

## Authentication & Authorization

### Authentication Flow
1. User submits email/password to `/api/auth/login`
2. Server verifies password using bcryptjs
3. If valid, server signs a JWT with `{ id, role }` payload
4. Client stores token in `localStorage` as `mp_token`
5. Subsequent requests include `Authorization: Bearer <token>` header
6. Server verifies token using `jsonwebtoken`

### Authorization Middleware
- `authenticate` — Verifies JWT token, attaches user to `req.user`
- `authorize('admin')` — Ensures user has `admin` role
- `authorize('member')` — Ensures user has `member` role

### Role-Based Access
- **Admin** — Can access all endpoints except `/api/members/me`
- **Member** — Can only access `/api/members/me`, `/api/auth/me`, and public read endpoints
- **Public** — Can access `/api/auth/register`, `/api/auth/login`, `/api/health`, and public read endpoints (`/api/programs`, `/api/plans`)

---

## Project Structure

```
MusclePower-Gym/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── index.js          # Environment configuration
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── memberController.js
│   │   │   ├── programController.js
│   │   │   ├── planController.js
│   │   │   ├── membershipController.js
│   │   │   └── dashboardController.js
│   │   ├── middleware/
│   │   │   ├── auth.js            # JWT verify, role authorization
│   │   │   └── errorHandler.js    # Centralized error handling
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── members.js
│   │   │   ├── programs.js
│   │   │   ├── plans.js
│   │   │   ├── memberships.js
│   │   │   └── dashboard.js
│   │   ├── db/
│   │   │   └── index.js          # PostgreSQL connection pool
│   │   └── server.js             # Express app setup
│   ├── db/
│   │   └── schema.sql            # Database schema
│   ├── scripts/
│   │   ├── init-db.js            # Create tables
│   │   ├── seed-admin.js         # Seed admin account
│   │   └── seed-demo.js          # Seed demo accounts
│   ├── package.json
│   ├── .env.example
│   └── .env                      # (gitignored) Database URL, JWT secret, etc.
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Logo.jsx/.css      # SVG dumbbell + wordmark
│   │   │   ├── Navbar.jsx/.css
│   │   │   ├── Footer.jsx/.css
│   │   │   └── Reveal.jsx         # Scroll-reveal wrapper
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── MemberDashboard.jsx
│   │   │   └── Auth.css
│   │   ├── sections/
│   │   │   ├── Hero.jsx/.css
│   │   │   ├── Stats.jsx/.css
│   │   │   ├── About.jsx/.css
│   │   │   ├── Facilities.jsx/.css
│   │   │   ├── Programs.jsx/.css
│   │   │   ├── Trainers.jsx/.css
│   │   │   ├── Pricing.jsx/.css
│   │   │   └── Contact.jsx/.css
│   │   ├── services/
│   │   │   ├── api.js            # Axios instance
│   │   │   ├── auth.js
│   │   │   ├── member.js
│   │   │   └── admin.js
│   │   ├── context/
│   │   │   └── AuthContext.jsx   # Auth state, login/logout
│   │   ├── data/
│   │   │   └── content.js        # Static landing page content
│   │   ├── App.jsx               # Router, protected routes
│   │   ├── main.jsx
│   │   └── index.css             # Global styles, variables
│   ├── package.json
│   ├── .env
│   ├── .env.example
│   └── vite.config.js
├── .gitignore
└── README.md
```

---

## Setup Instructions

### Prerequisites
- Node.js v18+ (v26.15.0 used)
- npm or yarn
- Supabase account (for PostgreSQL hosting)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd MusclePower-Gym
```

### 2. Backend Setup

#### Install Dependencies
```bash
cd backend
npm install
```

#### Configure Environment Variables
Copy `.env.example` to `.env` and fill in the values:
```bash
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres
JWT_SECRET=<generate-a-long-random-string>
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

**Get `DATABASE_URL` from Supabase:**
1. Go to Supabase Dashboard → Project Settings → Database
2. Copy the "Connection string" (URI format)
3. Replace `[YOUR-PASSWORD]` with your database password

#### Initialize Database
Run the schema creation script:
```bash
npm run db:init
```

#### Seed Demo Accounts (Optional)
```bash
npm run seed:demo
```

This creates:
- Admin: `admin@musclepower.gym` / `MusclePowerDemo2026!`
- Member: `member@musclepower.gym` / `MemberDemo2026!`

### 3. Frontend Setup

#### Install Dependencies
```bash
cd frontend
npm install
```

#### Configure Environment
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Edit `.env` (already configured for local development):
```env
VITE_API_URL=http://localhost:5000/api
```

---

## Running the Application

### Start Backend
```bash
cd backend
npm run dev
```
Backend runs on `http://localhost:5000`

### Start Frontend (in a new terminal)
```bash
cd frontend
npm run dev
```
Frontend runs on `http://localhost:5173`

### Production Build
```bash
cd frontend
npm run build
```
Output is in `frontend/dist/`

---

## Demo Credentials

Use these credentials to log in:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@musclepower.gym | MusclePowerDemo2026! |
| Member | member@musclepower.gym | MemberDemo2026! |

Run `npm run seed:demo` in the backend directory to recreate/reset these accounts.

---

## Screenshots

### Landing Page
- Navbar with navigation links
- Hero section with gym imagery and CTAs
- Statistics (active members, programs, trainers, years)
- About, Facilities, Programs, Trainers, Pricing, Contact sections
- Footer with quick links and contact info

### Login Page
- Email and password inputs
- "Sign In" button
- Link to registration page

### Registration Page
- Name, email, password, confirm password, phone fields
- "Create Account" button
- Link to login page

### Admin Dashboard
- Statistics widgets (Total Members, Active Memberships, Plans, Programs)
- Recent members table
- Membership plans table
- Training programs list
- Membership records table

### Member Dashboard
- Profile section (name, email, phone, address) with edit mode
- Available membership plans list
- Membership status note
- Logout button

---

## Security Considerations

- Passwords are hashed using bcryptjs (10 rounds)
- JWT tokens are signed with a secret and expire after 7 days
- Role-based authorization prevents unauthorized access
- Parameterized SQL queries prevent SQL injection
- CORS is configured to allow only the frontend origin
- Environment variables store sensitive data (`.env` is gitignored)

---

## Future Enhancements

- Admin add/edit/delete UI (currently backend APIs only)
- Member membership purchase flow
- Email verification for registration
- Password reset functionality
- File uploads for trainer images and program videos
- Real-time notifications
- Reports and analytics

---

## License

This project is a university final examination project. Not for commercial use.

---

## Contact

For questions or issues, please contact the project maintainer.

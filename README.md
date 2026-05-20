# 🚀 Smart Leads Dashboard

A production-grade CRM lead management dashboard built with the **MERN stack + TypeScript**. Features full JWT authentication, role-based access control (Admin/Sales), advanced filtering with debounced search, CSV export, dark mode, and Docker containerization.

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript (strict) |
| Styling | TailwindCSS v3 |
| State | Zustand + React Query (TanStack) |
| Forms | React Hook Form + Zod |
| HTTP | Axios (with interceptors) |
| Router | React Router v6 |
| Backend | Node.js + Express.js + TypeScript |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Validation | Zod |
| Container | Docker + docker-compose |

---

## 📋 Prerequisites

- Node.js v18+
- npm v10+
- MongoDB (local) or Docker
- Docker & docker-compose (for containerized setup)

---

## 🚀 Local Setup (Without Docker)

### 1. Clone & Install

```bash
git clone <repo-url>
cd smart_leads_dashboard

# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

### 2. Environment Variables

```bash
# From the root directory
cp .env.example server/.env
cp .env.example client/.env
```

Edit `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-leads
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
BCRYPT_SALT_ROUNDS=12
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

Edit `client/.env`:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### 3. Start MongoDB

```bash
# Using local MongoDB
mongod --dbpath /data/db

# Or using Docker just for MongoDB
docker run -d -p 27017:27017 --name mongo mongo:6
```

### 4. Start Server

```bash
cd server
npm run dev
```

Server starts at `http://localhost:5000`  
✅ Admin user seeded automatically: `admin@smartleads.com` / `Admin@1234`

### 5. Start Client

```bash
cd client
npm run dev
```

Client starts at `http://localhost:3000`

---

## 🐳 Docker Setup

```bash
# From project root
cp .env.example .env  # Edit JWT_SECRET at minimum

docker-compose up --build
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:5000/api |
| MongoDB | mongodb://localhost:27017 |

```bash
# Stop
docker-compose down

# Stop and remove volumes (wipe DB)
docker-compose down -v
```

---

## 🗂 Folder Structure

```
smart_leads_dashboard/
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── Navbar.tsx
│   │   │   ├── LeadTable.tsx
│   │   │   ├── LeadFilters.tsx
│   │   │   ├── LeadForm.tsx
│   │   │   ├── Pagination.tsx
│   │   │   ├── StatusBadge.tsx
│   │   │   ├── SourceBadge.tsx
│   │   │   ├── ConfirmModal.tsx
│   │   │   ├── StatCard.tsx
│   │   │   ├── LoadingSpinner.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── ErrorMessage.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   ├── pages/           # Route-level pages
│   │   │   ├── LoginPage.tsx
│   │   │   ├── RegisterPage.tsx
│   │   │   ├── DashboardPage.tsx
│   │   │   ├── LeadsListPage.tsx
│   │   │   ├── LeadDetailPage.tsx
│   │   │   ├── CreateLeadPage.tsx
│   │   │   └── EditLeadPage.tsx
│   │   ├── hooks/           # Custom React hooks
│   │   │   └── useDebounce.ts
│   │   ├── services/        # Axios API calls
│   │   │   ├── axiosInstance.ts
│   │   │   ├── authService.ts
│   │   │   └── leadsService.ts
│   │   ├── store/           # Zustand global state
│   │   │   ├── authStore.ts
│   │   │   └── themeStore.ts
│   │   ├── types/           # TypeScript interfaces
│   │   │   └── index.ts
│   │   ├── schemas/         # Zod validation schemas
│   │   │   └── index.ts
│   │   └── utils/           # Helper functions
│   │       └── index.ts
│   ├── tailwind.config.js
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── Dockerfile
│   └── nginx.conf
│
├── server/                  # Express + TypeScript backend
│   ├── src/
│   │   ├── controllers/     # Route handlers
│   │   │   ├── auth.controller.ts
│   │   │   └── leads.controller.ts
│   │   ├── middleware/      # Express middleware
│   │   │   ├── auth.middleware.ts
│   │   │   └── error.middleware.ts
│   │   ├── models/          # Mongoose models
│   │   │   ├── User.ts
│   │   │   └── Lead.ts
│   │   ├── routes/          # Express routes
│   │   │   ├── auth.routes.ts
│   │   │   └── leads.routes.ts
│   │   ├── types/           # Shared TS types
│   │   │   ├── index.ts
│   │   │   └── express.d.ts
│   │   ├── utils/           # Helpers
│   │   │   ├── AppError.ts
│   │   │   ├── jwt.ts
│   │   │   └── bcrypt.ts
│   │   ├── validators/      # Zod request schemas
│   │   │   ├── auth.validator.ts
│   │   │   └── lead.validator.ts
│   │   ├── app.ts
│   │   └── server.ts
│   ├── tsconfig.json
│   ├── package.json
│   └── Dockerfile
│
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## 🔐 Default Admin Credentials

| Field | Value |
|-------|-------|
| Email | `admin@smartleads.com` |
| Password | `Admin@1234` |

The admin is seeded automatically on server startup.

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Headers
```
Authorization: Bearer <jwt_token>
```

---

### Auth Endpoints

#### POST `/auth/register`
Register a new user (role defaults to `sales`).

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123"
}
```

**Response 201:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "_id": "6745...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "sales",
      "createdAt": "2024-11-26T...",
      "updatedAt": "2024-11-26T..."
    }
  }
}
```

#### POST `/auth/login`
Login and receive JWT token.

**Request:**
```json
{
  "email": "admin@smartleads.com",
  "password": "Admin@1234"
}
```

**Response 200:**
```json
{
  "success": true,
  "data": { "token": "...", "user": { ... } }
}
```

---

### Leads Endpoints (all require `Authorization: Bearer <token>`)

#### GET `/leads`
List leads with filtering, searching, sorting, and pagination.

**Query Parameters:**
| Param | Type | Description | Default |
|-------|------|-------------|---------|
| `status` | string | Filter by status: `New`, `Contacted`, `Qualified`, `Lost` | — |
| `source` | string | Filter by source: `Website`, `Instagram`, `Referral` | — |
| `search` | string | Case-insensitive search on name OR email | — |
| `sort` | string | `latest` or `oldest` | `latest` |
| `page` | number | Page number | `1` |
| `limit` | number | Results per page (max 100) | `10` |

**Response 200:**
```json
{
  "success": true,
  "data": {
    "leads": [ { "_id": "...", "name": "Rahul", "email": "...", "status": "New", "source": "Website", "createdBy": {...}, "createdAt": "..." } ],
    "pagination": { "total": 45, "page": 1, "limit": 10, "totalPages": 5 }
  }
}
```

#### POST `/leads`
Create a new lead. The `createdBy` is set from the JWT token.

**Request:**
```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "status": "New",
  "source": "Website"
}
```

**Response 201:** `{ "success": true, "data": { ...lead } }`

#### GET `/leads/stats`
Get dashboard statistics (respects RBAC - sales users only see their own).

**Response 200:**
```json
{
  "success": true,
  "data": {
    "total": 50,
    "byStatus": { "New": 15, "Contacted": 20, "Qualified": 10, "Lost": 5 },
    "bySource": { "Website": 25, "Instagram": 15, "Referral": 10 }
  }
}
```

#### GET `/leads/export`
Export ALL filtered leads without pagination (same query params as GET /leads except page/limit).

**Response 200:** `{ "success": true, "data": [ ...leads ] }`

#### GET `/leads/:id`
Get single lead detail.

**Response 200:** `{ "success": true, "data": { ...lead } }`

#### PUT `/leads/:id`
Update a lead. Sales users can only update their own leads.

**Request:** (all fields optional)
```json
{
  "status": "Qualified",
  "source": "Referral"
}
```

**Response 200:** `{ "success": true, "data": { ...updatedLead } }`

#### DELETE `/leads/:id` 🔒 Admin only
Delete a lead permanently.

**Response 200:** `{ "success": true, "data": { "message": "Lead deleted successfully." } }`

---

### Error Response Format
```json
{
  "success": false,
  "message": "Descriptive error message",
  "errors": [
    { "field": "email", "message": "Invalid email address" }
  ]
}
```

---

## 🔒 Role-Based Access Control

| Action | Admin | Sales |
|--------|-------|-------|
| View all leads | ✅ | ❌ (own only) |
| View own leads | ✅ | ✅ |
| Create leads | ✅ | ✅ |
| Update any lead | ✅ | ❌ (own only) |
| Update own lead | ✅ | ✅ |
| Delete leads | ✅ | ❌ |
| View stats (all) | ✅ | ❌ (own stats) |

---

## 🌙 Dark Mode

Dark mode is automatically enabled based on system preference (`prefers-color-scheme`). It can be toggled manually via the Navbar icon and preference is persisted to localStorage.

---

## 🔧 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/smart-leads` |
| `JWT_SECRET` | JWT signing secret (**change in production**) | — |
| `JWT_EXPIRES_IN` | JWT expiry | `7d` |
| `BCRYPT_SALT_ROUNDS` | bcrypt salt rounds | `12` |
| `NODE_ENV` | Environment | `development` |
| `CLIENT_URL` | CORS allowed origin | `http://localhost:3000` |
| `VITE_API_BASE_URL` | Frontend API base URL | `/api` |

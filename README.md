# Auth App - Full-Stack Task Management Application

## What is this?

This is my internship assignment — a full-stack task management app with JWT auth and role-based access.
I used Next.js + Express + MongoDB because that's the stack I've been working with for the past year.
Took me around 2.5 days to get it all working properly (the refresh token cookie part was annoying).

Built and tested on macOS, should work fine on Linux. Windows users might need to tweak the MongoDB path.

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (Access + Refresh Token pattern)
- **Validation**: express-validator
- **Documentation**: Swagger (swagger-jsdoc + swagger-ui-express)
- **Security**: helmet, cors, bcryptjs, express-rate-limit
- **Logging**: morgan

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Forms**: react-hook-form with Zod validation
- **HTTP Client**: Axios with interceptors

## Project Structure

```
Auth App/
├── server/                      # Backend application
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.ts           # MongoDB connection
│   │   │   └── swagger.ts      # Swagger configuration
│   │   ├── middleware/
│   │   │   ├── auth.middleware.ts       # JWT verification
│   │   │   ├── role.middleware.ts       # RBAC guard
│   │   │   ├── validate.middleware.ts   # Request validation
│   │   │   └── error.middleware.ts      # Global error handling
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   │   ├── auth.controller.ts
│   │   │   │   ├── auth.service.ts
│   │   │   │   ├── auth.routes.ts
│   │   │   │   └── auth.validation.ts
│   │   │   ├── users/
│   │   │   │   ├── user.model.ts
│   │   │   │   ├── user.controller.ts
│   │   │   │   ├── user.service.ts
│   │   │   │   └── user.routes.ts
│   │   │   └── tasks/
│   │   │       ├── task.model.ts
│   │   │       ├── task.controller.ts
│   │   │       ├── task.service.ts
│   │   │       ├── task.routes.ts
│   │   │       └── task.validation.ts
│   │   ├── utils/
│   │   │   ├── response.util.ts    # Standard API responses
│   │   │   ├── logger.ts           # Logging utilities
│   │   │   └── token.util.ts       # JWT helpers
│   │   ├── app.ts                  # Express app setup
│   │   └── server.ts               # Server entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── .env
│
├── client/                      # Frontend application
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx
│   │   │   └── register/page.tsx
│   │   ├── dashboard/
│   │   │   ├── page.tsx
│   │   │   └── tasks/page.tsx
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── TaskCard.tsx
│   │   ├── TaskModal.tsx
│   │   └── Toast.tsx
│   ├── lib/
│   │   ├── api.ts              # Axios instance with interceptors
│   │   └── auth.ts             # Auth state management
│   ├── middleware.ts           # Route protection
│   ├── tailwind.config.ts
│   ├── next.config.js
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.local
│
└── README.md
```

## Features

### Authentication
- User registration with email and password
- Secure login with JWT tokens
- Access token (15 minutes) and refresh token (7 days) pattern
- Automatic token refresh on expiry
- Secure httpOnly cookies for refresh tokens
- Password hashing with bcrypt (salt rounds: 12)
- Role-based access control (User/Admin)

### Task Management
- Create, read, update, and delete tasks
- Task properties: title, description, status, priority
- Status options: todo, in-progress, done
- Priority levels: low, medium, high
- Filter tasks by status
- Task statistics dashboard
- Owner-based access control

### Security
- JWT-based authentication
- RBAC for admin-only routes
- Rate limiting (100 requests per 15 minutes)
- Helmet.js for HTTP headers security
- CORS configuration
- Input validation on all endpoints
- MongoDB injection protection
- XSS protection

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/interndb
JWT_SECRET=your_jwt_secret_change_this_in_production
JWT_REFRESH_SECRET=your_refresh_secret_change_this_in_production
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
```

4. Start the development server:
```bash
npm run dev
```

The backend server will start on `http://localhost:5000`
API documentation available at `http://localhost:5000/api/v1/docs`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `client/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

4. Start the development server:
```bash
npm run dev
```

The frontend will start on `http://localhost:3000`

### Running Both Servers

You can run both servers simultaneously by opening two terminal windows:

Terminal 1 (Backend):
```bash
cd server
npm run dev
```

Terminal 2 (Frontend):
```bash
cd client
npm run dev
```

## API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/v1/auth/register` | Register a new user | No |
| POST | `/api/v1/auth/login` | Login user | No |
| POST | `/api/v1/auth/refresh` | Refresh access token | No (cookie) |
| POST | `/api/v1/auth/logout` | Logout user | Yes |

### Users (Admin Only)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/v1/users` | Get all users | Yes (Admin) |
| GET | `/api/v1/users/:id` | Get user by ID | Yes (Admin) |
| DELETE | `/api/v1/users/:id` | Delete user | Yes (Admin) |

### Tasks

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/v1/tasks` | Create a new task | Yes |
| GET | `/api/v1/tasks` | Get all user's tasks | Yes |
| GET | `/api/v1/tasks/stats` | Get task statistics | Yes |
| GET | `/api/v1/tasks/:id` | Get task by ID | Yes |
| PUT | `/api/v1/tasks/:id` | Update task | Yes |
| DELETE | `/api/v1/tasks/:id` | Delete task | Yes |

### Request/Response Examples

#### Register User
```json
POST /api/v1/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}

Response:
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "accessToken": "..."
  }
}
```

#### Create Task
```json
POST /api/v1/tasks
Authorization: Bearer {accessToken}
{
  "title": "Complete project",
  "description": "Finish the authentication app",
  "status": "in-progress",
  "priority": "high"
}

Response:
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "task": {
      "_id": "...",
      "title": "Complete project",
      "description": "Finish the authentication app",
      "status": "in-progress",
      "priority": "high",
      "owner": "...",
      "createdAt": "...",
      "updatedAt": "..."
    }
  }
}
```

## Design System

### Color Palette
- **Background**: freeze-purple (#e5eaf5)
- **Primary**: purple-pain (#8458B3)
- **Secondary**: ice-cold (#a0d2eb)
- **Accent**: medium-purple (#d0bdf4)
- **Muted**: heavy-purple (#a28089)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Font Weights**: 300, 400, 500, 600, 700

### Components
- **Rounded corners**: rounded-xl (cards), rounded-lg (inputs/buttons)
- **Shadows**: shadow-sm only (minimal)
- **No gradients**: Solid colors only

## Database Schema

### User Model
```typescript
{
  name: string (2-50 chars)
  email: string (unique, validated)
  password: string (hashed with bcrypt, salt: 12)
  role: 'user' | 'admin'
  createdAt: Date
  updatedAt: Date
}
```

### Task Model
```typescript
{
  title: string (max 100 chars)
  description: string (max 500 chars)
  status: 'todo' | 'in-progress' | 'done'
  priority: 'low' | 'medium' | 'high'
  owner: ObjectId (ref: User)
  createdAt: Date
  updatedAt: Date
}
```

## Scalability Considerations

### Microservices Architecture
- **Current**: Monolithic architecture with modular structure
- **Future**: Can be split into separate services (Auth Service, Task Service, User Service)
- **Benefits**: Independent scaling, technology flexibility, fault isolation

### Horizontal Scaling
- **Stateless API**: JWT tokens enable stateless authentication
- **Load Balancing**: Multiple server instances behind a load balancer (NGINX, AWS ALB)
- **Session Management**: Refresh tokens stored in httpOnly cookies, can be migrated to Redis for distributed sessions

### Database Scaling
- **MongoDB Atlas**: Cloud-hosted MongoDB with automatic scaling
- **Indexing**: Compound indexes on frequently queried fields (owner + status)
- **Sharding**: Horizontal partitioning by user ID for large datasets
- **Read Replicas**: Separate read operations to replica sets

### Caching Strategy
- **Redis**: Cache frequently accessed data (user profiles, task statistics)
- **CDN**: Static assets and frontend resources
- **API Response Caching**: Cache GET endpoints with short TTL

### Performance Optimization
- **Database Connection Pooling**: Reuse connections efficiently
- **Pagination**: Implement cursor-based pagination for large datasets
- **Lazy Loading**: Load data on-demand in frontend
- **Compression**: Gzip/Brotli compression for API responses

### Deployment & Infrastructure
- **Docker**: Containerize both frontend and backend
- **Kubernetes**: Orchestrate containers for automatic scaling
- **CI/CD**: Automated testing and deployment pipelines (GitHub Actions, GitLab CI)
- **Monitoring**: Application monitoring (New Relic, Datadog, Prometheus)
- **Logging**: Centralized logging (ELK Stack, CloudWatch)

### Security Enhancements
- **Environment Variables**: Use secret managers (AWS Secrets Manager, HashiCorp Vault)
- **API Gateway**: Rate limiting, IP whitelisting, API versioning
- **WAF**: Web Application Firewall for DDoS protection
- **HTTPS**: SSL/TLS certificates (Let's Encrypt, AWS Certificate Manager)
- **Backup Strategy**: Automated database backups with point-in-time recovery

### High Availability
- **Multi-Region Deployment**: Deploy across multiple regions for disaster recovery
- **Auto-Scaling**: Automatically scale based on CPU/memory usage
- **Health Checks**: Implement liveness and readiness probes
- **Circuit Breakers**: Prevent cascading failures

## Dev Notes

Spent way too long debugging CORS with credentials — turns out you need withCredentials: true on Axios AND credentials: true on the server. Leaving this note for anyone who hits the same wall.

Admin users can see all tasks; regular users only see their own. Middleware handles this at the service layer.

Swagger docs are auto-generated from JSDoc in the route files — check /api/v1/docs when the server is running.

Refresh tokens are stored in httpOnly cookies (not localStorage) to prevent XSS attacks.

## Development Workflow

### Build for Production

Backend:
```bash
cd server
npm run build
npm start
```

Frontend:
```bash
cd client
npm run build
npm start
```

### Testing
- Backend: Add Jest/Mocha for unit and integration tests
- Frontend: Add React Testing Library and Cypress for E2E tests

### Code Quality
- ESLint for linting
- Prettier for formatting
- Husky for pre-commit hooks
- TypeScript for type safety

## License

MIT

## Author

Built with Next.js 14, Express.js, TypeScript, and MongoDB.

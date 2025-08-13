# Auth App - Production-Ready Authentication System

A full-stack authentication web application built with SvelteKit, Auth.js, PostgreSQL, and Drizzle ORM. Features secure user authentication, role-based access control, and an admin dashboard.

## 🚀 Features

- **Secure Authentication**: Email/password registration and login with bcrypt password hashing
- **Database Sessions**: Persistent sessions stored in PostgreSQL using Auth.js
- **Role-Based Access Control**: Admin and user roles with protected routes
- **Admin Dashboard**: User management, analytics, and administrative controls
- **Profile Management**: Users can update their profile information
- **Responsive Design**: Modern UI built with TailwindCSS
- **Type Safety**: Full TypeScript support with Drizzle ORM

## 🛠️ Tech Stack

- **Frontend**: SvelteKit with Svelte 5
- **Authentication**: Auth.js (NextAuth) with database sessions
- **Styling**: TailwindCSS
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **Password Hashing**: bcryptjs

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn package manager

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd authapp
npm install
```

### 2. Environment Setup

Copy the environment example file and configure your variables:

```bash
cp env.example .env
```

Edit `.env` with your actual values:

```env
DATABASE_URL=postgresql://postgres:abc123@localhost:5432/auth-app
AUTH_SECRET=your-super-secret-auth-key-here-make-it-long-and-random
# Option A: SMTP
# SMTP_HOST=smtp.yourprovider.com
# SMTP_PORT=587
# SMTP_USER=your_smtp_user
# SMTP_PASS=your_smtp_password
# Option B: Gmail App Password
# EMAIL_ID=your.name@gmail.com
# APP_PASSWORD=your-google-app-password
```

### 3. Run PostgreSQL with Docker (Dev)

Ensure Docker Desktop is installed and using Linux containers (default with WSL2 on Windows). From the project root:

```bash
docker-compose up -d
```

This starts a PostgreSQL 15 container listening on `localhost:5432` with a persistent named volume.

### 4. Database Setup

Create a PostgreSQL database and run the migrations:

```bash
npm run db:push
```

You can also open Drizzle Studio if needed:

```bash
npm run db:studio
```

### 5. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 6. Stop Docker services

When you're done developing:

```bash
docker-compose down
```

This stops and removes the container but keeps the database data in the named volume.

## 📁 Project Structure

```
src/
├── lib/
│   ├── server/
│   │   ├── auth.ts          # Auth.js configuration
│   │   └── db/
│   │       ├── index.ts     # Database connection
│   │       └── schema.ts    # Database schema
├── routes/
│   ├── +layout.svelte       # Root layout with navigation
│   ├── +page.svelte         # Home page
│   ├── login/               # Login page and actions
│   ├── register/            # Registration page and actions
│   ├── dashboard/           # User dashboard
│   ├── profile/             # Profile management
│   └── admin/               # Admin dashboard
└── app.d.ts                 # TypeScript declarations
```

## 🔐 Authentication Flow

1. **Registration**: Users can create accounts with email/password
2. **Login**: Secure authentication using Auth.js credentials provider
3. **Session Management**: Database-stored sessions with automatic expiration
4. **Protected Routes**: Middleware redirects unauthenticated users
5. **Role-Based Access**: Admin routes restricted to admin users only

## 👥 User Roles

- **User**: Can access dashboard and profile management
- **Admin**: Full access including admin dashboard and user management

## 🎨 Admin Dashboard Features

- **User Analytics**: Total users, active users, admin count
- **User Management**: View all registered users
- **Role Management**: Toggle user roles (admin/user)
- **Status Management**: Activate/deactivate user accounts
- **Security**: Admins cannot modify their own role or deactivate themselves

## 🔧 API Endpoints

- `POST /register` - User registration
- `POST /login` - User authentication
- `POST /profile` - Profile updates
- `POST /admin?/toggleRole` - Toggle user role (admin only)
- `POST /admin?/toggleStatus` - Toggle user status (admin only)

## 🛡️ Security Features

- Password hashing with bcrypt (12 rounds)
- CSRF protection with SvelteKit forms
- Input validation and sanitization
- Protected routes with authentication middleware
- Role-based access control
- Secure session management
- Email verification with signed tokens (24h expiry) and resend route

## 🚀 Deployment

### Environment Variables

Ensure these are set in production:

```env
DATABASE_URL=postgresql://user:password@host:port/database
AUTH_SECRET=your-production-secret-key
AUTH_URL=https://yourdomain.com
PUBLIC_BASE_URL=https://yourdomain.com
SMTP_HOST=smtp.yourprovider.com
SMTP_PORT=587
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_password
MAIL_FROM="Auth App <no-reply@yourdomain.com>"
# Or Gmail App Password alternative
# EMAIL_ID=your.name@gmail.com
# APP_PASSWORD=your-google-app-password
```

### Build and Deploy

```bash
npm run build
npm run preview
```

## 🧪 Testing

Run the test suite:

```bash
npm run test
```

## 📝 Database Schema

### Users Table
- `id`: Primary key (serial)
- `email`: Unique email address
- `password`: Hashed password
- `name`: Full name
- `role`: User role (user/admin)
- `createdAt`: Account creation timestamp
- `updatedAt`: Last update timestamp
- `isActive`: Account status

### Sessions Table
- `id`: Session identifier
- `userId`: Foreign key to users table
- `expiresAt`: Session expiration timestamp

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please open an issue in the repository.

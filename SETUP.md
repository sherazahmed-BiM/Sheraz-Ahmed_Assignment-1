# Auth App Setup Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set up Environment Variables**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` with your database credentials:
   ```env
   DATABASE_URL=postgresql://username:password@localhost:5432/auth_app
   AUTH_SECRET=your-super-secret-auth-key-here-make-it-long-and-random
   ```

3. **Set up Database**
   - Create a PostgreSQL database named `auth_app`
   - Run the database migrations:
   ```bash
   npm run db:push
   ```

4. **Seed the Database (Optional)**
   ```bash
   npm run db:seed
   ```
   This creates an admin user:
   - Email: admin@example.com
   - Password: admin123

5. **Start Development Server**
   ```bash
   npm run dev
   ```

## Features Implemented

✅ **Authentication System**
- User registration with email/password
- Secure login with bcrypt password hashing
- Session management with cookies
- Protected routes

✅ **Role-Based Access Control**
- User and Admin roles
- Admin-only dashboard
- Role-based route protection

✅ **Admin Dashboard**
- User management (view all users)
- User analytics (total users, active users, admin count)
- Toggle user roles (admin/user)
- Activate/deactivate user accounts

✅ **Profile Management**
- Update user profile information
- Change password with current password verification
- Email uniqueness validation

✅ **Security Features**
- Password hashing with bcrypt (12 rounds)
- Input validation and sanitization
- CSRF protection with SvelteKit forms
- Secure session cookies
- Role-based access control

✅ **Database Schema**
- Users table with all required fields
- Sessions table for Auth.js compatibility
- Accounts table for OAuth providers (future use)
- Proper relationships and constraints

## Tech Stack

- **Frontend**: SvelteKit with Svelte 5
- **Styling**: TailwindCSS
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **Authentication**: Custom session management
- **Password Hashing**: bcryptjs

## Project Structure

```
src/
├── lib/
│   ├── server/
│   │   ├── db/
│   │   │   ├── index.ts     # Database connection
│   │   │   └── schema.ts    # Database schema
│   │   ├── session.ts       # Session management
│   │   └── seed.ts          # Database seeding
├── routes/
│   ├── +layout.svelte       # Root layout with navigation
│   ├── +page.svelte         # Home page
│   ├── login/               # Login page and actions
│   ├── register/            # Registration page and actions
│   ├── dashboard/           # User dashboard
│   ├── profile/             # Profile management
│   ├── admin/               # Admin dashboard
│   └── logout/              # Logout endpoint
└── hooks.server.ts          # Authentication middleware
```

## API Endpoints

- `POST /register` - User registration
- `POST /login` - User authentication
- `POST /profile` - Profile updates
- `POST /logout` - User logout
- `POST /admin?/toggleRole` - Toggle user role (admin only)
- `POST /admin?/toggleStatus` - Toggle user status (admin only)

## Testing the Application

1. **Register a new user** at `/register`
2. **Login** with your credentials at `/login`
3. **Access the dashboard** at `/dashboard`
4. **Update your profile** at `/profile`
5. **Use admin account** (admin@example.com / admin123) to access `/admin`

## Production Deployment

1. Set proper environment variables
2. Use a production PostgreSQL database
3. Set `secure: true` for cookies in production
4. Use a strong AUTH_SECRET
5. Configure proper CORS settings

## Security Notes

- Passwords are hashed with bcrypt (12 rounds)
- Sessions are stored in secure HTTP-only cookies
- All inputs are validated server-side
- Role-based access control is enforced
- CSRF protection is enabled

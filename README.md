# LearnHub - MERN Stack Learning Management System

A full-stack LMS built with MongoDB, Express.js, React (Vite) and Node.js as part of a take-home assignment for a Software Developer role.

## Features

**User Management**
- Register / Login with JWT authentication
- Role-based access (Admin / Student)
- Profile management
- Admin can view, search, delete users and change roles

**Course Management**
- Browse and filter courses by category
- Search courses by title, description, instructor
- Admin can create, edit and delete courses
- Students can view course details and enroll

**Payment System**
- Mock payment mode (works without Razorpay keys)
- Razorpay integration (when keys are configured)
- Coupon/discount support
- Payment history for students
- Revenue tracking for admin

**Coupon Management**
- Admin can create, edit, delete coupons
- Students can apply coupons at checkout
- Validation for expiry and active status

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React.js (Vite), Tailwind CSS |
| State Management | React Context API |
| HTTP Client | Axios |
| Routing | React Router DOM v6 |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| Payments | Razorpay + Mock mode |

## Folder Structure

```
Ecera_assignment/
├── server/                  # backend api
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── courseController.js
│   │   ├── couponController.js
│   │   ├── paymentController.js
│   │   └── dashboardController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Course.js
│   │   ├── Enrollment.js
│   │   ├── Payment.js
│   │   └── Coupon.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── courseRoutes.js
│   │   ├── couponRoutes.js
│   │   ├── paymentRoutes.js
│   │   └── dashboardRoutes.js
│   ├── index.js
│   ├── seed.js
│   ├── .env
│   └── package.json
│
└── web/                     # frontend react app
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Sidebar.jsx
    │   │   ├── DashboardLayout.jsx
    │   │   ├── CourseCard.jsx
    │   │   ├── StatCard.jsx
    │   │   ├── Toast.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── hooks/
    │   │   └── useToast.js
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Courses.jsx
    │   │   ├── CourseDetails.jsx
    │   │   ├── student/
    │   │   │   ├── StudentDashboard.jsx
    │   │   │   ├── MyCourses.jsx
    │   │   │   ├── PaymentHistory.jsx
    │   │   │   └── Profile.jsx
    │   │   └── admin/
    │   │       ├── AdminDashboard.jsx
    │   │       ├── ManageUsers.jsx
    │   │       ├── ManageCourses.jsx
    │   │       ├── ManageCoupons.jsx
    │   │       └── ManagePayments.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    └── package.json
```

## Setup Instructions

### 1. Clone / Download the project

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file (already included, update if needed):
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
RAZORPAY_KEY_ID=your_key (optional)
RAZORPAY_KEY_SECRET=your_secret (optional)
NODE_ENV=development
```

Seed the database:
```bash
npm run seed
```

Start the server:
```bash
npm run dev
```

Server runs at: `http://localhost:5001`

### 3. Setup Frontend

```bash
cd web
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

## Sample Login Credentials

| Role | Email | Password |
|---|---|---|
| Admin | admin@example.com | Admin@123 |
| Student | student@example.com | Student@123 |

Sample users (user1@example.com to user10@example.com) password: `User@123`

## API Endpoints

### Auth
```
POST /api/auth/register
POST /api/auth/login
```

### Users
```
GET    /api/users           (admin)
GET    /api/users/me        (protected)
GET    /api/users/:id       (protected)
PUT    /api/users/:id       (protected)
DELETE /api/users/:id       (admin)
```

### Courses
```
GET    /api/courses
GET    /api/courses/:id
POST   /api/courses         (admin)
PUT    /api/courses/:id     (admin)
DELETE /api/courses/:id     (admin)
```

### Coupons
```
GET    /api/coupons         (admin)
POST   /api/coupons         (admin)
PUT    /api/coupons/:id     (admin)
DELETE /api/coupons/:id     (admin)
POST   /api/coupons/validate (protected)
```

### Payments
```
POST /api/payments/create-order  (protected)
POST /api/payments/verify        (protected)
GET  /api/payments/history       (protected)
GET  /api/payments               (admin)
```

### Dashboard
```
GET /api/dashboard/admin-stats   (admin)
GET /api/dashboard/student-stats (protected)
```

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Server port (default 5000) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for JWT signing |
| `JWT_EXPIRE` | Token expiry (e.g. 7d) |
| `RAZORPAY_KEY_ID` | Razorpay key id (optional) |
| `RAZORPAY_KEY_SECRET` | Razorpay key secret (optional) |
| `NODE_ENV` | Environment (development/production) |

## Notes

- Mock payment mode is active by default. It automatically marks payment as success without needing Razorpay credentials.
- To use real Razorpay payments, add your `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` to `.env` and select "razorpay" as the payment method.
- Course thumbnails use Unsplash URLs by default.

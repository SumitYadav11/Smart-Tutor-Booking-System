<<<<<<< HEAD
# Smart Tutor Booking & Learning Platform

A modern, responsive full-stack web application that allows students to find tutors, book learning sessions, and provide feedback. Built with React, Node.js, Express, and MongoDB.

![Smart Tutor Platform](https://img.shields.io/badge/Status-Active-success) ![License](https://img.shields.io/badge/License-MIT-blue)

---

## 📋 Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Prerequisites](#prerequisites)
5. [Installation & Setup](#installation--setup)
6. [Running the Application](#running-the-application)
7. [API Routes](#api-routes)
8. [Demo Credentials](#demo-credentials)
9. [Features Walkthrough](#features-walkthrough)
10. [Database Schema](#database-schema)
11. [Troubleshooting](#troubleshooting)

---

## ✨ Features

### Frontend Features
- **Responsive Design** - Optimized for mobile, tablet, and desktop
- **Modern UI** - Built with React and styled with Tailwind CSS
- **Navigation** - Complete navbar with logo, menu, and user authentication
- **Homepage** - Hero section, features showcase, and tutor highlights
- **Tutor Listing** - Search and filter tutors by name and subject
- **Session Booking** - Easy booking form with date, time, and duration selection
- **Student Dashboard** - View upcoming and completed sessions
- **Feedback System** - Rate tutors and leave comments
- **Authentication** - Secure login and registration system

### Backend Features
- **RESTful APIs** - Complete CRUD operations for all resources
- **JWT Authentication** - Secure token-based authentication
- **User Management** - Registration, login, and profile management
- **Tutor Management** - Browse and manage tutor profiles
- **Booking System** - Schedule and manage sessions
- **Feedback System** - Submit and track feedback
- **Error Handling** - Comprehensive error management
- **Database** - MongoDB with Mongoose ODM

---

## 🛠 Tech Stack

### Frontend
- **React.js** 18.2.0 - UI library
- **React Router** 6.8.0 - Navigation
- **Tailwind CSS** 3.2.4 - Styling
- **Axios** 1.3.2 - HTTP client
- **React Icons** 4.7.1 - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js** 4.18.2 - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** 7.0.3 - ODM for MongoDB
- **JWT** 9.0.0 - Authentication
- **bcryptjs** 2.4.3 - Password hashing

---

## 📁 Project Structure

```
Smart-Tutor-Platform/
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── TutorCard.js
│   │   ├── pages/
│   │   │   ├── HomePage.js
│   │   │   ├── TutorsPage.js
│   │   │   ├── BookingPage.js
│   │   │   ├── FeedbackPage.js
│   │   │   ├── DashboardPage.js
│   │   │   ├── LoginPage.js
│   │   │   └── RegisterPage.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── .gitignore
│
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Tutor.js
│   │   ├── Booking.js
│   │   └── Feedback.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── tutorController.js
│   │   ├── bookingController.js
│   │   └── feedbackController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── tutorRoutes.js
│   │   ├── bookingRoutes.js
│   │   └── feedbackRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── .gitignore
│
└── README.md
```

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14.0.0 or higher) - [Download](https://nodejs.org/)
- **npm** (v6.0.0 or higher) - Comes with Node.js
- **MongoDB** (v4.0 or higher) - [Download](https://www.mongodb.com/try/download/community)
  - Or use MongoDB Atlas (cloud version) - [Create Account](https://www.mongodb.com/cloud/atlas)
- **Git** (optional) - [Download](https://git-scm.com/)

### Verify Installation
```bash
node --version        # Should show v14.0.0 or higher
npm --version         # Should show v6.0.0 or higher
mongod --version      # Should show version if MongoDB is installed locally
```

---

## 🚀 Installation & Setup

### Step 1: Download/Clone the Project

```bash
# Navigate to your project directory
cd "d:\sumit seminar\website\Smart-Tutor-Platform"
```

### Step 2: Setup MongoDB

#### Option A: Local MongoDB Installation
```bash
# Start MongoDB Service (Windows)
mongod

# Start MongoDB Service (macOS)
brew services start mongodb-community

# Start MongoDB Service (Linux)
sudo systemctl start mongod
```

#### Option B: MongoDB Atlas (Cloud)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a cluster
4. Get your connection string
5. Update `.env` file in backend with your connection string

### Step 3: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (already created, but verify)
# The .env file should contain:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/smart-tutor
# JWT_SECRET=your-secret-key-change-this-in-production
# NODE_ENV=development
```

### Step 4: Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install

# Verify all dependencies are installed
npm list
```

---

## ▶️ Running the Application

### Step 1: Start MongoDB (if running locally)

```bash
# Terminal 1 - MongoDB
mongod
```

### Step 2: Start Backend Server

```bash
# Terminal 2 - Backend
cd backend
npm start

# You should see:
# ✅ MongoDB connected
# 🚀 Server running on http://localhost:5000
```

### Step 3: Start Frontend Application

```bash
# Terminal 3 - Frontend
cd frontend
npm start

# Browser will automatically open at http://localhost:3000
```

### Application Ready! 🎉

Your application is now running:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

---

## 🔌 API Routes

### Authentication Routes
```
POST   /api/auth/register          - Register new user
POST   /api/auth/login             - Login user
GET    /api/auth/me                - Get current user (requires token)
```

### Tutor Routes
```
GET    /api/tutors                 - Get all tutors
GET    /api/tutors/:id             - Get single tutor
POST   /api/tutors                 - Create tutor profile (requires token)
PUT    /api/tutors/:id             - Update tutor profile (requires token)
DELETE /api/tutors/:id             - Delete tutor profile (requires token)
```

### Booking Routes
```
POST   /api/bookings                         - Create booking (requires token)
GET    /api/bookings/user/my-bookings       - Get user bookings (requires token)
GET    /api/bookings                        - Get all bookings (requires token)
PUT    /api/bookings/:id                    - Update booking (requires token)
DELETE /api/bookings/:id                    - Cancel booking (requires token)
```

### Feedback Routes
```
POST   /api/feedback                        - Create feedback (requires token)
GET    /api/feedback/tutor/:tutorId         - Get tutor feedback
GET    /api/feedback/user/my-feedback       - Get user feedback (requires token)
GET    /api/feedback                        - Get all feedback (requires token)
PUT    /api/feedback/:id                    - Update feedback (requires token)
DELETE /api/feedback/:id                    - Delete feedback (requires token)
```

---

## 👤 Demo Credentials

Use these credentials to test the application:

```
Email:    student@example.com
Password: password123
```

Or use the **"Use Demo Account"** button on the login page to auto-fill credentials.

---

## 🎯 Features Walkthrough

### 1. **Homepage**
- Beautiful hero section with call-to-action buttons
- Feature highlights explaining platform benefits
- Featured tutors showcase
- Statistics showing platform usage
- Responsive navigation

### 2. **Tutor Listing Page**
- Search tutors by name
- Filter by subject
- View tutor details (experience, rating, hourly rate)
- "Book Session" button for each tutor

### 3. **Booking Session**
- Select session date (future dates only)
- Choose session time
- Enter subject details
- Select duration (1, 1.5, 2, or 3 hours)
- Add optional notes
- See estimated cost
- Confirm or cancel booking

### 4. **Student Dashboard**
- View upcoming sessions
- See completed sessions
- Access feedback history
- Statistics cards (sessions, hours, feedback count)
- Quick links to book new sessions
- One-click feedback submission for completed sessions

### 5. **Feedback System**
- Star rating system (1-5 stars)
- Comment section for detailed feedback
- Attendance tracking
- Recommendation option
- Automatic tutor rating calculation

### 6. **Authentication**
- Secure registration with validation
- Login with email and password
- Protected routes (only logged-in users can book)
- Persistent login (token stored in localStorage)

---

## 💾 Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (enum: ['student', 'tutor', 'admin']),
  createdAt: Date
}
```

### Tutors Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  subject: String,
  experience: Number,
  hourlyRate: Number,
  bio: String,
  rating: Number,
  reviews: Number,
  avatar: String,
  isAvailable: Boolean,
  createdAt: Date
}
```

### Bookings Collection
```javascript
{
  _id: ObjectId,
  studentId: ObjectId (ref: User),
  tutorId: ObjectId (ref: Tutor),
  date: Date,
  time: String,
  subject: String,
  duration: Number,
  notes: String,
  status: String (enum: ['scheduled', 'completed', 'cancelled']),
  amount: Number,
  createdAt: Date
}
```

### Feedback Collection
```javascript
{
  _id: ObjectId,
  bookingId: ObjectId (ref: Booking),
  studentId: ObjectId (ref: User),
  tutorId: ObjectId (ref: Tutor),
  rating: Number (1-5),
  comments: String,
  attendance: Boolean,
  wouldRecommend: Boolean,
  createdAt: Date
}
```

---

## 🐛 Troubleshooting

### MongoDB Connection Error
**Problem**: `Error: connect ECONNREFUSED 127.0.0.1:27017`

**Solution**:
```bash
# Make sure MongoDB is running
mongod

# Or if using MongoDB Atlas, update .env with correct URI:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smart-tutor
```

### Port Already in Use
**Problem**: `Error: listen EADDRINUSE: address already in use :::5000`

**Solution**:
```bash
# Find and kill process using port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change port in .env
PORT=5001
```

### Dependencies Installation Error
**Problem**: `npm ERR! code ERESOLVE`

**Solution**:
```bash
# Clear npm cache and try again
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### CORS Error
**Problem**: Browser blocking API requests

**Solution**: Backend already has CORS enabled. Check if backend is running on port 5000.

### Frontend Can't Connect to Backend
**Problem**: `Network Error` or `Failed to fetch`

**Solution**:
1. Verify backend is running: http://localhost:5000/api/health
2. Check backend port in API calls (should be 5000)
3. Make sure both are on localhost

### Blank Dashboard
**Problem**: No sessions or feedback showing

**Solution**: This is normal for new accounts. Create a booking to see data in dashboard.

---

## 📝 Sample API Requests

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@example.com",
    "password": "password123"
  }'
```

### Get All Tutors
```bash
curl http://localhost:5000/api/tutors
```

### Create Booking
```bash
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "tutorId": "...",
    "date": "2024-03-30",
    "time": "10:00",
    "subject": "Mathematics",
    "duration": 1,
    "notes": "Focus on algebra"
  }'
```

---

## 🎓 Learning Points

This project demonstrates:
- React component architecture
- React Router for navigation
- State management with hooks
- Tailwind CSS for responsive design
- Express.js REST API design
- MongoDB data modeling
- JWT authentication
- Password hashing with bcryptjs
- RESTful API best practices
- Error handling
- CORS configuration
- Environment variables

---

## 📄 License

This project is licensed under the MIT License.

---

## 👥 Support

For issues or questions, please create an issue in the repository or contact the development team.

---

## 🎉 Next Steps

1. ✅ Install dependencies
2. ✅ Start MongoDB
3. ✅ Run backend server
4. ✅ Run frontend application
5. ✅ Login with demo credentials
6. ✅ Explore the platform
7. ✅ Book a session
8. ✅ Leave feedback

**Happy Learning! 📚✨**
=======
# Smart-Tutor-Booking-System
>>>>>>> 4e0e5543d0aa67be19f61fbebe476cca15748b10

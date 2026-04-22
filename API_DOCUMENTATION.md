# 📡 API Documentation - Smart Tutor Platform

## Base URL
```
http://localhost:5000/api
```

## Authentication
Most endpoints require JWT token in header:
```
Authorization: Bearer <your_jwt_token>
```

---

## 🔐 Authentication Endpoints

### Register User
```
POST /auth/register
Content-Type: application/json

Request Body:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response (201):
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student"
  }
}
```

### Login
```
POST /auth/login
Content-Type: application/json

Request Body:
{
  "email": "student@example.com",
  "password": "password123"
}

Response (200):
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Student Name",
    "email": "student@example.com",
    "role": "student"
  }
}

Error (401):
{
  "message": "Invalid credentials"
}
```

### Get Current User
```
GET /auth/me
Authorization: Bearer <token>

Response (200):
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Student Name",
  "email": "student@example.com",
  "role": "student",
  "createdAt": "2024-03-20T10:30:00.000Z"
}
```

---

## 👨‍🏫 Tutor Endpoints

### Get All Tutors
```
GET /tutors

Response (200):
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "userId": { "name": "Sarah Johnson", "email": "sarah@example.com" },
    "subject": "Mathematics",
    "experience": 8,
    "hourlyRate": 45,
    "bio": "Expert in algebra and calculus",
    "rating": 4.9,
    "reviews": 145,
    "avatar": "👨‍🏫",
    "isAvailable": true,
    "createdAt": "2024-01-15T10:30:00.000Z"
  },
  ...
]
```

### Get Single Tutor
```
GET /tutors/:id

Response (200):
{
  "_id": "507f1f77bcf86cd799439012",
  "userId": { "name": "Sarah Johnson", "email": "sarah@example.com" },
  "subject": "Mathematics",
  "experience": 8,
  "hourlyRate": 45,
  "rating": 4.9,
  "reviews": 145,
  ...
}
```

### Create Tutor Profile
```
POST /tutors
Authorization: Bearer <token>
Content-Type: application/json

Request Body:
{
  "subject": "Physics",
  "experience": 6,
  "hourlyRate": 50,
  "bio": "Expert physics tutor",
  "avatar": "👩‍🏫"
}

Response (201):
{
  "_id": "507f1f77bcf86cd799439013",
  "userId": "507f1f77bcf86cd799439011",
  "subject": "Physics",
  "experience": 6,
  "hourlyRate": 50,
  ...
}
```

### Update Tutor Profile
```
PUT /tutors/:id
Authorization: Bearer <token>
Content-Type: application/json

Request Body:
{
  "hourlyRate": 55,
  "bio": "Updated bio"
}

Response (200):
{
  "_id": "507f1f77bcf86cd799439013",
  "hourlyRate": 55,
  "bio": "Updated bio",
  ...
}
```

### Delete Tutor Profile
```
DELETE /tutors/:id
Authorization: Bearer <token>

Response (200):
{
  "message": "Tutor deleted successfully"
}
```

---

## 📅 Booking Endpoints

### Create Booking
```
POST /bookings
Authorization: Bearer <token>
Content-Type: application/json

Request Body:
{
  "tutorId": "507f1f77bcf86cd799439012",
  "date": "2024-03-30",
  "time": "10:00",
  "subject": "Algebra",
  "duration": 1.5,
  "notes": "Focus on quadratic equations"
}

Response (201):
{
  "message": "Booking created successfully",
  "booking": {
    "_id": "507f1f77bcf86cd799439014",
    "studentId": { "name": "John Doe", "email": "john@example.com" },
    "tutorId": { "subject": "Mathematics", "experience": 8 },
    "date": "2024-03-30T00:00:00.000Z",
    "time": "10:00",
    "subject": "Algebra",
    "duration": 1.5,
    "notes": "Focus on quadratic equations",
    "status": "scheduled",
    "amount": 67.5,
    "createdAt": "2024-03-20T14:30:00.000Z"
  }
}
```

### Get User Bookings
```
GET /bookings/user/my-bookings
Authorization: Bearer <token>

Response (200):
[
  {
    "_id": "507f1f77bcf86cd799439014",
    "tutorId": { "subject": "Mathematics", "experience": 8, "hourlyRate": 45 },
    "date": "2024-03-30T00:00:00.000Z",
    "time": "10:00",
    "subject": "Algebra",
    "duration": 1.5,
    "status": "scheduled",
    "amount": 67.5
  },
  ...
]
```

### Get All Bookings (Admin)
```
GET /bookings
Authorization: Bearer <token>

Response (200):
[ ... all bookings ... ]
```

### Update Booking
```
PUT /bookings/:id
Authorization: Bearer <token>
Content-Type: application/json

Request Body:
{
  "status": "completed"
}

Response (200):
{
  "_id": "507f1f77bcf86cd799439014",
  "status": "completed",
  ...
}
```

### Cancel Booking
```
DELETE /bookings/:id
Authorization: Bearer <token>

Response (200):
{
  "message": "Booking cancelled successfully",
  "booking": {
    "_id": "507f1f77bcf86cd799439014",
    "status": "cancelled",
    ...
  }
}
```

---

## ⭐ Feedback Endpoints

### Create Feedback
```
POST /feedback
Authorization: Bearer <token>
Content-Type: application/json

Request Body:
{
  "bookingId": "507f1f77bcf86cd799439014",
  "rating": 5,
  "comments": "Excellent teaching style!",
  "attendance": true,
  "wouldRecommend": true
}

Response (201):
{
  "message": "Feedback submitted successfully",
  "feedback": {
    "_id": "507f1f77bcf86cd799439015",
    "bookingId": "507f1f77bcf86cd799439014",
    "studentId": { "name": "John Doe" },
    "tutorId": { "subject": "Mathematics" },
    "rating": 5,
    "comments": "Excellent teaching style!",
    "attendance": true,
    "wouldRecommend": true,
    "createdAt": "2024-03-21T15:30:00.000Z"
  }
}
```

### Get Tutor Feedback
```
GET /feedback/tutor/:tutorId

Response (200):
[
  {
    "_id": "507f1f77bcf86cd799439015",
    "studentId": { "name": "John Doe" },
    "rating": 5,
    "comments": "Excellent teaching style!",
    "createdAt": "2024-03-21T15:30:00.000Z"
  },
  ...
]
```

### Get User Feedback
```
GET /feedback/user/my-feedback
Authorization: Bearer <token>

Response (200):
[
  {
    "_id": "507f1f77bcf86cd799439015",
    "tutorId": { "subject": "Mathematics" },
    "rating": 5,
    "comments": "Great session!",
    "createdAt": "2024-03-21T15:30:00.000Z"
  },
  ...
]
```

### Get All Feedback (Admin)
```
GET /feedback
Authorization: Bearer <token>

Response (200):
[ ... all feedback ... ]
```

### Update Feedback
```
PUT /feedback/:id
Authorization: Bearer <token>
Content-Type: application/json

Request Body:
{
  "rating": 4,
  "comments": "Good session"
}

Response (200):
{
  "_id": "507f1f77bcf86cd799439015",
  "rating": 4,
  "comments": "Good session",
  ...
}
```

### Delete Feedback
```
DELETE /feedback/:id
Authorization: Bearer <token>

Response (200):
{
  "message": "Feedback deleted successfully"
}
```

---

## ✅ Health Check

### Check Server Status
```
GET /health

Response (200):
{
  "status": "Server is running"
}
```

---

## 📊 Response Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - No/invalid token |
| 404 | Not Found - Resource not found |
| 500 | Server Error - Internal error |

---

## 🔑 Error Responses

All errors follow this format:
```json
{
  "message": "Error description"
}
```

Example:
```json
{
  "message": "Invalid credentials"
}
```

---

## 🧪 Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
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

### Get Tutors
```bash
curl http://localhost:5000/api/tutors
```

### Create Booking (with token)
```bash
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "tutorId": "507f1f77bcf86cd799439012",
    "date": "2024-03-30",
    "time": "10:00",
    "subject": "Mathematics",
    "duration": 1
  }'
```

---

## 📝 Notes

- Tokens expire after 7 days
- All dates should be in ISO format (YYYY-MM-DD)
- Times should be in HH:MM format
- Ratings must be between 1-5
- Subject is required for bookings and tutors
- Email must be unique across all users

---

**Need help? Check the README.md for more information!**

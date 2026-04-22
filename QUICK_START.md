# 🚀 Quick Start Guide - Smart Tutor Platform

## 5-Minute Quick Setup

### Prerequisites Check
```bash
node --version          # v14+
npm --version           # v6+
mongod --version        # MongoDB installed
```

### 1️⃣ Backend Setup & Start (3 minutes)
```bash
# Terminal 1
cd backend
npm install
npm start

# Wait for: "✅ MongoDB connected" and "🚀 Server running on http://localhost:5000"
```

### 2️⃣ Frontend Setup & Start (2 minutes)
```bash
# Terminal 2
cd frontend
npm install
npm start

# Browser opens at http://localhost:3000
```

---

## 🔐 Login to Application (Browse Page)

Use demo credentials:
```
Email:    student@example.com
Password: password123
```

Or click **"Use Demo Account"** button to auto-fill.

---

## 📱 Testing the Platform

### 1. Home Page
- Visit `http://localhost:3000`
- See hero section, features, and tutor highlights
- Click "Find a Tutor"

### 2. Browse Tutors
- View all available tutors
- Search by name: "Sarah"
- Filter by subject: "Mathematics"
- Click "Book" on any tutor

### 3. Book a Session
- Select date: Pick future date
- Select time: 10:00 AM
- Subject: "Algebra"
- Duration: 1.5 hours
- Add notes if desired
- Click "Confirm Booking"

### 4. View Dashboard
- Click "Dashboard" in navbar
- See upcoming sessions
- See completed sessions
- View stats (total hours, sessions count)

### 5. Leave Feedback
- On dashboard, click "Give Feedback" on completed session
- Rate with stars (⭐)
- Add comments
- Submit feedback

---

## 🔧 Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| MongoDB connection error | Run `mongod` in separate terminal |
| Port 5000 already in use | Change PORT in `.env` file or kill port: `taskkill /PID <PID> /F` |
| Dependencies not installing | Run `npm cache clean --force` then `npm install` |
| API 404 errors | Verify backend running on http://localhost:5000/api/health |
| Login fails | Use demo credentials: `student@example.com` / `password123` |

---

## 📂 Project Files Location

```
Smart-Tutor-Platform/
├── frontend/          ← React app (port 3000)
├── backend/           ← Node API (port 5000)
└── README.md          ← Detailed documentation
```

---

## 🎯 Next Actions

1. **Run both servers** (backend + frontend)
2. **Login** with demo credentials
3. **Browse tutors** and book a session
4. **Leave feedback** on completed sessions
5. **Check dashboard** for all your activities

---

## 💡 Pro Tips

- ✨ All tutors have demo ratings and reviews
- 📅 Dashboard shows upcoming + completed sessions
- ⭐ Feedback ratings automatically update tutor rating
- 🔒 Login token saved in localStorage (7-day expiry)
- 📱 Fully responsive - works on mobile too!

---

**Everything ready? Start the servers and enjoy! 🎉**

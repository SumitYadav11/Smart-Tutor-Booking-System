# 🎯 Step-by-Step Installation & Running Guide

## Prerequisites: 5-Minute Setup

### 1. Check Node.js Installation
```bash
node --version
npm --version
```
**Expected Output:** v14+ and v6+ respectively

**If NOT installed:** Download from [nodejs.org](https://nodejs.org/)

### 2. Check MongoDB Installation
```bash
mongod --version
```
**If NOT installed:** Download from [mongodb.com](https://www.mongodb.com/try/download/community)

---

## 📦 Installation Steps (10 minutes)

### Step 1: Navigate to Project Directory
```bash
cd "d:\sumit seminar\website\Smart-Tutor-Platform"
```

### Step 2: Install Backend Dependencies
```bash
cd backend
npm install
```
**Wait for:** "added X packages..."

### Step 3: Install Frontend Dependencies
```bash
cd ../frontend
npm install
```
**Wait for:** "added X packages..."

---

## ▶️ Running the Application

### Step 1: Start MongoDB (Terminal 1)
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```
**Expected Output:** "Listening on 127.0.0.1:27017"

### Step 2: Start Backend Server (Terminal 2)
```bash
cd "d:\sumit seminar\website\Smart-Tutor-Platform\backend"
npm start
```
**Expected Output:**
```
✅ MongoDB connected
🚀 Server running on http://localhost:5000
```

### Step 3: Start Frontend Application (Terminal 3)
```bash
cd "d:\sumit seminar\website\Smart-Tutor-Platform\frontend"
npm start
```
**Expected Output:**
```
Compiled successfully!
Local:            http://localhost:3000
```
*Browser will automatically open at http://localhost:3000*

---

## ✅ Verify Everything is Running

1. **Backend Health Check:**
   - Open: http://localhost:5000/api/health
   - You should see: `{"status":"Server is running"}`

2. **Frontend Check:**
   - Open: http://localhost:3000
   - You should see the Smart Tutor homepage

3. **MongoDB Check:**
   - MongoDB should be running and accepting connections

---

## 🔐 Login to the Application

1. Click **"Login"** button in navbar or go to http://localhost:3000/login
2. Use Demo Credentials:
   ```
   Email:    student@example.com
   Password: password123
   ```
3. Or click **"Use Demo Account"** to auto-fill
4. Click **"Sign In"**

---

## 🚀 Testing Features

### Feature 1: Browse Tutors
1. Click **"Tutors"** in navbar
2. See tutor cards with ratings and prices
3. Search by name: type "Sarah"
4. Filter by subject: select "Mathematics"

### Feature 2: Book a Session
1. Click **"Book"** on any tutor card
2. Fill the booking form:
   - **Date:** Pick a future date
   - **Time:** 10:00 AM
   - **Subject:** Algebra
   - **Duration:** 1.5 hours
   - **Notes:** (Optional)
3. Click **"Confirm Booking"**
4. Success message: "Session booked successfully!"

### Feature 3: Dashboard
1. Click **"Dashboard"** in navbar
2. See your:
   - **Upcoming Sessions** (scheduled)
   - **Completed Sessions** (ready for feedback)
   - **Feedback History** (already submitted feedback)
   - **Statistics** (total sessions, hours, feedback count)

### Feature 4: Leave Feedback
1. On Dashboard, find a **Completed Session**
2. Click **"Give Feedback"**
3. Rate with stars (⭐⭐⭐⭐⭐)
4. Add comments
5. Check attendance box
6. Click **"Submit Feedback"**
7. Success: "Feedback submitted successfully!"

### Feature 5: Logout
1. Click on your email in navbar
2. Click **"Logout"** button
3. You'll be redirected to homepage

---

## 📁 File Locations

| Component | Location | Port |
|-----------|----------|------|
| Frontend | `frontend/src/` | 3000 |
| Backend | `backend/` | 5000 |
| Database | MongoDB | 27017 |
| Docs | `README.md` | - |

---

## 🐛 Troubleshooting

### Problem: "Cannot GET /api/health"
**Solution:** Make sure backend server is running (Terminal 2)
```bash
cd backend
npm start
```

### Problem: "Failed to connect to MongoDB"
**Solution:** Make sure MongoDB is running (Terminal 1)
```bash
mongod
```

### Problem: "Port 5000 already in use"
**Solution 1:** Find and stop the process
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill <PID>
```
**Solution 2:** Change port in `backend/.env`
```
PORT=5001
```

### Problem: "Dependencies missing"
**Solution:** Reinstall
```bash
# Backend
cd backend
npm cache clean --force
rm -rf node_modules
npm install

# Frontend
cd frontend
npm cache clean --force
rm -rf node_modules
npm install
```

### Problem: Empty dashboard with no sessions
**Solution:** This is normal for new accounts. Create a booking:
1. Go to Tutors page
2. Click Book on any tutor
3. Fill and confirm booking
4. Dashboard will now show your session

---

## 📊 What Happens Behind the Scenes

### Registration Flow:
1. User fills registration form
2. Password is hashed with bcryptjs
3. User document created in MongoDB
4. JWT token generated for authentication
5. Token stored in browser localStorage

### Booking Flow:
1. User selects tutor and booking details
2. Backend validates booking data
3. Calculates amount (hourlyRate × duration)
4. Creates booking document in MongoDB
5. Returns success message
6. Shows in dashboard

### Feedback Flow:
1. User rates and comments
2. Frontend sends to backend
3. Backend calculates new tutor rating
4. Updates tutor document with new average rating
5. Marks booking as "completed"
6. Shows in feedback history

---

## 🔒 Security Features Implemented

- ✅ Password hashing (bcryptjs)
- ✅ JWT token authentication
- ✅ Protected routes (login required)
- ✅ CORS enabled
- ✅ Environment variables (.env file)
- ✅ Input validation
- ✅ Error handling

---

## 📝 Common Commands

```bash
# Start MongoDB
mongod

# Start Backend
cd backend && npm start

# Start Frontend
cd frontend && npm start

# Install specific package
npm install <package-name>

# Check all processes
# Windows
netstat -ano | findstr :PORT

# macOS/Linux
lsof -i :PORT

# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules
npm install
```

---

## ✨ You're All Set!

Your Smart Tutor Platform should now be fully functional. 

**Quick Checklist:**
- [ ] MongoDB running
- [ ] Backend running (port 5000)
- [ ] Frontend running (port 3000)
- [ ] Logged in with demo account
- [ ] Can see tutors list
- [ ] Can book a session
- [ ] Can view dashboard
- [ ] Can submit feedback

**Next Steps:**
1. Explore the platform
2. Create multiple bookings
3. Submit feedback for different tutors
4. Check how tutor ratings update
5. Review the code structure
6. Customize for your needs

---

**Need Help?**
- Check `README.md` for detailed documentation
- Check `API_DOCUMENTATION.md` for API details
- Check `QUICK_START.md` for quick reference

**Happy Learning! 🎉**

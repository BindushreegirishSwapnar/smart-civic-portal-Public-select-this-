# 🚀 Complete Application Startup Guide

## ✅ Your Application is Ready!

Everything is connected and working. Follow these steps to start:

---

## 📋 Step 1: Start the Server

Open your terminal and run:

```bash
node server-fixed.js
```

You should see:
```
🚀 Starting server...
✅ Routes loaded successfully
✅ MongoDB Connected: cluster0.vq0lete.mongodb.net
✅ Server running on port 3000
🌐 Open: http://localhost:3000
```

---

## 📋 Step 2: Create Test Accounts

In a NEW terminal window (keep the server running), run:

```bash
node config/seeder.js
```

This creates 3 test accounts:
- **Admin:** admin@civic.com / admin123
- **Worker:** worker@civic.com / worker123  
- **Citizen:** citizen@civic.com / citizen123

---

## 📋 Step 3: Open the Application

### Option A: Use Incognito Mode (Recommended)
1. Press **Ctrl + Shift + N** (Chrome) or **Ctrl + Shift + P** (Firefox)
2. Go to: **http://localhost:3000**

### Option B: Clear Cache First
1. Press **Ctrl + Shift + Delete**
2. Clear "Cached images and files"
3. Go to: **http://localhost:3000**

---

## 🌐 Complete Application Flow

### 1️⃣ Homepage (http://localhost:3000)
- Modern landing page with gradient hero
- Features showcase
- How It Works section
- Navigation menu at top

### 2️⃣ Register (Click "Register" or go to /register.html)
- Create new account
- Fill in: Name, Email, Password, Phone, Address
- Choose role: Citizen, Worker, or Admin

### 3️⃣ Login (Click "Login" or go to /login.html)
- Purple gradient design
- Use test accounts or your registered account
- After login, redirects based on role:
  - **Admin** → Admin Dashboard
  - **Worker** → Worker Dashboard
  - **Citizen** → Submit Complaint Page

### 4️⃣ Submit Complaint (After login as Citizen)
- Upload photo evidence
- Record voice complaint (optional)
- Select location on map
- Choose complaint category
- System automatically routes to PDO or Municipal Office

### 5️⃣ Track Complaint (/track-complaint.html)
- View all your complaints
- See status: Pending, In Progress, Resolved
- View assigned office details
- Track on map

### 6️⃣ Admin Dashboard (Admin login only)
- View all complaints
- Update complaint status
- Assign to workers
- View statistics

---

## 🎯 All Pages Connected

| Page | URL | Access |
|------|-----|--------|
| Homepage | http://localhost:3000 | Public |
| Login | http://localhost:3000/login.html | Public |
| Register | http://localhost:3000/register.html | Public |
| Submit Complaint | http://localhost:3000/submit-complaint.html | Logged in users |
| Track Complaint | http://localhost:3000/track-complaint.html | Logged in users |
| Admin Dashboard | http://localhost:3000/admin.html | Admin only |

---

## 🔧 Features Included

✅ User Authentication (Register/Login)
✅ JWT Token-based Security
✅ Role-based Access (Admin/Worker/Citizen)
✅ File Upload (Photos)
✅ Voice Recording
✅ Interactive Map (Leaflet.js)
✅ AI Chatbot (Bottom-right corner)
✅ Automatic Office Routing (PDO/Municipal)
✅ Complaint Status Tracking
✅ Admin Dashboard
✅ Email Notifications
✅ Duplicate Detection
✅ Priority Calculation
✅ MongoDB Atlas Database

---

## 🎨 Design Features

✅ Modern Bootstrap 5 UI
✅ Purple/Blue Gradient Theme
✅ Responsive Design (Mobile-friendly)
✅ Smooth Animations
✅ Professional Styling
✅ Floating Chatbot Widget

---

## 🐛 Troubleshooting

### Server won't start?
- Make sure MongoDB Atlas IP whitelist has `0.0.0.0/0` as Active
- Check `.env` file has correct MONGODB_URI
- Try: `node server-fixed.js` instead of `node server.js`

### Seeing plain HTML?
- Use Incognito mode: **Ctrl + Shift + N**
- Or clear browser cache: **Ctrl + Shift + Delete**
- Hard refresh: **Ctrl + Shift + R**

### Login not working?
- Run `node config/seeder.js` to create test accounts
- Check MongoDB is connected (green message in terminal)
- Use test account: admin@civic.com / admin123

### Can't submit complaint?
- Make sure you're logged in
- Check browser console for errors (F12)
- Verify MongoDB connection is active

---

## 📱 Test the Complete Flow

1. **Start server:** `node server-fixed.js`
2. **Create accounts:** `node config/seeder.js`
3. **Open browser:** http://localhost:3000 (Incognito mode)
4. **Click "Login"** → Use admin@civic.com / admin123
5. **You'll be redirected to Admin Dashboard**
6. **Click "Submit Complaint"** in navigation
7. **Fill form and submit**
8. **Go to "Track Complaint"** to see your submission
9. **Go to Admin Dashboard** to manage complaints

---

## 🎉 You're All Set!

Your complete Smart Civic Complaint & Tracking Portal is ready to use!

All pages are connected, styled, and working together as one unified web application.

**Start with:** `node server-fixed.js`
**Then open:** http://localhost:3000 in Incognito mode

Enjoy! 🚀

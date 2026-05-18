# 🏛️ Smart Civic Complaint & Tracking Portal

A complete full-stack web application for managing civic complaints with automatic office routing, real-time tracking, and AI-powered features.

## ✨ Features

- 🔐 User Authentication (Email/Phone Login)
- 📝 Complaint Submission with Image Upload
- 📍 Location-based Complaint Mapping
- 🏢 Automatic Office Routing (PDO/Municipal)
- 📊 Admin Dashboard
- 🎯 Real-time Complaint Tracking
- 🤖 AI Chatbot Assistant
- 🎤 Voice Recording
- 🔍 Duplicate Detection
- ⚡ Priority Calculation
- 📧 Email Notifications

## 🚀 Quick Start (3 Steps)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure MongoDB Atlas

Your `.env` file is already configured with MongoDB Atlas:
```
MONGODB_URI=mongodb+srv://civicadmin:Civic%402026@cluster0.vq0lete.mongodb.net/civic-portal
```

**Important:** Make sure IP whitelist is active in MongoDB Atlas:
1. Go to https://cloud.mongodb.com/
2. Login with: bindushree448@gmail.com
3. Click "Network Access" → Verify `0.0.0.0/0` shows GREEN dot (Active)

### Step 3: Run Quick Start Script
```bash
QUICK_START.bat
```

This will:
- Test MongoDB connection
- Create test accounts
- Start the server

## 🔑 Test Accounts

After running the quick start, use these credentials:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@civic.com | admin123 |
| Worker | worker@civic.com | worker123 |
| Citizen | citizen@civic.com | citizen123 |

You can also login with phone numbers:
- Admin: 9876543210
- Worker: 9876543211
- Citizen: 9876543212

## 📱 Manual Setup

If you prefer manual setup:

### 1. Test MongoDB Connection
```bash
node test-connection.js
```

### 2. Seed Test Accounts
```bash
node config/seeder.js
```

### 3. Start Server
```bash
npm run dev
```

### 4. Open Browser
```
http://localhost:3000
```

## 🛠️ Tech Stack

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Multer (File Upload)
- Bcrypt (Password Hashing)

### Frontend
- HTML5 + CSS3 + JavaScript
- Bootstrap 5
- Leaflet.js (Maps)
- Fetch API

## 📂 Project Structure

```
smart-civic-portal/
├── config/
│   ├── database.js       # MongoDB connection
│   └── seeder.js         # Test data seeder
├── controllers/
│   ├── authController.js # Authentication logic
│   └── complaintController.js # Complaint logic
├── middleware/
│   ├── auth.js           # JWT verification
│   └── upload.js         # File upload config
├── models/
│   ├── User.js           # User schema
│   └── Complaint.js      # Complaint schema
├── public/
│   ├── index.html        # Homepage
│   ├── login.html        # Login page
│   ├── register.html     # Registration page
│   ├── submit-complaint.html # Submit complaint
│   ├── track-complaint.html  # Track complaint
│   ├── admin.html        # Admin dashboard
│   ├── css/              # Stylesheets
│   └── js/               # Frontend scripts
├── routes/
│   ├── authRoutes.js     # Auth endpoints
│   └── complaintRoutes.js # Complaint endpoints
├── utils/
│   ├── jwtToken.js       # JWT utilities
│   ├── emailService.js   # Email notifications
│   ├── complaintHelper.js # Complaint utilities
│   └── officeRouter.js   # Office routing logic
├── .env                  # Environment variables
├── server.js             # Express server
└── package.json          # Dependencies

```

## 🔧 Troubleshooting

### MongoDB Connection Failed
1. Check internet connection
2. Verify IP whitelist in MongoDB Atlas (0.0.0.0/0 must be Active)
3. Check .env file has correct connection string
4. Run: `node test-connection.js`

### Port 3000 Already in Use
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F
```

### Login Not Working
1. Make sure server is running (`npm run dev`)
2. Check MongoDB is connected (look for "✅ MongoDB Connected" in terminal)
3. Run seeder again: `node config/seeder.js`
4. Clear browser cache or use Incognito mode
5. Check browser console (F12) for errors

### Registration Fails
1. Make sure all fields are filled
2. Phone number must be exactly 10 digits
3. Password must be at least 6 characters
4. Email must be unique

## 📖 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Complaints
- `POST /api/complaints` - Create complaint (Protected)
- `GET /api/complaints` - Get all complaints (Protected)
- `GET /api/complaints/:id` - Get single complaint (Protected)
- `PUT /api/complaints/:id/status` - Update status (Admin/Worker)
- `PUT /api/complaints/:id/assign` - Assign to worker (Admin)
- `PUT /api/complaints/:id/upvote` - Upvote complaint (Protected)
- `GET /api/complaints/stats` - Get statistics (Admin)

## 🎯 User Flows

### Citizen Flow
1. Register → Login
2. Submit Complaint (with photo & location)
3. Track Complaint Status
4. View Complaint History

### Admin Flow
1. Login
2. View All Complaints
3. Assign to Workers
4. Update Status
5. View Statistics

### Worker Flow
1. Login
2. View Assigned Complaints
3. Update Status
4. Upload Resolution Photo

## 🌟 Advanced Features

### Automatic Office Routing
Complaints are automatically routed to:
- **PDO (Panchayat Development Office)** - Rural areas
- **Municipal Office** - Urban areas

Based on location coordinates and complaint category.

### Duplicate Detection
System automatically detects similar complaints within 2km radius to prevent duplicates.

### Priority Calculation
Priority is calculated based on:
- Complaint category
- Number of upvotes
- Time since submission

### Voice Recording
Users can record voice notes while submitting complaints.

### AI Chatbot
24/7 chatbot assistant for common queries and guidance.

## 📝 Environment Variables

```env
# Server
PORT=3000
NODE_ENV=development

# MongoDB
MONGODB_URI=your_mongodb_connection_string

# JWT
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d

# Email (Optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password

# File Upload
MAX_FILE_SIZE=5242880
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/jpg
```

## 🤝 Contributing

This is a hackathon project. Feel free to fork and improve!

## 📄 License

ISC

## 👨‍💻 Support

For issues or questions:
1. Check the troubleshooting section
2. Review terminal logs for errors
3. Verify MongoDB Atlas connection
4. Check browser console (F12) for frontend errors

---

**Made with ❤️ for Smart Cities Initiative**
